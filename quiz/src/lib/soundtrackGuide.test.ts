import { describe, expect, it } from 'vitest'
import { GUIDE_BRIDGES, guideLines, type GuideMoment } from './guideLines'
import { bridgeText, isCurrentClip, scriptHash } from './podcast'
import {
  DAILY,
  DAILY_TOTAL,
  EMPTY_DIARY,
  ENDING_GAP_MS,
  GAP_MS,
  diaryFor,
  lineFor,
  localDay,
  maySpeak,
  momentForCue,
  momentForPath,
  runAfter,
  parseDiary,
  spoke,
} from './soundtrackGuide'
import { pickVoice } from './guideVoice'

const MOMENTS = Object.keys(DAILY) as GuideMoment[]
const T = 10_000_000

describe('the lines', () => {
  it('gives every moment at least one line', () => {
    for (const m of MOMENTS) expect(guideLines(m).length, m).toBeGreaterThan(0)
  })

  it('records each line as a bridge, so the podcast pipeline voices it', () => {
    for (const [id, text] of Object.entries(GUIDE_BRIDGES)) {
      expect(bridgeText(id)).toBe(text)
      expect(isCurrentClip(`bridge/${id}`, scriptHash(text), {})).toBe(true)
      expect(isCurrentClip(`bridge/${id}`, 'stale', {})).toBe(false)
    }
  })

  it('keeps every line short, plain and calm', () => {
    for (const text of Object.values(GUIDE_BRIDGES)) {
      expect(text.split(' ').length).toBeLessThanOrEqual(10)
      expect(text).not.toMatch(/[!—]/)
    }
  })
})

describe('when it speaks', () => {
  it('hears the moments that matter, and never a miss', () => {
    expect(momentForCue('begin', 0)).toBe('begin')
    expect(momentForCue('correct', 5)).toBe('run5')
    expect(momentForCue('correct', 10)).toBe('run10')
    expect(momentForCue('correct', 6)).toBeNull()
    expect(momentForCue('complete', 0)).toBe('finish')
    expect(momentForCue('levelUp', 0)).toBe('level')
    expect(momentForCue('click', 0)).toBeNull()
    expect(momentForPath('/dashboard')).toBe('today')
    expect(momentForPath('/wiki/concept/probability')).toBe('learn')
    expect(momentForPath('/you')).toBeNull()
    expect(momentForPath('/quiz')).toBeNull()
  })

  it('counts a run as the cues tell it', () => {
    let run = 0
    for (let i = 0; i < 4; i++) run = runAfter(run, 'correct', 'play')
    run = runAfter(run, 'fix', 'play')
    expect(run).toBe(5)
    expect(momentForCue('fix', run)).toBe('run5')
    expect(runAfter(run, 'click', 'play')).toBe(5)
    expect(runAfter(run, 'correct', 'reset')).toBe(0)
    expect(runAfter(run, 'begin', 'play')).toBe(0)
  })

  it('waits a minute between lines, twenty seconds before one that ends something', () => {
    const d = spoke(EMPTY_DIARY, 'begin', T)
    expect(maySpeak(d, 'run5', T + GAP_MS - 1)).toBe(false)
    expect(maySpeak(d, 'run5', T + GAP_MS)).toBe(true)
    expect(maySpeak(d, 'finish', T + ENDING_GAP_MS)).toBe(true)
  })

  it('speaks each moment only so often a day, and twelve lines in all', () => {
    let d = EMPTY_DIARY
    d = spoke(d, 'today', T)
    expect(maySpeak(d, 'today', T + 10 * GAP_MS)).toBe(false)
    let full = EMPTY_DIARY
    for (let i = 0; i < DAILY_TOTAL; i++) full = { ...full, total: full.total + 1 }
    expect(maySpeak(full, 'finish', T + 10 * GAP_MS)).toBe(false)
  })

  it('starts the counts again on a new day, and keeps the turns', () => {
    const d = { ...spoke(EMPTY_DIARY, 'today', T), day: '2026-12-19' }
    const next = diaryFor(d, '2026-12-20')
    expect(next.counts).toEqual({})
    expect(next.turns.today).toBe(1)
    expect(diaryFor(d, '2026-12-19')).toBe(d)
  })

  it('takes a moment’s lines in turn', () => {
    let d = EMPTY_DIARY
    const said = new Set<string>()
    for (let i = 0; i < guideLines('begin').length; i++) {
      said.add(lineFor(d, 'begin'))
      d = spoke(d, 'begin', T + i * GAP_MS)
    }
    expect(said.size).toBe(guideLines('begin').length)
  })

  it('reads a stored diary, and anything else as empty', () => {
    const d = spoke({ ...EMPTY_DIARY, day: '2026-12-19' }, 'level', T)
    expect(parseDiary(JSON.stringify(d))).toEqual(d)
    expect(parseDiary('nonsense')).toEqual(EMPTY_DIARY)
    expect(parseDiary(null)).toEqual(EMPTY_DIARY)
  })

  it('writes the local day', () => {
    expect(localDay(new Date(2026, 0, 5, 23, 30))).toBe('2026-01-05')
  })
})

describe('the browser voice', () => {
  const v = (name: string, lang = 'en-US', localService = true) => ({ name, lang, localService }) as SpeechSynthesisVoice
  it('prefers a natural English voice, and never another language', () => {
    expect(pickVoice([v('Fred'), v('Microsoft Aria Online (Natural)', 'en-US', false), v('Thomas', 'fr-FR')])?.name).toContain('Natural')
    expect(pickVoice([v('Thomas', 'fr-FR')])).toBeNull()
  })
})
