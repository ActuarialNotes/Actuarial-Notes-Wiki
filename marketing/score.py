"""The film's score: 120 bpm, 36 bars (72 s), C major pentatonic, the app's desk palette.
Writes music.wav. Event times are the film's (output seconds), derived from the parts' source times."""
import numpy as np, wave, json, sys

SR = 44100
BPM = 120
BEAT = 60 / BPM
BAR = 4 * BEAT
TOTAL = 72.0
N = int(TOTAL * SR) + SR * 3
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)

# parts: (source duration, output duration)
PARTS = [(8, 6), (10, 8), (14, 10), (15, 10), (14, 10), (9, 6), (11, 8), (11, 8), (8, 6)]
starts = np.cumsum([0] + [o for _, o in PARTS])
def at(part, src):  # film time of a part's source time
    s, o = PARTS[part]
    return starts[part] + src * o / s

def midi(n): return 440 * 2 ** ((n - 69) / 12)
C, D, E, G, A = 0, 2, 4, 7, 9
PENTA = [C, D, E, G, A]

def add(sig, t, gain=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N: return
    sig = sig[: N - i]
    l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
    L[i:i + len(sig)] += sig * gain * l * 1.414
    R[i:i + len(sig)] += sig * gain * r * 1.414

def band(noise, lo, hi):
    f = np.fft.rfft(noise); fr = np.fft.rfftfreq(len(noise), 1 / SR)
    f[(fr < lo) | (fr > hi)] = 0
    return np.fft.irfft(f, len(noise))

def bar_note(freq, dur=0.9, hold=0.0):
    """A soft mallet on a wooden bar: fundamental, the octave briefly, the double octave for a few hundredths."""
    n = int((dur + hold + 0.05) * SR); t = np.arange(n) / SR
    att = np.minimum(1, t / 0.003)
    body = np.where(t < hold, 1.0, np.exp(-(t - hold) / (dur * 0.35)))
    s = np.sin(2 * np.pi * freq * t) * body
    s += 0.1 * np.sin(2 * np.pi * 2 * freq * t) * np.exp(-t / (0.2 * dur))
    s += 0.18 * np.sin(2 * np.pi * 4 * freq * t) * np.exp(-t / 0.025)
    m = band(rng.standard_normal(int(0.016 * SR)), 500, 1100) * np.linspace(1, 0, int(0.016 * SR)) * 0.6
    s[: len(m)] += m
    return s * att

def kick():
    n = int(0.4 * SR); t = np.arange(n) / SR
    f = 45 + 70 * np.exp(-t / 0.04)
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) * np.exp(-t / 0.18)
    s[:200] += band(rng.standard_normal(200), 800, 3000) * 0.15
    return np.tanh(1.5 * s)

def hat(open_=False):
    n = int((0.12 if open_ else 0.05) * SR); t = np.arange(n) / SR
    return band(rng.standard_normal(n), 6000, 12000) * np.exp(-t / (0.05 if open_ else 0.012))

def clap():
    n = int(0.25 * SR); t = np.arange(n) / SR
    env = np.exp(-t / 0.07) * (1 + 0.6 * ((t > 0.01) & (t < 0.02)))
    return band(rng.standard_normal(n), 900, 2600) * env

def pad(notes, dur):
    n = int((dur + 1.2) * SR); t = np.arange(n) / SR
    env = np.minimum(1, t / 0.6) * np.where(t < dur, 1, np.exp(-(t - dur) / 0.5))
    s = np.zeros(n)
    for k, nn in enumerate(notes):
        f = midi(nn)
        for det in (-0.12, 0.12):
            ff = f * 2 ** (det / 12 / 10)
            s += np.sin(2 * np.pi * ff * t + k) + 0.12 * np.sin(2 * np.pi * 2 * ff * t)
    return s * env / (len(notes) * 2)

def paper():
    n = int(0.32 * SR); t = np.arange(n) / SR
    env = np.sin(np.pi * np.minimum(1, t / 0.32)) ** 2
    return band(rng.standard_normal(n), 1400, 4200) * env

def pencil():
    n = int(0.03 * SR); t = np.arange(n) / SR
    return band(rng.standard_normal(n), 2500, 7000) * np.exp(-t / 0.006)

def bell(freq):
    n = int(3.5 * SR); t = np.arange(n) / SR
    s = np.zeros(n)
    for r, a, d in [(1, 1, 1.6), (2.0, .35, .9), (2.76, .4, .7), (5.4, .2, .35), (8.93, .1, .18)]:
        s += a * np.sin(2 * np.pi * freq * r * t) * np.exp(-t / d)
    return s * np.minimum(1, t / 0.002) * 0.5

# harmony: four bars, every note from the pentatonic
CHORDS = [  # (bass, pad voicing, chord tones for the line)
    (36, [48, 52, 55, 62], [C, E, G, D]),   # C add9
    (33, [45, 52, 55, 60], [A, C, E, G]),   # Am7
    (38, [50, 55, 57, 60], [D, G, A, C]),   # D sus
    (31, [43, 50, 52, 57], [G, D, E, A]),   # G6 sus
]
NBARS = 36
# sections by bar: intro 0-2, build 3-6, main 7-24, lift 25-32, end 33-35
def section(b):
    return 'intro' if b < 3 else 'build' if b < 7 else 'main' if b < 25 else 'lift' if b < 33 else 'end'

bus_music = []
def line_bar(b, density, octave):
    """A marimba line for one bar, drawn fresh but deterministic."""
    _, _, tones = CHORDS[b % 4]
    r = np.random.default_rng(100 + b)
    notes = []
    for s in range(8):
        if r.random() < density or s == 0:
            pool = tones if s % 2 == 0 else PENTA
            n = 12 * octave + pool[r.integers(len(pool))]
            notes.append((s, n))
    return notes

for b in range(NBARS):
    t0 = b * BAR
    sec = section(b)
    bass, voicing, tones = CHORDS[b % 4]
    if sec == 'end':
        if b == 33:
            add(pad([48, 52, 55, 62, 67], 3 * BAR), t0, 0.22)
            add(bar_note(midi(36), 2.5, 1.0), t0, 0.5)
        continue
    add(pad(voicing, BAR), t0, 0.16 if sec != 'intro' else 0.2)
    # bass
    if sec != 'intro':
        for s, v in [(0, 1), (3, .6), (4, .8), (7, .5)] if sec in ('main', 'lift') else [(0, 1), (4, .7)]:
            add(bar_note(midi(bass + (12 if s == 7 else 0)), 0.5) * 0.9, t0 + s * BEAT / 2, 0.42 * v)
    # drums
    if sec in ('main', 'lift'):
        for q in range(4):
            if q in (0, 2): add(kick(), t0 + q * BEAT, 0.55)
            if q in (1, 3): add(clap(), t0 + q * BEAT, 0.13, 0.1)
        for e in range(8):
            add(hat(e % 4 == 2), t0 + e * BEAT / 2 + (0.012 if e % 2 else 0), 0.07 if e % 2 else 0.1, -0.3)
    elif sec == 'build':
        add(kick(), t0, 0.4)
        for e in range(8):
            add(hat(), t0 + e * BEAT / 2, 0.05, -0.3)
    # line
    dens = {'intro': .25, 'build': .45, 'main': .55, 'lift': .6}[sec]
    for s, n in line_bar(b, dens, 5):
        add(bar_note(midi(n), 0.6), t0 + s * BEAT / 2, 0.26, 0.25)
    if sec == 'lift':
        for s, n in line_bar(b + 50, .3, 6):
            add(bar_note(midi(n), 0.5), t0 + s * BEAT / 2 + BEAT / 4, 0.12, -0.35)

# film events, on the desk
cuts = [at(0, 2.9), at(0, 3.85)] + [at(i, 0.1) for i in (1, 2)] + [at(3, .35), at(3, 7.75), at(4, .3), at(4, 7.35), at(4, 9.2), at(6, .1), at(7, .1)]
for c in cuts: add(paper(), c, 0.09, 0.2)
add(bar_note(midi(74), 1.2, 0.2), at(0, 4.2), 0.3)                       # the phone lands: a held D
add(pencil(), at(3, 4.3), 0.25); add(bar_note(midi(79), 0.8), at(3, 4.3), 0.32)   # Check: pencil, one wooden note
for k, (src, n) in enumerate([(10.0, 76), (11.3, 79), (11.7, 81)]):     # levels up / card collected
    add(bar_note(midi(n), 0.7, 0.1), at(3, src), 0.28)
for k in range(3): add(pencil(), at(4, 10 + k * .6), 0.2); add(bar_note(midi(72 + [0, 2, 4][k]), .5), at(4, 10 + k * .6), 0.2)
add(bar_note(midi(79), 0.9, 0.15), at(4, 11.9), 0.3)
for k in range(6): add(bar_note(midi(72 + [0, 2, 4, 7, 9, 12][k]), .45), at(5, 3.9 + k * .22), 0.2)   # the tally climbs
add(bell(midi(79)), at(8, 0.2), 0.24, 0.0)                                # the desk bell on the end card

# room: a small, darkening reverb
ir_n = int(1.6 * SR); t = np.arange(ir_n) / SR
irl = band(rng.standard_normal(ir_n), 80, 5000) * np.exp(-t / 0.35); irl[: int(0.015 * SR)] = 0
irr = band(rng.standard_normal(ir_n), 80, 5000) * np.exp(-t / 0.35); irr[: int(0.017 * SR)] = 0
def conv(x, ir):
    m = len(x) + len(ir)
    size = 1 << (m - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, size) * np.fft.rfft(ir, size), size)[: len(x)]
wl = conv(L, irl); wr = conv(R, irr)
k = 0.18 / max(np.abs(wl).max(), 1e-9) * np.abs(L).max()
L2 = L + wl * k; R2 = R + wr * k

out = np.stack([L2, R2], 1)[: int(TOTAL * SR)]
fade = np.ones(len(out)); fl = int(2.0 * SR); fade[-fl:] = np.linspace(1, 0, fl) ** 2
out *= fade[:, None]
out = np.tanh(out / np.abs(out).max() * 1.15) / np.tanh(1.15) * 0.89
pcm = (out * 32767).astype('<i2')
with wave.open(sys.argv[1] if len(sys.argv) > 1 else 'music.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('ok', len(out) / SR)
