import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  RECORDER_LINE_PAUSE,
  formulaScrollLeft,
  tokenProgress,
  blockStart,
  clipPieces,
  readAlong,
  readAlongTokenAt,
  recorderPieces,
} from './podcastReadAlong'
import { PODCAST_BRIDGES, type ClipTimings } from './podcast'
import { briefScript, refresherScript, scriptLines } from './podcastScripts'

const PAGE = `A **Widget** is a thing that does $x + y$ work.

> $$W = x + y$$

- $x$ is the first part.
- $y$ is the second part.
`

describe('clipPieces', () => {
  it('reads a bridge as its fixed sentence', () => {
    const pieces = clipPieces('bridge', 'intro', null)!
    expect(pieces.map(p => p.text).join('\n')).toBe(PODCAST_BRIDGES.intro)
  })

  it('needs a page for a concept', () => {
    expect(clipPieces('brief', 'Widget', null)).toBeNull()
  })

  it('gives the same lines the clip was recorded from', () => {
    expect(clipPieces('brief', 'Widget', PAGE)!.map(p => p.text).join('\n')).toBe(briefScript('Widget', PAGE))
    expect(clipPieces('refresher', 'Widget', PAGE)!.map(p => p.text).join('\n')).toBe(refresherScript('Widget', PAGE))
  })

  it('gives the same lines for every concept page in the vault', () => {
    const dir = resolve(__dirname, '../../../Concepts')
    for (const name of ['Bayes Theorem', 'Pure Premium', 'Loss Ratio', 'Probability']) {
      const md = readFileSync(resolve(dir, `${name}.md`), 'utf8')
      const pieces = clipPieces('brief', name, md)
      expect(pieces?.map(p => p.text).join('\n') ?? null).toBe(briefScript(name, md))
    }
  })
})

describe('recorderPieces', () => {
  it('speaks a short line in one call', () => {
    expect(recorderPieces('One short line.')).toBe(1)
  })

  it('cuts a long line at sentence ends', () => {
    const sentence = `${'word '.repeat(50).trim()}.`
    expect(recorderPieces(`${sentence} ${sentence} ${sentence}`)).toBe(3)
  })
})

describe('readAlong', () => {
  const pieces = clipPieces('brief', 'Widget', PAGE)!
  const seconds = 20
  const ra = readAlong(pieces, seconds)

  it('numbers the tokens once, in reading order', () => {
    expect(ra.tokens.map(t => t.index)).toEqual(ra.tokens.map((_, i) => i))
    const inBlocks = ra.blocks.flatMap(b => b.tokens.map(t => t.index))
    expect(inBlocks).toEqual(ra.tokens.map(t => t.index))
  })

  it('draws the name as the title', () => {
    expect(ra.blocks[0].role).toBe('title')
    expect(ra.blocks.slice(1).map(b => b.role)).toEqual(['body', 'formula', 'body', 'body'])
  })

  it('times every spoken token, rising, inside the clip', () => {
    expect(ra.marks.length).toBeGreaterThan(5)
    expect(ra.marks[0][1]).toBe(0)
    for (let i = 1; i < ra.marks.length; i++) expect(ra.marks[i][1]).toBeGreaterThanOrEqual(ra.marks[i - 1][1])
    expect(ra.marks[ra.marks.length - 1][1]).toBeLessThan(seconds - RECORDER_LINE_PAUSE)
  })

  it('starts each line after the pause that ends the one before', () => {
    const second = ra.blocks[1]
    const title = ra.blocks[0]
    const titleEnd = ra.marks.filter(([i]) => title.tokens.some(t => t.index === i)).at(-1)![1]
    expect(blockStart(second, ra.marks)! - titleEnd).toBeGreaterThan(RECORDER_LINE_PAUSE)
  })

  it('still fits a clip shorter than its pauses', () => {
    const short = readAlong(pieces, 1)
    expect(short.marks.at(-1)![1]).toBeLessThan(1)
  })
})

describe('readAlong with the recorder\'s timings', () => {
  const pieces = clipPieces('brief', 'Widget', PAGE)!
  const lines = scriptLines(pieces)
  // A made-up recording: line i starts at 10·i s, word j of it at 10·i + j s.
  const timings: ClipTimings = {
    v: 1,
    lines: lines.map((l, i) => [10 * i, l.text.split(/\s+/).filter(Boolean).map((_, j) => 10 * i + j)]),
  }
  const ra = readAlong(pieces, 60, timings)

  it('marks every token when the word it starts in starts', () => {
    const titleTokens = ra.blocks[0].tokens.map(t => t.index)
    expect(ra.marks.filter(([i]) => titleTokens.includes(i)).map(([, t]) => t)).toEqual([0])
    const definition = ra.blocks[1]
    const start = blockStart(definition, ra.marks)
    expect(start).toBe(10)
    const times = ra.marks.filter(([i]) => definition.tokens.some(t => t.index === i)).map(([, t]) => t)
    // "A Widget is a thing that does x plus y work.": the math token is the
    // three words "x plus y" and starts at the first; "work." is word 10.
    expect(times).toEqual([10, 11, 12, 13, 14, 15, 16, 17, 20])
  })

  it('falls back to the estimate when the timings are another script\'s', () => {
    const wrong: ClipTimings = { v: 1, lines: timings.lines.map(([s, w]) => [s, w.slice(1)]) }
    expect(readAlong(pieces, 60, wrong).marks).toEqual(readAlong(pieces, 60).marks)
    const short: ClipTimings = { v: 1, lines: timings.lines.slice(1) }
    expect(readAlong(pieces, 60, short).marks).toEqual(readAlong(pieces, 60).marks)
  })
})

describe('scriptLines', () => {
  it('is the script, line for line, with the formula box marked', () => {
    const lines = scriptLines(clipPieces('brief', 'Widget', PAGE)!)
    expect(lines.map(l => l.text).join('\n')).toBe(briefScript('Widget', PAGE))
    expect(lines.filter(l => l.formula).map(l => l.text)).toHaveLength(1)
    expect(lines.find(l => l.formula)!.text).toMatch(/^W equals/)
  })
})

describe('readAlongTokenAt', () => {
  const marks: Array<[number, number]> = [[0, 0], [1, 0.5], [2, 1.2]]
  it('is the last token started', () => {
    expect(readAlongTokenAt(marks, -1)).toBeNull()
    expect(readAlongTokenAt(marks, 0)).toBe(0)
    expect(readAlongTokenAt(marks, 0.9)).toBe(1)
    expect(readAlongTokenAt(marks, 9)).toBe(2)
  })
})

describe('a formula scrolled with the voice', () => {
  const marks: Array<[number, number]> = [[0, 0], [1, 2], [2, 6]]
  it('is the share of the token read so far', () => {
    expect(tokenProgress(marks, 1, 4, 10)).toBe(0.5)
    expect(tokenProgress(marks, 1, 1, 10)).toBe(0)
    expect(tokenProgress(marks, 2, 10, 10)).toBe(1)
    expect(tokenProgress(marks, 2, 8, 10)).toBe(0.5)
    expect(tokenProgress(marks, 9, 1, 10)).toBeNull()
  })
  it('holds the start and the end still', () => {
    expect(formulaScrollLeft(0.05, 200)).toBe(0)
    expect(formulaScrollLeft(0.5, 200)).toBe(100)
    expect(formulaScrollLeft(0.95, 200)).toBe(200)
    expect(formulaScrollLeft(0.5, 0)).toBe(0)
  })
})
