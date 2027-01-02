#!/usr/bin/env python3
"""Render the orchestral swells that play under the exam themes.

Each is one chord, bowed up from almost nothing to a crest and let go, made from
recordings of a real string section and a horn: VS Chamber Orchestra, Community
Edition (Versilian Studios, CC0), https://github.com/sgossner/VSCO-2-CE. The app
plays one under each theme (`quiz/src/lib/examThemePlayer.ts`; docs/sound-design.md,
"The exam themes").

    git clone --depth 1 https://github.com/sgossner/VSCO-2-CE <folder>
    python3 scripts/exam_swells.py <folder>      # writes quiz/src/assets/exam-swells/*.mp3

Needs numpy, and ffmpeg with libmp3lame. The result is the same each time. `CREST` is
`SWELL_CREST` in `quiz/src/lib/examThemes.ts`: change both.
"""

from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path

import numpy as np

RATE = 44100
OUT = Path(__file__).resolve().parent.parent / "quiz/src/assets/exam-swells"

CREST = 1.3      # seconds from the start of the file to the loudest moment
RELEASE = 1.9    # seconds from the crest until the bows leave the strings
LENGTH = 4.2     # the file, with the hall's tail
HALL_RT60 = 2.1

SEMITONES = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}

# Section: folder, soft and loud layer, place (-1 left to 1 right), level, and when it joins in.
SECTIONS = {
    "violins": ("Strings/Violin Section/susVib", 1, 2, -0.45, 0.62, 0.25),
    "violas": ("Strings/Viola Section/susvib", 1, 2, 0.2, 0.8, 0.1),
    "cellos": ("Strings/Cello Section/susvib", 1, 3, 0.45, 0.9, 0.0),
    "horn": ("Brass/F Horn/sus", 1, 3, -0.15, 0.6, 0.45),
}

# A chord for each note a theme can land on, in the key's five notes like the themes themselves.
CHORDS = {
    # Lands on C, E or G.
    "c": {"cellos": ["C3", "G3"], "violas": ["E4", "G4"], "violins": ["C5", "E5", "G5"], "horn": ["C4"]},
    # Lands on D: open, with nothing to say major or minor.
    "g": {"cellos": ["G3", "D4"], "violas": ["G4", "A4"], "violins": ["D5", "G5"], "horn": ["D4"]},
    # Lands on A: the C chord with the A in it, which is warm where A minor is sad.
    "a": {"cellos": ["C3", "G3"], "violas": ["E4", "A4"], "violins": ["C5", "E5", "A5"], "horn": ["C4"]},
}


def midi(note: str, octave: int) -> int:
    return 12 * (octave + 1) + SEMITONES[note[0]] + ("#" in note)


def nearest(folder: Path, layer: int, want: int) -> tuple[Path, int]:
    """The recording nearest in pitch. The library counts octaves one lower than usual."""
    found = []
    for path in sorted(folder.glob("*.wav")):
        name = re.search(r"_([A-G]#?)(\d)_v(\d)", path.name)
        if name and int(name[3]) == layer:
            at = midi(name[1], int(name[2]) + 1)
            found.append((abs(at - want), at, path))
    if not found:
        sys.exit(f"No layer {layer} recordings in {folder}")
    _, at, path = min(found)
    return path, at


def decode(path: Path, ratio: float = 1.0) -> np.ndarray:
    """A recording as (samples, 2), played `ratio` times as fast."""
    chain = f"aresample={RATE},asetrate={RATE * ratio:.4f},aresample={RATE}"
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(path), "-af", chain, "-ac", "2", "-f", "f32le", "-"],
        check=True, capture_output=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(float)


def tuning(x: np.ndarray, freq: float) -> float:
    """How far a recording sits from `freq`, as a ratio, by its strongest partial of the first two."""
    part = x[RATE:RATE * 3].mean(1)
    spectrum = np.abs(np.fft.rfft(part * np.hanning(len(part)), 8 * RATE))
    best = (0.0, 1.0)
    for k in (1, 2):
        lo, hi = int(8 * freq * k * 0.98), int(8 * freq * k * 1.02)
        at = lo + int(spectrum[lo:hi].argmax())
        best = max(best, (spectrum[at], at / 8 / (freq * k)))
    return best[1]


def smooth(x: np.ndarray, seconds: float) -> np.ndarray:
    n = int(seconds * RATE)
    total = np.cumsum(np.pad(x, (n // 2 + 1, n - n // 2 - 1), mode="edge"))
    return (total[n - 1:] - np.concatenate([[0], total[:-n]]))[:len(x)] / n


def held(folder: Path, layer: int, want: int, samples: int) -> np.ndarray:
    """One note held evenly, in tune, from after its attack, at a level of 1."""
    path, at = nearest(folder, layer, want)
    off = tuning(decode(path), 440 * 2 ** ((at - 69) / 12))
    x = decode(path, 2 ** ((want - at) / 12) / off)[int(0.9 * RATE):][:samples]
    if len(x) < samples:
        sys.exit(f"{path.name} is too short")
    return x / np.sqrt(smooth((x ** 2).mean(1), 0.5))[:, None]


def envelope(samples: int, joins: float) -> np.ndarray:
    """Up to the crest, slowly and then all at once, and down in one long breath."""
    t = np.arange(samples) / RATE
    up = np.clip((t - joins * 0.6) / (CREST - joins * 0.6), 0, 1)
    rise = np.sin(up * np.pi / 2) ** 2.4
    down = np.clip((t - CREST) / RELEASE, 0, 1)
    return rise * np.cos(down * np.pi / 2) ** 2


def hall(rng: np.random.Generator) -> np.ndarray:
    """A concert hall's tail: two sides' worth of noise that darkens as it dies."""
    n = int(HALL_RT60 * 1.2 * RATE)
    t = np.arange(n) / RATE
    tail = np.zeros((n, 2))
    for lo, hi, rt in ((180, 700, 1.1), (700, 2500, 1.0), (2500, 7000, 0.6)):
        spectrum = np.fft.rfft(rng.standard_normal((n, 2)), axis=0)
        f = np.fft.rfftfreq(n, 1 / RATE)
        spectrum[(f < lo) | (f >= hi)] = 0
        band = np.fft.irfft(spectrum, n, axis=0)
        # Pink, so no band of the room is louder than another.
        tail += band / band.std() * 10 ** (-3 * t / (HALL_RT60 * rt))[:, None] * {180: 1, 700: 0.8, 2500: 0.35}[lo]
    tail *= np.minimum(1, t / 0.03)[:, None]
    tail = np.vstack([np.zeros((int(0.022 * RATE), 2)), tail])
    return tail / np.sqrt((tail ** 2).sum(0))


def convolve(x: np.ndarray, h: np.ndarray) -> np.ndarray:
    n = len(x) + len(h)
    return np.fft.irfft(np.fft.rfft(x, n, axis=0) * np.fft.rfft(h, n, axis=0), n, axis=0)


def render(library: Path, chord: dict[str, list[str]], room: np.ndarray) -> np.ndarray:
    samples = int((CREST + RELEASE) * RATE)
    dry = np.zeros((samples, 2))
    for section, notes in chord.items():
        folder, soft, loud, place, level, joins = SECTIONS[section]
        env = envelope(samples, joins)
        # Louder is brighter: the loud recording takes over from the soft one as the bows dig in.
        dig = np.clip(env, 0, 1) ** 1.5 * 0.75
        for note in notes:
            want = midi(note[0], int(note[-1]))
            x = held(library / folder, soft, want, samples) * np.sqrt(1 - dig)[:, None]
            x += held(library / folder, loud, want, samples) * np.sqrt(dig)[:, None]
            angle = (place + 1) * np.pi / 4
            x *= np.array([np.cos(angle), np.sin(angle)]) * np.sqrt(2)
            dry += x * env[:, None] * level / np.sqrt(len(notes))
    total = np.zeros((int(LENGTH * RATE), 2))
    total[:samples] += dry
    total += convolve(dry, room)[:len(total)] * 0.6
    end = int(0.5 * RATE)
    total[-end:] *= (np.cos(np.linspace(0, np.pi, end)) / 2 + 0.5)[:, None]
    return total


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    library = Path(sys.argv[1])
    OUT.mkdir(parents=True, exist_ok=True)
    room = hall(np.random.default_rng(5))
    for name, chord in CHORDS.items():
        x = render(library, chord, room)
        # Every chord at one loudness around its crest, with room over its highest peak.
        crest = x[int((CREST - 0.15) * RATE):int((CREST + 0.25) * RATE)]
        x *= 0.16 / np.sqrt((crest ** 2).mean())
        peak = np.abs(x).max()
        if peak > 0.95:
            sys.exit(f"{name} peaks at {peak:.2f}: lower the level")
        out = OUT / f"{name}.mp3"
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(RATE), "-ac", "2", "-i", "-",
             "-af", "lowpass=f=9000", "-map_metadata", "-1", "-c:a", "libmp3lame", "-b:a", "112k", str(out)],
            input=x.astype(np.float32).tobytes(), check=True)
        print(f"{out.name}: {out.stat().st_size / 1024:.0f} KB, peak {peak:.2f}")


if __name__ == "__main__":
    main()
