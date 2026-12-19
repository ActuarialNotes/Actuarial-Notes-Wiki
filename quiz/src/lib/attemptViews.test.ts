import { describe, expect, it } from 'vitest'
import { ATTEMPT_VIEW_ICON, ATTEMPT_VIEW_LABEL, attemptViewTab, attemptViews, resolveAttemptView } from './attemptViews'

describe('attemptViews', () => {
  it('lists the brief, workspace and report, then submission', () => {
    expect(attemptViews('open')).toEqual(['brief', 'workspace', 'report', 'submit'])
    // A closed window still shows Submit — it says why nothing can go in.
    expect(attemptViews('closed')).toEqual(['brief', 'workspace', 'report', 'submit'])
  })

  it('offers the results in place of submission once submitted', () => {
    expect(attemptViews('submitted')).toEqual(['brief', 'workspace', 'report', 'results'])
  })

  it('names and draws every view', () => {
    for (const view of [...attemptViews('open'), ...attemptViews('submitted')]) {
      expect(ATTEMPT_VIEW_LABEL[view]).toBeTruthy()
      expect(ATTEMPT_VIEW_ICON[view]).toBeTruthy()
    }
  })
})

describe('resolveAttemptView', () => {
  it('opens the view asked for', () => {
    expect(resolveAttemptView('workspace', 'open')).toBe('workspace')
    expect(resolveAttemptView('report', 'submitted')).toBe('report')
  })

  it('opens the brief, or the results once submitted, when none is asked for', () => {
    expect(resolveAttemptView(null, 'open')).toBe('brief')
    expect(resolveAttemptView('nonsense', 'closed')).toBe('brief')
    expect(resolveAttemptView('overview', 'open')).toBe('brief')
    expect(resolveAttemptView(null, 'submitted')).toBe('results')
  })

  it('returns to the view the attempt was left on', () => {
    expect(resolveAttemptView(null, 'open', 'model', 'workspace')).toBe('workspace')
    expect(resolveAttemptView('report', 'open', 'model', 'workspace')).toBe('report')
    expect(resolveAttemptView(null, 'open', 'figures', 'report')).toBe('brief')
    expect(resolveAttemptView(null, 'open', 'model', 'results')).toBe('brief')
    expect(resolveAttemptView(null, 'submitted', 'model', 'workspace')).toBe('results')
  })

  it('has no results before submission', () => {
    expect(resolveAttemptView('results', 'open')).toBe('brief')
    expect(resolveAttemptView('results', 'closed')).toBe('brief')
  })
})

describe('a figures brief', () => {
  it('has no report view', () => {
    expect(attemptViews('open', 'figures')).toEqual(['brief', 'workspace', 'submit'])
    expect(attemptViews('submitted', 'figures')).toEqual(['brief', 'workspace', 'results'])
  })

  it('opens the brief in place of a report', () => {
    expect(resolveAttemptView('report', 'open', 'figures')).toBe('brief')
    expect(resolveAttemptView('workspace', 'open', 'figures')).toBe('workspace')
  })
})

describe('attemptViewTab', () => {
  it('lists Submit as Results on a submitted attempt', () => {
    expect(attemptViewTab('submit', 'submitted')).toBe('results')
    expect(attemptViewTab('submit', 'open')).toBe('submit')
    expect(attemptViewTab('brief', 'submitted')).toBe('brief')
  })

  it('lands every view on one the switcher lists', () => {
    for (const phase of ['open', 'closed', 'submitted'] as const) {
      for (const requested of ['brief', 'workspace', 'report', 'submit']) {
        expect(attemptViews(phase)).toContain(attemptViewTab(resolveAttemptView(requested, phase), phase))
      }
    }
  })
})
