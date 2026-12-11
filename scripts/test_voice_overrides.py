"""Tests of the parts of scripts/voice_overrides.py that need numpy (run by tests/voice-pronunciation.test.ts)."""
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
import voice_overrides as ov  # noqa: E402

RATE = 22050


def burst(ms: int, freq: float = 220.0, amp: float = 0.5) -> np.ndarray:
    t = np.arange(int(RATE * ms / 1000)) / RATE
    return (amp * np.sin(2 * np.pi * freq * t)).astype(np.float32)


def quiet(ms: int) -> np.ndarray:
    return np.zeros(int(RATE * ms / 1000), dtype=np.float32)


class EchoCut(unittest.TestCase):
    def test_second_repeat_is_returned(self) -> None:
        first, second = burst(300, 200), burst(400, 300)
        got = ov.cut_second(np.concatenate([first, quiet(150), second]), RATE)
        self.assertIsNotNone(got)
        # the cut starts inside the pause and holds the second sound whole
        self.assertGreaterEqual(got.size, second.size)
        self.assertLess(got.size, second.size + int(0.2 * RATE))
        self.assertAlmostEqual(float(np.abs(got[-1000:]).max()), 0.5, delta=0.01)

    def test_no_pause_means_no_cut(self) -> None:
        self.assertIsNone(ov.cut_second(burst(600), RATE))
        self.assertIsNone(ov.cut_second(np.zeros(RATE, dtype=np.float32), RATE))

    def test_short_dip_is_not_a_pause(self) -> None:
        self.assertIsNone(ov.cut_second(np.concatenate([burst(300), quiet(20), burst(300)]), RATE))

    def test_longest_pause_wins(self) -> None:
        a, b, c = burst(200), burst(200), burst(200)
        got = ov.cut_second(np.concatenate([a, quiet(80), b, quiet(200), c]), RATE)
        self.assertGreaterEqual(got.size, c.size)
        self.assertLess(got.size, c.size + int(0.25 * RATE))


class Mp3(unittest.TestCase):
    def test_duration_of_an_mp3(self) -> None:
        try:
            import lameenc
        except ImportError:
            self.skipTest("lameenc is not installed")
        enc = lameenc.Encoder()
        enc.set_bit_rate(48)
        enc.set_in_sample_rate(RATE)
        enc.set_channels(1)
        enc.set_quality(2)
        pcm = (burst(1000) * 32767).astype(np.int16).tobytes()
        data = bytes(enc.encode(pcm)) + bytes(enc.flush())
        ms = ov.mp3_duration_ms(data)
        self.assertTrue(950 <= ms <= 1100, ms)
        self.assertEqual(ov.mp3_duration_ms(b"not audio at all"), 0)


if __name__ == "__main__":
    unittest.main()
