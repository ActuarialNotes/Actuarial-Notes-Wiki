import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  RECORDER_LINE_PAUSE,
  blockStart,
  clipPieces,
  readAlong,
  readAlongTokenAt,
  recorderPieces,
} from './podcastReadAlong'
import { PODCAST_BRIDGES } from './podcast'
import { briefScript, refresherScript } from './podcastScripts'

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
    expect(ra.blocks.slice(1).every(b => b.role === 'body')).toBe(true)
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

describe('readAlongTokenAt', () => {
  const marks: Array<[number, number]> = [[0, 0], [1, 0.5], [2, 1.2]]
  it('is the last token started', () => {
    expect(readAlongTokenAt(marks, -1)).toBeNull()
    expect(readAlongTokenAt(marks, 0)).toBe(0)
    expect(readAlongTokenAt(marks, 0.9)).toBe(1)
    expect(readAlongTokenAt(marks, 9)).toBe(2)
  })
})
