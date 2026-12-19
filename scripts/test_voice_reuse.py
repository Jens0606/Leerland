"""Tests of the clip-by-clip reuse in scripts/make-voice.py (run by tests/voice-reuse.test.ts).
Piper and lameenc are replaced by small fakes: no model, no download. numpy is needed."""
import json
import os
import runpy
import sys
import tempfile
import types
import unittest
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import voice_reuse as reuse  # noqa: E402

SPOKEN = []  # the texts the fake voice was asked to say


class FakeConfig:
    sample_rate = 22050


class FakeVoice:
    config = FakeConfig()

    def synthesize(self, text, config=None):
        SPOKEN.append(text)
        t = np.arange(int(22050 * 0.4)) / 22050
        yield types.SimpleNamespace(sample_rate=22050, audio_float_array=(0.5 * np.sin(2 * np.pi * (200 + len(text)) * t)).astype(np.float32))


class FakeEncoder:
    def set_bit_rate(self, *_): pass
    def set_in_sample_rate(self, *_): pass
    def set_channels(self, *_): pass
    def set_quality(self, *_): pass
    def silence(self): pass
    def encode(self, pcm): self.n = len(pcm); return b"\x01" * 300
    def flush(self): return b"\x02" * (self.n // 100)


def install_fakes():
    piper = types.ModuleType("piper_tts")
    piper.PiperVoice = types.SimpleNamespace(load=lambda path: FakeVoice())
    piper.SynthesisConfig = lambda **kw: kw
    dl = types.ModuleType("piper_tts.download_voices")
    dl.download_voice = lambda name, folder: name
    lame = types.ModuleType("lameenc")
    lame.Encoder = FakeEncoder
    sys.modules.update({"piper_tts": piper, "piper_tts.download_voices": dl, "lameenc": lame})


def run_make(root: Path, phrases: dict) -> str:
    (root / "build").mkdir(parents=True, exist_ok=True)
    (root / "build" / "phrases.json").write_text(json.dumps(phrases), encoding="utf-8")
    os.environ["VOICE_ROOT"] = str(root)
    os.environ["VOICE_BUDGET_MIN"] = "0"
    SPOKEN.clear()
    runpy.run_path(str(HERE / "make-voice.py"), run_name="__main__")
    return (root / "public" / "voice" / "en.bin").read_bytes().hex()


def item(word):
    return {"key": word, "text": word}


class ReuseTest(unittest.TestCase):
    def test_incremental(self):
        install_fakes()
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            words = ["houseboats", "treehouses", "riverbanks", "stonewalls", "cloudbursts"]
            run_make(root, {"en": [item(w) for w in words]})
            self.assertEqual(len(SPOKEN), 5)
            first = json.loads((root / "public/voice/en.json").read_text())
            self.assertEqual(set(first["clips"]), set(words))
            self.assertTrue((root / "build/voice-changed").exists())
            # same phrases: nothing is spoken, nothing to save
            run_make(root, {"en": [item(w) for w in words]})
            self.assertEqual(SPOKEN, [])
            self.assertFalse((root / "build/voice-changed").exists())
            # one new phrase, one removed: only the new one is spoken, every phrase has a clip
            run_make(root, {"en": [item(w) for w in ["houseboats", "treehouses", "riverbanks", "stonewalls", "moonlights"]]})
            self.assertEqual(SPOKEN, ["moonlights"])
            third = json.loads((root / "public/voice/en.json").read_text())
            self.assertEqual(set(third["clips"]), {"houseboats", "treehouses", "riverbanks", "stonewalls", "moonlights"})
            size = len((root / "public/voice/en.bin").read_bytes())
            for start, length, ms in third["clips"].values():
                self.assertLessEqual(start + length, size)
            self.assertTrue((root / "build/voice-changed").exists())

    def test_old_cache_without_fingerprints_is_adopted(self):
        install_fakes()
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            phrases = {"en": [item("houseboats"), item("treehouses")]}
            run_make(root, phrases)
            for f in (root / "build/voice-meta").rglob("*.json"):
                f.unlink()
            run_make(root, phrases)  # kept (digest equal): fingerprints are written, nothing spoken
            self.assertEqual(SPOKEN, [])
            run_make(root, {"en": [item("houseboats"), item("treehouses"), item("sunflowers")]})
            self.assertEqual(SPOKEN, ["sunflowers"])

    def test_broken_old_bin_falls_back_to_speaking(self):
        install_fakes()
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            run_make(root, {"en": [item("houseboats"), item("treehouses")]})
            (root / "public/voice/en.bin").write_bytes(b"short")
            run_make(root, {"en": [item("houseboats"), item("treehouses"), item("sunflowers")]})
            self.assertEqual(sorted(SPOKEN), ["houseboats", "sunflowers", "treehouses"])

    def test_fingerprint_changes_with_voice_bitrate_and_phrase(self):
        a = reuse.clip_fingerprint("v", 48, item("x"), ["syn", "x"])
        self.assertEqual(a, reuse.clip_fingerprint("v", 48, item("x"), ["syn", "x"]))
        self.assertNotEqual(a, reuse.clip_fingerprint("w", 48, item("x"), ["syn", "x"]))
        self.assertNotEqual(a, reuse.clip_fingerprint("v", 24, item("x"), ["syn", "x"]))
        self.assertNotEqual(a, reuse.clip_fingerprint("v", 48, item("x"), ["syn", "y"]))


if __name__ == "__main__":
    unittest.main()
