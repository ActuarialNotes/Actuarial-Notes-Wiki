// The team's edits (docs/team-projects.md, Phase 2): one popup per record a
// team changes from the app. Each offers only what the viewer's role may do
// (lib/teamProjects.ts mirrors the database's rules) and saves one row through
// `teamWrites`; a refusal from the database is shown as it comes back.
//
// None of them takes a file. A deliverable is a link, and a data source is the
// dates it was requested, arrived and was deleted: the data itself never
// passes through Apply.

import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { inkChip } from '@/components/ui/ink'
import { CARD_LINK_FOCUS as FOCUS } from '@/components/apply/ApplyParts'
import { teamWrites } from '@/hooks/useTeamProjects'
import {
  DATA_TIER_LABEL, DELIVERABLE_STATUS_LABEL, MILESTONE_STATUS_LABEL, TASK_STATUSES, TASK_STATUS_LABEL,
  deliverableMoves, isLink, linkResetsReview, milestoneDate, milestoneMoves, requestDatesError, weekStart,
  type DataRequest, type DeliverableState, type DeliverableStatus, type MilestoneState, type MilestoneStatus,
  type TaskStatus, type TeamDataSource, type TeamDeliverable, type TeamMembership, type TeamMilestone, type TeamTask, type TeamUpdate,
} from '@/lib/teamProjects'
import { cn } from '@/lib/utils'
import { SectionLabel } from './TeamParts'

// Outlined fields on the ground (style guide §13.1), as Send feedback draws them.
const FIELD =
  'flex w-full rounded-[14px] border border-border bg-ground px-3.5 py-2.5 text-[16px] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50'

/** A popup with a form: title, body, then the error (if any) and the foot's buttons. */
function EditPopup({ title, onClose, onSubmit, error, foot, children, testId }: {
  title: string
  onClose: () => void
  onSubmit: () => void
  error: string | null
  foot: ReactNode
  children: ReactNode
  testId: string
}) {
  const titleId = useId()
  const submit = (e: FormEvent) => { e.preventDefault(); onSubmit() }
  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <form onSubmit={submit} className="flex flex-col gap-4" data-testid={testId}>
        <PopupTitle id={titleId}>{title}</PopupTitle>
        {children}
        {error && <p className="text-[15px] text-answer-incorrect" role="alert" data-testid="team-edit-error">{error}</p>}
        <PopupFoot>{foot}</PopupFoot>
      </form>
    </Popup>
  )
}

function useSaving(onClose: () => void) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const run = async (save: () => Promise<string | null>) => {
    if (busy) return
    setBusy(true)
    setError(null)
    const refused = await save()
    setBusy(false)
    if (refused) setError(refused)
    else onClose()
  }
  return { busy, error, setError, run }
}

function Choices<T extends string>({ label, value, options, labels, onChange }: {
  label: string
  value: T
  options: readonly T[]
  labels: Record<T, string>
  onChange: (next: T) => void
}) {
  return (
    <div className="flex flex-col gap-2">
      <SectionLabel>{label}</SectionLabel>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-1.5">
        {options.map(o => (
          <button key={o} type="button" role="radio" aria-checked={value === o} onClick={() => onChange(o)} className={cn(inkChip(value === o), 'text-[15px]')}>
            {labels[o]}
          </button>
        ))}
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-2">
      <SectionLabel>{label}</SectionLabel>
      {children}
    </label>
  )
}

// ── A task ──────────────────────────────────────────────────────────────────

export function TaskSheet({ projectId, task, status, assignees, team, userId, onClose }: {
  projectId: string
  task: TeamTask
  status: TaskStatus
  assignees: string[]
  team: TeamMembership[]
  userId: string
  onClose: () => void
}) {
  const [next, setNext] = useState(status)
  const [who, setWho] = useState(() => assignees.filter(id => team.some(m => m.userId === id)))
  const { busy, error, run } = useSaving(onClose)
  const toggle = (id: string) => setWho(w => (w.includes(id) ? w.filter(x => x !== id) : [...w, id]))
  return (
    <EditPopup
      title={task.title}
      onClose={onClose}
      onSubmit={() => void run(() => teamWrites.saveTask(projectId, task.id, next, who))}
      error={error}
      testId="team-task-sheet"
      foot={<Button type="submit" size="main" className="w-full" disabled={busy}>Save</Button>}
    >
      <Choices label="Status" value={next} options={TASK_STATUSES} labels={TASK_STATUS_LABEL} onChange={setNext} />
      {team.length > 0 && (
        <fieldset className="flex flex-col gap-1">
          <legend className="mb-1"><SectionLabel>Who's on it</SectionLabel></legend>
          {team.map(m => (
            <label key={m.userId} className="flex min-h-11 items-center gap-3 border-t border-border text-[15px] first:border-t-0">
              <input type="checkbox" checked={who.includes(m.userId)} onChange={() => toggle(m.userId)} className="h-5 w-5 accent-foreground" />
              <span>{m.displayName || 'A member'}{m.userId === userId ? ' (you)' : ''}</span>
            </label>
          ))}
        </fieldset>
      )}
    </EditPopup>
  )
}

// ── This week's update ──────────────────────────────────────────────────────

export function UpdateSheet({ projectId, existing, draft, author, userId, now, onClose }: {
  projectId: string
  existing: TeamUpdate | null
  /** A new update starts from what the week's record says (`draftUpdate`). */
  draft?: { done: string; next: string; blockers: string }
  author: string
  userId: string
  now: number
  onClose: () => void
}) {
  const start = existing ?? draft
  const drafted = !existing && !!draft && !!(draft.done || draft.next || draft.blockers)
  const [done, setDone] = useState(start?.done ?? '')
  const [next, setNext] = useState(start?.next ?? '')
  const [blockers, setBlockers] = useState(start?.blockers ?? '')
  const { busy, error, run } = useSaving(onClose)
  const weekOf = existing?.weekOf ?? weekStart(now)
  const empty = !done.trim() && !next.trim() && !blockers.trim()
  const tooLong = done.length + next.length + blockers.length > 4000
  const area = (label: string, value: string, set: (v: string) => void, rows: number, testId: string) => (
    <Field label={label}>
      <textarea value={value} onChange={e => set(e.target.value)} rows={rows} className={cn(FIELD, 'h-auto resize-none')} data-testid={testId} />
    </Field>
  )
  return (
    <EditPopup
      title={existing ? 'Edit this week\'s update' : 'Post this week\'s update'}
      onClose={onClose}
      onSubmit={() => void run(() => teamWrites.saveUpdate({ id: existing?.id, projectId, author, weekOf, done, next, blockers }, userId))}
      error={error ?? (tooLong ? 'Keep the three together under 4,000 characters.' : null)}
      testId="team-update-sheet"
      foot={(
        <Button type="submit" size="main" className="w-full" disabled={busy || empty || tooLong} data-testid="team-update-save">
          {existing ? 'Save' : 'Post update'}
        </Button>
      )}
    >
      <p className="text-[15px]">{milestoneDate({ date: weekOf, week: true })} · posted as {existing?.author || author || 'you'}</p>
      {drafted && <p className="text-sm leading-snug" data-testid="team-update-drafted">Filled in from this week's tasks and data. Change anything before you post.</p>}
      {area('Done', done, setDone, 3, 'team-update-done')}
      {area('Next', next, setNext, 3, 'team-update-next')}
      {area('Blockers', blockers, setBlockers, 3, 'team-update-blockers')}
      <p className="text-sm leading-snug">Your mentors and the rest of the cohort read it under Team. One update a week, and whoever posts it can edit it.</p>
    </EditPopup>
  )
}

// ── A deliverable ───────────────────────────────────────────────────────────

export function DeliverableSheet({ projectId, deliverable, current, canEdit, mentor, admin, onClose }: {
  projectId: string
  deliverable: TeamDeliverable
  current: DeliverableState | null
  canEdit: boolean
  mentor: boolean
  admin: boolean
  onClose: () => void
}) {
  const now: DeliverableStatus = current?.status ?? 'draft'
  const [url, setUrl] = useState(current?.url ?? '')
  const moves = current ? deliverableMoves(now, mentor, admin) : []
  const [status, setStatus] = useState<DeliverableStatus>(now)
  const { busy, error, setError, run } = useSaving(onClose)
  const linkChanged = url.trim() !== (current?.url ?? '')
  const resets = linkChanged && linkResetsReview(current?.status, admin)

  const save = () => {
    if (url.trim() && !isLink(url)) {
      setError('A link starts with https://.')
      return
    }
    void run(async () => {
      if (linkChanged) {
        const refused = await teamWrites.saveDeliverableLink(projectId, deliverable.id, url, current?.status, admin)
        if (refused) return refused
      }
      if (status !== now && !resets) return teamWrites.setDeliverableStatus(projectId, deliverable.id, url.trim() || null, status)
      return null
    })
  }

  return (
    <EditPopup
      title={deliverable.title}
      onClose={onClose}
      onSubmit={save}
      error={error}
      testId="team-deliverable-sheet"
      foot={<Button type="submit" size="main" className="w-full" disabled={busy || (!linkChanged && status === now)} data-testid="team-deliverable-save">Save</Button>}
    >
      {deliverable.description && <p className="text-[15px] leading-snug">{deliverable.description}</p>}
      {canEdit && (
        <Field label="Link">
          <input
            type="url"
            inputMode="url"
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="https://"
            autoComplete="off"
            spellCheck={false}
            className={FIELD}
            data-testid="team-deliverable-url"
          />
        </Field>
      )}
      {canEdit && <p className="text-sm leading-snug">A link to the file in GitHub, Drive or OneDrive. The file stays there; Apply keeps only the link.</p>}
      {resets && <p className="text-sm font-semibold leading-snug">A new link sends it back to Draft for review.</p>}
      {moves.length > 0 ? (
        <Choices
          label="Status"
          value={status}
          options={[now, ...moves].sort((a, b) => STATUS_ORDER.indexOf(a) - STATUS_ORDER.indexOf(b))}
          labels={DELIVERABLE_STATUS_LABEL}
          onChange={setStatus}
        />
      ) : (
        <p className="text-sm leading-snug">
          <b>{DELIVERABLE_STATUS_LABEL[current?.status ?? 'none']}.</b>{' '}
          {mentor ? 'Only the lead mentor changes it after the partner\'s review.' : 'Your team mentor marks it Mentor reviewed, and the lead mentor records the partner\'s review.'}
        </p>
      )}
    </EditPopup>
  )
}

const STATUS_ORDER: readonly DeliverableStatus[] = ['draft', 'mentor-reviewed', 'partner-reviewed', 'releasable']

// ── A shared source's request ───────────────────────────────────────────────

export function DataRequestSheet({ projectId, source, request, onClose }: {
  projectId: string
  source: TeamDataSource
  request: DataRequest | null
  onClose: () => void
}) {
  const [requestedOn, setRequested] = useState(request?.requestedOn ?? '')
  const [receivedOn, setReceived] = useState(request?.receivedOn ?? '')
  const [deletedOn, setDeleted] = useState(request?.deletedOn ?? '')
  const { busy, error, run } = useSaving(onClose)
  const dates = { requestedOn: requestedOn || null, receivedOn: receivedOn || null, deletedOn: deletedOn || null }
  const problem = requestDatesError(dates)
  const unchanged = dates.requestedOn === (request?.requestedOn ?? null) && dates.receivedOn === (request?.receivedOn ?? null) && dates.deletedOn === (request?.deletedOn ?? null)
  const date = (label: string, value: string, set: (v: string) => void, testId: string, disabled = false) => (
    <Field label={label}>
      <input type="date" value={value} onChange={e => set(e.target.value)} disabled={disabled} className={FIELD} data-testid={testId} />
    </Field>
  )
  return (
    <EditPopup
      title={source.name}
      onClose={onClose}
      onSubmit={() => { if (!problem) void run(() => teamWrites.saveDataRequest(projectId, source.id, dates)) }}
      error={error ?? (requestedOn || receivedOn || deletedOn ? problem : null)}
      testId="team-request-sheet"
      foot={<Button type="submit" size="main" className="w-full" disabled={busy || !!problem || unchanged} data-testid="team-request-save">Save</Button>}
    >
      <p className="text-[15px] leading-snug">{DATA_TIER_LABEL[source.tier]}{source.owner ? `, from ${source.owner}` : ''}. Only the dates are kept here, never the data.</p>
      {date('Requested', requestedOn, setRequested, 'team-request-requested')}
      {date('Received', receivedOn, setReceived, 'team-request-received', !requestedOn)}
      {date('Working copies deleted', deletedOn, setDeleted, 'team-request-deleted', !receivedOn)}
    </EditPopup>
  )
}

// ── A milestone ─────────────────────────────────────────────────────────────

const MILESTONE_ACTION: Record<MilestoneStatus, string> = {
  ready: 'Mark as ready for review',
  reviewed: 'Record partner review',
  upcoming: 'Not ready yet',
}

export function MilestoneSheet({ projectId, milestone, record, canEdit, admin, names, userId, onClose }: {
  projectId: string
  milestone: TeamMilestone
  record: MilestoneState | null
  canEdit: boolean
  admin: boolean
  names: Map<string, string>
  userId: string
  onClose: () => void
}) {
  const status: MilestoneStatus = record?.status ?? 'upcoming'
  const moves = milestoneMoves(status, canEdit, admin)
  const [notes, setNotes] = useState(record?.notesUrl ?? '')
  const { busy, error, setError, run } = useSaving(onClose)
  const titleBits = [milestoneDate(milestone), milestone.reviews, MILESTONE_STATUS_LABEL[status]].filter(Boolean).join(' · ')
  const reviewedOn = record?.reviewedAt ? milestoneDate({ date: record.reviewedAt.slice(0, 10) }) : null

  const move = (next: MilestoneStatus) => {
    if (next === 'reviewed' && notes.trim() && !isLink(notes)) {
      setError('A link starts with https://.')
      return
    }
    void run(() => teamWrites.setMilestone(projectId, milestone.id, next, notes, userId))
  }
  // The lead mentor's sheet leads with the review; the team's with Ready.
  const order: MilestoneStatus[] = ['reviewed', 'ready', 'upcoming']
  const [first, ...rest] = order.filter(s => moves.includes(s))
  const label = (s: MilestoneStatus) => (status === 'reviewed' && s !== 'reviewed' ? 'Take back the review' : status === 'ready' && s === 'upcoming' && admin ? 'Send back to the team' : MILESTONE_ACTION[s])

  return (
    <EditPopup
      title={milestone.title}
      onClose={onClose}
      onSubmit={() => first && move(first)}
      error={error}
      testId="team-milestone-sheet"
      foot={first ? (
        <>
          <Button type="submit" size="main" className="w-full" disabled={busy} data-testid={`team-milestone-${first}`}>{label(first)}</Button>
          {rest.map(s => (
            <Button key={s} type="button" variant="edge" className="w-full" disabled={busy} onClick={() => move(s)} data-testid={`team-milestone-${s}`}>{label(s)}</Button>
          ))}
        </>
      ) : null}
    >
      <p className="text-[15px] leading-snug">{titleBits}</p>
      {status === 'reviewed' && (
        <p className="text-[15px] leading-snug" data-testid="team-milestone-record">
          Partner review recorded{record?.reviewedBy ? ` by ${names.get(record.reviewedBy) ?? 'the lead mentor'}` : ''}{reviewedOn ? ` on ${reviewedOn}` : ''}.
        </p>
      )}
      {status === 'reviewed' && record?.notesUrl && (
        <a href={record.notesUrl} target="_blank" rel="noreferrer" className={cn('inline-flex items-center gap-1.5 self-start text-[15px] font-semibold underline underline-offset-4', FOCUS)}>
          Review notes<ExternalLink className="h-4 w-4" aria-label="Opens in a new tab" />
        </a>
      )}
      {admin && status !== 'reviewed' && (
        <>
          <Field label="Review notes (optional)">
            <input
              type="url"
              inputMode="url"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="https://"
              autoComplete="off"
              spellCheck={false}
              className={FIELD}
              data-testid="team-milestone-notes"
            />
          </Field>
          <p className="text-sm leading-snug">A link to the minutes or the partner's comments. The review is recorded with your name and today's date.</p>
        </>
      )}
      {!admin && canEdit && status !== 'reviewed' && (
        <p className="text-sm leading-snug">Mark it ready once the work for this review is done. The lead mentor records the partner's review.</p>
      )}
      {!admin && status === 'reviewed' && <p className="text-sm leading-snug">Only the lead mentor changes a recorded review.</p>}
    </EditPopup>
  )
}
