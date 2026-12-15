import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { REPORT_OUTCOMES, type SentReport } from './reportIssue'
import {
  asksReader,
  canChangeChoice,
  inInboxTab,
  inboxCounts,
  inboxReportPath,
  inboxState,
  publishChoices,
  publishDone,
  reportPageLink,
  reportPageName,
  reportPath,
  reportsRowValue,
  resolveInboxTab,
  unreadReplies,
} from './reportReplies'

const REPO = path.resolve(__dirname, '../../..')

const base: SentReport = {
  id: 'r1',
  contentPath: 'questions/exam-pa/pa-an-001.md',
  category: 'wrong answer',
  body: 'Doesn’t make sense',
  reporterName: 'Sam',
  createdAt: '2026-12-14T07:35:00Z',
  inLog: false,
  outcome: null,
  reply: null,
  repliedAt: null,
  askPublish: false,
  publishChoice: null,
  replySeen: false,
}
const replied: SentReport = { ...base, outcome: 'fixed', reply: 'Added the step.', repliedAt: '2026-12-15T00:00:00Z', askPublish: true }

describe('the reader', () => {
  it('is asked only once there is a reply that asks, and not after choosing', () => {
    expect(asksReader(base)).toBe(false)
    expect(asksReader({ ...replied, askPublish: false })).toBe(false)
    expect(asksReader(replied)).toBe(true)
    expect(asksReader({ ...replied, publishChoice: 'private' })).toBe(false)
  })

  it('can change their answer until the report is in git', () => {
    expect(canChangeChoice({ ...replied, publishChoice: 'anon' })).toBe(true)
    expect(canChangeChoice({ ...replied, publishChoice: 'anon', inLog: true })).toBe(false)
  })

  it('is offered their name only when the account has one', () => {
    expect(publishChoices(replied).map((c) => c.value)).toEqual(['named', 'anon', 'private'])
    expect(publishChoices({ reporterName: null }).map((c) => c.value)).toEqual(['anon', 'private'])
    expect(publishDone('private')).toMatch(/private/i)
    expect(publishDone(null)).toBeNull()
  })

  it('counts replies not yet opened on You', () => {
    expect(unreadReplies([base, replied, { ...replied, replySeen: true }])).toBe(1)
    expect(reportsRowValue([base, replied])).toBe('1 reply')
    expect(reportsRowValue([base, { ...replied, replySeen: true }])).toBe('2 sent')
    expect(reportsRowValue([])).toBeNull()
  })
})

describe('the inbox', () => {
  const reports = [
    base,
    replied,
    { ...replied, id: 'r3', publishChoice: 'named' as const },
    { ...replied, id: 'r4', publishChoice: 'private' as const },
  ]

  it('files each report under New, Replied and Published', () => {
    expect(inboxCounts(reports)).toEqual({ new: 1, replied: 3, published: 1, all: 4 })
    expect(inInboxTab({ ...base, inLog: true }, 'published')).toBe(true)
    expect(resolveInboxTab('replied')).toBe('replied')
    expect(resolveInboxTab('junk')).toBe('new')
  })

  it('says where each stands', () => {
    expect(inboxState(base)).toBe('Not replied · not published')
    expect(inboxState(replied)).toBe('Replied · waiting for the reader')
    expect(inboxState({ ...replied, publishChoice: 'anon' })).toBe('Replied · to publish anonymously')
    expect(inboxState({ ...replied, inLog: true })).toBe('Replied · in the public record')
  })
})

describe('addresses and names', () => {
  it('names a question by its exam and id, a page by its name', () => {
    expect(reportPageName('questions/exam-pa/pa-an-001.md')).toBe('Exam PA · pa-an-001')
    expect(reportPageName('Concepts/Ratemaking.md')).toBe('Ratemaking')
  })

  it('links to where the page is read', () => {
    expect(reportPageLink('questions/exam-8/cas8-2019-q7.md')).toBe('/wiki/question/cas8-2019-q7')
    expect(reportPageLink('Concepts/Pure Premium.md')).toBe('/wiki/concept/Pure+Premium')
  })

  it('opens a report on Your reports, and in the inbox', () => {
    expect(reportPath('a b')).toBe('/you/reports?report=a%20b')
    expect(reportPath()).toBe('/you/reports')
    expect(inboxReportPath('r1')).toBe('/you/reports/inbox/r1')
  })
})

describe('the outcomes', () => {
  const values = REPORT_OUTCOMES.map((o) => o.value)

  it('are all allowed by the content_reports outcome constraint', () => {
    const sql = readFileSync(path.join(REPO, 'supabase/migrations/20261218_content_report_replies.sql'), 'utf-8')
    const constraint = sql.match(/CONSTRAINT content_reports_outcome CHECK \(([\s\S]*?)\)\s*\);/)
    expect(constraint).not.toBeNull()
    const allowed = [...constraint![1].matchAll(/'([^']+)'/g)].map((m) => m[1])
    expect([...allowed].sort()).toEqual([...values].sort())
  })

  it('are labelled the same in the reply email', () => {
    const fn = readFileSync(path.join(REPO, 'supabase/functions/report-reply/index.ts'), 'utf-8')
    for (const o of REPORT_OUTCOMES) expect(fn).toContain(`'${o.value}': '${o.label}'`)
  })
})
