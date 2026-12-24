"""Writes scripts/pronunciations.json (the pronunciation layer used by make-voice.py).

This is a developer tool, it is NOT part of the build. Run it again only when the lists of
short words should be renewed:

    npm run -s voice:list
    python3 -m venv /tmp/v && /tmp/v/bin/pip install piper-tts==1.9.0
    /tmp/v/bin/python scripts/gen-pronunciations.py

What it does
  1. letter names, letter sounds and the vowel / digraph sounds are written by hand below
     (the HAND_* tables, with the source of each choice in a comment);
  2. the most frequent short words of the app (at most 4 letters, counted over all the
     phrases of build/phrases.json) and the one-word phrases of the main packs are given
     a pronunciation: what espeak-ng (the engine the voices were trained with) writes for
     the word, with a primary stress mark added when espeak left the word unstressed
     (espeak treats short function words such as "by", "ek", "to" as unstressed, and a
     voice reads an unstressed one-syllable word weakly and quickly: that is the
     "weak short words" of the bug report), then the hand corrections in FIX_*;
  3. the set of phoneme symbols espeak-ng writes for the language (the symbols the voice
     knows) is stored as "inventory"; the tests check that no entry uses another symbol,
     because a voice drops a symbol that it was not trained with.

Only symbols espeak-ng itself writes for the voice (af and en-gb-x-rp) are used, so every
string can be checked without the voice model.
"""

import json
import re
import sys
from collections import Counter
from pathlib import Path

from piper_tts.phonemize_espeak import EspeakPhonemizer

root = Path(__file__).resolve().parent.parent
ESPEAK = {"af": "af", "en": "en-gb-x-rp"}
VOWELS = set("aeiouyɐɑɛɔœøəɪʊæɒʌɜɐ")
TOP_SHORT = 300  # the 300 most frequent short words per language
MAX_ONE_WORD = 6  # one-word phrases of the main packs up to this many letters

# ---------------------------------------------------------------------------
# Letters. Afrikaans letter NAMES follow the Afrikaans alphabet as taught in school (a, bee, see,
# dee, ee, ef, gee, haa, ie, jee, kaa, el, em, en, oo, pee, kuu, er, es, tee, uu, fee, wee, eks,
# ei, zet); each is written with the symbols that espeak-ng "af" writes for that spelling ("ee" is
# espeak's iə, "oo" is ʊə, "uu" is y, "aa" is ɑː), so the voice has seen every symbol.
HAND_NAMES = {
    "af": dict(a="ˈɑː", b="bˈiə", c="sˈiə", d="dˈiə", e="ˈiə", f="ˈɛf", g="xˈiə", h="hˈɑː", i="ˈi", j="jˈiə",
               k="kˈiə", l="ˈɛl", m="ˈɛm", n="ˈɛn", o="ˈʊə", p="pˈiə", q="kˈu", r="ˈɛr", s="ˈɛs", t="tˈiə",
               u="ˈy", v="fˈiə", w="vˈiə", x="ˈɛks", y="ˈɛɪ", z="zˈɛt"),
    # British English names (as espeak-ng en-gb-x-rp spells them out: checked with the phonemizer)
    "en": dict(a="ˈeɪ", b="bˈiː", c="sˈiː", d="dˈiː", e="ˈiː", f="ˈɛf", g="dʒˈiː", h="ˈeɪtʃ", i="ˈaɪ", j="dʒˈeɪ",
               k="kˈeɪ", l="ˈɛl", m="ˈɛm", n="ˈɛn", o="ˈəʊ", p="pˈiː", q="kjˈuː", r="ˈɑː", s="ˈɛs", t="tˈiː",
               u="jˈuː", v="vˈiː", w="dˈʌbəljˈuː", x="ˈɛks", y="wˈaɪ", z="zˈɛd"),
}
# Letter SOUNDS. Afrikaans short vowels as espeak-ng writes them in "kat", "bed", "sit", "pot", "bus":
# a=ɐ, e=ɛ, i=ə, o=ɔ, u=œ (Wikipedia "Afrikaans phonology": a ɐ, e ɛ~ə, i ə~ɪ, o ɔ, u œ). A stop gets a very short
# schwa ("bə") as a teacher says it; g is x and v is f, w is v as in Afrikaans spelling.
# These are the same sounds as src/content/letters.ts (the clip key); here they can be tuned without
# changing the key the app asks for.
HAND_SOUNDS = {
    "af": dict(a="ˈɐ", b="bˈə", c="kˈə", d="dˈə", e="ˈɛ", f="f", g="x", h="hˈə", i="ˈə", j="jˈə", k="kˈə", l="l",
               m="m", n="n", o="ˈɔ", p="pˈə", q="kwˈə", r="r", s="s", t="tˈə", u="ˈœ", v="f", w="v", x="ks",
               y="ˈɛɪ", z="z"),
    "en": dict(a="ˈæ", b="bˈə", c="kˈə", d="dˈə", e="ˈɛ", f="f", g="ɡˈə", h="hˈə", i="ˈɪ", j="dʒˈə", k="kˈə", l="l",
               m="m", n="n", o="ˈɒ", p="pˈə", q="kwˈə", r="ɹ", s="s", t="tˈə", u="ˈʌ", v="v", w="wˈə", x="ks",
               y="jˈə", z="z"),
}
# A lone vowel drifts (an acoustic check of the shipped clips: the lone a came out as "uh", the lone o too close to
# "oo", the lone u towards "o", the oo tile too front, the ui tile unrounded) while the same symbol inside a word
# comes out right. These sounds are said inside a carrier word (h + vowel + t: the h is quiet noise, the t a
# closure) and the vowel is cut out (scripts/voice_cut.py). The held consonants that must hum are checked for
# voicing (the shipped m, z and w were a hiss) and made from "amm" when they have none. The settled noise makes a
# rebuild of these clips reproducible. See voice_overrides.py.
SETTLED = {"noiseScale": 0.25, "noiseW": 0.3}
HAND_CARRIERS = {
    "af": {"sounds": {"a": "hˈɐt", "o": "hˈɔt", "u": "hˈœt"}, "graphemes": {"oo": "hˈʊət", "ui": "hˈøyt", "ô": "hˈɔːt"}},
    "en": {"sounds": {}, "graphemes": {}},
}
HAND_VOICED = {"af": {"m": "ˈɐmː", "n": "ˈɐnː", "l": "ˈɐlː", "r": "ˈɐrː", "z": "ˈɐzː", "w": "ˈɐvː"}, "en": {}}
# Vowel combinations and digraphs said on their own (the letters tiles of the spelling units).
# espeak-ng spells "sh", "ch", "th", "ck", "ng" out as letter names ("ess aitch"), so they MUST be given
# as phonemes. Afrikaans values are what espeak writes for the spelling (checked with the phonemizer):
# aa ɑː, ee iə, oo ʊə, uu y, ie i, oe u, ou əʊ, ui øy, eu øə, ei ɛɪ, aai ɑɪ, ooi ʊɪ, oei uɪ, eeu iu;
# ê eː, ô ɔː, û œː (from "bê", "môre", "brûe"); ë is the diaeresis of "reën", "oë": a separate "uh" (ə) after the
# vowel, said alone it is the short e (ɛ). A listener should check ë first.
HAND_GRAPHEMES = {
    "af": {
        "aa": "ˈɑː", "ee": "ˈiə", "oo": "ˈʊə", "uu": "ˈy", "ie": "ˈi", "oe": "ˈu", "ou": "ˈəʊ", "ui": "ˈøy",
        "eu": "ˈøə", "ei": "ˈɛɪ", "aai": "ˈɑɪ", "ooi": "ˈʊɪ", "oei": "ˈuɪ", "eeu": "ˈiu",
        "ê": "ˈeː", "ë": "ˈɛ", "ô": "ˈɔː", "û": "ˈœː", "ai": "ˈaɪ", "au": "ˈəʊ", "y": "ˈɛɪ",
        "sj": "ʃ", "tj": "tʃ", "ng": "ŋ", "sk": "sk", "ch": "x", "gh": "ɡ",
    },
    "en": {
        "sh": "ʃ", "ch": "tʃ", "th": "θ", "ck": "k", "ng": "ŋ", "wh": "w", "ph": "f", "kn": "n", "wr": "ɹ",
        "ee": "ˈiː", "oo": "ˈuː", "ai": "ˈeɪ", "ay": "ˈeɪ", "oa": "ˈəʊ", "ow": "ˈaʊ", "oy": "ˈɔɪ", "oi": "ˈɔɪ",
        "ar": "ˈɑː", "or": "ˈɔː", "er": "ˈɜː", "ir": "ˈɜː", "ur": "ˈɜː", "air": "ˈeə", "ear": "ˈɪə", "igh": "ˈaɪ",
        "ie": "ˈaɪ", "ea": "ˈiː", "ou": "ˈaʊ", "ew": "ˈuː", "aw": "ˈɔː", "au": "ˈɔː",
    },
}
# Short vowels of English as the letters of a word make them; these are said by the letter-sound clips.

# Hand corrections of single words: espeak-ng is wrong or leaves the word unstressed in a way
# the automatic stress rule cannot repair. Afrikaans: ons (espeak writes a nasal õ that the voice does not
# know), ek (Afrikaans "ek" is ɛk, espeak says æk), 'n (the article "n", said "uh"), die (di), en (ɛn).
FIX_WORDS = {
    "af": {"ons": "ˈɔns", "ek": "ˈɛk", "'n": "ˈə", "die": "dˈi", "en": "ˈɛn", "is": "ˈəs", "my": "mˈɛɪ",
           "jy": "jˈɛɪ", "by": "bˈɛɪ", "sy": "sˈɛɪ", "se": "sˈə", "te": "tˈə", "toe": "tˈu", "van": "fˈɐn",
           "vir": "fˈər", "dae": "dˈɑːə", "ŉ": "ˈə", "n": "ˈə", "mens": "mˈɛns", "danser": "dˈɐnsər",
           "ciao": "tʃˈɑʊ", "het": "hˈɛt", "ook": "ˈʊək", "nie": "nˈi", "wat": "vˈɐt", "wie": "vˈi", "ja": "jˈɑː"},
    "en": {"a": "ˈeɪ", "the": "ðˈə", "I": "ˈaɪ", "of": "ˈɒv", "to": "tˈuː", "is": "ˈɪz", "at": "ˈæt", "an": "ˈæn",
           "and": "ˈænd", "for": "fˈɔː", "or": "ˈɔː", "are": "ˈɑː", "you": "jˈuː", "was": "wˈɒz", "her": "hˈɜː",
           "bach": "bˈɑːk", "we": "wˈiː", "he": "hˈiː", "she": "ʃˈiː", "it": "ˈɪt", "us": "ˈʌs", "our": "ˈaʊə"},
}


def with_stress(ipa: str) -> str:
    """Adds a primary stress mark before the first vowel when there is none (a ˌ is made a ˈ)."""
    if "ˈ" in ipa:
        return ipa
    ipa = ipa.replace("ˌ", "ˈ")
    if "ˈ" in ipa:
        return ipa
    for i, c in enumerate(ipa):
        if c in VOWELS:
            return ipa[:i] + "ˈ" + ipa[i:]
    return ipa


def main() -> None:
    phrases = json.loads((root / "build" / "phrases.json").read_text(encoding="utf-8"))
    espeak = EspeakPhonemizer()
    out = {
        "_about": (
            "Pronunciation layer for scripts/make-voice.py (see scripts/voice_overrides.py). Made by "
            "scripts/gen-pronunciations.py from the hand tables there; edit the file freely: a native "
            "speaker's correction is the most valuable change. 'ipa' is written with the phoneme symbols "
            "the voice was trained on (those of espeak-ng); 'text' is ordinary text given to espeak. "
            "A recording in voice-recordings/ always wins over everything here."
        ),
        "categories": {
            "letter-name": {"lengthScale": 1.25, "noiseScale": 0.45, "noiseW": 0.45, "echo": True, "minMs": 350},
            "letter-sound": {"lengthScale": 1.35, "noiseScale": 0.45, "noiseW": 0.4, "echo": True, "minMs": 300},
            "grapheme": {"lengthScale": 1.3, "noiseScale": 0.45, "noiseW": 0.45, "echo": True, "minMs": 300},
            "short-word": {"lengthScale": 1.15, "noiseScale": 0.55, "noiseW": 0.55, "echo": True, "minMs": 260},
        },
    }
    for lang in ("af", "en"):
        voice = ESPEAK[lang]

        def say(text: str) -> str:
            return "".join("".join(s) for s in espeak.phonemize(voice, text))

        # the symbols the voice knows: everything espeak-ng writes for the phrases of this language
        symbols: Counter = Counter()
        keys: list[str] = []
        for pack, items in phrases.items():
            if pack.split("@")[0] != lang:
                continue
            for it in items:
                keys.append(it["key"])
        sample = [k for k in keys if not k.startswith("[[")]
        for k in sample[:6000]:
            symbols.update(say(k))
        for word in FIX_WORDS[lang]:
            symbols.update(say(word))
        inventory = "".join(sorted(c for c, n in symbols.items() if n >= 3 and c.strip() and c not in ".,!?:;-'\"()"))
        # tokens: short words by frequency
        freq: Counter = Counter()
        for k in keys:
            if k.startswith("[["):
                continue
            for tok in re.findall(r"[^\W\d_]+(?:'[^\W\d_]+)?", k):
                if len(tok) <= 4:
                    freq[tok.lower() if tok != "I" else tok] += 1
        short = [w for w, _ in freq.most_common(TOP_SHORT)]
        main_keys = [it["key"] for it in phrases[lang]]
        one_word = []
        for k in main_keys:
            w = k.rstrip(".,!?")
            if re.fullmatch(r"[^\W\d_]+", w) and len(w) <= MAX_ONE_WORD and w.lower() not in short:
                one_word.append(w.lower())
        words: dict[str, dict] = {}
        for w in short + sorted(set(one_word)):
            if w in HAND_GRAPHEMES[lang]:
                continue
            # a token without a vowel ("cm", "kg", "r") is an abbreviation or a letter: not a word
            if w not in FIX_WORDS[lang] and not any(c in "aeiouyêëôûîï" for c in w.lower()):
                continue
            ipa = FIX_WORDS[lang].get(w) or with_stress(say(w)).replace("\u0303", "")
            words[w] = {"ipa": ipa}
        names = {c: {"ipa": v} for c, v in HAND_NAMES[lang].items()}
        sounds = {c: {"ipa": v} for c, v in HAND_SOUNDS[lang].items()}
        graphemes = {g: {"ipa": v} for g, v in HAND_GRAPHEMES[lang].items()}
        for table, carriers in (("sounds", sounds), ("graphemes", graphemes)):
            for c, carrier in HAND_CARRIERS[lang][table].items():
                carriers[c].update({"carrier": carrier, **SETTLED})
        for c, carrier in HAND_VOICED[lang].items():
            sounds[c].update({"voiced": True, "carrier": carrier, **SETTLED})
        out[lang] = {"inventory": inventory, "names": names, "sounds": sounds, "graphemes": graphemes, "words": words}
        print(f"{lang}: {len(words)} words ({len(short)} short), inventory {inventory}")
    (root / "scripts" / "pronunciations.json").write_text(
        json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8"
    )


if __name__ == "__main__":
    sys.exit(main())
