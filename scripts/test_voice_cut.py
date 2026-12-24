"""Tests of scripts/voice_cut.py (the vowel cut out of a carrier word, the voicing check) and of the way
scripts/make-voice.py uses it. No Piper: made-up signals, a fake voice, and (when they are there) the real clips
of the shipped voice that the acoustic report measured. Runs with pytest or on its own:

    python3 scripts/test_voice_cut.py
"""
import contextlib
import io
import os
import runpy
import shutil
import subprocess
import sys
import tempfile
import types
import unittest
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import voice_cut as cut  # noqa: E402

RATE = 22050
# the shipped clips the report measured (only on the machine of the analysis; the tests skip without them)
LISTEN = Path("/tmp/claude-0/s/147329495020/scratchpad/afvow/out/listen")
# the prototype cut of the report (out/demo/*-vowel-only.wav): the vowel of each word in ms
PROTOTYPE = {"kat": 170, "pot": 150, "bus": 140, "vis": 160, "bed": 140}


def ms(audio: np.ndarray) -> int:
    return round(1000 * audio.size / RATE)


def tone(length_ms: int, f0: float = 200.0, amp: float = 0.9) -> np.ndarray:
    """A vowel-like sound: a few harmonics of f0."""
    t = np.arange(int(RATE * length_ms / 1000)) / RATE
    out = sum(np.sin(2 * np.pi * f0 * k * t) / k for k in range(1, 6))
    return (amp * out / np.max(np.abs(out))).astype(np.float32)


def hiss(length_ms: int, amp: float = 0.5, seed: int = 1) -> np.ndarray:
    return (amp * np.random.default_rng(seed).standard_normal(int(RATE * length_ms / 1000))).astype(np.float32)


def quiet(length_ms: int) -> np.ndarray:
    return np.zeros(int(RATE * length_ms / 1000), dtype=np.float32)


def carrier_word(vowel_ms: int) -> np.ndarray:
    """"hat": a breath, the vowel, the closure and a click of the t."""
    return np.concatenate([hiss(120, 0.12), tone(vowel_ms), quiet(90), hiss(25, 0.4, seed=2)])


def held_word(vowel_ms: int, hum_ms: int) -> np.ndarray:
    """"amm": a loud vowel and a quieter hum after it, in one breath."""
    return np.concatenate([tone(vowel_ms), tone(hum_ms, f0=180.0, amp=0.33)])


class Voicing(unittest.TestCase):
    def test_a_tone_is_voiced_and_noise_is_not(self) -> None:
        self.assertGreater(cut.voiced_fraction(tone(400), RATE), 0.95)
        self.assertLess(cut.voiced_fraction(hiss(400), RATE), 0.2)
        self.assertEqual(cut.voiced_fraction(quiet(400), RATE), 0.0)
        self.assertEqual(cut.voiced_fraction(np.zeros(0, dtype=np.float32), RATE), 0.0)

    def test_counts_only_the_loud_part(self) -> None:
        # a faint hiss around a tone does not count against it
        self.assertGreater(cut.voiced_fraction(np.concatenate([hiss(300, 0.02), tone(300), hiss(300, 0.02)]), RATE), 0.9)
        # half hum, half hiss at the same loudness: about half
        half = cut.voiced_fraction(np.concatenate([tone(300, amp=0.5), hiss(300, 0.5)]), RATE)
        self.assertTrue(0.35 <= half <= 0.65, half)


class VowelCut(unittest.TestCase):
    def test_the_vowel_is_cut_out_of_the_carrier(self) -> None:
        got = cut.vowel_core(carrier_word(400), RATE)
        self.assertIsNotNone(got)
        self.assertTrue(370 <= ms(got) <= 420, ms(got))
        self.assertGreater(cut.voiced_fraction(got, RATE), 0.95)
        # faded edges: it starts and ends near zero
        self.assertLess(float(np.abs(got[:20]).max()), 0.2)
        self.assertLess(float(np.abs(got[-20:]).max()), 0.2)

    def test_a_short_vowel_is_no_cut(self) -> None:
        self.assertIsNone(cut.vowel_core(carrier_word(80), RATE))
        # (a made-up tone with hard edges loses about 20 ms at each edge to the 40 ms voicing window; the real
        #  words below do not: their vowels start and end gradually)
        self.assertIsNotNone(cut.vowel_core(carrier_word(170), RATE))

    def test_nothing_voiced_is_no_cut(self) -> None:
        self.assertIsNone(cut.vowel_core(hiss(500), RATE))
        self.assertIsNone(cut.vowel_core(quiet(500), RATE))
        self.assertIsNone(cut.vowel_core(np.zeros(0, dtype=np.float32), RATE))

    def test_the_longest_voiced_stretch_wins(self) -> None:
        both = np.concatenate([tone(150), quiet(100), tone(350, f0=220.0), quiet(50)])
        got = cut.vowel_core(both, RATE)
        self.assertTrue(320 <= ms(got) <= 370, ms(got))


class HeldCut(unittest.TestCase):
    def test_the_hum_after_the_vowel_is_kept(self) -> None:
        got = cut.after_vowel(held_word(300, 500), RATE)
        self.assertIsNotNone(got)
        self.assertTrue(440 <= ms(got) <= 520, ms(got))
        self.assertGreater(cut.voiced_fraction(got, RATE), 0.95)
        # it is the quiet part (the hum), not the vowel: nothing in it is as loud as the vowel was
        self.assertLess(float(np.abs(got).max()), 0.5)

    def test_a_pause_between_vowel_and_hum(self) -> None:
        apart = np.concatenate([tone(300), quiet(80), tone(400, f0=180.0, amp=0.4)])
        got = cut.after_vowel(apart, RATE)
        self.assertTrue(360 <= ms(got) <= 420, ms(got))

    def test_no_tail_is_no_cut(self) -> None:
        self.assertIsNone(cut.after_vowel(tone(500), RATE))  # a vowel alone
        self.assertIsNone(cut.after_vowel(np.concatenate([tone(300), hiss(400, 0.3)]), RATE))  # a hiss after it
        self.assertIsNone(cut.after_vowel(held_word(300, 60), RATE))  # too short a hum
        self.assertIsNone(cut.after_vowel(quiet(300), RATE))


def decode(path: Path) -> np.ndarray:
    """An MP3 as the analysis read it (ffmpeg, mono float at RATE)."""
    run = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", str(RATE), "-"],
                         capture_output=True, check=True)
    return np.frombuffer(run.stdout, dtype=np.float32).copy()


@unittest.skipUnless(LISTEN.is_dir() and shutil.which("ffmpeg"), "the shipped clips of the analysis are not here")
class ShippedClips(unittest.TestCase):
    """The real clips of af_ZA-google-medium that the report measured."""

    def test_the_cut_of_the_words_matches_the_prototype(self) -> None:
        for word, proto in PROTOTYPE.items():
            got = cut.vowel_core(decode(LISTEN / f"word-{word}.mp3"), RATE)
            self.assertIsNotNone(got, word)
            self.assertTrue(120 <= ms(got) <= 400, (word, ms(got)))
            self.assertLessEqual(abs(ms(got) - proto), 30, (word, ms(got), proto))
            self.assertGreaterEqual(cut.voiced_fraction(got, RATE), 0.75, word)

    def test_the_hissing_consonants_are_told_from_the_voiced_ones(self) -> None:
        # the report: m, z and w (v) have no periodic voicing; n, l, r have
        for letter in "mzw":
            self.assertLess(cut.voiced_fraction(decode(LISTEN / f"sound-{letter}.mp3"), RATE), 0.5, letter)
        for letter in "nlr":
            self.assertGreaterEqual(cut.voiced_fraction(decode(LISTEN / f"sound-{letter}.mp3"), RATE), 0.5, letter)

    def test_the_vowel_clips_are_voiced(self) -> None:
        for name in ("sound-a", "sound-o", "sound-u", "tile-oo", "tile-ui", "tile-aa"):
            self.assertGreater(cut.voiced_fraction(decode(LISTEN / f"{name}.mp3"), RATE), 0.9, name)


# ---------------------------------------------------------------------------------------------
# make-voice.py with a fake voice: what synth_clip does with a carrier

SPOKEN: list[tuple[str, float | None]] = []


class FakeVoice:
    """Says what the text asks for: a hiss for a lone consonant, a carrier word for "h..t" and "ɐ..ː"."""

    config = types.SimpleNamespace(sample_rate=RATE)

    def __init__(self, hum_for_plain: bool = False, hum_in_carrier: bool = True) -> None:
        self.hum_for_plain, self.hum_in_carrier = hum_for_plain, hum_in_carrier

    def synthesize(self, text: str, config=None):
        scale = (config or {}).get("length_scale") or 1.0
        SPOKEN.append((text, scale))
        inner = text.strip("[]")
        if inner.startswith("h") and inner.endswith("t"):
            audio = carrier_word(int(110 * scale))  # a vowel that is too short at word speed
        elif inner.startswith("ˈɐ") and inner.endswith("ː"):
            audio = held_word(250, int(230 * scale)) if self.hum_in_carrier else np.concatenate([tone(250), hiss(400, 0.3)])
        elif inner in ("ˈɐ", "ˈɔ"):
            audio = tone(int(260 * scale), f0=160.0)  # the plain lone vowel (whatever it drifts to)
        else:
            audio = tone(int(260 * scale), f0=150.0, amp=0.5) if self.hum_for_plain else hiss(int(260 * scale))
        yield types.SimpleNamespace(sample_rate=RATE, audio_float_array=audio)


class FakeEncoder:
    def set_bit_rate(self, *_): pass
    def set_in_sample_rate(self, *_): pass
    def set_channels(self, *_): pass
    def set_quality(self, *_): pass
    def silence(self): pass
    def encode(self, pcm): return b"\x01" * 300
    def flush(self): return b"\x02" * 30


def load_make_voice() -> dict:
    piper = types.ModuleType("piper_tts")
    piper.PiperVoice = types.SimpleNamespace(load=lambda path: FakeVoice())
    piper.SynthesisConfig = lambda **kw: kw
    dl = types.ModuleType("piper_tts.download_voices")
    dl.download_voice = lambda name, folder: name
    lame = types.ModuleType("lameenc")
    lame.Encoder = FakeEncoder
    sys.modules.update({"piper_tts": piper, "piper_tts.download_voices": dl, "lameenc": lame})
    os.environ["VOICE_ROOT"] = tempfile.mkdtemp()
    return runpy.run_path(str(HERE / "make-voice.py"), run_name="make_voice_under_test")


class SynthClip(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.mv = load_make_voice()

    def clip(self, voice, key, text, settings):
        SPOKEN.clear()
        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            audio, rate, note = self.mv["synth_clip"](voice, {"key": key, "text": text}, {"text": text, "settings": settings})
        return audio, rate, note, out.getvalue()

    def test_a_vowel_with_a_carrier_is_cut_out_of_the_word_and_slowed_until_long_enough(self) -> None:
        settings = {"lengthScale": 1.35, "noiseScale": 0.25, "noiseW": 0.3, "echo": True, "minMs": 300, "carrier": "hˈɐt"}
        audio, rate, note, log = self.clip(FakeVoice(), "[[ˈɐ]]", "[[ˈɐ]]", settings)
        self.assertEqual(note, "carrier hˈɐt")
        self.assertEqual(log, "")
        self.assertTrue(300 <= round(1000 * audio.size / rate) <= 450, audio.size)
        self.assertGreater(cut.voiced_fraction(audio, rate), 0.95)
        self.assertAlmostEqual(float(np.abs(audio).max()), 0.89, places=2)
        # only the carrier was said (3 candidates a try, slower each try until the cut reached 300 ms), never the lone vowel
        self.assertTrue(all(t == "[[hˈɐt]]" for t, _ in SPOKEN), SPOKEN)
        scales = sorted({round(s, 3) for _, s in SPOKEN})
        self.assertEqual(scales, [1.35, round(1.35 * 1.5, 3), round(1.35 * 1.5 * 1.5, 3)])
        self.assertEqual(len(SPOKEN), 3 * self.mv["CARRIER_CANDIDATES"])

    def test_without_a_carrier_nothing_changes(self) -> None:
        settings = {"lengthScale": 1.35, "echo": False, "minMs": 300}
        audio, rate, note, _ = self.clip(FakeVoice(), "[[ˈɐ]]", "[[ˈɐ]]", settings)
        self.assertEqual(note, "")
        self.assertEqual([t for t, _ in SPOKEN], ["[[ˈɐ]]"])
        self.assertTrue(300 <= round(1000 * audio.size / rate) <= 400)

    def test_a_carrier_that_gives_nothing_falls_back_to_the_plain_clip(self) -> None:
        class NoVowel(FakeVoice):
            def synthesize(self, text, config=None):
                for chunk in super().synthesize(text, config):
                    if text == "[[hˈɔt]]":
                        chunk.audio_float_array = hiss(400)
                    yield chunk

        settings = {"lengthScale": 1.35, "echo": False, "minMs": 300, "carrier": "hˈɔt"}
        audio, rate, note, log = self.clip(NoVowel(), "[[ˈɔ]]", "[[ˈɔ]]", settings)
        self.assertEqual(note, "")
        self.assertIn("WARNING", log)
        self.assertIn("[[ˈɔ]]", [t for t, _ in SPOKEN])
        self.assertTrue(300 <= round(1000 * audio.size / rate) <= 400)

    def test_a_held_consonant_that_hisses_is_made_from_its_carrier(self) -> None:
        settings = {"lengthScale": 2.4, "echo": False, "minMs": 300, "voiced": True, "carrier": "ˈɐmː"}
        audio, rate, note, log = self.clip(FakeVoice(), "[[m]]", "[[m]]", settings)
        self.assertEqual(note, "carrier ˈɐmː")
        self.assertEqual(log, "")
        self.assertGreater(cut.voiced_fraction(audio, rate), 0.95)
        self.assertTrue(300 <= round(1000 * audio.size / rate) <= 400, audio.size)
        self.assertEqual(SPOKEN[0], ("[[m]]", 2.4))  # the plain clip first
        self.assertEqual(SPOKEN[1][0], "[[ˈɐmː]]")
        self.assertEqual(SPOKEN[1][1], 1.5)  # the carrier at 1.5, not at the held speed

    def test_a_held_consonant_that_hums_is_kept_as_it_is(self) -> None:
        settings = {"lengthScale": 2.4, "echo": False, "minMs": 300, "voiced": True, "carrier": "ˈɐnː"}
        audio, rate, note, log = self.clip(FakeVoice(hum_for_plain=True), "[[n]]", "[[n]]", settings)
        self.assertEqual(note, "")
        self.assertEqual(log, "")
        self.assertEqual([t for t, _ in SPOKEN], ["[[n]]"])

    def test_a_held_consonant_that_stays_a_hiss_is_a_warning_not_a_failure(self) -> None:
        settings = {"lengthScale": 2.4, "echo": False, "minMs": 300, "voiced": True, "carrier": "ˈɐzː"}
        audio, rate, note, log = self.clip(FakeVoice(hum_in_carrier=False), "[[z]]", "[[z]]", settings)
        self.assertEqual(note, "unvoiced")
        self.assertIn("WARNING", log)
        self.assertIn("[[z]]", log)
        self.assertTrue(audio.size > 0)


if __name__ == "__main__":
    unittest.main()
