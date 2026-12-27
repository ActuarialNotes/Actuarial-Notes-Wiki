import { describe, expect, it } from 'vitest'
import { STICKERS, STICKER_SECTIONS, type StickerDef } from '@/data/stickers'
import {
  applyStickerProgress,
  emptyStickers,
  mergeStickers,
  parseStickers,
  sameStickers,
  openStickers,
  stickerBook,
  stickerProgressFor,
  timeOfDayCounter,
  unlockedCount,
} from './stickers'

const DAY = '2026-12-06'
const at = (hour: number) => new Date(2026, 11, 6, hour, 15)

describe('the sticker book', () => {
  it('has unique ids, a known section and a target of at least one', () => {
    expect(new Set(STICKERS.map(s => s.id)).size).toBe(STICKERS.length)
    for (const s of STICKERS) {
      expect(STICKER_SECTIONS).toContain(s.section)
      expect(s.target).toBeGreaterThanOrEqual(1)
      expect(s.how).not.toMatch(/[!—]/)
    }
  })

  it('has every sticker drawn by an icon the art knows', async () => {
    const src = await import('node:fs').then(fs => fs.readFileSync(new URL('../components/stickers/Sticker.tsx', import.meta.url), 'utf8'))
    for (const s of STICKERS) expect(src).toContain(` ${s.icon},`)
  })
})

describe('what a moment adds', () => {
  it('reads a finished quiz: the quiz, a perfect score, a Practice Exam, the hour', () => {
    expect(stickerProgressFor('quiz_completed', { mode: 'quiz', question_count: 5, correct_count: 3 }, at(12)))
      .toEqual([{ counter: 'quizzes', amount: 1 }])
    expect(stickerProgressFor('quiz_completed', { mode: 'mock-exam', question_count: 3, correct_count: 3 }, at(23)))
      .toEqual([
        { counter: 'quizzes', amount: 1 },
        { counter: 'perfect', amount: 1 },
        { counter: 'practice_exams', amount: 1 },
        { counter: 'night', amount: 1 },
      ])
    // Two right out of two is too short to be perfect.
    expect(stickerProgressFor('quiz_completed', { mode: 'quiz', question_count: 2, correct_count: 2 }, at(12)))
      .toEqual([{ counter: 'quizzes', amount: 1 }])
  })

  it('tells night from early morning', () => {
    expect(timeOfDayCounter(22)).toBe('night')
    expect(timeOfDayCounter(3)).toBe('night')
    expect(timeOfDayCounter(4)).toBe('early')
    expect(timeOfDayCounter(6)).toBe('early')
    expect(timeOfDayCounter(7)).toBeNull()
  })

  it('reads the rest of the app', () => {
    expect(stickerProgressFor('content_view', { content_type: 'concept' })).toEqual([{ counter: 'pages', amount: 1 }])
    expect(stickerProgressFor('content_view', { content_type: 'pdf' })).toEqual([{ counter: 'pdfs', amount: 1 }])
    expect(stickerProgressFor('content_view', { content_type: 'resource' })).toEqual([])
    expect(stickerProgressFor('streak_extended', { length: 7, longest: 9 })).toEqual([{ counter: 'streak', amount: 7 }])
    expect(stickerProgressFor('craft_combined', { outcome: 'known' })).toEqual([])
    expect(stickerProgressFor('craft_combined', { outcome: 'new' })).toEqual([{ counter: 'connections', amount: 1 }])
    expect(stickerProgressFor('mistake_reviewed', { is_correct: false })).toEqual([])
    expect(stickerProgressFor('page_view', {})).toEqual([])
  })
})

describe('unlocking', () => {
  const ten: StickerDef = { id: 'ten', name: 'Ten', how: 'Ten', section: 'Practice', counter: 'correct', target: 10, icon: 'Check', shape: 'circle', hue: 0 }
  const one: StickerDef = { ...ten, id: 'one', target: 1 }
  const week: StickerDef = { ...ten, id: 'week', counter: 'streak', target: 7 }

  it('adds up a count and unlocks each sticker once, on the day it was reached', () => {
    const first = applyStickerProgress(emptyStickers(), [{ counter: 'correct', amount: 4 }], DAY, [ten, one])
    expect(first.unlocked.map(s => s.id)).toEqual(['one'])
    expect(first.next.counts.correct).toBe(4)
    const second = applyStickerProgress(first.next, [{ counter: 'correct', amount: 6 }], '2026-12-07', [ten, one])
    expect(second.unlocked.map(s => s.id)).toEqual(['ten'])
    expect(second.next.unlocked).toEqual({ one: DAY, ten: '2026-12-07' })
  })

  it('keeps the highest streak rather than adding streaks up', () => {
    const a = applyStickerProgress(emptyStickers(), [{ counter: 'streak', amount: 4 }], DAY, [week])
    const b = applyStickerProgress(a.next, [{ counter: 'streak', amount: 3 }], DAY, [week])
    expect(b.next).toBe(a.next)
    const c = applyStickerProgress(b.next, [{ counter: 'streak', amount: 7 }], DAY, [week])
    expect(c.unlocked.map(s => s.id)).toEqual(['week'])
  })

  it('returns the same record when nothing moves', () => {
    const state = emptyStickers()
    expect(applyStickerProgress(state, [{ counter: 'correct', amount: 0 }], DAY, [ten]).next).toBe(state)
  })

  it('shows how far the reader is, capped at the target', () => {
    const { next } = applyStickerProgress(emptyStickers(), [{ counter: 'correct', amount: 25 }], DAY, [ten])
    const [view] = stickerBook({ ...next, unlocked: {} }, [ten])
    expect(view.count).toBe(10)
    expect(view.ratio).toBe(1)
    expect(unlockedCount(next, [ten, one])).toBe(1)
  })
})

describe('joining two records', () => {
  it('keeps each count at its higher value and each sticker on its earlier day', () => {
    const a = { counts: { correct: 12, pages: 1 }, unlocked: { 'correct-10': '2026-12-05' } }
    const b = { counts: { correct: 4, streak: 9 }, unlocked: { 'correct-10': '2026-12-01', 'streak-7': '2026-12-02' } }
    const merged = mergeStickers(a, b)
    expect(merged.counts).toEqual({ correct: 12, pages: 1, streak: 9 })
    expect(merged.unlocked).toEqual({ 'correct-10': '2026-12-01', 'streak-7': '2026-12-02' })
    expect(sameStickers(merged, mergeStickers(b, a))).toBe(true)
    expect(sameStickers(merged, a)).toBe(false)
  })

  it('reads a stored record, dropping what is malformed', () => {
    expect(parseStickers(null)).toEqual(emptyStickers())
    expect(parseStickers({ counts: { correct: 3, pages: 'x', streak: -1 }, unlocked: { a: '2026-12-06', b: 'soon' } }))
      .toEqual({ counts: { correct: 3 }, unlocked: { a: '2026-12-06' } })
  })
})

describe('openStickers', () => {
  const closed = { games: false, classes: false, tools: false, projects: false }
  const ids = (defs: readonly StickerDef[]) => defs.map(d => d.id)

  it('leaves out a sticker earned in a feature that is closed to the reader', () => {
    const left = STICKERS.filter(s => !openStickers(emptyStickers(), closed).includes(s))
    expect(ids(left)).toEqual(['battle-1', 'craft-10', 'medal-1', 'class-1', 'tool-1', 'project-1'])
    expect(ids(openStickers(emptyStickers(), { ...closed, tools: true }))).toContain('tool-1')
  })

  it('keeps one the reader already holds', () => {
    const state = { counts: {}, unlocked: { 'tool-1': '2026-12-10' } }
    expect(ids(openStickers(state, closed))).toContain('tool-1')
    expect(ids(openStickers(state, closed))).not.toContain('project-1')
  })
})
