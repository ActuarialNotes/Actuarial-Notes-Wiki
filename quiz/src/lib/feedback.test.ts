import { describe, expect, it } from 'vitest'
import {
  feedbackKindLabel,
  feedbackMailto,
  feedbackPage,
  feedbackRow,
  newestFirst,
  replyAddress,
  sentFeedbackFromRow,
  sentFeedbackStatus,
} from './feedback'

describe('feedbackPage', () => {
  it('keeps the path and drops the query and hash', () => {
    expect(feedbackPage('/search?q=my+typed+words')).toBe('/search')
    expect(feedbackPage('/wiki/concept/loss-ratio#formula')).toBe('/wiki/concept/loss-ratio')
    expect(feedbackPage('')).toBe('/')
  })
})

describe('replyAddress', () => {
  it('accepts an address and refuses anything else', () => {
    expect(replyAddress('  a@b.co ')).toBe('a@b.co')
    expect(replyAddress('not an address')).toBeNull()
    expect(replyAddress('')).toBeNull()
  })
})

describe('feedbackRow', () => {
  const draft = { kind: 'idea' as const, body: '  More Exam 7 questions  ', page: '/', email: 'v@x.com' }

  it('trims the message and sends nothing for an empty one', () => {
    expect(feedbackRow(draft, null)?.body).toBe('More Exam 7 questions')
    expect(feedbackRow({ ...draft, body: '   ' }, null)).toBeNull()
  })

  it('keeps a visitor’s reply address and never an account’s', () => {
    expect(feedbackRow(draft, null)?.reply_to).toBe('v@x.com')
    expect(feedbackRow(draft, 'u1')?.reply_to).toBeNull()
    expect(feedbackRow(draft, 'u1')?.user_id).toBe('u1')
  })

  it('cuts a long message to the limit', () => {
    expect(feedbackRow({ ...draft, body: 'x'.repeat(5000) }, null)?.body).toHaveLength(4000)
  })
})

describe('feedbackMailto', () => {
  it('carries the kind, the words and the page', () => {
    const url = feedbackMailto({ kind: 'problem', body: 'Broken', page: '/practice/quiz', email: '' })
    expect(url.startsWith('mailto:')).toBe(true)
    expect(decodeURIComponent(url)).toContain('A problem')
    expect(decodeURIComponent(url)).toContain('Page: /practice/quiz')
  })
})

describe('sentFeedbackFromRow', () => {
  const row = { id: 'f1', kind: 'idea', body: 'Dark mode for PDFs', page: '/wiki', created_at: '2026-12-01T10:00:00Z', handled: null }

  it('reads a row back', () => {
    expect(sentFeedbackFromRow(row)).toEqual({
      id: 'f1', kind: 'idea', body: 'Dark mode for PDFs', page: '/wiki', createdAt: '2026-12-01T10:00:00Z', handled: false,
    })
  })

  it('drops a kind it cannot name', () => {
    expect(sentFeedbackFromRow({ ...row, kind: 'rant' })).toBeNull()
  })
})

describe('feedback labels', () => {
  it('names the kind and where it stands', () => {
    expect(feedbackKindLabel('problem')).toBe('A problem')
    expect(sentFeedbackStatus({ handled: false })).toBe('Sent')
    expect(sentFeedbackStatus({ handled: true })).toBe('Read')
  })
})

describe('newestFirst', () => {
  it('interleaves reports and feedback by date', () => {
    const list = newestFirst(
      [{ id: 'r1', createdAt: '2026-09-28T00:00:00Z' }, { id: 'r2', createdAt: '2026-12-14T00:00:00Z' }],
      [{ id: 'f1', createdAt: '2026-10-01T00:00:00Z' }],
    )
    expect(list.map(e => `${e.type}:${e.item.id}`)).toEqual(['report:r2', 'feedback:f1', 'report:r1'])
  })
})
