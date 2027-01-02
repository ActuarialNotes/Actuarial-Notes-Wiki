// "Report an issue" as data: what a reader can say is wrong, the three steps
// they say it in, and the name the report is credited to.
//
// The modal (components/ReportIssueModal.tsx) is three pages — what kind of
// problem, what's wrong in their own words, then the report as sent and what
// happens to it — because a report is only as good as the one thing a
// reader writes, and a form showing five fields at once buried that under
// questions nobody needed answering.
//
// The category values are a contract with two places that aren't TypeScript:
// the CHECK constraint on `content_reports.severity` (supabase/migrations) and
// the triage hints `scripts/sync_reports.py` writes into the log. A value one
// of them doesn't know is a report that fails to insert, or lands in the log
// with no hint. `reportIssue.test.ts` reads both and fails if they drift.

/** The value stored in `content_reports.severity` — the reader's vocabulary. */
export type ReportCategory =
  | 'wrong answer'
  | 'solution error'
  | 'mistranscribed'
  | 'incorrect'
  | 'missing'
  | 'outdated'
  | 'typo'
  | 'unclear'
  | 'display'
  | 'broken link'
  | 'other'

export interface ReportCategoryOption {
  value: ReportCategory
  label: string
  /** One line saying what the category covers, so two close ones can be told apart. */
  hint: string
  /** The description step's placeholder: the detail that makes this kind of report checkable. */
  prompt: string
  /** Where it is offered. A question has a keyed answer and a published original; a page has neither. */
  on: 'question' | 'page' | 'any'
}

/** In the order they are offered. `other` stays last. */
export const REPORT_CATEGORIES: readonly ReportCategoryOption[] = [
  {
    value: 'wrong answer',
    label: 'Wrong answer',
    hint: "The marked answer isn't right",
    prompt: 'Which answer do you get, and how did you get there?',
    on: 'question',
  },
  {
    value: 'solution error',
    label: 'Mistake in the solution',
    hint: "A step or number in the working doesn't follow",
    prompt: 'Which step goes wrong, and what should it say?',
    on: 'question',
  },
  {
    value: 'mistranscribed',
    label: "Doesn't match the original",
    hint: 'Differs from the published exam or sample',
    prompt: 'What does the published version say instead?',
    on: 'question',
  },
  {
    value: 'incorrect',
    label: 'Incorrect fact or formula',
    hint: 'A definition, formula or number is wrong',
    prompt: "What's wrong, and what should it be? A source helps.",
    on: 'page',
  },
  {
    value: 'missing',
    label: "Something's missing",
    hint: 'A key idea, step or example is left out',
    prompt: 'What did you expect to find here?',
    on: 'page',
  },
  {
    value: 'outdated',
    label: 'Out of date',
    hint: 'No longer matches the current syllabus or source',
    prompt: "What's changed, and where did you see it?",
    on: 'any',
  },
  {
    value: 'typo',
    label: 'Typo',
    hint: 'Spelling, grammar or formatting',
    prompt: 'Which word or line, and what should it say?',
    on: 'any',
  },
  {
    value: 'unclear',
    label: 'Hard to follow',
    hint: 'Confusing or ambiguous wording',
    prompt: 'Which part lost you, and why?',
    on: 'any',
  },
  {
    value: 'display',
    label: 'Display problem',
    hint: "Math, a table or an image doesn't show properly",
    prompt: 'What looks broken, and on which device or browser?',
    on: 'any',
  },
  {
    value: 'broken link',
    label: 'Broken link',
    hint: 'A link goes nowhere, or to the wrong place',
    prompt: 'Which link, and where does it take you?',
    on: 'any',
  },
  {
    value: 'other',
    label: 'Something else',
    hint: "Anything that isn't listed",
    prompt: 'What looks wrong?',
    on: 'any',
  },
]

/** Is this vault path a question, in the bank or a Comprehension Check (as opposed to a concept, resource or exam page)? */
export function isQuestionPath(contentPath: string): boolean {
  return /^(?:comprehension-)?questions\//.test(contentPath.replace(/^\.?\//, ''))
}

/** The categories offered for one piece of content. */
export function reportCategoriesFor(contentPath: string): ReportCategoryOption[] {
  const kind = isQuestionPath(contentPath) ? 'question' : 'page'
  return REPORT_CATEGORIES.filter((c) => c.on === 'any' || c.on === kind)
}

export function reportCategory(value: ReportCategory | null | undefined): ReportCategoryOption | undefined {
  return value ? REPORT_CATEGORIES.find((c) => c.value === value) : undefined
}

/** Mirrors the CHECK constraint on `content_reports.body`. */
export const REPORT_MAX_LENGTH = 4000

/** Mirrors the CHECK constraint on `content_reports.reporter_name`. */
const REPORTER_NAME_MAX_LENGTH = 60

/**
 * The name a report would be credited by if the reader later chooses to publish
 * it with their name (`lib/reportReplies.ts`):
 * the display name they set in Settings, else the name their sign-in provider
 * gave. Never anything derived from the email address — the log is a public
 * repository, and an email's local part is often the most identifying thing an
 * account carries. Null when there is no name to credit.
 */
export function reportCreditName(metadata: Record<string, unknown> | null | undefined): string | null {
  for (const key of ['display_name', 'full_name'] as const) {
    const value = metadata?.[key]
    if (typeof value === 'string' && value.trim()) {
      return value.trim().slice(0, REPORTER_NAME_MAX_LENGTH)
    }
  }
  return null
}

/** The three pages, in order. */
export const REPORT_STEPS = ['category', 'details', 'send'] as const
export type ReportStep = (typeof REPORT_STEPS)[number]

export interface ReportDraft {
  category: ReportCategory | null
  body: string
}

/**
 * Whether a step is complete enough to leave forwards — for the last step,
 * whether the report can be sent. Each step also requires the ones before it,
 * so no path through the modal reaches Send with a hole in the report. Nothing
 * is agreed to here: a report is private when sent, and whether it is published
 * is asked after it has a reply.
 */
export function canContinue(step: ReportStep, draft: ReportDraft): boolean {
  const hasCategory = draft.category !== null
  if (step === 'category') return hasCategory
  const hasBody = draft.body.trim().length > 0
  return hasCategory && hasBody
}

/**
 * A report the reader sent, as the Fact Check panel lists it back to them. Read
 * from `content_reports` (the reader may select their own rows), or built from
 * the draft the moment it is sent, so it shows before any reload.
 */
export interface SentReport {
  id: string
  contentPath: string
  category: ReportCategory | null
  body: string
  /** The name it would be published under; null when the account has none. */
  reporterName: string | null
  /** ISO timestamp. */
  createdAt: string
  /** `scripts/sync_reports.py` has copied it into the page's fact-check log. */
  inLog: boolean
  /** What was done, once replied to. */
  outcome: ReportOutcome | null
  reply: string | null
  /** ISO timestamp of the reply. */
  repliedAt: string | null
  /** The reply asks the reader whether to publish the report. */
  askPublish: boolean
  /** The reader's answer: null until they choose. */
  publishChoice: PublishChoice | null
  /** The reader has opened the reply. */
  replySeen: boolean
}

/** What an admin says was done about a report (`content_reports.outcome`). */
export type ReportOutcome = 'fixed' | 'not a mistake' | 'need detail' | 'looking into it'

/** In the order the reply screen offers them. */
export const REPORT_OUTCOMES: readonly { value: ReportOutcome; label: string }[] = [
  { value: 'fixed', label: 'Fixed' },
  { value: 'not a mistake', label: 'Not a mistake' },
  { value: 'need detail', label: 'Need more detail' },
  { value: 'looking into it', label: 'Looking into it' },
]

export function outcomeLabel(value: string | null | undefined): string | null {
  return REPORT_OUTCOMES.find((o) => o.value === value)?.label ?? null
}

/** The reader's choice (`content_reports.publish_choice`). */
export type PublishChoice = 'named' | 'anon' | 'private'

export type SentReportStatus = { label: string; tone: 'amber' | 'grey' }

/**
 * Where a sent report stands: in the page's public record once the sync has
 * copied it, else what the reply said was done, else waiting for a reply.
 */
export function sentReportStatus(
  report: Pick<SentReport, 'inLog'> & Partial<Pick<SentReport, 'outcome' | 'repliedAt'>>,
): SentReportStatus {
  if (report.inLog) return { label: 'In the record', tone: 'grey' }
  if (report.repliedAt) return { label: outcomeLabel(report.outcome) ?? 'Replied', tone: 'grey' }
  return { label: 'Being reviewed', tone: 'amber' }
}

/** A `content_reports` row, as the panel reads it back. */
export interface ContentReportRow {
  id: string
  content_path: string
  severity: string | null
  body: string
  reporter_name: string | null
  created_at: string
  synced_to_log: boolean
  /** The reply's columns; absent on a database without them (read as none). */
  outcome?: string | null
  reply?: string | null
  replied_at?: string | null
  ask_publish?: boolean | null
  publish_choice?: string | null
  reply_seen_at?: string | null
}

const CHOICES: readonly PublishChoice[] = ['named', 'anon', 'private']

export function sentReportFromRow(row: ContentReportRow): SentReport {
  const outcome = REPORT_OUTCOMES.find((o) => o.value === row.outcome)?.value ?? null
  return {
    id: row.id,
    contentPath: row.content_path,
    category: reportCategory(row.severity as ReportCategory)?.value ?? null,
    body: row.body,
    reporterName: row.reporter_name,
    createdAt: row.created_at,
    inLog: row.synced_to_log,
    outcome,
    reply: row.reply ?? null,
    repliedAt: row.replied_at ?? null,
    askPublish: row.ask_publish === true,
    publishChoice: CHOICES.find((c) => c === row.publish_choice) ?? null,
    replySeen: Boolean(row.reply_seen_at),
  }
}

/** Newest first, a report already listed (by id) not listed twice. */
export function withSentReport(reports: readonly SentReport[], report: SentReport): SentReport[] {
  return [report, ...reports.filter((r) => r.id !== report.id)]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

/**
 * How long a report usually waits for the review that reads it — the estimate
 * the panel prints, not a promise the code keeps. The sweep that syncs and
 * reads reports runs by hand (roadmap D19); seven days is its old weekly
 * cadence, the target it is run to. Change it here if that target changes.
 */
export const REPORT_REVIEW_DAYS = 7

const DAY_MS = 24 * 60 * 60 * 1000

export interface ReportProgress {
  /** Share of the estimate gone by, 0–1; held short of full while waiting. */
  fraction: number
  /** "About 5 days left", "Due today", "Taking longer than usual". */
  label: string
  late: boolean
}

/**
 * Where a report waiting for a reply stands against the estimate. The bar never
 * reads full while the report waits: full would say it is done.
 */
export function reportProgress(createdAt: string, now: Date = new Date()): ReportProgress {
  const sent = Date.parse(createdAt)
  const elapsed = Number.isFinite(sent) ? Math.max(0, now.getTime() - sent) : 0
  const total = REPORT_REVIEW_DAYS * DAY_MS
  const fraction = Math.min(0.95, Math.max(0.04, elapsed / total))
  const daysLeft = Math.ceil((total - elapsed) / DAY_MS)
  if (elapsed >= total) return { fraction, label: 'Taking longer than usual', late: true }
  if (daysLeft <= 1) return { fraction, label: 'Expected within a day', late: false }
  return { fraction, label: `About ${daysLeft} days left`, late: false }
}
