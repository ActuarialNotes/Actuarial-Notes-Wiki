import { describe, expect, it } from 'vitest'
import { ATTEMPT_VIEW_ICON, attemptRoute, attemptViewLabel, attemptViewTab, attemptViews, resolveAttemptView, viewParam } from './attemptViews'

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
      expect(attemptViewLabel(view)).toBeTruthy()
      expect(ATTEMPT_VIEW_ICON[view]).toBeTruthy()
    }
  })
})

describe('resolveAttemptView', () => {
  it('opens the view asked for', () => {
    expect(resolveAttemptView('workspace', 'open')).toBe('workspace')
    expect(resolveAttemptView('report', 'submitted')).toBe('report')
  })

  it('opens the overview, or the results once submitted, when none is asked for', () => {
    expect(resolveAttemptView(null, 'open')).toBe('overview')
    expect(resolveAttemptView('nonsense', 'closed')).toBe('overview')
    expect(resolveAttemptView(null, 'submitted')).toBe('results')
  })

  it('has no results before submission, and no overview after it', () => {
    expect(resolveAttemptView('results', 'open')).toBe('overview')
    expect(resolveAttemptView('results', 'closed')).toBe('overview')
    expect(resolveAttemptView('overview', 'submitted')).toBe('results')
    expect(resolveAttemptView('overview', 'open')).toBe('overview')
  })
})

describe('a figures brief', () => {
  it('has a Community Project\'s views, with no team', () => {
    const names = (phase: 'open' | 'submitted') => attemptViews(phase, 'figures').map(v => attemptViewLabel(v, 'figures'))
    expect(names('open')).toEqual(['Brief', 'Tasks', 'Data', 'Code', 'Deliver'])
    expect(names('submitted')).toEqual(['Brief', 'Tasks', 'Data', 'Code', 'Results'])
  })

  it('opens on the brief, and on the results once delivered', () => {
    expect(resolveAttemptView(null, 'open', 'figures')).toBe('brief')
    expect(resolveAttemptView(null, 'submitted', 'figures')).toBe('results')
  })

  it('lands old links on what replaced them', () => {
    for (const old of ['overview', 'report', 'results']) expect(resolveAttemptView(old, 'open', 'figures')).toBe('brief')
    expect(resolveAttemptView('submit', 'open', 'figures')).toBe('submit')
    expect(resolveAttemptView('submit', 'submitted', 'figures')).toBe('results')
  })

  it('opens every listed view at the address it is given', () => {
    for (const phase of ['open', 'submitted'] as const) {
      for (const view of attemptViews(phase, 'figures')) expect(resolveAttemptView(viewParam(view, 'figures'), phase, 'figures')).toBe(view)
    }
    expect(attemptRoute('a', 'submit', 'figures')).toBe('/project/pcpa/a?view=deliver')
    expect(attemptRoute('a', 'submit')).toBe('/project/pcpa/a?view=submit')
  })

  it('keeps its views to itself: PCPA has no Tasks or Data', () => {
    expect(resolveAttemptView('tasks', 'open')).toBe('overview')
    expect(resolveAttemptView('data', 'submitted')).toBe('results')
  })
})

describe('attemptViewTab', () => {
  it('lists Submit as Results on a submitted attempt', () => {
    expect(attemptViewTab('submit', 'submitted')).toBe('results')
    expect(attemptViewTab('submit', 'open')).toBe('submit')
    expect(attemptViewTab('brief', 'submitted')).toBe('brief')
  })

  it('lands every view but the overview on one the switcher lists', () => {
    for (const phase of ['open', 'closed', 'submitted'] as const) {
      for (const requested of ['brief', 'workspace', 'report', 'submit']) {
        expect(attemptViews(phase)).toContain(attemptViewTab(resolveAttemptView(requested, phase), phase))
      }
    }
  })
})
