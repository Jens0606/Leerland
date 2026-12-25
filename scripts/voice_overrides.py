"""What decides HOW a phrase is turned into a clip (used by make-voice.py).

Two things sit between a phrase and its clip:

  1. recordings: a real voice always wins. A file in voice-recordings/<lang>/ (or one named in
     voice-recordings/index.json) is used in place of synthesis for its phrase; so is a recording in a
     .zip that the app itself saved (src/voice/own.ts) and that was put in voice-recordings/;
  2. the pronunciation layer (scripts/pronunciations.json): the phonemes (or a replacement text)
     and the synthesis settings for letters, vowels and short words.

Nothing here needs piper or lameenc, so the selection logic can be tested alone:

    python3 scripts/voice_overrides.py plan [--phrases build/phrases.json] [--recordings voice-recordings]
    python3 scripts/voice_overrides.py slug "bê"
    python3 scripts/voice_overrides.py selftest

Why short sounds go wrong with Piper (found by reading piper-tts 1.9.0 and the espeak-ng data):
  * espeak-ng gives a word of one syllable that it counts as a function word ("by", "ek", "to",
    "is", "of", "toe") NO stress mark; the voice then says it weakly and quickly.
  * espeak-ng spells out text that looks like letters: "ê" is read "ê-kappie", "sh" and "th" are
    read as letter names ("ess aitch"), "a" alone is the name of the letter ("aa"/"ay"), "ck" "see kay".
  * a [[raw phoneme]] block of one or two phonemes makes the model a very short sequence (a click,
    or a vowel that is not the one asked for): it has no context to settle the vowel.
  * the numbers that Piper takes per clip (length_scale, noise_scale, noise_w_scale) are all
    left at their defaults, which suit sentences.
The fixes are in pronunciations.json (explicit phonemes with a stress mark, and per-category settings)
and in make-voice.py (the "echo": the phonemes are said twice in one breath, "kat, kat", so that the model
has a context, and the second one is cut out).

Two more keys an entry may carry (scripts/voice_cut.py does the audio work, make-voice.py calls it):
  * "carrier": an IPA word the sound is cut out of. An acoustic check of the shipped clips showed that a
    lone vowel drifts even with the echo (the lone a [[ˈɐ]] came out as the "uh" of "vis", the lone o too
    close to "oo", the lone u towards "o", the oo tile too front, the ui tile unrounded) while the same
    symbol inside a word came out right. So "a" carries "hˈɐt": the voice says "hat", and the vowel (the
    one loud, voiced stretch: the h before it is quiet noise, the t after it a closure) is cut out, faded,
    and the word is said more slowly until the cut lasts minMs. When nothing can be cut the plain clip is
    used as before.
  * "voiced": true marks a held consonant that must hum (m, n, l, r, z, w). The shipped m, z and w had no
    voicing at all (a hiss, an "s", an "f"). The clip is checked after it is made; one that is not voiced is
    made again from its carrier ("ˈɐmː": "amm", the part after the vowel is kept), and when that fails too
    the build prints a WARNING and keeps the plain clip.
"""

from __future__ import annotations

import hashlib
import json
import re
import sys
import tempfile
import unicodedata
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
PIPELINE = "pron-1"  # change it when the way clips are made changes: the cached clips are made again
AUDIO_EXTS = (".mp3", ".wav", ".m4a", ".ogg", ".aac", ".flac", ".opus", ".3gp", ".amr", ".webm")

# letters with a mark: the file name says what the mark is, so "bê" and "be" are two files
MARKS = {"ê": "e-hat", "ë": "e-dots", "î": "i-hat", "ï": "i-dots", "ô": "o-hat", "ö": "o-dots", "û": "u-hat", "ü": "u-dots",
         "é": "e-acute", "è": "e-grave", "á": "a-acute", "ŉ": "n-hook"}


def slug(text: str) -> str:
    """The file name (without the ending) that a phrase's recording is expected to have."""
    out = []
    for c in text.lower():
        out.append(f"-{MARKS[c]}-" if c in MARKS else c)
    s = unicodedata.normalize("NFKD", "".join(out))
    s = "".join(c for c in s if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def id_slug(clip_id: str) -> str:
    """'sound:a' -> 'sound-a'; 'name:a' -> 'letter-a-name'; 'vowel:aai' -> 'vowel-aai'."""
    kind, _, rest = clip_id.partition(":")
    if kind == "name":
        return f"letter-{slug(rest)}-name"
    return f"{slug(kind)}-{slug(rest)}"


# what a zip saved by the app may hold; anything else in it is left alone
IN_ZIP = re.compile(r"(af|en)/([a-z0-9-]{1,40})\.wav")
ZIP_ONE_MAX = 2_000_000


def unpack_app_zips(folder: Path, into: Path) -> dict[str, dict[str, Path]]:
    """The recordings in the zips that the app saved: {lang: {name: file}}. Of two recordings of one phrase the newest counts."""
    best: dict[tuple[str, str], tuple[float, bytes]] = {}
    for path in sorted(folder.glob("*.zip")):
        try:
            with zipfile.ZipFile(path) as z:
                info = json.loads(z.read("voice.json"))
                if not isinstance(info, dict) or info.get("app") != "leerland-voice":
                    raise ValueError("it was not saved by the app")
                made = info.get("made") if isinstance(info.get("made"), dict) else {}
                for item in z.infolist():
                    m = IN_ZIP.fullmatch(item.filename)
                    if not m or not 0 < item.file_size <= ZIP_ONE_MAX:
                        continue
                    lang, name = m.groups()
                    at = made.get(f"{lang}/{name}")
                    at = float(at) if isinstance(at, (int, float)) else 0.0
                    if (lang, name) not in best or at >= best[lang, name][0]:
                        best[lang, name] = (at, z.read(item))
        except (zipfile.BadZipFile, KeyError, ValueError, OSError) as error:
            # (a wrong file must not break the build: the computer voice stays, and the log says why)
            print(f"  WARNING {path.name} is not used: {error}", file=sys.stderr, flush=True)
    out: dict[str, dict[str, Path]] = {}
    for (lang, name), (_, data) in best.items():
        file = into / lang / f"{name}.wav"
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_bytes(data)
        out.setdefault(lang, {})[name] = file
    return out


def norm_key(key: str) -> str:
    return key.strip().rstrip(".,!?;:").strip()


class Pron:
    """The pronunciation file."""

    def __init__(self, path: Path | None = None) -> None:
        self.path = path or HERE / "pronunciations.json"
        self.data = json.loads(self.path.read_text(encoding="utf-8")) if self.path.exists() else {}
        self.categories = self.data.get("categories", {})

    def entry(self, lang: str, key: str, clip_id: str | None) -> tuple[str, dict] | None:
        """(category, entry) for a phrase, or None. An entry has 'ipa' (phonemes) or 'text' (a replacement)."""
        sec = self.data.get(lang) or {}
        if clip_id:
            kind, _, rest = clip_id.partition(":")
            table = {"name": ("letter-name", "names"), "sound": ("letter-sound", "sounds"), "vowel": ("grapheme", "graphemes")}.get(kind)
            if table and rest in sec.get(table[1], {}):
                return table[0], sec[table[1]][rest]
            return None
        k = norm_key(key)
        if len(k) == 1 and k.isalpha() and k.isupper() and k.lower() in sec.get("names", {}):
            return "letter-name", sec["names"][k.lower()]  # "A" on a card is the letter
        for cand in (k, k.lower()):
            if cand in sec.get("graphemes", {}):
                return "grapheme", sec["graphemes"][cand]
            if cand in sec.get("words", {}):
                return "short-word", sec["words"][cand]
        return None


def is_short_word(key: str) -> bool:
    k = norm_key(key)
    return 0 < len(k) <= 4 and re.fullmatch(r"[^\W\d_]+", k) is not None


class Recordings:
    """Real recordings: voice-recordings/<lang>/<name>.<ext> and voice-recordings/index.json."""

    def __init__(self, folder: Path | None = None) -> None:
        self.folder = folder or ROOT / "voice-recordings"
        self.index: dict[str, dict[str, str]] = {}
        index = self.folder / "index.json"
        if index.exists():
            try:
                raw = json.loads(index.read_text(encoding="utf-8"))
                self.index = {l: v for l, v in raw.items() if isinstance(v, dict) and not l.startswith("_")}
            except ValueError as error:
                raise SystemExit(f"voice-recordings/index.json is not valid JSON: {error}")
        self._files: dict[str, dict[str, Path]] = {}
        self._temp = tempfile.TemporaryDirectory(prefix="leerland-voice-")  # (gone with this object)
        self._zipped = unpack_app_zips(self.folder, Path(self._temp.name)) if self.folder.is_dir() else {}

    def files(self, lang: str) -> dict[str, Path]:
        if lang not in self._files:
            found: dict[str, Path] = dict(self._zipped.get(lang, {}))  # a loose file goes before a zip
            folder = self.folder / lang
            if folder.is_dir():
                # earlier endings in AUDIO_EXTS win when one phrase has two files
                for ext in reversed(AUDIO_EXTS):
                    for p in sorted(folder.rglob(f"*{ext}")):
                        if p.is_file() and p.stat().st_size > 0:
                            found[slug(p.stem)] = p
            self._files[lang] = found
        return self._files[lang]

    def find(self, lang: str, key: str, clip_id: str | None, ids: list[str] | None = None) -> Path | None:
        """The recording of a phrase. `ids` are all the ids that share the clip (c and k say the same sound)."""
        ids = ids or ([clip_id] if clip_id else [])
        table = self.index.get(lang, {})
        for name in (*ids, key, norm_key(key)):
            if name and name in table:
                p = self.folder / lang / table[name]
                if p.is_file() and p.stat().st_size > 0:
                    return p
        files = self.files(lang)
        names = [id_slug(i) for i in ids]
        if not clip_id:
            k = norm_key(key)
            if len(k) == 1 and k.isalpha() and k.isupper():
                names.append(id_slug(f"name:{k.lower()}"))
            names.append(slug(key))
            names.append(f"vowel-{slug(key)}")  # the letters of a sound ("aa", "sh") may be named vowel-aa, vowel-sh
        for n in names:
            if n and n in files:
                return files[n]
        return None


def file_digest(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()[:16]


def plan_item(lang: str, item: dict, pron: Pron, recs: Recordings) -> dict:
    """What to do for one phrase. 'fingerprint' changes when the outcome would change."""
    key = item["key"]
    clip_id = item.get("id")
    rec = recs.find(lang, key, clip_id, item.get("ids"))
    if rec is not None:
        return {"key": key, "source": "recording", "file": str(rec), "fingerprint": ["rec", file_digest(rec)]}
    found = pron.entry(lang, key, clip_id)
    category = found[0] if found else ("short-word" if is_short_word(key) and not clip_id else None)
    settings = dict(pron.categories.get(category, {})) if category else {}
    text = item["text"]
    ipa = None
    if found:
        entry = found[1]
        if entry.get("ipa"):
            ipa = entry["ipa"]
            text = f"[[{ipa}]]"
        elif entry.get("text"):
            text = entry["text"]
        # (carrier and voiced are part of the settings, so the fingerprint changes and the clip is made again)
        for name in ("lengthScale", "noiseScale", "noiseW", "echo", "minMs", "carrier", "voiced"):
            if name in entry:
                settings[name] = entry[name]
    # the phrase's own speed (held sounds like "mmm" are made very slow) wins over the category's
    if item.get("lengthScale"):
        settings["lengthScale"] = item["lengthScale"]
        if item["lengthScale"] >= 2:
            settings["echo"] = False
    return {"key": key, "source": "synth", "text": text, "ipa": ipa, "category": category, "settings": settings,
            "fingerprint": ["syn", PIPELINE, text, category, settings]}


# ---------------------------------------------------------------------------------------------
# audio helpers (numpy is imported when they are used)

def echo_text(text: str) -> str | None:
    """'[[kˈɐt]]' -> '[[kˈɐt, kˈɐt]]' and 'kat' -> 'kat, kat' (one breath: one chunk for the model)."""
    t = text.strip()
    if t.startswith("[[") and t.endswith("]]") and t.count("[[") == 1:
        inner = t[2:-2].strip()
        return f"[[{inner}, {inner}]]" if inner else None
    if "[[" in t or len(t) > 12 or t.count(" ") > 1:
        return None
    return f"{t}, {t}"


def cut_second(audio, rate: int, min_gap: float = 0.06):
    """Of two repeats of one sound with a pause between them, returns the second; None if there is no pause.

    The pause is the longest quiet stretch (at least min_gap seconds) with sound on both sides."""
    import numpy as np

    if audio.size < rate // 10:
        return None
    win = max(1, int(0.01 * rate))
    n = audio.size // win
    env = np.abs(audio[: n * win]).reshape(n, win).max(axis=1)
    peak = float(env.max())
    if peak <= 1e-6:
        return None
    quiet = env < 0.04 * peak
    loud = np.flatnonzero(~quiet)
    if loud.size == 0:
        return None
    best = None
    i = int(loud[0])
    while i < int(loud[-1]):
        if quiet[i]:
            j = i
            while j < n and quiet[j]:
                j += 1
            if j <= loud[-1] and (j - i) * win >= min_gap * rate and (best is None or (j - i) > (best[1] - best[0])):
                best = (i, j)
            i = j
        else:
            i += 1
    if best is None:
        return None
    return audio[best[1] * win :]


def mp3_duration_ms(data: bytes) -> int:
    """Length of an MP3 file in ms by walking its frames (MPEG 1/2/2.5 layer III); 0 if it is not an MP3."""
    pos = 0
    if data[:3] == b"ID3" and len(data) > 10:
        pos = 10 + ((data[6] & 0x7F) << 21 | (data[7] & 0x7F) << 14 | (data[8] & 0x7F) << 7 | (data[9] & 0x7F))
    rates = {3: (44100, 48000, 32000), 2: (22050, 24000, 16000), 0: (11025, 12000, 8000)}
    br1 = (0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0)
    br2 = (0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0)
    samples = 0
    rate_seen = 0
    frames = 0
    while pos + 4 <= len(data):
        b1, b2, b3 = data[pos + 1], data[pos + 2], data[pos]
        if b3 != 0xFF or (b1 & 0xE0) != 0xE0:
            pos += 1
            continue
        version = (b1 >> 3) & 3
        layer = (b1 >> 1) & 3
        bi, si = (b2 >> 4) & 15, (b2 >> 2) & 3
        if version == 1 or layer != 1 or bi in (0, 15) or si == 3:
            pos += 1
            continue
        rate = rates[version][si]
        kbps = (br1 if version == 3 else br2)[bi]
        per_frame = 1152 if version == 3 else 576
        size = (144000 if version == 3 else 72000) * kbps // rate + ((b2 >> 1) & 1)
        if size < 4:
            pos += 1
            continue
        samples += per_frame
        rate_seen = rate
        frames += 1
        pos += size
    return round(1000 * samples / rate_seen) if frames and rate_seen else 0


# ---------------------------------------------------------------------------------------------

def _plan_cli(args: list[str]) -> None:
    opts = {"--phrases": str(ROOT / "build" / "phrases.json"), "--recordings": str(ROOT / "voice-recordings"),
            "--pron": str(HERE / "pronunciations.json"), "--lang": ""}
    it = iter(args)
    for a in it:
        if a not in opts:
            raise SystemExit(f"unknown option {a}")
        opts[a] = next(it)
    phrases = json.loads(Path(opts["--phrases"]).read_text(encoding="utf-8"))
    pron, recs = Pron(Path(opts["--pron"])), Recordings(Path(opts["--recordings"]))
    out = {}
    for pack_id, items in phrases.items():
        lang = pack_id.partition("@")[0]
        if opts["--lang"] and lang != opts["--lang"]:
            continue
        out[pack_id] = [plan_item(lang, it, pron, recs) for it in items]
    json.dump(out, sys.stdout, ensure_ascii=False)


def _selftest() -> None:
    assert slug("bê") == "b-e-hat"
    assert slug("sound:a") == "sound-a"
    assert id_slug("name:a") == "letter-a-name" and id_slug("sound:a") == "sound-a"
    assert slug("Hallo!") == "hallo"
    assert slug("bê") != slug("be")
    print("ok")


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "plan":
        _plan_cli(sys.argv[2:])
    elif cmd == "slug":
        print(slug(sys.argv[2]))
    elif cmd == "selftest":
        _selftest()
    else:
        raise SystemExit(__doc__)
