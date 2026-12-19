"""A stand-in voice for tests (a soft tone for every phrase). The real voice is made by scripts/make-voice.py in the
GitHub build; the browser tests only need that every phrase HAS a clip, so this takes seconds instead of an hour.

  python3 scripts/standin-voice.py [root] [--force]

Needs build/phrases.json (npm run voice:list) and `pip install lameenc numpy`. It skips the work when the phrase
list is the same as the last time (a stamp is kept in public/voice/.standin-stamp), so it is cheap to call always.
"""
import hashlib
import json
import sys
from pathlib import Path

import lameenc
import numpy as np

args = [a for a in sys.argv[1:] if not a.startswith("--")]
force = "--force" in sys.argv
root = Path(args[0] if args else ".")
phrases_file = root / "build" / "phrases.json"
phrases = json.loads(phrases_file.read_text(encoding="utf-8"))
out = root / "public" / "voice"
stamp_file = out / ".standin-stamp"
stamp = "standin-1:" + hashlib.sha256(phrases_file.read_bytes()).hexdigest()
if not force and stamp_file.exists() and stamp_file.read_text() == stamp and (out / "af.bin").exists():
    print("stand-in voice is up to date")
    sys.exit(0)
existing = out / "af.json"
if existing.exists() and not force:
    try:
        if json.loads(existing.read_text(encoding="utf-8")).get("voice") != "stand-in":
            sys.exit("public/voice holds the real voice: not overwritten (use --force to replace it with the stand-in)")
    except ValueError:
        pass
out.mkdir(parents=True, exist_ok=True)
rate = 22050
for pack_id, items in phrases.items():
    lang, _, pack = pack_id.partition("@")
    target = out / pack if pack else out
    target.mkdir(parents=True, exist_ok=True)
    blob = bytearray()
    index = {}
    for n, item in enumerate(items):
        seconds = min(1.2, 0.12 + 0.03 * len(item["key"]))
        t = np.arange(int(rate * seconds)) / rate
        tone = 0.2 * np.sin(2 * np.pi * (300 + (n % 12) * 30) * t) * np.minimum(1, np.minimum(t, seconds - t) * 50)
        enc = lameenc.Encoder()
        enc.set_bit_rate(32)
        enc.set_in_sample_rate(rate)
        enc.set_channels(1)
        enc.set_quality(7)
        enc.silence()
        mp3 = bytes(enc.encode((tone * 32767).astype(np.int16).tobytes())) + bytes(enc.flush())
        index[item["key"]] = [len(blob), len(mp3), round(seconds * 1000)]
        blob += mp3
    (target / f"{lang}.bin").write_bytes(bytes(blob))
    (target / f"{lang}.json").write_text(json.dumps({"voice": "stand-in", "clips": index}, ensure_ascii=False), encoding="utf-8")
    print(pack_id, len(index), "clips", len(blob) // 1024, "kB")
stamp_file.write_text(stamp)
