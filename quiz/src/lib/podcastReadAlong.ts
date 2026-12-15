// The daily podcast's read-along (docs/daily-podcast.md, "Read along"): the
// words of the clip playing, drawn the way the Listen view draws a page, with
// the word being spoken marked.
//
// A clip recorded with timings (`PodcastClip.timed`) has a file beside it
// saying when every line and word of its script starts, read off the voice
// model as it spoke (scripts/podcast_tts_kokoro.py), and each word is marked
// at exactly that time.
//
// A clip without them — recorded before the recorder wrote them, or by a
// voice that gives none — has each word's time *estimated* from the clip's
// length and the way the recorder speaks a script: one call per line, a line
// longer than `MAX_CHARS` cut into pieces with a short pause between, and a
// longer pause after every line. The time left once the pauses are taken out
// is shared among the lines, and within a line among its words, by their
// length in characters. Pure and tested.

import { buildListenContent, toSegments, type InlineToken, type ListenBlock } from './listenTokens'
import { briefPieces, examplePieces, refresherPieces, type ScriptPiece } from './podcastScripts'
import { bridgeText, type ClipTimings } from './podcast'
import type { EpisodeEntry } from './podcastPlayback'

/** The recorder's pauses and piece size: scripts/podcast_tts_kokoro.py. */
export const RECORDER_LINE_PAUSE = 0.45
export const RECORDER_PIECE_PAUSE = 0.12
export const RECORDER_MAX_CHARS = 380

export interface ReadAlongBlock extends ListenBlock {
  role: ScriptPiece['role']
}

export interface ReadAlong {
  blocks: ReadAlongBlock[]
  tokens: InlineToken[]
  /** `[tokenIndex, seconds from the clip's start]`, in reading order. */
  marks: Array<[number, number]>
}

/** What a clip reads: a concept's brief or refresher off its page, or a bridge's fixed sentence. */
export function clipPieces(kind: EpisodeEntry['kind'], name: string, markdown: string | null): ScriptPiece[] | null {
  if (kind === 'bridge') {
    const text = bridgeText(name)
    return text ? [{ role: 'body', markdown: text, text }] : null
  }
  if (markdown == null) return null
  if (kind === 'example') return examplePieces(markdown)
  return kind === 'brief' ? briefPieces(name, markdown) : refresherPieces(name, markdown)
}

/** How many calls the recorder speaks a line in (its `chunks`). */
export function recorderPieces(line: string): number {
  if (line.length <= RECORDER_MAX_CHARS) return 1
  let count = 0
  let cur = ''
  for (const sentence of line.split(/(?<=[.!?;:])\s+/)) {
    const parts = sentence.length > RECORDER_MAX_CHARS ? sentence.split(/(?<=,)\s+/) : [sentence]
    for (const p of parts) {
      if (cur && cur.length + 1 + p.length > RECORDER_MAX_CHARS) {
        count++
        cur = p
      } else {
        cur = `${cur} ${p}`.trim()
      }
    }
  }
  return count + (cur ? 1 : 0)
}

/**
 * The pieces as one set of blocks and tokens, each word given its time in a
 * clip `seconds` long: off `timings` when they are the script's (a line for
 * every line, a time for every word), else estimated.
 */
export function readAlong(pieces: ScriptPiece[], seconds: number, timings?: ClipTimings | null): ReadAlong {
  const blocks: ReadAlongBlock[] = []
  const tokens: InlineToken[] = []
  const lines: Array<{ text: string; ranges: Array<{ index: number; start: number }> }> = []
  for (const piece of pieces) {
    const content = buildListenContent(piece.markdown)
    const offset = tokens.length
    const moved = new Map<InlineToken, InlineToken>()
    for (const t of content.tokens) {
      const copy = { ...t, index: t.index + offset }
      moved.set(t, copy)
      tokens.push(copy)
    }
    for (const b of content.blocks) {
      blocks.push({ ...b, tokens: b.tokens.map(t => moved.get(t) ?? t), role: piece.role })
    }
    for (const seg of toSegments(content.blocks)) {
      lines.push({ text: seg.text, ranges: seg.ranges.map(r => ({ index: r.index + offset, start: r.start })) })
    }
  }

  if (timings && timings.lines.length === lines.length) {
    const exact = timedMarks(lines, timings)
    if (exact) return { blocks, tokens, marks: exact }
  }

  const chars = lines.reduce((n, l) => n + l.text.length, 0)
  let pauseAfter = RECORDER_LINE_PAUSE
  let pauseWithin = RECORDER_PIECE_PAUSE
  const pauses = lines.reduce((n, l) => n + pauseAfter + (recorderPieces(l.text) - 1) * pauseWithin, 0)
  let speech = seconds - pauses
  // A clip shorter than its pauses (a fixture, a cut recording): give the
  // words half of it and shrink the pauses into the rest.
  if (speech <= seconds * 0.25 && pauses > 0) {
    const scale = (seconds * 0.5) / pauses
    pauseAfter *= scale
    pauseWithin *= scale
    speech = seconds * 0.5
  }
  const perChar = chars > 0 ? Math.max(0, speech) / chars : 0

  const marks: ReadAlong['marks'] = []
  let at = 0
  for (const line of lines) {
    const duration = line.text.length * perChar + (recorderPieces(line.text) - 1) * pauseWithin
    for (const r of line.ranges) {
      marks.push([r.index, round(at + (line.text.length > 0 ? (r.start / line.text.length) * duration : 0))])
    }
    at += duration + pauseAfter
  }
  return { blocks, tokens, marks }
}

/**
 * Marks read off a clip's timings: a token is marked when the word its text
 * starts in starts. Null when the timings don't fit the lines — a word count
 * that differs means they were made from another script.
 */
function timedMarks(
  lines: Array<{ text: string; ranges: Array<{ index: number; start: number }> }>,
  timings: ClipTimings,
): ReadAlong['marks'] | null {
  const marks: ReadAlong['marks'] = []
  for (let i = 0; i < lines.length; i++) {
    const [lineStart, words] = timings.lines[i]
    const starts = [...lines[i].text.matchAll(/\S+/g)].map(m => m.index)
    if (starts.length !== words.length) return null
    let w = 0
    for (const r of lines[i].ranges) {
      while (w + 1 < starts.length && starts[w + 1] <= r.start) w++
      marks.push([r.index, round(words.length ? words[w] : lineStart)])
    }
  }
  // Reading order, times never going back: a binary search reads them.
  for (let i = 1; i < marks.length; i++) if (marks[i][1] < marks[i - 1][1]) marks[i][1] = marks[i - 1][1]
  return marks
}

function round(t: number): number {
  return Math.round(t * 1000) / 1000
}

/** The token being spoken `time` seconds into the clip: the last mark that has started. */
export function readAlongTokenAt(marks: ReadAlong['marks'], time: number): number | null {
  let lo = 0
  let hi = marks.length - 1
  let found = -1
  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    if (marks[mid][1] <= time) { found = mid; lo = mid + 1 } else hi = mid - 1
  }
  return found < 0 ? null : marks[found][0]
}

/** Where a block starts in the clip: its first spoken word's mark, or null for a block with none. */
export function blockStart(block: ListenBlock, marks: ReadAlong['marks']): number | null {
  const ids = new Set(block.tokens.map(t => t.index))
  const m = marks.find(([i]) => ids.has(i))
  return m ? m[1] : null
}

/**
 * How far through a token the voice is, 0 to 1, `time` seconds into a clip
 * `seconds` long: from its mark to the next token's (or the clip's end).
 * Null for a token with no mark. A formula is one token read over several
 * seconds, so this is what scrolls a formula wider than its box along with
 * the voice.
 */
export function tokenProgress(marks: ReadAlong['marks'], tokenIndex: number, time: number, seconds: number): number | null {
  const at = marks.findIndex(([i]) => i === tokenIndex)
  if (at < 0) return null
  const start = marks[at][1]
  const end = marks.slice(at + 1).find(([, t]) => t > start)?.[1] ?? seconds
  if (end <= start) return 1
  return Math.min(1, Math.max(0, (time - start) / (end - start)))
}

/**
 * Where a formula `overflow` pixels wider than its box is scrolled to when the
 * voice is `progress` of the way through it: still for the first and last
 * tenth, so the start is seen before it moves and the end is held as it ends.
 */
export function formulaScrollLeft(progress: number, overflow: number): number {
  if (overflow <= 0) return 0
  const p = Math.min(1, Math.max(0, (progress - 0.1) / 0.8))
  return Math.round(p * overflow)
}
