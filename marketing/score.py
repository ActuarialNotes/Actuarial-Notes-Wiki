"""The film's score: a small jazz combo, 120 bpm swing, 36 bars (72 s), every sound synthesized here.

Rhodes (FM, rootless voicings), upright bass (plucked string, walking), vibraphone (the melody,
motor tremolo), drums (swing ride, hi-hat on 2 and 4, brushes, fills). ii-V-I in F with tritone
substitutions and altered dominants; the last two parts lift a whole step to G and the end card
lands on G6/9 with the desk bell. The film's moments are scored on the frame, in the chord of the
moment. Usage: python3 score.py out.wav
"""
import sys, wave
import numpy as np

SR = 44100
BEAT = 0.5                    # 120 bpm
BAR = 4 * BEAT
NBARS = 36
TOTAL = NBARS * BAR           # 72 s
SWING = 0.64                  # where the off-beat eighth falls inside a beat
N = int((TOTAL + 4) * SR)
rng = np.random.default_rng(11)
LOG = []
import os
DEBUG = os.environ.get('SCORE_DEBUG')

# ---------- buses: dry stereo and a send to the room ----------
class Bus:
    def __init__(self): self.L = np.zeros(N); self.R = np.zeros(N)
    def add(self, sig, t, gain=1.0, pan=0.0):
        i = int(round(t * SR))
        if i < 0: sig = sig[-i:]; i = 0
        if i >= N: return
        sig = sig[: N - i] * gain
        a = (pan + 1) * np.pi / 4
        self.L[i:i + len(sig)] += sig * np.cos(a) * 1.4142
        self.R[i:i + len(sig)] += sig * np.sin(a) * 1.4142
BUS = {k: Bus() for k in ('rhodes', 'bass', 'vibes', 'drums', 'cues')}
SEND = {'rhodes': .22, 'bass': .05, 'vibes': .34, 'drums': .12, 'cues': .4}

def band(x, lo, hi):
    f = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR)
    f[(fr < lo) | (fr > hi)] = 0
    return np.fft.irfft(f, len(x))
def tilt(x, cutoff):  # gentle one-pole-like low-pass in the frequency domain
    f = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(f / np.sqrt(1 + (fr / cutoff) ** 2), len(x))
def hz(m): return 440 * 2 ** ((m - 69) / 12)

# ---------- time ----------
def swing(beats):
    """Bar-relative beat position with the off-beat eighths swung."""
    b = np.floor(beats); f = beats - b
    return b + (SWING * 2 * f if f <= .5 else SWING + (f - .5) * 2 * (1 - SWING))
def T(bar, beat, human=0.006):
    return bar * BAR + swing(beat) * BEAT + (rng.normal(0, human) if human else 0)

# ---------- harmony ----------
NOTE = {'C': 0, 'Db': 1, 'D': 2, 'Eb': 3, 'E': 4, 'F': 5, 'Gb': 6, 'G': 7, 'Ab': 8, 'A': 9, 'Bb': 10, 'B': 11}
VOICE = {'maj9': [4, 7, 11, 14], 'm9': [3, 7, 10, 14], 'm11': [3, 10, 14, 17], '13': [4, 10, 14, 21],
         '7alt': [4, 10, 13, 20], 'maj7#11': [4, 11, 14, 18], '69': [4, 9, 14, 19], '13sus': [5, 10, 14, 21],
         '13#11': [4, 10, 18, 21]}
KIND = {'maj9': 'maj', 'maj7#11': 'maj', '69': 'maj', 'm9': 'm', 'm11': 'm', '13': 'dom', '13#11': 'dom', '7alt': 'alt', '13sus': 'sus'}
DEG = {'maj': {'1': 0, '3': 4, '5': 7, '7': 11, '9': 14, '11': 18, '13': 21},
       'm':   {'1': 0, '3': 3, '5': 7, '7': 10, '9': 14, '11': 17, '13': 21},
       'dom': {'1': 0, '3': 4, '5': 7, '7': 10, '9': 14, '11': 18, '13': 21},
       'alt': {'1': 0, '3': 4, '5': 8, '7': 10, '9': 15, '11': 13, '13': 20},
       'sus': {'1': 0, '3': 5, '5': 7, '7': 10, '9': 14, '11': 17, '13': 21}}
SCALE = {'maj': [0, 2, 4, 7, 9, 11], 'm': [0, 2, 3, 5, 7, 9, 10], 'dom': [0, 2, 4, 7, 9, 10],
         'alt': [0, 1, 3, 4, 8, 10], 'sus': [0, 2, 5, 7, 9, 10]}
def ch(s):
    for n in sorted(NOTE, key=len, reverse=True):
        if s.startswith(n): return NOTE[n], s[len(n):]
# one entry per bar: a chord, or two chords split at beat 3
CHART = (['Bbmaj7#11', 'Am9', 'Gm9 C7alt'] +                                   # intro
         ['Fmaj9', 'D7alt', 'Gm9', 'C13'] +                                     # the band comes in
         ['Fmaj9', 'Am9 D7alt', 'Gm9', 'C13', 'Am9', 'Abm9 Db13', 'Gm9', 'C7alt',
          'Fmaj9', 'Cm9 F13', 'Bbmaj9', 'Bbm9 Eb13', 'Am9', 'D7alt', 'Gm9 C13', 'Fmaj9 E7alt',
          'Am9', 'D7alt'] +                                                     # the head, then a pivot to G
         ['Gmaj9', 'Bm9 E7alt', 'Am9', 'D13', 'Bm9', 'Bbm9 Eb13', 'Am9 D13', 'Ab13#11'] +   # the lift, in G
         ['G69', 'G69', 'G69'])                                                 # the end card
assert len(CHART) == NBARS
SEG = []  # (start beat absolute, root pc, quality)
for b, cell in enumerate(CHART):
    parts = cell.split()
    for k, p in enumerate(parts):
        r, q = ch(p); SEG.append((b * 4 + k * 2, r, q))
def chord_at(t):
    beat = t / BEAT; cur = SEG[0]
    for s in SEG:
        if s[0] <= beat + 1e-6: cur = s
    return cur

# ---------- instruments ----------
def rhodes(m, dur, vel):
    f = hz(m); n = int((dur + .6) * SR); t = np.arange(n) / SR
    idx = (1.1 + 2.2 * vel) * np.exp(-t / .22) + .25
    body = np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * t))
    tine = .22 * vel * np.sin(2 * np.pi * f * 7.02 * t) * np.exp(-t / .03)
    tau = 1.9 * (440 / f) ** .3
    env = np.minimum(1, t / .002) * np.exp(-t / tau)
    env *= np.where(t < dur, 1, np.exp(-(t - dur) / .09))
    return (body + tine) * env * (.55 + .45 * vel)

def vibes(m, dur, vel):
    f = hz(m); n = int((dur + 2.5) * SR); t = np.arange(n) / SR
    s = (np.sin(2 * np.pi * f * t) * np.exp(-t / 2.2)
         + .3 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t / .35)
         + .08 * np.sin(2 * np.pi * 10 * f * t) * np.exp(-t / .06))
    s *= 1 - .32 * (.5 + .5 * np.sin(2 * np.pi * 5.4 * t))          # the motor
    s *= np.where(t < dur + .25, 1, np.exp(-(t - dur - .25) / .35))   # the damper, a little late
    click = band(rng.standard_normal(150), 2000, 6000) * np.linspace(1, 0, 150) * .3
    s[:150] += click
    return s * np.minimum(1, t / .0015) * vel

def bass(m, dur, vel):
    """An upright: a plucked string (Karplus-Strong) with its body and the finger's thump."""
    f = hz(m); P = int(round(SR / f)); n = int((dur + .25) * SR)
    y = np.zeros(n + P + 2)
    exc = rng.standard_normal(P); k = 9
    exc = np.convolve(exc, np.ones(k) / k, 'same'); exc -= exc.mean()
    y[:P] = exc / (np.abs(exc).max() + 1e-9)
    g = np.exp(-P / (SR * 1.1))
    for s0 in range(P, n, P):
        i = np.arange(s0, min(s0 + P, n))
        y[i] = g * .5 * (y[i - P] + y[i - P - 1])
    y = y[:n]; t = np.arange(n) / SR
    y = .7 * y + .55 * np.sin(2 * np.pi * f * t) * np.exp(-t / .7)
    th = band(rng.standard_normal(int(.02 * SR)), 60, 400) * np.linspace(1, 0, int(.02 * SR)) * .5
    y[:len(th)] += th
    y *= np.where(t < dur, 1, np.exp(-(t - dur) / .04)) * np.minimum(1, t / .003)
    return y * vel

def _metal(n, lo, hi, seed, count=40):
    r = np.random.default_rng(seed); t = np.arange(n) / SR; s = np.zeros(n)
    for _ in range(count):
        s += np.sin(2 * np.pi * r.uniform(lo, hi) * t + r.uniform(0, 6.28)) * r.uniform(.3, 1)
    return s / count
RIDES = []
for v in range(4):
    n = int(1.6 * SR); t = np.arange(n) / SR
    s = (_metal(n, 3000, 9000, v) * (np.exp(-t / .9) * .5 + np.exp(-t / .04))
         + .4 * _metal(n, 520, 1400, 50 + v, 8) * np.exp(-t / .5)
         + .25 * band(rng.standard_normal(n), 5000, 12000) * np.exp(-t / .3))
    RIDES.append(s * np.minimum(1, t / .0008))
def ride(vel): return RIDES[rng.integers(4)] * vel
def chick(vel):
    n = int(.06 * SR); t = np.arange(n) / SR
    return (band(rng.standard_normal(n), 6500, 11000) + .3 * band(rng.standard_normal(n), 3000, 4500)) * np.exp(-t / .018) * vel
def kick(vel):
    n = int(.35 * SR); t = np.arange(n) / SR
    f = 48 + 55 * np.exp(-t / .03)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .16) * vel
def snare(vel, brush=False):
    n = int(.25 * SR); t = np.arange(n) / SR
    nz = band(rng.standard_normal(n), 1800 if brush else 1200, 7000 if brush else 6000)
    body = 0 if brush else .5 * np.sin(2 * np.pi * 185 * t) * np.exp(-t / .035)
    return (nz * np.exp(-t / (.09 if brush else .06)) + body) * vel
def swish(dur, vel):
    n = int(dur * SR); t = np.arange(n) / SR
    return band(rng.standard_normal(n), 2200, 9000) * np.sin(np.pi * t / dur) ** 2 * vel
def crash(vel):
    n = int(3 * SR); t = np.arange(n) / SR
    s = _metal(n, 2500, 10000, 99, 60) * np.exp(-t / 1.4) + .6 * band(rng.standard_normal(n), 3000, 12000) * np.exp(-t / 1.0)
    return s * np.minimum(1, t / .002) * vel
def swell(dur, vel):
    n = int(dur * SR); t = np.arange(n) / SR
    return (band(rng.standard_normal(n), 3000, 11000) * .6 + _metal(n, 3000, 9000, 7, 30)) * (t / dur) ** 3 * vel
def bell(f):
    n = int(4 * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for r, a, d in [(1, 1, 2.0), (2.0, .3, 1.2), (2.76, .35, .8), (5.4, .15, .4), (8.93, .08, .2)]:
        s += a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / d)
    return s * np.minimum(1, t / .002) * .5
def paper():
    n = int(.3 * SR); t = np.arange(n) / SR
    return band(rng.standard_normal(n), 1500, 4500) * np.sin(np.pi * t / .3) ** 2

# ---------- the rhodes: comping ----------
prev_voicing = [57, 60, 64, 67]
def voicing(r, q, top=74, low=50):
    global prev_voicing
    pcs = [(r + i) % 12 for i in VOICE[q]]
    centre = np.mean(prev_voicing); out = []
    for pc in pcs:
        cands = [m for m in range(low, top + 1) if m % 12 == pc]
        out.append(min(cands, key=lambda m: abs(m - centre)))
    out = sorted(set(out)); prev_voicing = out
    return out
def comp(t, dur, vel, ant=False, roll=.012, pan=-.15):
    _, r, q = chord_at(t + (.3 if ant else 0))
    vv = voicing(r, q); LOG.append(('rh', round(t / BAR, 2), q, vv))
    for k, m in enumerate(vv):
        BUS['rhodes'].add(rhodes(m, dur, vel * rng.uniform(.9, 1.05)), t + k * roll * rng.uniform(.5, 1.2), .16, pan + .1 * k)
PATS = [[(0, 1.3, .8), (1.5, .45, .62)],
        [(1.5, .45, .66), (3.5, .45, .72, 1)],
        [(0, .45, .7), (2, .9, .62), (3.5, .45, .64, 1)],
        [(.5, .45, .6), (2.5, 1.1, .7)],
        [(0, .9, .75), (2.5, .45, .6), (3.5, .45, .7, 1)]]

# ---------- the bass: walking ----------
prev_bass = 36
def place(pc, near, lo=28, hi=50):
    cands = [m for m in range(lo, hi + 1) if m % 12 == pc]
    return min(cands, key=lambda m: abs(m - near))
def walk_bar(b, two=False):
    """Four quarter notes (or two halves) toward the next bar's root."""
    global prev_bass
    nb = min(b + 1, NBARS - 1)
    _, nr, _ = chord_at(nb * BAR + .01)
    notes = []
    beats = [0, 2] if two else [0, 1, 2, 3]
    for i, bt in enumerate(beats):
        _, r, q = chord_at(b * BAR + bt * BEAT + .01)
        seg_start = chord_at(b * BAR + bt * BEAT + .01)[0]
        if i == len(beats) - 1:   # approach the next root by a half step or from its fifth
            tgt = place(nr, prev_bass)
            m = tgt + (1 if prev_bass > tgt else -1) if rng.random() < .7 else place((nr + 7) % 12, prev_bass)
        elif abs(seg_start - (b * 4 + bt)) < 1e-6:   # a chord starts here: its root
            m = place(r, prev_bass)
        else:                                          # a chord tone or a step, moving toward the target
            tgt = place(nr, prev_bass)
            d = 1 if tgt >= prev_bass else -1
            sc = [x for x in range(28, 51) if (x - r) % 12 in SCALE[KIND[q]]]
            opts = [x for x in sc if 0 < (x - prev_bass) * d <= 5]
            ct = [x for x in opts if (x - r) % 12 in (VOICE[q][0] % 12, 7, 0)]
            m = (ct or opts or [prev_bass])[0 if d > 0 else -1]
        if m == prev_bass and not (abs(chord_at(b * BAR + bt * BEAT + .01)[0] - (b * 4 + bt)) < 1e-6):
            if i == len(beats) - 1:
                tgt = place(nr, prev_bass); m = tgt - 1 if m == tgt + 1 else tgt + 1
            else:
                m = place((m + (7 if rng.random() < .5 else 5)) % 12, prev_bass + 3)
        notes.append((bt, m)); prev_bass = m; LOG.append(('bass', b, bt, m))
    for i, (bt, m) in enumerate(notes):
        dur = (2 if two else 1) * BEAT * .92
        BUS['bass'].add(bass(m, dur, rng.uniform(.85, 1) * (1.05 if bt in (0, 2) else .95)), T(b, bt, .004), .5)
        if not two and rng.random() < .18 and bt == 3:   # a skip on the and of four
            BUS['bass'].add(bass(m + (2 if rng.random() < .5 else -1), BEAT * .2, .45), T(b, 3.5, .003), .45)

# ---------- the vibes: the melody ----------
# motifs: (beat, length in beats, degree, direction)
MA = [(.5, .45, '3', 0), (1, .45, '5', 1), (1.5, .45, '7', 1), (2, 1.6, '9', 1)]
MB = [(1.5, .45, '9', 0), (2, .45, '7', -1), (2.5, 1.4, '5', -1)]
MC = [(0, .45, '13', 0), (.5, .45, '9', -1), (1, .9, '7', -1), (2.5, .45, '5', -1), (3, .9, '3', -1)]
MD = [(0, 2.4, '9', 0), (3, .45, '7', -1), (3.5, .45, '5', -1)]
ME = [(0, .45, '1', 0), (.5, .45, '3', 1), (1, .45, '5', 1), (1.5, .45, '7', 1), (2, .45, '9', 1), (2.5, .45, '7', -1), (3, .45, '5', -1), (3.5, .45, '3', -1)]
MF = [(0, .9, '11', 0), (1, .45, '9', -1), (1.5, .45, '7', -1), (2, 1.8, '9', 1)]
prev_mel = 72
def play_motif(b, motif, lo, hi, vel=.75):
    """Each note is a chord degree; its octave follows the motif's direction. The start is chosen
    so the whole contour fits the range, as near the last note played as it can be."""
    global prev_mel
    pcs = []
    for bt, ln, dg, d in motif:
        _, r, q = chord_at(b * BAR + bt * BEAT + .01)
        pcs.append((r + DEG[KIND[q]][dg]) % 12)
    best = None
    for start in [m for m in range(lo - 12, hi + 13) if m % 12 == pcs[0]]:
        path = [start]
        for (bt, ln, dg, d), pc in zip(motif[1:], pcs[1:]):
            c = path[-1]
            up, dn = c + ((pc - c) % 12 or 12), c - ((c - pc) % 12 or 12)
            if d > 0: m = dn if up - c > 7 and c - dn <= 2 else up
            elif d < 0: m = up if c - dn > 7 and up - c <= 2 else dn
            else: m = up if up - c <= c - dn else dn
            path.append(m)
        if min(path) < lo or max(path) > hi: continue
        score = abs(start - prev_mel)
        if best is None or score < best[0]: best = (score, path)
    path = best[1] if best else [lo + (pc - lo) % 12 for pc in pcs]
    for k, ((bt, ln, dg, d), m) in enumerate(zip(motif, path)):
        t = T(b, bt, .005)
        prev_mel = m; LOG.append(('vib', b, bt, m))
        acc = 1.0 if k == 0 or ln > 1 else .85
        BUS['vibes'].add(vibes(m, ln * BEAT, vel * acc * rng.uniform(.92, 1.05)), t, .3, .25)

# ---------- the drums ----------
def swing_bar(b, vel=1.0, fill=False, brushes=False):
    d = BUS['drums']
    if brushes:
        for q in range(4):
            d.add(swish(BEAT * .9, .05 * vel), T(b, q, .004), 1, -.2)
            if q % 2: d.add(snare(.22 * vel, True), T(b, q, .004), 1, -.1)
        for q in (1, 3): d.add(chick(.35 * vel), T(b, q, .003), 1, -.45)
        return
    for bt, v in [(0, .8), (1, .95), (1.5, .55), (2, .8), (3, .95), (3.5, .55)]:
        if fill and bt >= 2: continue
        d.add(ride(.24 * v * vel * rng.uniform(.9, 1.08)), T(b, bt, .004), 1, .45)
    for q in (1, 3): d.add(chick(.42 * vel), T(b, q, .003), 1, -.45)
    for q in range(4): d.add(kick(.22 * vel), T(b, q, .004), 1)
    for bt in rng.choice([.5, 1.5, 2.5, 3.5, 2.833, 1.833], 2, replace=False):  # comping ghost notes
        d.add(snare(.12 * vel), T(b, bt, .006), 1, -.1)
    if fill:   # a triplet fill across beats three and four
        for i in range(6):
            d.add(snare((.28 + .06 * i) * vel), b * BAR + (2 + i / 3) * BEAT + rng.normal(0, .004), 1, -.1 + .04 * i)
        d.add(kick(.5 * vel), T(b, 3.667, .002), 1)

# ---------- the arrangement ----------
INTRO, BUILD, HEAD, LIFT, END = range(3), range(3, 7), range(7, 25), range(25, 33), range(33, 36)
for b in INTRO:   # the rhodes alone, chords rolled, a vibes line over the gather
    for k, p in enumerate(CHART[b].split()):
        comp(b * BAR + k * 2 * BEAT + .02, (4 if len(CHART[b].split()) == 1 else 2) * BEAT * .98, .6, roll=.045)
for b, motif in [(1, MB), (2, MC)]:
    play_motif(b, motif, 67, 84, .55)
BUS['drums'].add(swell(1.9, .35), 2 * BAR + .1, 1, .3)

for b in BUILD:   # bass in two, brushes, light comping
    walk_bar(b, two=True)
    swing_bar(b, .9, brushes=True)
    for bt, ln, v, *a in PATS[(b + 1) % len(PATS)]:
        comp(T(b, bt), ln * BEAT, v * .85, bool(a))
BUS['drums'].add(snare(.3), T(6, 3.333, .002), 1); BUS['drums'].add(snare(.38), T(6, 3.667, .002), 1)

HEAD_PLAN = [MA, MB, MC, MD]
for i, b in enumerate(HEAD):
    walk_bar(b)
    swing_bar(b, 1.0, fill=(b in (14, 22, 24)))
    for bt, ln, v, *a in PATS[(b * 3) % len(PATS)]:
        comp(T(b, bt), ln * BEAT, v, bool(a))
    plan = HEAD_PLAN if b < 15 else [MA, MB, MF, MD]
    if b != 24: play_motif(b, plan[i % 4], 64, 84, .72)
    else: play_motif(b, [(0, .45, '3', 0), (.5, .45, '5', 1), (1, .45, '7', 1), (1.5, .45, '9', 1)], 65, 84, .75)
BUS['drums'].add(crash(.32), T(25, 0, 0), 1, .5)

LIFT_PLAN = [ME, MB, MC, MD]
for i, b in enumerate(LIFT):
    walk_bar(b)
    swing_bar(b, 1.08, fill=(b == 32))
    for bt, ln, v, *a in PATS[(b * 3 + 1) % len(PATS)]:
        comp(T(b, bt), ln * BEAT, v * 1.05, bool(a))
    play_motif(b, LIFT_PLAN[i % 4], 70, 89, .8)
    if i % 2 == 1:   # a second vibes voice answers a third below
        _, r, q = chord_at(b * BAR + 3 * BEAT)
        BUS['vibes'].add(vibes(place((r + DEG[KIND[q]]['3']) % 12, 72, 64, 79), BEAT, .45), T(b, 3.5), .3, -.3)
BUS['drums'].add(swell(1.2, .3), 32 * BAR + .8, 1, .3)

# the end: G6/9 on the end card, the bass low, the bell, a vibes run up the chord
e = 33 * BAR
for m in [43, 50, 57, 59, 64, 69]:
    BUS['rhodes'].add(rhodes(m, 4.5, .85), e + rng.uniform(0, .02), .2, -.2 + (m - 43) / 60)
BUS['bass'].add(bass(31, 4.0, 1.0), e, .55)
BUS['drums'].add(crash(.45), e, 1, .4); BUS['drums'].add(kick(.6), e, 1)
for k, m in enumerate([71, 74, 76, 79, 81, 83, 86, 88]):
    BUS['vibes'].add(vibes(m, 2.5 - k * .2, .55 + .03 * k), e + .25 + k * .075, .28, -.3 + k * .08)
BUS['cues'].add(bell(hz(79)), e + .15, .2)

# ---------- the film's moments, in the chord of the moment ----------
PARTS = [(8, 6), (10, 8), (14, 10), (15, 10), (14, 10), (9, 6), (11, 8), (11, 8), (8, 6)]
starts = np.cumsum([0] + [o for _, o in PARTS])
def at(p, src): s, o = PARTS[p]; return starts[p] + src * o / s
def ping(t, deg='9', vel=.5, lo=84, hi=96):
    _, r, q = chord_at(t)
    pc = (r + DEG[KIND[q]][deg]) % 12
    m = min([x for x in range(lo, hi + 1) if x % 12 == pc])
    BUS['cues'].add(vibes(m, .4, vel), t, .2, .15)
for c in [at(0, 2.9)] + [at(i, .1) for i in (1, 2)] + [at(3, .35), at(3, 7.75), at(4, .3), at(4, 7.35), at(4, 9.2), at(6, .1), at(7, .1)]:
    BUS['cues'].add(paper(), c, .05, .2)
ping(at(0, 4.2), '9', .55)                                    # the phone lands
ping(at(3, 4.3), '5', .6)                                     # Check
for src, dg in [(10.0, '3'), (11.3, '5'), (11.7, '9')]: ping(at(3, src), dg, .5)        # levels, the card
for k, dg in enumerate(['3', '5', '9']): ping(at(4, 10 + k * .6), dg, .42)             # the steps tick
for k, dg in enumerate(['1', '3', '5', '7', '9', '13']): ping(at(5, 3.9 + k * .22), dg, .38, 79 + 2 * k, 96)  # the squares

if DEBUG:
    names = ['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B']
    nm = lambda m: names[m % 12] + str(m // 12 - 1)
    for b in range(NBARS):
        mel = ' '.join(f"{x[2]}:{nm(x[3])}" for x in LOG if x[0] == 'vib' and x[1] == b)
        bs = ' '.join(nm(x[3]) for x in LOG if x[0] == 'bass' and x[1] == b)
        print(f"{b:2d} {CHART[b]:12s} | bass {bs:16s} | vib {mel}")
    for k, bus in BUS.items():
        print(k, round(20 * np.log10(np.sqrt((bus.L[:int(TOTAL*SR)] ** 2).mean()) + 1e-12), 1), 'dB')

# ---------- mix ----------
ir_n = int(2.0 * SR); t = np.arange(ir_n) / SR
def ir(seed):
    r = np.random.default_rng(seed); x = r.standard_normal(ir_n) * np.exp(-t / .55)
    x = tilt(x, 4500); x[: int(.02 * SR)] = 0; return x
IRL, IRR = ir(1), ir(2)
def conv(x, h):
    m = len(x) + len(h); size = 1 << (m - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, size) * np.fft.rfft(h, size), size)[: len(x)]
L = np.zeros(N); R = np.zeros(N); SL = np.zeros(N); SR_ = np.zeros(N)
GAIN = {'rhodes': 1.0, 'bass': 1.15, 'vibes': 1.0, 'drums': .9, 'cues': .8}
for k, bus in BUS.items():
    L += bus.L * GAIN[k]; R += bus.R * GAIN[k]
    SL += bus.L * GAIN[k] * SEND[k]; SR_ += bus.R * GAIN[k] * SEND[k]
wl, wr = conv(SL, IRL), conv(SR_, IRR)
norm = np.abs(np.concatenate([L, R])).max() / max(np.abs(np.concatenate([wl, wr])).max(), 1e-9)
L += wl * norm * .35; R += wr * norm * .35
# a slow, gentle compressor on the mix, then a soft limiter
mono = np.sqrt(.5 * (L ** 2 + R ** 2)); win = int(.05 * SR)
env = np.sqrt(np.convolve(mono ** 2, np.ones(win) / win, 'same')) + 1e-9
ref = np.percentile(env[: int(TOTAL * SR)], 90)
gain = np.minimum(1, (env / ref) ** -.35)
L *= gain; R *= gain
out = np.stack([L, R], 1)[: int(TOTAL * SR)]
fl = int(2.5 * SR); out[-fl:] *= (np.linspace(1, 0, fl) ** 1.5)[:, None]
out /= np.abs(out).max()
out = np.tanh(out * 1.2) / np.tanh(1.2) * .89
with wave.open(sys.argv[1] if len(sys.argv) > 1 else 'score.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((out * 32767).astype('<i2').tobytes())
print('ok', len(out) / SR)
