"""Clip-by-clip reuse for scripts/make-voice.py (pure Python, no Piper/numpy: easy to test).

make-voice.py used to keep a whole language pack or throw it away: one changed phrase in "af" (8825
phrases) made all 8825 clips again (about 9 minutes per language). Now every clip has a fingerprint
(voice, bitrate, the phrase, how it is made). A clip whose fingerprint is unchanged is copied from the
previous <lang>.bin; only new or changed phrases are spoken.

The fingerprints live in a side file (build/voice-meta/<pack>/<lang>.json), NOT in public/voice, so
the app and the APK do not change by one byte.
"""
import hashlib
import json
from pathlib import Path


def clip_fingerprint(voice_name: str, bitrate: int, item: dict, plan_fingerprint) -> str:
    raw = json.dumps([voice_name, bitrate, item, plan_fingerprint], ensure_ascii=False, sort_keys=True)
    return hashlib.sha256(raw.encode()).hexdigest()[:20]


def meta_path(meta_dir: Path, pack: str, lang: str) -> Path:
    return meta_dir / pack / f"{lang}.json" if pack else meta_dir / f"{lang}.json"


class Previous:
    """The clips of the last run of one pack, found again by their fingerprint."""

    def __init__(self, target: Path, meta_dir: Path, pack: str, lang: str, voice_name: str):
        self.clips: dict = {}
        self.fps: dict = {}
        self.blob = b""
        try:
            index = json.loads((target / f"{lang}.json").read_text(encoding="utf-8"))
            if index.get("voice") != voice_name:
                return
            fps = json.loads(meta_path(meta_dir, pack, lang).read_text(encoding="utf-8"))
            blob = (target / f"{lang}.bin").read_bytes()
        except (OSError, ValueError):
            return
        self.clips, self.fps, self.blob = index.get("clips", {}), fps.get("fps", {}), blob

    def get(self, key: str, fingerprint: str):
        """(mp3 bytes, ms) of the old clip when it is there, whole and made the same way; else None."""
        if self.fps.get(key) != fingerprint:
            return None
        clip = self.clips.get(key)
        if not clip or len(clip) < 3:
            return None
        start, length, ms = clip[0], clip[1], clip[2]
        if length < 200 or ms < 60 or start < 0 or start + length > len(self.blob):
            return None
        return self.blob[start : start + length], ms


def write_meta(meta_dir: Path, pack: str, lang: str, fps: dict) -> None:
    path = meta_path(meta_dir, pack, lang)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps({"fps": fps}, separators=(",", ":")), encoding="utf-8")
