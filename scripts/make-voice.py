"""Makes the built-in voice: one clip for every phrase in build/phrases.json.

For each language this writes two files into public/voice/:
  <lang>.bin   all clips (MP3) one after another
  <lang>.json  where each clip is in that file, and how long it lasts

The clips are made with Piper (https://github.com/OHF-Voice/piper1-gpl) and
voices from https://huggingface.co/rhasspy/piper-voices. This runs in the
GitHub build (see .github/actions/voice); the result is kept in its cache
until a phrase changes.
"""

import hashlib
import json
import time
import os
import shutil
import subprocess
import sys
from pathlib import Path

import lameenc
import numpy as np
from piper_tts import PiperVoice, SynthesisConfig
from piper_tts.download_voices import download_voice

sys.path.insert(0, str(Path(__file__).resolve().parent))
import voice_cut as cut  # the vowel cut out of a carrier word; the voicing check of a held consonant
import voice_overrides as ov  # recordings and the pronunciation layer
import voice_reuse as reuse  # clip-by-clip reuse of the last run's clips

# The first voice in each list that can be downloaded is used.
VOICES = {
    "af": ["af_ZA-google-medium", "af_ZA-google-x_low"],
    "en": ["en_GB-cori-medium", "en_GB-alba-medium", "en_GB-alan-medium"],
}
# A letter's sound said on its own ("mmm", "sss") comes out very short with
# some voices. It is made again, more slowly each time, until it lasts this long.
SOUND_MIN_MS = 300
SOUND_TRIES = 6
# A sound made from a carrier word ("hat" for the a) is cut out of the word; of this many tries of the word the
# longest cut is kept (the engine is not deterministic: the same word comes out a little different each time).
CARRIER_CANDIDATES = 3
VOICED_MIN = 0.5  # a held consonant (mmm) with less of its loud part voiced than this is a hiss, not a hum
SENTENCE_GAP = 0.22  # seconds of quiet between two sentences of one phrase
EDGE = 0.03  # seconds of quiet kept before and after a clip
BITRATE = 48  # kbit/s, mono
# The Bible stories are hours of speech: a lower rate keeps the app a size that can be downloaded.
PACK_BITRATE = 24

root = Path(os.environ.get("VOICE_ROOT") or Path(__file__).resolve().parent.parent)  # (VOICE_ROOT: tests)
models = root / "build" / "voices"
out_dir = root / "public" / "voice"
meta_dir = root / "build" / "voice-meta"  # clip fingerprints (kept in the cache next to public/voice, never shipped)
changed_marker = root / "build" / "voice-changed"  # exists when this run made/adopted something worth saving to the cache


def load_voice(lang: str) -> tuple[PiperVoice, str]:
    models.mkdir(parents=True, exist_ok=True)
    last_error = None
    for name in VOICES[lang]:
        try:
            name = download_voice(name, models)
            return PiperVoice.load(models / f"{name}.onnx"), name
        except Exception as error:  # try the next voice
            print(f"voice {name} is not available: {error}", flush=True)
            last_error = error
    raise SystemExit(f"No voice could be loaded for {lang}: {last_error}")


def trim(audio: np.ndarray, rate: int) -> np.ndarray:
    """Cuts the quiet off both ends, leaving a short edge, and fades the ends."""
    # Soft sounds (f, s, h) must not be mistaken for quiet: the limit follows the loudest part.
    peak = float(np.max(np.abs(audio))) if audio.size else 0.0
    loud = np.flatnonzero(np.abs(audio) > min(0.012, 0.06 * peak))
    if loud.size == 0:
        return audio[:0]
    edge = int(EDGE * rate)
    audio = audio[max(0, loud[0] - edge) : loud[-1] + edge + 1].copy()
    fade = min(int(0.008 * rate), audio.size // 2)
    if fade > 0:
        ramp = np.linspace(0.0, 1.0, fade, dtype=np.float32)
        audio[:fade] *= ramp
        audio[-fade:] *= ramp[::-1]
    return audio


def speak(voice: PiperVoice, text: str, length_scale: float | None, noise_scale: float | None = None,
          noise_w: float | None = None) -> tuple[np.ndarray, int]:
    config = None
    if length_scale or noise_scale or noise_w:
        config = SynthesisConfig(length_scale=length_scale, noise_scale=noise_scale, noise_w_scale=noise_w)
    parts = []
    rate = voice.config.sample_rate
    for chunk in voice.synthesize(text, config):
        rate = chunk.sample_rate
        part = trim(chunk.audio_float_array.astype(np.float32), rate)
        if part.size:
            if parts:
                parts.append(np.zeros(int(SENTENCE_GAP * rate), dtype=np.float32))
            parts.append(part)
    audio = np.concatenate(parts) if parts else np.zeros(0, dtype=np.float32)
    peak = float(np.max(np.abs(audio))) if audio.size else 0.0
    if peak > 1e-6:
        audio = audio * (0.89 / peak)
    return audio, rate


def to_mp3(audio: np.ndarray, rate: int, bitrate: int = BITRATE) -> bytes:
    encoder = lameenc.Encoder()
    encoder.set_bit_rate(bitrate)
    encoder.set_in_sample_rate(rate)
    encoder.set_channels(1)
    encoder.set_quality(2)
    encoder.silence()
    pcm = (np.clip(audio, -1.0, 1.0) * 32767).astype(np.int16).tobytes()
    return bytes(encoder.encode(pcm)) + bytes(encoder.flush())


def normalise(audio: np.ndarray) -> np.ndarray:
    peak = float(np.max(np.abs(audio))) if audio.size else 0.0
    return audio * (0.89 / peak) if peak > 1e-6 else audio


def ms_of(audio: np.ndarray, rate: int) -> int:
    return round(1000 * audio.size / rate)


def from_carrier(voice: PiperVoice, carrier: str, scale: float | None, noise: float | None, noise_w: float | None,
                 min_ms: int, keep) -> tuple[np.ndarray, int] | None:
    """A sound cut out of its carrier word: `keep` (cut.vowel_core or cut.after_vowel) takes the part that is
    wanted out of the spoken word. The word is said more slowly until the cut lasts min_ms; of the candidates
    of a try the longest cut wins. None when no cut of MIN_CUT_MS could be made (the caller then uses the plain
    clip, as before)."""
    best = None
    for _try in range(SOUND_TRIES):
        for _candidate in range(CARRIER_CANDIDATES):
            whole, rate = speak(voice, f"[[{carrier}]]", scale, noise, noise_w)
            got = keep(whole, rate) if whole.size else None
            if got is not None and got.size and (best is None or ms_of(got, rate) > ms_of(*best)):
                best = (got, rate)
        if best is not None and ms_of(*best) >= min_ms:
            break
        scale = (scale or 1.0) * 1.5
    if best is None or ms_of(*best) < cut.MIN_CUT_MS:
        return None
    return normalise(best[0]), best[1]


def synth_clip(voice: PiperVoice, item: dict, plan: dict) -> tuple[np.ndarray, int, str]:
    """Makes the clip of a phrase with the settings of the pronunciation layer. Returns audio, rate and a note."""
    cfg = plan.get("settings", {})
    scale, noise, noise_w = cfg.get("lengthScale"), cfg.get("noiseScale"), cfg.get("noiseW")
    text = plan["text"]
    is_sound = item["key"].startswith("[[")
    min_ms = int(cfg.get("minMs") or (SOUND_MIN_MS if is_sound else 0))
    note = ""
    carrier = cfg.get("carrier")
    # a held consonant that must hum (m, z, w): the carrier is the second choice, taken when the plain clip is a hiss
    held = bool(cfg.get("voiced"))
    if carrier and not held:
        # a lone vowel drifts (a lone "a" comes out "uh"): it is said inside its carrier word ("hat") and cut out
        got = from_carrier(voice, carrier, scale, noise, noise_w, min_ms or SOUND_MIN_MS, cut.vowel_core)
        if got is not None:
            return got[0], got[1], f"carrier {carrier}"
        print(f"  WARNING no vowel could be cut out of [[{carrier}]] for {item['key']!r}: the plain clip is used", flush=True)

    audio, rate = speak(voice, text, scale, noise, noise_w)
    ms = ms_of(audio, rate)
    # a very short sound is made again, more slowly each time, until it can be heard
    tries = 1
    # (a word is slowed down less often than a sound: a very short word does not become a drawl)
    while min_ms and ms < min_ms and tries < (SOUND_TRIES if is_sound else 3):
        scale = (scale or 1.0) * (1.5 if is_sound else 1.25)
        audio, rate = speak(voice, text, scale, noise, noise_w)
        ms = ms_of(audio, rate)
        tries += 1
    # The echo: the phonemes said twice in one breath ("kat, kat"). The model then has a context to settle the
    # vowel and does not cut the end, and the second one (it ends the way a word ends) is cut out. It is kept
    # only when it is not shorter than the plain clip.
    echo = ov.echo_text(text) if cfg.get("echo") else None
    if echo:
        longer, r2 = speak(voice, echo, scale, noise, noise_w)
        # (speak() cuts the quiet off both ends of the chunk, the pause between the two is inside it)
        second = ov.cut_second(longer, r2)
        if second is not None and second.size:
            second = normalise(trim(second, r2))
            if second.size and ms_of(second, r2) >= 0.9 * ms:
                audio, rate, ms = second, r2, ms_of(second, r2)
                note = "echo"
    if held and audio.size:
        voiced = cut.voiced_fraction(audio, rate)
        if voiced < VOICED_MIN:
            # the engine said the consonant without its voice (a hiss for mmm): it is taken out of "amm" instead
            got = from_carrier(voice, carrier, 1.5, noise, noise_w, min_ms or SOUND_MIN_MS, cut.after_vowel) if carrier else None
            if got is not None:
                return got[0], got[1], f"carrier {carrier}"
            print(f"  WARNING the sound {item['key']} has no voice in it ({voiced:.0%} of it is voiced): "
                  f"it will sound like a hiss{' (nothing could be cut out of [[' + carrier + ']])' if carrier else ''}", flush=True)
            note = (note + " " if note else "") + "unvoiced"
    return audio, rate, note


def clip_from_recording(path: Path, rate: int, bitrate: int) -> tuple[bytes, int]:
    """A recording made into a clip like the others: mono, quiet cut off, same loudness, same MP3 settings.
    With no ffmpeg only an MP3 file can be used (as it is)."""
    ffmpeg = shutil.which("ffmpeg")
    if ffmpeg:
        run = subprocess.run([ffmpeg, "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", str(rate), "-"],
                             capture_output=True)
        if run.returncode != 0:
            raise ValueError(" ".join(run.stderr.decode(errors="replace").split())[-160:] or "ffmpeg could not read it")
        audio = trim(np.frombuffer(run.stdout, dtype=np.float32).copy(), rate)
        if audio.size == 0:
            raise ValueError("there is nothing to hear in it")
        audio = normalise(audio)
        return to_mp3(audio, rate, bitrate), round(1000 * audio.size / rate)
    if path.suffix.lower() != ".mp3":
        raise ValueError("ffmpeg is not installed here: only .mp3 recordings can be used")
    data = path.read_bytes()
    ms = ov.mp3_duration_ms(data)
    if ms < 60:
        raise ValueError("it is not a readable MP3 file")
    return data, ms


def main() -> None:
    # A time budget (minutes): when it is used up, the packs that are not made yet are left for the next run
    # (the finished ones are kept in the Actions cache). The exit code 75 tells that the work is not finished.
    budget = float(os.environ.get('VOICE_BUDGET_MIN', '0') or 0)
    started = time.time()
    unfinished = 0
    phrases = json.loads((root / "build" / "phrases.json").read_text(encoding="utf-8"))
    out_dir.mkdir(parents=True, exist_ok=True)
    changed_marker.unlink(missing_ok=True)
    problems = []
    voices = {}
    pron = ov.Pron()
    recs = ov.Recordings()
    ffmpeg_note = "" if shutil.which("ffmpeg") else " (no ffmpeg: only .mp3 recordings can be used)"
    print(f"recordings in {recs.folder}{ffmpeg_note}", flush=True)
    # "af" is the main pack of a language; "af@bible-1" a pack of its own, made into voice/bible-1/af.bin
    for pack_id, items in phrases.items():
        lang, _, pack = pack_id.partition("@")
        if lang not in voices:
            voices[lang] = load_voice(lang)
        voice, name = voices[lang]
        target = out_dir / pack if pack else out_dir
        target.mkdir(parents=True, exist_ok=True)
        bitrate = PACK_BITRATE if pack else BITRATE
        # a pack that was made before from the same phrases and voice is kept as it is
        # (the digest also holds how each clip is made: a changed recording or pronunciation makes the pack again)
        plans = [ov.plan_item(lang, it, pron, recs) for it in items]
        digest = hashlib.sha256(json.dumps([name, bitrate, items, [p["fingerprint"] for p in plans]], ensure_ascii=False,
                                           sort_keys=True).encode()).hexdigest()
        fps = [reuse.clip_fingerprint(name, bitrate, items[n], plans[n]["fingerprint"]) for n in range(len(items))]
        done = target / f"{lang}.json"
        if done.exists() and (target / f"{lang}.bin").exists():
            try:
                if json.loads(done.read_text(encoding="utf-8")).get("digest") == digest:
                    print(f"{pack_id}: kept ({len(items)} phrases)", flush=True)
                    if not reuse.meta_path(meta_dir, pack, lang).exists():
                        # a pack from before the clip fingerprints: they are recorded now, so the next change is incremental
                        reuse.write_meta(meta_dir, pack, lang, {it["key"]: fps[n] for n, it in enumerate(items)})
                        changed_marker.touch()
                    continue
            except ValueError:
                pass
        if budget and time.time() - started > budget * 60:
            unfinished += 1
            continue
        previous = reuse.Previous(target, meta_dir, pack, lang, name)
        reused = 0
        print(f"{pack_id}: {len(items)} phrases with {name}", flush=True)
        blob = bytearray()
        index = {}
        new_fps = {}
        seconds = 0.0
        for n, item in enumerate(items):
            plan = plans[n]
            old = previous.get(item["key"], fps[n])
            if old is not None:
                mp3, ms = old
                index[item["key"]] = [len(blob), len(mp3), ms]
                new_fps[item["key"]] = fps[n]
                blob += mp3
                seconds += ms / 1000
                reused += 1
                continue
            if plan["source"] == "recording":
                try:
                    mp3, ms = clip_from_recording(Path(plan["file"]), voice.config.sample_rate, bitrate)
                    index[item["key"]] = [len(blob), len(mp3), ms]
                    new_fps[item["key"]] = fps[n]
                    blob += mp3
                    seconds += ms / 1000
                    print(f"  recording {Path(plan['file']).name} for {item['key']!r}: {ms} ms", flush=True)
                    continue
                except ValueError as error:
                    # a bad recording must not break the build: the synthetic voice says it, and the build says why
                    print(f"  WARNING recording {plan['file']} is not used: {error}", flush=True)
                    plan = ov.plan_item(lang, item, pron, ov.Recordings(root / "no-recordings"))
            is_sound = item["key"].startswith("[[")
            audio, rate, note = synth_clip(voice, item, plan)
            ms = round(1000 * audio.size / rate)
            rms = float(np.sqrt(np.mean(audio**2))) if audio.size else 0.0
            for _again in range(2):
                # the engine sometimes says nothing for a very short sound ("th", "ck"): ask again before giving up
                if ms >= 60 and rms >= 0.01:
                    break
                audio, rate, note = synth_clip(voice, item, plan)
                ms = round(1000 * audio.size / rate)
                rms = float(np.sqrt(np.mean(audio**2))) if audio.size else 0.0
            if ms < 60 or rms < 0.01:
                problems.append(f"{lang}: nothing to hear for {item['key']!r} ({ms} ms)")
                continue
            if is_sound:
                print(f"  sound {item['key']}: {ms} ms{' (' + note + ')' if note else ''}", flush=True)
                if ms < 180:
                    problems.append(f"{lang}: the sound {item['key']} is too short to hear ({ms} ms)")
            mp3 = to_mp3(audio, rate, bitrate)
            index[item["key"]] = [len(blob), len(mp3), ms]
            new_fps[item["key"]] = fps[n]
            blob += mp3
            seconds += ms / 1000
            if n % 100 == 99 and not pack:
                print(f"  {n + 1} done", flush=True)
        (target / f"{lang}.bin").write_bytes(bytes(blob))
        # a pack with a missing clip must not count as finished: the next run makes the missing clips (the rest are reused)
        complete = len(index) == len(items)
        (target / f"{lang}.json").write_text(
            json.dumps({"voice": name, "digest": digest if complete else "incomplete", "clips": index}, ensure_ascii=False, separators=(",", ":")),
            encoding="utf-8",
        )
        reuse.write_meta(meta_dir, pack, lang, new_fps)
        changed_marker.touch()
        print(f"{pack_id}: {len(index)} clips ({reused} reused, {len(index) - reused} made), {seconds / 60:.1f} minutes, {len(blob) / 1e6:.1f} MB", flush=True)
    if problems:
        print("\n".join(problems))
        sys.exit(1)
    if unfinished:
        print(f"The time is up: {unfinished} packs are still to be made. Run it again to go on.", flush=True)
        sys.exit(75)


if __name__ == "__main__":
    main()
