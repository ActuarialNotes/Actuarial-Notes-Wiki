/**
 * The views of one project attempt's page (`docs/pcpa-project.md`): Brief,
 * Work, Report, then Deliver — or Results, once the attempt is submitted.
 * An attempt opens on its brief the first time and on the view it was left on
 * after that (`resolveAttemptView`'s `resume`); there is no overview screen.
 *
 * The switcher in the attempt's top bar lists them from this one definition.
 * The ids keep their first names (`workspace`, `submit`): they ride the URL.
 *
 * Deliberately free of `lib/pcpaAttempt.ts` (a type aside): that module brings
 * the authored briefs with it.
 *
 * Pure and tested.
 */

import { Award, BookOpenText, Code2, FileText, Send, type LucideIcon } from 'lucide-react'
import type { AttemptPhase } from './pcpaAttempt'

/** What a brief asks for (`ProjectKind` in `data/pcpaProjects.ts`), kept here so this module needs no briefs. */
type Kind = 'model' | 'figures'

export type AttemptView = 'brief' | 'workspace' | 'report' | 'submit' | 'results'

const ALL_VIEWS: readonly AttemptView[] = ['brief', 'workspace', 'report', 'submit', 'results']

export const ATTEMPT_VIEW_LABEL: Record<AttemptView, string> = {
  brief: 'Brief',
  workspace: 'Work',
  report: 'Report',
  submit: 'Deliver',
  results: 'Results',
}

export const ATTEMPT_VIEW_ICON: Record<AttemptView, LucideIcon> = {
  brief: BookOpenText,
  workspace: Code2,
  report: FileText,
  submit: Send,
  results: Award,
}

/** Where an attempt lives: `/project/pcpa/<id>`, opened on `view` when given. */
export function attemptRoute(id: string, view?: AttemptView): string {
  return `/project/pcpa/${id}${view ? `?view=${view}` : ''}`
}

/** Where a brief is read on its own, before any attempt at it: `/project/brief/<case id>`. */
export function briefRoute(caseId: string): string {
  return `/project/brief/${caseId}`
}

/**
 * The views the switcher lists, in order: Submit gives way to Results once it
 * is submitted. A figures brief has no report: its note is written at Submit.
 */
export function attemptViews(phase: AttemptPhase, kind: Kind = 'model'): AttemptView[] {
  const last: AttemptView = phase === 'submitted' ? 'results' : 'submit'
  return kind === 'figures' ? ['brief', 'workspace', last] : ['brief', 'workspace', 'report', last]
}

/**
 * The view a `?view=` parameter opens. A missing or unknown one opens the view
 * the attempt was left on (`resume`), the brief when there is none — or, for a
 * submitted attempt, its results, which is what a candidate comes back for.
 * There are no results before submission.
 */
export function resolveAttemptView(requested: string | null, phase: AttemptPhase, kind: Kind = 'model', resume: string | null = null): AttemptView {
  const allowed = (v: AttemptView | undefined): v is AttemptView =>
    v !== undefined && !(v === 'report' && kind === 'figures') && !(v === 'results' && phase !== 'submitted')
  const known = ALL_VIEWS.find(v => v === requested)
  if (allowed(known)) return known
  if (phase === 'submitted') return 'results'
  const left = ALL_VIEWS.find(v => v === resume)
  return allowed(left) ? left : 'brief'
}

const lastViewKey = (attemptId: string) => `pcpa.view.${attemptId}`

/** The view an attempt was left on, in this browser. */
export function loadLastView(attemptId: string): string | null {
  try { return localStorage.getItem(lastViewKey(attemptId)) } catch { return null }
}

export function saveLastView(attemptId: string, view: AttemptView): void {
  try { localStorage.setItem(lastViewKey(attemptId), view) } catch { /* quota */ }
}

/**
 * Which of `attemptViews(phase)` stands for `view`. Submit still opens on a
 * submitted attempt — it says when it went in — but it is listed as Results.
 */
export function attemptViewTab(view: AttemptView, phase: AttemptPhase): AttemptView {
  return view === 'submit' && phase === 'submitted' ? 'results' : view
}
