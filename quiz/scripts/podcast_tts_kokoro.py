#!/usr/bin/env python3
"""Kokoro-82M text-to-speech for the daily podcast's clips (docs/daily-podcast.md).

Run by scripts/podcast-segments.mjs, never by hand: it starts this once, loads
the model once, and sends one JSON request per clip on stdin --

    {"lines": [{"text": "Bayes Theorem.", "voice": "af_heart"}, ...], "out": "/tmp/x.wav", "speed": 1.0}

-- answering each with one JSON line on stdout:

    {"ok": true, "out": ..., "seconds": 71.4, "lines": [[0.0, [0.0, 0.31]], ...]}

or {"ok": false, "error": "..."}. Each line of the script is spoken on its own,
in its own voice (a formula box can be read by a second voice), with a pause
between, so a paragraph ends the way a reader would end it.

`lines` in the reply is when each line starts, and when each of its words
(the line split on whitespace) starts, in seconds from the start of the WAV.
They are exact, not estimated: Kokoro's duration predictor decides how many
frames every phoneme gets before any audio is made, and the model is given
that as a second output (`timed_model`, which adds the output and nothing
else, so the audio is the same). kokoro-onnx turns the frames into phoneme
times; `word_starts` matches the phonemes back to the script's words.

Kokoro is Apache-2.0 (model and voices), run through kokoro-onnx (MIT) on the
CPU; the model files are downloaded by the workflow
(.github/workflows/podcast-segments.yml) and passed in with --model / --voices.
Adding the output needs the `onnx` package, once per run.
"""

import argparse
import json
import os
import re
import sys
import tempfile

import numpy as np
import soundfile as sf

LINE_PAUSE = 0.45   # seconds between the script's lines (blocks)
SENTENCE_PAUSE = 0.12
MAX_CHARS = 380     # keep each call well inside the model's phoneme window
# The tensor in Kokoro v1.0's graph that holds each token's frame count, once
# rounded and clipped: the durations the decoder is driven by.
DURATION_TENSOR = '/encoder/Clip_output_0'


def chunks(line: str):
    """A line cut at sentence ends (then commas) into pieces short enough to speak in one call."""
    if len(line) <= MAX_CHARS:
        return [line]
    out, cur = [], ''
    for sentence in re.split(r'(?<=[.!?;:])\s+', line):
        if len(sentence) > MAX_CHARS:
            parts = re.split(r'(?<=,)\s+', sentence)
        else:
            parts = [sentence]
        for p in parts:
            if cur and len(cur) + 1 + len(p) > MAX_CHARS:
                out.append(cur)
                cur = p
            else:
                cur = f'{cur} {p}'.strip()
    if cur:
        out.append(cur)
    return out


def timed_model(path: str, workdir: str) -> str:
    """The model with its phoneme durations as a second output named `duration`."""
    import onnx

    model = onnx.load(path)
    if any(o.name == 'duration' for o in model.graph.output):
        return path
    model.graph.node.append(onnx.helper.make_node('Identity', [DURATION_TENSOR], ['duration']))
    model.graph.output.append(onnx.helper.make_tensor_value_info('duration', onnx.TensorProto.FLOAT, None))
    out = os.path.join(workdir, 'kokoro-timed.onnx')
    onnx.save(model, out)
    return out


# ── Words from phonemes ─────────────────────────────────────────────────────

_MARKS = set('ˈˌːˑ')
_PUNCT = set(';:,.!?¡¿—…"«»“”()')


def _bare(phonemes: str) -> str:
    """Phonemes as compared: stress, length and punctuation dropped."""
    return ''.join(c for c in phonemes if c not in _MARKS and c not in _PUNCT and not c.isspace())


def _distance(a: str, b: str) -> int:
    if a == b:
        return 0
    prev = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        cur = [i]
        for j, cb in enumerate(b, 1):
            cur.append(min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (ca != cb)))
        prev = cur
    return prev[-1]


def spoken_words(timings):
    """The phoneme stream cut at its spaces: [(bare phonemes, start, end)]."""
    words, cur, start, end = [], '', None, None
    for t in timings:
        if t.phoneme.isspace():
            if cur:
                words.append((cur, start, end))
            cur, start = '', None
            continue
        if t.phoneme in _PUNCT or t.phoneme in _MARKS:
            if cur:
                end = t.start
            continue
        if start is None:
            start = t.start
        cur += t.phoneme
        end = t.end
    if cur:
        words.append((cur, start, end))
    return words


def align(expected, spoken):
    """Match the text's words (each as phonemized alone) to the spoken words.

    espeak sometimes runs two words into one ("of A" → "əvə") or reads one as
    two ("1,000"), so words are matched in groups of up to three on each side,
    by edit distance, in order. Returns, for each text word, the index of the
    spoken word it starts in, and its share of that group (0 for the first).
    """
    n, m = len(expected), len(spoken)
    inf = float('inf')
    cost = [[inf] * (m + 1) for _ in range(n + 1)]
    back = [[None] * (m + 1) for _ in range(n + 1)]
    cost[0][0] = 0.0
    # Words are matched near where they are counted: a band around the diagonal.
    band = 8 + abs(n - m)
    for i in range(n + 1):
        for j in range(max(0, i - band), min(m, i + band) + 1):
            c = cost[i][j]
            if c == inf:
                continue
            for a in range(0, 4):
                for b in range(0, 4):
                    if (a == 0 and b == 0) or i + a > n or j + b > m:
                        continue
                    if a == 0 or b == 0:
                        if a + b > 1:
                            continue
                        # A word spoken as nothing (a dash), or a sound with no word.
                        text = expected[i] if a else spoken[j][0]
                        step = len(text) + 1.0
                    else:
                        e = ''.join(expected[i:i + a])
                        s = ''.join(w[0] for w in spoken[j:j + b])
                        step = _distance(e, s) + 0.5 * (a + b - 2)
                    if c + step < cost[i + a][j + b]:
                        cost[i + a][j + b] = c + step
                        back[i + a][j + b] = (a, b)
    groups = []
    i, j = n, m
    while i or j:
        a, b = back[i][j]
        groups.append((i - a, a, j - b, b))
        i, j = i - a, j - b
    groups.reverse()
    return groups


def word_starts(words, expected, spoken, fallback):
    """Each text word's start, in seconds, read off the spoken words it was matched to."""
    starts = [None] * len(words)
    for i, a, j, b in align(expected, spoken):
        if a == 0:
            continue
        if b == 0:
            at = spoken[j][1] if j < len(spoken) else (spoken[-1][2] if spoken else fallback)
            for k in range(i, i + a):
                starts[k] = at
            continue
        t0, t1 = spoken[j][1], spoken[j + b - 1][2]
        sizes = [max(1, len(expected[k])) for k in range(i, i + a)]
        total = float(sum(sizes))
        done = 0
        for k, size in zip(range(i, i + a), sizes):
            starts[k] = t0 + (t1 - t0) * done / total
            done += size
    return [fallback if s is None else s for s in starts]


# ── Speaking ────────────────────────────────────────────────────────────────

def phonemize_words(words, lang='en-us'):
    """Each word phonemized on its own, as kokoro-onnx phonemizes a text (one espeak call for all)."""
    import phonemizer

    if not words:
        return []
    out = phonemizer.phonemize(words, lang, preserve_punctuation=True, with_stress=True)
    return [_bare(p) for p in out]


def speak(kokoro, lines, speed: float):
    from kokoro_onnx.config import SAMPLE_RATE as rate

    pieces, marks, offset = [], [], 0
    for line in lines:
        text = line['text'].strip()
        if not text:
            continue
        line_start = offset / rate
        starts = []
        for i, chunk in enumerate(chunks(text)):
            if i > 0:
                gap = int(rate * SENTENCE_PAUSE)
                pieces.append(np.zeros(gap, dtype=np.float32))
                offset += gap
            samples, rate, timings = kokoro.create_timed(chunk, voice=line['voice'], speed=speed, lang='en-us')
            at = offset / rate
            words = chunk.split()
            spoken = spoken_words(timings)
            found = word_starts(words, phonemize_words(words), spoken, 0.0)
            starts += [round(at + s, 3) for s in found]
            pieces.append(samples.astype(np.float32))
            offset += len(samples)
        gap = int(rate * LINE_PAUSE)
        pieces.append(np.zeros(gap, dtype=np.float32))
        offset += gap
        marks.append([round(line_start, 3), starts])
    audio = np.concatenate(pieces) if pieces else np.zeros(1, dtype=np.float32)
    return audio, rate, marks


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--model', required=True)
    ap.add_argument('--voices', required=True)
    args = ap.parse_args()
    from kokoro_onnx import Kokoro

    with tempfile.TemporaryDirectory(prefix='kokoro-') as workdir:
        kokoro = Kokoro(timed_model(args.model, workdir), args.voices)
        if not kokoro.has_timings:
            raise SystemExit('The model gives no phoneme durations.')
        print(json.dumps({'ready': True}), flush=True)
        for raw in sys.stdin:
            raw = raw.strip()
            if not raw:
                continue
            try:
                req = json.loads(raw)
                audio, rate, marks = speak(kokoro, req['lines'], float(req.get('speed', 1.0)))
                sf.write(req['out'], audio, rate)
                print(json.dumps({'ok': True, 'out': req['out'], 'seconds': len(audio) / rate, 'lines': marks}), flush=True)
            except Exception as err:  # one bad clip mustn't stop the batch
                print(json.dumps({'ok': False, 'error': str(err)}), flush=True)


if __name__ == '__main__':
    main()
