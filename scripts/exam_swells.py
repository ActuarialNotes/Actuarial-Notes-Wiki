#!/usr/bin/env python3
"""Render the orchestral swells that play under the exam themes.

Each is one chord, bowed up from almost nothing to a crest and let go. The app plays one under each
theme (`quiz/src/lib/examThemePlayer.ts`; docs/sound-design.md, "The exam themes"). It is made from

- recordings of real strings and a horn: VS Chamber Orchestra, Community Edition (Versilian Studios,
  CC0), https://github.com/sgossner/VSCO-2-CE
- the measured acoustics of a real hall, the Arvedi Auditorium in Cremona (Miotello et al., CC BY 4.0),
  https://doi.org/10.5281/zenodo.20098848. The credit it asks for is in `CREDITS.md` beside the files.

    git clone --depth 1 https://github.com/sgossner/VSCO-2-CE <library>
    unzip arvedi_auditorium_dataset.zip
    python3 scripts/exam_swells.py <library> arvedi_auditorium_dataset/rirs

Needs numpy, and ffmpeg with libmp3lame. Writes `quiz/src/assets/exam-swells/*.mp3`, the same each
time. `CREST` and `LENGTH` are `SWELL_CREST` and `SWELL_SECONDS` in `quiz/src/lib/examThemes.ts`:
change both.
"""

from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path

import numpy as np

RATE = 44100
OUT = Path(__file__).resolve().parent.parent / "quiz/src/assets/exam-swells"

CREST = 2.1      # seconds from the start of the file to the loudest moment
RELEASE = 1.9    # seconds from the crest until the bows leave the strings
LENGTH = 7.5     # the file, with the hall's tail: `SWELL_SECONDS` in examThemes.ts
HALL_LEVEL = 1.5 # the hall against the players

# The hall: two seats in the third row of the Arvedi Auditorium, left and right, and the chairs of a
# quartet on its stage. It rings for 1.4 s, and is let ring for longer.
SEATS = ("A311", "A306")
STANDS = {"violin": "S1", "centre": "S0", "viola": "S3", "cello": "S4"}
SEAT_RT60 = 1.38
HALL_LONGER = 2.4
# Under it, a longer tail. Low edge and high (Hz), level, and how long it rings against the rest.
TAIL_RT60 = 4.6
TAIL_LEVEL = 1.2
TAIL_BANDS = ((180, 700, 0.9, 1.0), (700, 2500, 1.0, 1.0), (2500, 7000, 0.6, 0.6))
LEVEL = 0.12     # the crest above 200 Hz, where a phone plays
BASS = 0.085     # the crest under 200 Hz, the same under every chord

SEMITONES = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}

# Section: folder, soft and loud layer, place (-1 left to 1 right), level, when it joins in (seconds),
# and whose place on the hall's stage it has. Low to high, as a swell is scored.
SECTIONS = {
    "basses": ("Strings/Solo Contrabass/SusVib", "v3", "v3", 0.35, 0.9, 0.25, "cello"),
    "cellos": ("Strings/Cello Section/susvib", "v1", "v3", 0.4, 0.9, 0.0, "cello"),
    "violas": ("Strings/Viola Section/susvib", "v1", "v2", 0.15, 0.8, 0.3, "viola"),
    "horn": ("Brass/F Horn/sus", "v1", "v3", -0.1, 0.5, 0.8, "centre"),
    "violins": ("Strings/Violin Section/susVib", "v1", "v2", -0.4, 0.7, 0.5, "violin"),
    # The front desk. One player heard among many is what tells the ear these are people.
    "leader": ("Strings/Solo Violin/Arco Vib", "p", "f", -0.3, 0.18, 0.7, "violin"),
}

# A chord for each note a theme can land on, in jazz voicings: the root and little else low down, the
# seventh and ninth spread above it. Each holds the note the tune lands on, and none has a note a
# semitone from it: that is why a landing on C has F major under it, where it is the fifth, and not
# C major seven, whose B would rub against it. The basses play the root and the cellos double it an
# octave up, so a phone, which plays nothing under 200 Hz, still hears where the chord stands.
CHORDS = {
    # C major nine. Lands on E or G.
    "c": {"basses": ["C2"], "cellos": ["C3", "B3"], "horn": ["G3"], "violas": ["E4", "G4"], "violins": ["D5", "G5"], "leader": ["G5"]},
    # F major nine. Lands on A or C.
    "f": {"basses": ["F2"], "cellos": ["F3", "A3"], "horn": ["C4"], "violas": ["E4", "G4"], "violins": ["C5", "A5"], "leader": ["A5"]},
    # G six-nine. Lands on D.
    "g": {"basses": ["G2"], "cellos": ["G3", "D4"], "horn": ["E4"], "violas": ["A4", "B4"], "violins": ["D5", "G5"], "leader": ["G5"]},
}


def midi(note: str, octave: int) -> int:
    return 12 * (octave + 1) + SEMITONES[note[0]] + ("#" in note)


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


def takes(folder: Path, layer: str, want: int) -> list[tuple[Path, int]]:
    """Two recordings near a note, as like in pitch as there are: two groups of players, not one twice."""
    found = []
    for path in sorted(folder.glob("*.wav")):
        name = re.search(r"_([A-G]#?)(\d)_(v\d|[pf])(?:_|$)", path.stem)
        if name and name[3] == layer:
            at = midi(name[1], int(name[2]) + (0 if layer in "pf" else 1))
            found.append((abs(at - want), -at, path))
    if len(found) < 2:
        sys.exit(f"No layer {layer} recordings in {folder}")
    return [(path, -at) for _, at, path in sorted(found)[:2]]


def played(path: Path, at: int, want: float, seconds: float, even: float) -> np.ndarray:
    """A recording brought to a note, from the moment the bow catches, at a level near 1.

    `even` is how far it is levelled, 0 to 1. Halfway leaves the players' own swelling and settling.
    """
    off = tuning(decode(path), 440 * 2 ** ((at - 69) / 12))
    x = decode(path, 2 ** ((want - at) / 12) / off)
    size = np.sqrt(smooth((x ** 2).mean(1), 0.4))
    steady = np.median(size[int(1.2 * RATE):int(4 * RATE)])
    begins = int(np.argmax(size > steady * 0.12))
    x, size = x[begins:][:int(seconds * RATE)], size[begins:][:int(seconds * RATE)]
    if len(x) < int(seconds * RATE):
        sys.exit(f"{path.name} is too short")
    return x / (np.maximum(size, steady * 0.15) ** even * steady ** (1 - even))[:, None]


def wander(rng: np.random.Generator, samples: int, per_second: float, depth: float) -> np.ndarray:
    """A slow drift around 1, as no arm keeps one weight on a bow."""
    points = rng.standard_normal(int(samples / RATE * per_second) + 4)
    at = np.arange(samples) / RATE * per_second + 1
    i = at.astype(int)
    u = (1 - np.cos((at - i) * np.pi)) / 2
    return 10 ** ((points[i] * (1 - u) + points[i + 1] * u) * depth / 20)


def envelope(samples: int, joins: float, crest: float, release: float) -> np.ndarray:
    """In quietly, up to the crest, and down in one long breath."""
    t = np.arange(samples) / RATE
    up = np.clip((t - joins) / (crest - joins), 0, 1)
    rise = np.where(t < joins, 0, 0.05 + 0.95 * np.sin(up * np.pi / 2) ** 2.6) * np.clip((t - joins) / 0.15, 0, 1)
    down = np.clip((t - crest) / release, 0, 1)
    return rise * np.cos(down * np.pi / 2) ** 2


def measured(folder: Path, source: str) -> np.ndarray:
    """What the Arvedi Auditorium gives back to two seats from one chair on its stage.

    The sound that comes straight from the chair is left out, since the recording is that. The hall
    is let ring longer than it does, which it can be: it was measured 100 dB down.
    """
    sides = []
    for seat in SEATS:
        raw = subprocess.run(
            ["ffmpeg", "-v", "error", "-i", str(folder / f"rir-{source}-{seat}.wav"),
             "-af", f"pan=mono|c0=c0,highpass=f=150,aresample={RATE}", "-f", "f32le", "-"],
            check=True, capture_output=True).stdout
        x = np.frombuffer(raw, np.float32).astype(float)
        x = x[int(np.abs(x).argmax()):][:int(1.9 * RATE)]
        t = np.arange(len(x)) / RATE
        x = x * 10 ** (3 * t * (1 / SEAT_RT60 - 1 / HALL_LONGER)) * np.clip((t - 0.002) / 0.002, 0, 1)
        sides.append(x * np.clip((1.9 - t) / 0.5, 0, 1))
    n = min(map(len, sides))
    return as_loud(np.stack([x[:n] for x in sides], 1), 200, 5000)


def as_loud(h: np.ndarray, lo: float, hi: float) -> np.ndarray:
    """A hall set by what it does to a held note: given one between `lo` and `hi`, it returns it as
    loud as it went in. (Set by its own energy instead, it returned a low note six times over.)"""
    f = np.fft.rfftfreq(len(h), 1 / RATE)
    gives_back = np.abs(np.fft.rfft(h, axis=0))[(f >= lo) & (f < hi)]
    return h / np.sqrt((gives_back ** 2).mean())


def long_tail(rng: np.random.Generator) -> np.ndarray:
    """What the auditorium is too small for: a long, soft tail that darkens as it dies."""
    n = int(TAIL_RT60 * 1.2 * RATE)
    t = np.arange(n) / RATE
    f = np.fft.rfftfreq(n, 1 / RATE)
    tail = np.zeros((n, 2))
    for lo, hi, level, ring in TAIL_BANDS:
        spectrum = np.fft.rfft(rng.standard_normal((n, 2)), axis=0)
        spectrum[(f < lo) | (f >= hi)] = 0
        band = np.fft.irfft(spectrum, n, axis=0) * 10 ** (-3 * t / (TAIL_RT60 * ring))[:, None]
        tail += level * as_loud(band * np.minimum(1, t / 0.25)[:, None], lo, hi)
    return tail


def halls(folder: Path, rng: np.random.Generator) -> dict[str, np.ndarray]:
    tail = long_tail(rng) * TAIL_LEVEL
    out = {}
    for stand, source in STANDS.items():
        out[stand] = tail.copy()
        near = measured(folder, source)
        out[stand][:len(near)] += near
    return out


def convolve(x: np.ndarray, h: np.ndarray) -> np.ndarray:
    n = len(x) + len(h)
    return np.fft.irfft(np.fft.rfft(x, n, axis=0) * np.fft.rfft(h, n, axis=0), n, axis=0)


def render(library: Path, chord: dict[str, list[str]], rooms: dict[str, np.ndarray], rng: np.random.Generator) -> np.ndarray:
    seconds = CREST + RELEASE + 0.3
    samples = int(seconds * RATE)
    total = np.zeros((int(LENGTH * RATE), 2))
    for section, notes in chord.items():
        folder, soft, loud, place, level, joins, stand = SECTIONS[section]
        dry = np.zeros((samples, 2))
        for note in notes:
            want = midi(note[0], int(note[-1]))
            # Two desks a note, from two recordings, and each its own way: a hair apart in pitch,
            # place, when they start, when they are loudest and when they stop.
            for desk in range(2):
                starts = max(0.0, joins + rng.uniform(-0.07, 0.07))
                env = envelope(samples, starts, CREST + rng.uniform(-0.1, 0.06), RELEASE + rng.uniform(-0.25, 0.2))
                env = env * wander(rng, samples, 1.6, 0.9)
                # Louder is brighter: the loud recording takes over as the bows dig in.
                dig = np.clip(env, 0, 1) ** 1.5 * 0.6
                pitch = want + rng.uniform(-0.05, 0.05)
                here = int(starts * RATE)
                line = np.zeros((samples, 2))
                for layer, share in ((soft, np.sqrt(1 - dig)), (loud, np.sqrt(dig))):
                    path, at = takes(library / folder, layer, want)[desk]
                    x = played(path, at, pitch, seconds, 0.95 if section == "basses" else 0.5)[:samples - here]
                    line[here:] += x * share[here:, None]
                angle = (np.clip(place + rng.uniform(-0.15, 0.15), -1, 1) + 1) * np.pi / 4
                line *= np.array([np.cos(angle), np.sin(angle)]) * np.sqrt(2)
                dry += line * env[:, None] * level / np.sqrt(2 * len(notes))
        total[:samples] += dry
        total += convolve(dry, rooms[stand])[:len(total)] * HALL_LEVEL
    end = int(1.0 * RATE)
    total[-end:] *= (np.cos(np.linspace(0, np.pi, end)) / 2 + 0.5)[:, None]
    return total


def crest(x: np.ndarray, low: bool) -> float:
    """The level around the crest, of what lies under 200 Hz or over it."""
    spectrum = np.fft.rfft(x, axis=0)
    under = np.fft.rfftfreq(len(x), 1 / RATE) < 200
    spectrum[~under if low else under] = 0
    part = np.fft.irfft(spectrum, len(x), axis=0)[int((CREST - 0.15) * RATE):int((CREST + 0.25) * RATE)]
    return float(np.sqrt((part ** 2).mean()))


def main() -> None:
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    library = Path(sys.argv[1])
    OUT.mkdir(parents=True, exist_ok=True)
    rooms = halls(Path(sys.argv[2]), np.random.default_rng(5))
    for name, chord in CHORDS.items():
        rng = np.random.default_rng(11)
        # The bass is set on its own: no two notes of it were recorded alike, and it shouldn't push
        # the others down.
        x = render(library, {k: v for k, v in chord.items() if k != "basses"}, rooms, rng)
        bass = render(library, {"basses": chord["basses"]}, rooms, rng)
        x = x * LEVEL / crest(x, low=False) + bass * BASS / crest(bass, low=True)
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
