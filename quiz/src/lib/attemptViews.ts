/**
 * The views of one project attempt's page (`docs/pcpa-project.md`).
 *
 * A **figures** brief (Exams P, FM and MAS-I) has a Community Project's views,
 * in its order: Brief, Tasks, Data, Code, then Deliver, or Results once it is
 * delivered. It opens on the brief. Code and Deliver are the `workspace` and
 * `submit` views under their own names and addresses (`?view=code`).
 *
 * A **model** brief (PCPA) keeps the CAS's own steps: Brief, Workspace, Report,
 * then Submit, or Results. Still open, it is entered through its **overview**
 * (`lib/attemptOverview.ts`), which is a view of the page and not one of the
 * four the switcher lists.
 *
 * The switcher in the attempt's top bar lists them, and the overview's rows
 * lead into them, from this one definition.
 *
 * Deliberately free of `lib/pcpaAttempt.ts` (a type aside): that module brings
 * the authored briefs with it.
 *
 * Pure and tested.
 */

import { Award, ClipboardList, Code2, Database, FileText, ListChecks, Send, type LucideIcon } from 'lucide-react'
import type { AttemptPhase } from './pcpaAttempt'

/** What a brief asks for (`ProjectKind` in `data/pcpaProjects.ts`), kept here so this module needs no briefs. */
type Kind = 'model' | 'figures'

export type AttemptView = 'overview' | 'brief' | 'tasks' | 'data' | 'workspace' | 'report' | 'submit' | 'results'

const ALL_VIEWS: readonly AttemptView[] = ['overview', 'brief', 'tasks', 'data', 'workspace', 'report', 'submit', 'results']

const LABEL: Record<AttemptView, string> = {
  overview: 'Overview',
  brief: 'Brief',
  tasks: 'Tasks',
  data: 'Data',
  workspace: 'Workspace',
  report: 'Report',
  submit: 'Submit',
  results: 'Results',
}

/** A figures brief's own names for two of the views. */
const FIGURES_LABEL: Partial<Record<AttemptView, string>> = { workspace: 'Code', submit: 'Deliver' }

/** What a view is called on this kind of brief. */
export function attemptViewLabel(view: AttemptView, kind: Kind = 'model'): string {
  return (kind === 'figures' && FIGURES_LABEL[view]) || LABEL[view]
}

/** A view as `?view=` spells it: a figures brief's Code and Deliver under their own names. */
export function viewParam(view: AttemptView, kind: Kind = 'model'): string {
  return kind === 'figures' && FIGURES_LABEL[view] ? FIGURES_LABEL[view]!.toLowerCase() : view
}

export const ATTEMPT_VIEW_ICON: Record<AttemptView, LucideIcon> = {
  overview: ListChecks,
  brief: ClipboardList,
  tasks: ListChecks,
  data: Database,
  workspace: Code2,
  report: FileText,
  submit: Send,
  results: Award,
}

/** Where an attempt lives: `/project/pcpa/<id>`, opened on `view` when given. */
export function attemptRoute(id: string, view?: AttemptView, kind: Kind = 'model'): string {
  return `/project/pcpa/${id}${view ? `?view=${viewParam(view, kind)}` : ''}`
}

/** Where a brief is read on its own, before any attempt at it: `/project/brief/<case id>`. */
export function briefRoute(caseId: string): string {
  return `/project/brief/${caseId}`
}

/**
 * The views the switcher lists, in order: Submit gives way to Results once it
 * is submitted. A figures brief has no report: its note is written at Deliver.
 */
export function attemptViews(phase: AttemptPhase, kind: Kind = 'model'): AttemptView[] {
  const last: AttemptView = phase === 'submitted' ? 'results' : 'submit'
  return kind === 'figures' ? ['brief', 'tasks', 'data', 'workspace', last] : ['brief', 'workspace', 'report', last]
}

/**
 * The view a `?view=` parameter opens. A missing or unknown one opens the
 * overview — or, for a submitted attempt, its results, which is what a
 * candidate comes back for. There are no results before submission, and no
 * overview after it: the overview is about what is left to do.
 *
 * A figures brief has no overview: it opens on the brief, and an old link to
 * the overview or the report does too. Delivered, its answers are read in the
 * results, so Deliver leads there.
 */
export function resolveAttemptView(requested: string | null, phase: AttemptPhase, kind: Kind = 'model'): AttemptView {
  if (kind === 'figures') {
    const listed = attemptViews(phase, kind)
    const asked = requested === 'code' ? 'workspace' : requested === 'deliver' ? 'submit' : requested
    return listed.find(v => v === asked) ?? (phase === 'submitted' ? 'results' : 'brief')
  }
  const known = ALL_VIEWS.find(v => v === requested)
  const fallback: AttemptView = phase === 'submitted' ? 'results' : 'overview'
  if (!known) return fallback
  if (known === 'tasks' || known === 'data') return fallback
  if (known === 'results' && phase !== 'submitted') return fallback
  if (known === 'overview' && phase === 'submitted') return fallback
  return known
}

/**
 * Which of `attemptViews(phase)` stands for `view`. Submit still opens on a
 * submitted attempt — it says when it went in — but it is listed as Results.
 */
export function attemptViewTab(view: AttemptView, phase: AttemptPhase): AttemptView {
  return view === 'submit' && phase === 'submitted' ? 'results' : view
}
