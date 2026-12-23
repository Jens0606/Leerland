"""Cuts and checks on a clip's audio for scripts/make-voice.py: numpy only, so they can be tested without Piper.

Why: a vowel asked for on its own ([[ˈɐ]]) drifts towards the model's default vowel (a lone "a" comes out
"uh", a lone "o" too close to "oo"), while the same symbol inside a word comes out right. So the vowel is
made inside a carrier word that the voice says well, "hat" ([[hˈɐt]]), and cut out: the h before it is
quiet noise and the t after it is a closure, so the vowel is the one loud, voiced stretch of the clip.
A held consonant (mmm) that comes out as a hiss is made the same way from "amm" ([[ˈɐmː]]) and the part
after the vowel is kept.

  vowel_core(audio, rate)      the longest loud, voiced stretch, edges faded; None when there is none
  after_vowel(audio, rate)     the voiced part after the loudest stretch (the consonant of "amm")
  voiced_fraction(audio, rate) how much of the loud part has a pitch (0..1): a hum is near 1, a hiss near 0

The frames are 10 ms. Voicing is the normalised autocorrelation of a 40 ms window: a periodic sound has a
peak above VOICED_PEAK at the lag of its pitch (70-400 Hz), noise has none.
"""

from __future__ import annotations

import numpy as np

WIN = 0.01  # seconds per frame
VOICED_PEAK = 0.45  # autocorrelation peak from which a frame counts as voiced
EDGE_PEAK = 0.35  # a frame under this at the edge of a cut is noise (a breath, a release) and is taken off
LOUD_REL = 0.25  # a frame is loud when it reaches this share of the clip's peak
QUIET_REL = 0.1  # below this share the frame is quiet (a closure, the pause between words)
MIN_CUT_MS = 120  # a cut shorter than this is no sound: the caller falls back to the plain clip


def envelope(audio: np.ndarray, rate: int) -> np.ndarray:
    """The peak of every 10 ms frame."""
    win = max(1, int(WIN * rate))
    n = audio.size // win
    if n == 0:
        return np.zeros(0, dtype=np.float32)
    return np.abs(audio[: n * win]).reshape(n, win).max(axis=1)


def runs(mask: np.ndarray) -> list[tuple[int, int]]:
    """[(start, end)] of the stretches of True in mask (end is exclusive)."""
    out = []
    i, n = 0, mask.size
    while i < n:
        if mask[i]:
            j = i
            while j < n and mask[j]:
                j += 1
            out.append((i, j))
            i = j
        else:
            i += 1
    return out


def voicing(audio: np.ndarray, rate: int, frame: float = 0.04, f0_min: float = 70.0, f0_max: float = 400.0) -> np.ndarray:
    """Per 10 ms frame: the autocorrelation peak in the pitch range (0..1). Quiet frames are 0."""
    win = max(1, int(WIN * rate))
    n = audio.size // win
    if n == 0:
        return np.zeros(0, dtype=np.float32)
    half = int(frame * rate) // 2
    lo, hi = max(2, int(rate / f0_max)), min(int(rate / f0_min), half)
    peak = float(np.max(np.abs(audio))) if audio.size else 0.0
    out = np.zeros(n, dtype=np.float32)
    if peak <= 1e-6 or hi <= lo:
        return out
    padded = np.concatenate([np.zeros(half, dtype=np.float32), audio.astype(np.float32), np.zeros(half + win, dtype=np.float32)])
    window = np.hanning(2 * half).astype(np.float32)
    size = 1
    while size < 4 * half:
        size *= 2
    for k in range(n):
        centre = k * win + win // 2 + half  # in `padded`
        seg = padded[centre - half : centre + half]
        if np.max(np.abs(seg)) < 0.02 * peak:
            continue
        seg = (seg - seg.mean()) * window
        spec = np.fft.rfft(seg, size)
        ac = np.fft.irfft(spec * np.conj(spec), size)[: hi + 1]
        if ac[0] <= 1e-12:
            continue
        # the window makes the correlation fall off with the lag: undo that so a clean tone is 1 at its period
        lags = np.arange(hi + 1)
        norm = ac / (ac[0] * np.maximum(1e-3, 1.0 - lags / (2.0 * half)))
        out[k] = float(np.clip(norm[lo : hi + 1].max(), 0.0, 1.0))
    return out


def voiced_fraction(audio: np.ndarray, rate: int, rel: float = QUIET_REL) -> float:
    """The share of the loud frames (above rel * peak) that are voiced. 0 for a clip with nothing in it."""
    env = envelope(audio, rate)
    if env.size == 0 or env.max() <= 1e-6:
        return 0.0
    loud = env > rel * env.max()
    if not loud.any():
        return 0.0
    return float((voicing(audio, rate)[loud] > VOICED_PEAK).mean())


def fade(seg: np.ndarray, rate: int, ms: float = 8.0) -> np.ndarray:
    seg = seg.astype(np.float32).copy()
    n = min(int(ms / 1000 * rate), seg.size // 2)
    if n > 0:
        ramp = np.linspace(0.0, 1.0, n, dtype=np.float32)
        seg[:n] *= ramp
        seg[-n:] *= ramp[::-1]
    return seg


def _voiced_part(start: int, end: int, voicing_: np.ndarray, min_share: float) -> tuple[int, int] | None:
    """The frames start..end with the unvoiced frames at both edges taken off; None when less than min_share
    of them are voiced."""
    v = voicing_[start:end]
    if v.size == 0 or (v > VOICED_PEAK).mean() < min_share:
        return None
    on = np.flatnonzero(v >= EDGE_PEAK)
    return start + int(on[0]), start + int(on[-1]) + 1


def _cut(audio: np.ndarray, rate: int, start: int, end: int) -> np.ndarray:
    win = max(1, int(WIN * rate))
    return fade(audio[start * win : end * win], rate)


def vowel_core(audio: np.ndarray, rate: int, rel: float = LOUD_REL, min_ms: int = MIN_CUT_MS,
               min_voiced: float = 0.6) -> np.ndarray | None:
    """The vowel of a carrier word: the longest stretch of loud (above rel * peak), voiced frames, with the
    unvoiced frames at its edges (a breath, a release) taken off and the edges faded. None when the longest
    such stretch is shorter than min_ms."""
    env = envelope(audio, rate)
    if env.size == 0 or env.max() <= 1e-6:
        return None
    voiced = voicing(audio, rate)
    best = None
    for start, end in runs(env > rel * env.max()):
        part = _voiced_part(start, end, voiced, min_voiced)
        if part and (best is None or part[1] - part[0] > best[1] - best[0]):
            best = part
    if best is None or (best[1] - best[0]) * WIN * 1000 < min_ms:
        return None
    return _cut(audio, rate, *best)


def after_vowel(audio: np.ndarray, rate: int, drop: float = 0.5, min_ms: int = MIN_CUT_MS,
                min_voiced: float = 0.6) -> np.ndarray | None:
    """The held consonant of a carrier like "amm": what is voiced after the vowel. The vowel is the loudest
    stretch; the consonant either follows it as a stretch of its own (a dip between them) or is the quieter
    tail of the same stretch (from where the envelope stays under drop * peak). None when there is no voiced
    tail of min_ms."""
    env = envelope(audio, rate)
    if env.size == 0 or env.max() <= 1e-6:
        return None
    voiced = voicing(audio, rate)
    peak = float(env.max())
    p = int(env.argmax())
    loud = runs(env > QUIET_REL * peak)
    body = next(((s, e) for s, e in loud if s <= p < e), None)
    if body is None:
        return None
    # the stretch after the one with the peak, when the two are apart
    following = [(s, e) for s, e in loud if s >= body[1]]
    if following:
        part = _voiced_part(*max(following, key=lambda r: r[1] - r[0]), voiced, min_voiced)
        if part and (part[1] - part[0]) * WIN * 1000 >= min_ms:
            return _cut(audio, rate, *part)
    # else the quieter tail of the peak's stretch: from the first 30 ms that stay under drop * peak
    k = p
    while k + 3 <= body[1] and env[k : k + 3].max() >= drop * peak:
        k += 1
    if k + 3 > body[1]:
        return None
    part = _voiced_part(k, body[1], voiced, min_voiced)
    if part is None or (part[1] - part[0]) * WIN * 1000 < min_ms:
        return None
    return _cut(audio, rate, *part)
