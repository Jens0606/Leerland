#!/usr/bin/env bash
# Gives the test emulator a tablet screen of 1280 x 800 dots instead of
# 2560 x 1600. The app sees the same tablet (same width and height in its own
# units), but the build machine has only a quarter of the dots to draw, which
# it does without a graphics card.
set -euo pipefail
ini="${ANDROID_AVD_HOME:-$HOME/.android/avd}/test.avd/config.ini"
sed -i -E '/^(hw\.lcd\.(width|height|density)|skin\.name)[ =]/d' "$ini"
printf 'hw.lcd.width=1280\nhw.lcd.height=800\nhw.lcd.density=160\nskin.name=1280x800\n' >> "$ini"
grep -E '^(hw\.lcd|skin|hw\.ramSize|hw\.cpu)' "$ini"
