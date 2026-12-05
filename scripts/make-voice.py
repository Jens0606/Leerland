"""Makes the built-in voice: one clip for every phrase in build/phrases.json.

For each language this writes two files into public/voice/:
  <lang>.bin   all clips (MP3) one after another
  <lang>.json  where each clip is in that file, and how long it lasts

The clips are made with Piper (https://github.com/OHF-Voice/piper1-gpl) and
voices from https://huggingface.co/rhasspy/piper-voices. This runs in the
GitHub build (see .github/actions/voice); the result is kept in its cache
until a phrase changes.
"""

import json
import sys
from pathlib import Path

import lameenc
import numpy as np
from piper_tts import PiperVoice, SynthesisConfig
from piper_tts.download_voices import download_voice

# The first voice in each list that can be downloaded is used.
VOICES = {
    "af": ["af_ZA-google-medium", "af_ZA-google-x_low"],
    "en": ["en_GB-cori-medium", "en_GB-alba-medium", "en_GB-alan-medium"],
}
# A letter's sound said on its own ("mmm", "sss") comes out very short with
# some voices. It is made again, more slowly each time, until it lasts this long.
SOUND_MIN_MS = 300
SOUND_TRIES = 6
SENTENCE_GAP = 0.22  # seconds of quiet between two sentences of one phrase
EDGE = 0.03  # seconds of quiet kept before and after a clip
BITRATE = 48  # kbit/s, mono

root = Path(__file__).resolve().parent.parent
models = root / "build" / "voices"
out_dir = root / "public" / "voice"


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


def speak(voice: PiperVoice, text: str, length_scale: float | None) -> tuple[np.ndarray, int]:
    config = SynthesisConfig(length_scale=length_scale) if length_scale else None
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


def to_mp3(audio: np.ndarray, rate: int) -> bytes:
    encoder = lameenc.Encoder()
    encoder.set_bit_rate(BITRATE)
    encoder.set_in_sample_rate(rate)
    encoder.set_channels(1)
    encoder.set_quality(2)
    encoder.silence()
    pcm = (np.clip(audio, -1.0, 1.0) * 32767).astype(np.int16).tobytes()
    return bytes(encoder.encode(pcm)) + bytes(encoder.flush())


def main() -> None:
    phrases = json.loads((root / "build" / "phrases.json").read_text(encoding="utf-8"))
    out_dir.mkdir(parents=True, exist_ok=True)
    problems = []
    for lang, items in phrases.items():
        voice, name = load_voice(lang)
        print(f"{lang}: {len(items)} phrases with {name}", flush=True)
        blob = bytearray()
        index = {}
        seconds = 0.0
        for n, item in enumerate(items):
            scale = item.get("lengthScale")
            is_sound = item["key"].startswith("[[")
            audio, rate = speak(voice, item["text"], scale)
            ms = round(1000 * audio.size / rate)
            tries = 1
            while is_sound and ms < SOUND_MIN_MS and tries < SOUND_TRIES:
                scale = (scale or 1.0) * 1.5
                audio, rate = speak(voice, item["text"], scale)
                ms = round(1000 * audio.size / rate)
                tries += 1
            rms = float(np.sqrt(np.mean(audio**2))) if audio.size else 0.0
            if ms < 60 or rms < 0.01:
                problems.append(f"{lang}: nothing to hear for {item['key']!r} ({ms} ms)")
                continue
            if is_sound:
                print(f"  sound {item['key']}: {ms} ms at speed {scale:.2f}", flush=True)
                if ms < 180:
                    problems.append(f"{lang}: the sound {item['key']} is too short to hear ({ms} ms)")
            mp3 = to_mp3(audio, rate)
            index[item["key"]] = [len(blob), len(mp3), ms]
            blob += mp3
            seconds += ms / 1000
            if n % 100 == 99:
                print(f"  {n + 1} done", flush=True)
        (out_dir / f"{lang}.bin").write_bytes(bytes(blob))
        (out_dir / f"{lang}.json").write_text(
            json.dumps({"voice": name, "clips": index}, ensure_ascii=False, separators=(",", ":")),
            encoding="utf-8",
        )
        print(f"{lang}: {len(index)} clips, {seconds / 60:.1f} minutes, {len(blob) / 1e6:.1f} MB", flush=True)
    if problems:
        print("\n".join(problems))
        sys.exit(1)


if __name__ == "__main__":
    main()
