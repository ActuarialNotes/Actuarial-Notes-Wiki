import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  DEFAULT_SHOW, HANDLE_PATTERN, PILE_MIN, RESERVED_HANDLES, communityAvatar, examShort, handleProblem,
  needsGuidelines, parseOwnProfile, parsePile, parseReader, pathFromProgress, pileLabel, readerLine,
  sittingLabel, sittingOf,
} from './profile'
import { GUIDELINES_VERSION, GUIDELINE_RULES, OTHER_RULE, ruleLabel } from './guidelines'
import { identicon } from './identicon'

const MIGRATION = readFileSync(
  resolve(__dirname, '../../../../supabase/migrations/20261218_community_profiles.sql'),
  'utf8',
)

describe('held to the migration', () => {
  it('uses the same handle pattern', () => {
    expect(MIGRATION).toContain(`'${HANDLE_PATTERN.source}'`)
  })
  it('reserves the same handles', () => {
    for (const h of RESERVED_HANDLES) expect(MIGRATION).toContain(`('${h}')`)
  })
  it('asks for the same guidelines version', () => {
    expect(MIGRATION).toMatch(new RegExp(`community_guidelines_version\\(\\)[\\s\\S]*?SELECT ${GUIDELINES_VERSION}`))
  })
  it('draws a pile from the same count', () => {
    expect(MIGRATION).toContain(`>= ${PILE_MIN}`)
  })
  it('accepts every rule number a report can carry', () => {
    expect(MIGRATION).toContain(`BETWEEN 1 AND ${OTHER_RULE}`)
  })
})

describe('handles', () => {
  it('says what is wrong', () => {
    expect(handleProblem('ab')).toBe('handle-format')
    expect(handleProblem('1abc')).toBe('handle-format')
    expect(handleProblem('has space')).toBe('handle-format')
    expect(handleProblem('Admin')).toBe('handle-blocked')
    expect(handleProblem('  fox_studies ')).toBeNull()
  })
})

describe('fields', () => {
  it('shows only the exam until a reader switches more on', () => {
    expect(Object.entries(DEFAULT_SHOW).filter(([, on]) => on).map(([k]) => k)).toEqual(['exams'])
  })
})

describe('avatars', () => {
  it('keeps an animal and what it wears', () => {
    expect(communityAvatar(JSON.stringify({ type: 'animal', value: 'owl', variant: 'snow', hat: 'beanie' }))).toEqual({
      type: 'animal', value: 'owl', variant: 'snow', hat: 'beanie',
    })
  })
  it('never passes a photo or colour through', () => {
    expect(communityAvatar('https://example.com/me.jpg')).toEqual({ type: 'animal', value: 'fox' })
    expect(communityAvatar(JSON.stringify({ type: 'color', value: '#fff' }))).toEqual({ type: 'animal', value: 'fox' })
    expect(communityAvatar(null)).toEqual({ type: 'animal', value: 'fox' })
  })
})

describe('rows', () => {
  it('reads the reader’s own row', () => {
    const p = parseOwnProfile({
      handle: 'fox', avatar: { type: 'animal', value: 'cat' }, live: true, show_exams: true, show_city: true,
      exam_key: 'CAS-5', sitting: '2027-05', city: 'Toronto', adult_confirmed_at: '2026-12-15', guidelines_version: 1,
      hidden_at: null, hidden_rule: null,
    })
    expect(p).toMatchObject({ handle: 'fox', live: true, adult: true, hidden: false, show: { exams: true, city: true, path: false } })
    expect(needsGuidelines(p)).toBe(false)
    expect(needsGuidelines(null)).toBe(true)
    expect(parseOwnProfile(null)).toBeNull()
  })
  it('reads another reader, dropping what is malformed', () => {
    const r = parseReader({
      handle: 'owl', avatar: { type: 'image', value: 'x' }, path: [{ key: 'P', state: 'done' }, { key: 'FM', state: 'weird' }],
      streak: 4, groups: ['g1', 3], followed: true,
    })
    expect(r?.avatar).toEqual({ type: 'animal', value: 'fox' })
    expect(r?.path).toEqual([{ key: 'P', state: 'done' }])
    expect(r?.groups).toEqual(['g1'])
    expect(r?.followed).toBe(true)
    expect(parseReader({})).toBeNull()
  })
  it('draws no pile under three readers', () => {
    expect(parsePile({ readers: 2, faces: [] })).toBeNull()
    const pile = parsePile({ readers: 7, faces: [{ handle: 'a' }, { handle: 'b' }, { nope: 1 }] })
    expect(pile?.faces.map(f => f.handle)).toEqual(['a', 'b'])
    expect(pileLabel(pile!, 'going')).toBe('7 readers going')
    expect(pileLabel(pile!, 'going', 'a')).toBe('You and 6 readers going')
  })
})

describe('lines', () => {
  it('names a sitting by month', () => {
    expect(sittingOf('2027-05-04')).toBe('2027-05')
    expect(sittingOf(null)).toBeNull()
    expect(sittingLabel('2027-05')).toBe('May 2027')
    expect(sittingLabel('2027-13')).toBeNull()
  })
  it('writes one line of what is shown', () => {
    expect(readerLine({ examKey: 'CAS-5', sitting: '2027-05', city: 'Toronto', streak: 12 })).toBe(
      'Exam 5 · May 2027 · Toronto · 12-day streak',
    )
    expect(readerLine({ examKey: null, sitting: null, city: null, streak: null })).toBe('')
    expect(examShort('MAS-I')).toBe('MAS-I')
  })
  it('puts passed exams before the ones being studied', () => {
    expect(pathFromProgress({ FM: 'in_progress', P: 'completed', 'MAS-I': 'not_started' })).toEqual([
      { key: 'P', state: 'done' },
      { key: 'FM', state: 'studying' },
    ])
  })
})

describe('guidelines', () => {
  it('numbers the rules 1 to 7, then something else', () => {
    expect(GUIDELINE_RULES.map(r => r.n)).toEqual([1, 2, 3, 4, 5, 6, 7])
    expect(OTHER_RULE).toBe(8)
    expect(ruleLabel(2)).toBe('Rule 2, keep exams confidential')
    expect(ruleLabel(8)).toBe('Something else')
  })
  it('match the policy page', () => {
    const policy = readFileSync(resolve(__dirname, '../../../../docs/community-content-policy.md'), 'utf8')
    for (const r of GUIDELINE_RULES) expect(policy).toContain(r.title.replace(/’/g, "'"))
  })
})

describe('identicons', () => {
  it('draws the same name the same way, mirrored', () => {
    const a = identicon('Throwaway_Actuary')
    expect(identicon('throwaway_actuary ')).toEqual(a)
    for (const [x, y] of a.cells) expect(a.cells.some(([x2, y2]) => x2 === 4 - x && y2 === y)).toBe(true)
  })
  it('never uses green or red', () => {
    for (let i = 0; i < 200; i++) {
      const { fg } = identicon(`user${i}`)
      const [r, g, b] = [1, 3, 5].map(k => parseInt(fg.slice(k, k + 2), 16))
      expect(g > r + 40 && g > b + 40).toBe(false)
      expect(r > g + 120 && r > b + 120).toBe(false)
    }
  })
})
