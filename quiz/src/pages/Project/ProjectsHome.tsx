import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronLeft, Plus, Trash2 } from 'lucide-react'
import { Chevron, PreviewTag } from '@/components/apply/ApplyParts'
import { StepBar } from '@/components/apply/StepBar'
import { ExamLogo } from '@/components/ExamLogo'
import { Button } from '@/components/ui/button'
import { GROUND, OUTLINE_ROW_RULE, OUTLINE_TILE, OUTLINE_TILE_PRESSABLE } from '@/components/ui/OutlineCard'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { Group, GroupRow } from '@/components/ui/GroupedList'
import { BriefTile } from '@/components/project/BriefTile'
import { NewProjectDialog } from '@/components/project/NewProjectDialog'
import { ProjectDialog } from '@/components/project/shared'
import { projectCase as findCase, projectKind, type ProjectCase } from '@/data/pcpaProjects'
import type { ProjectProgramme } from '@/data/projects'
import { useAuth } from '@/hooks/useAuth'
import { useOpenProgrammes } from '@/hooks/useOpenProgrammes'
import { backLabel, useBack } from '@/hooks/useBack'
import { usePcpaAttempts } from '@/hooks/usePcpaAttempts'
import { attemptOverview, recordTally } from '@/lib/attemptOverview'
import { attemptViewLabel, briefRoute } from '@/lib/attemptViews'
import { scoreLine } from '@/lib/figureGrade'
import { attemptPhase, attemptRoute, timeLeft, visibleTo, type ProjectAttempt } from '@/lib/pcpaAttempt'
import { RESTORE_SCROLL } from '@/lib/routeScrollMemory'
import { cn } from '@/lib/utils'
import { wikiRoute } from '@/lib/wikiRoutes'
import { upgradePath } from '@/lib/upgradeBenefits'
import { resolveProjectExam } from '@/lib/apply'

/**
 * The **Projects** page (`docs/pcpa-project.md`, `docs/redesign-spec.md` §7c),
 * drawn to the redesign's rules: one ground, outlined tiles, one text colour,
 * the exam's colour on its logo alone, one filled button.
 *
 * With Pro (`canStart`) it is the candidate's own work: the attempts still
 * open, each a card with its four steps and where it carries on, then the
 * submitted ones, and **New project**, which opens the sheet the briefs are
 * chosen from (`NewProjectDialog`). With no attempts yet it shows the briefs.
 *
 * Without Pro there are no attempts to come back to, so the page is the
 * catalogue: every brief as a card that reads like its memo (the question it
 * asks, what it models), each opening on its own page to be read (`BriefPage`),
 * and **Upgrade to Pro** at the foot. An exam's rules and next window sit
 * behind one row, "How PCPA works", that opens them in a popup.
 *
 * Signed in, attempts are saved to the account and follow the candidate to
 * any device; signed out they live in this browser alone, and the page says so.
 */

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground'

/** The page's top row: the way back (to the page left, or up to Apply), its name, and a tag or a button. */
function PageHeader({ children }: { children?: ReactNode }) {
  const back = useBack({ to: '/apply', label: 'Apply' })
  return (
    <header className="-ml-3 flex items-center gap-1">
      <Link
        to={back.to}
        state={RESTORE_SCROLL}
        onClick={back.onLinkClick}
        aria-label={backLabel(back)}
        title={backLabel(back)}
        className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-full', FOCUS)}
      >
        <ChevronLeft className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden />
      </Link>
      <h1 className="text-[22px] font-bold">Projects</h1>
      <span className="flex min-w-0 flex-1 px-1.5"><PreviewTag /></span>
      {children}
    </header>
  )
}

/**
 * The exam the page is narrowed to (`?exam=`, from Apply's Exams menu), or
 * null for every exam's briefs.
 */
function useProjectExam(programmes: ProjectProgramme[]): ProjectProgramme | null {
  const [params] = useSearchParams()
  return resolveProjectExam(programmes, params.get('exam'))
}

/** Says which exam the page shows, with the way back to all of them. */
function ExamScope({ programme }: { programme: ProjectProgramme }) {
  return (
    <p className="flex items-center gap-2.5 text-[15px]" data-testid="projects-exam-scope">
      <ExamLogo examKey={programme.examKey} size="sm" />
      <span className="min-w-0 flex-1 truncate font-semibold">{programme.label} projects</span>
      <Link to="/project" replace className={cn('shrink-0 font-semibold underline underline-offset-4', FOCUS)}>All exams</Link>
    </p>
  )
}

function SectionHeading({ children }: { children: ReactNode }) {
  return <h2 className="pb-1.5 text-[15px] font-bold">{children}</h2>
}

/** `Sep 15 – 30`, or `Dec 16 – Jan 2` across a month end. */
function formatSpan(from: Date, to: Date) {
  const day = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  return from.getMonth() === to.getMonth() ? `${day(from)} – ${to.getDate()}` : `${day(from)} – ${day(to)}`
}

const shortDate = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

/** The next window in a line, with the registration deadline while it is still ahead. */
function windowLine(programme: ProjectProgramme, now: Date): string | null {
  const next = programme.nextWindow?.(now)
  if (!next) return null
  const span = `Next window ${formatSpan(next.opens, next.closes)}`
  return next.registrationDeadline.getTime() >= now.getTime() ? `${span} · Register by ${shortDate(next.registrationDeadline)}` : span
}

/** The exam's rules and dates, behind one row: what the popup holds, and the next date on the row. */
function ProgrammeRow({ programme }: { programme: ProjectProgramme }) {
  const [open, setOpen] = useState(false)
  const now = new Date()
  const line = windowLine(programme, now)
  const next = programme.nextWindow?.(now)
  const titleId = `programme-${programme.id}-title`
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, 'flex w-full items-center gap-3 px-4 py-3 text-left')}
        data-testid="programme-row"
      >
        <ExamLogo examKey={programme.examKey} size="sm" />
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-semibold">How {programme.label} works</span>
          {line && <span className="mt-0.5 block text-[13px]">{line}</span>}
        </span>
        <Chevron />
      </button>
      {open && (
        <Popup onClose={() => setOpen(false)} labelledBy={titleId}>
          <div className="flex items-center gap-3">
            <ExamLogo examKey={programme.examKey} size="md" />
            <div className="min-w-0">
              <PopupTitle id={titleId}>How {programme.label} works</PopupTitle>
              <p className="text-sm">{programme.name}</p>
            </div>
          </div>
          <Group label="The project">
            {programme.rules.map(r => <GroupRow key={r.label} label={r.label} value={r.value} />)}
          </Group>
          {next && (
            <Group label="Next window">
              <GroupRow label="Register by" value={shortDate(next.registrationDeadline)} />
              <GroupRow label="Window" value={formatSpan(next.opens, next.closes)} />
            </Group>
          )}
          <p className="text-[13px] leading-relaxed">
            {programme.source ? (
              <>
                From the{' '}
                <a href={programme.source.url} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">{programme.source.label}</a>.{' '}
              </>
            ) : (
              <>Written for Actuarial Notes. The companies and their data are invented, drawn afresh for each attempt.{' '}</>
            )}
            <Link to={wikiRoute({ kind: 'exam', name: programme.examPage })} className="font-semibold underline underline-offset-4">Read the {programme.label} study guide</Link>
          </p>
        </Popup>
      )}
    </>
  )
}

/** One brief as a card: its tile, title, the question its memo asks, and what it models. */
function BriefCard({ brief }: { brief: ProjectCase }) {
  const files = brief.dictionary.length
  return (
    <Link
      to={briefRoute(brief.id)}
      className={cn(OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, 'flex flex-col gap-2.5 p-4')}
      data-testid="brief-row"
    >
      <span className="flex items-center gap-3">
        <BriefTile caseId={brief.id} size="md" />
        <span className="min-w-0 flex-1 text-[17px] font-semibold leading-snug">{brief.title}</span>
      </span>
      <span className="text-[15px] leading-snug">{brief.question}</span>
      <span className="flex flex-wrap gap-1.5">
        {[brief.target, brief.lineShort, files === 1 ? '1 data set' : `${files} data sets`].map(chip => (
          <span key={chip} className="rounded-full border border-border px-2.5 py-0.5 text-[13px] font-semibold">{chip}</span>
        ))}
      </span>
    </Link>
  )
}

/** One exam's briefs: the row to its rules, then a card per brief. */
function ProgrammeBriefs({ programme }: { programme: ProjectProgramme }) {
  return (
    <section aria-label={`${programme.label} projects`} className="flex flex-col gap-3">
      <ProgrammeRow programme={programme} />
      {programme.briefs.map(brief => <BriefCard key={brief.id} brief={brief} />)}
    </section>
  )
}

/** The page's foot: its one filled button, above the place bar. */
function Foot({ children }: { children: ReactNode }) {
  return (
    <div className="sticky bottom-[var(--place-bar-height,0px)] shrink-0 border-t border-border bg-ground px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3">
      {children}
    </div>
  )
}

const MAIN = cn('mx-auto flex h-[58px] w-full max-w-xl items-center justify-center gap-2.5 rounded-full bg-primary px-6 text-lg font-bold text-primary-foreground transition-colors hover:bg-primary/90', FOCUS)

/** The page for a reader without Pro: the briefs, each to be read. */
function BriefsCatalogue() {
  const programmes = useOpenProgrammes()
  const exam = useProjectExam(programmes)
  return (
    <div className={cn(GROUND, 'flex min-h-dvh flex-col')} data-testid="briefs-catalogue">
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-[22px] px-5 pb-8 pt-6 sm:px-6 lg:pt-10">
        <PageHeader />
        <p className="text-base leading-normal">Work a business problem on real-sized data, with the methods your exam teaches.</p>
        {exam && <ExamScope programme={exam} />}
        {(exam ? [exam] : programmes).map(p => <ProgrammeBriefs key={p.id} programme={p} />)}
      </div>
      <Foot>
        <Link to={upgradePath('project')} className={MAIN} data-testid="projects-upgrade">Upgrade to Pro</Link>
      </Foot>
    </div>
  )
}

function DeleteButton({ onDelete }: { onDelete: () => void }) {
  return (
    <button type="button" aria-label="Delete attempt" onClick={onDelete} className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5', FOCUS)}>
      <Trash2 className="h-[18px] w-[18px]" aria-hidden />
    </button>
  )
}

/** An attempt still open, as a card: its brief, time left, the four steps, and where it carries on. */
function OpenAttemptCard({ attempt, now, onDelete }: { attempt: ProjectAttempt; now: number; onDelete: () => void }) {
  const c = findCase(attempt.caseId)
  const overview = c ? attemptOverview(attempt, c, recordTally(attempt)) : null
  const rehearsal = attempt.deadline !== null
  const status = !rehearsal ? null : attemptPhase(attempt, now) === 'closed' ? 'Window closed' : timeLeft(attempt.deadline!, now).label
  return (
    <div className={cn(OUTLINE_TILE, 'flex flex-col gap-3 p-4')} data-testid="attempt-card">
      <Link to={attemptRoute(attempt.id)} className={cn('flex flex-col gap-3 rounded-lg', FOCUS)}>
        <span className="flex items-center gap-3">
          {c && <BriefTile caseId={c.id} size="md" />}
          <span className="min-w-0 flex-1 text-[17px] font-semibold leading-snug">{c?.title ?? attempt.caseId}</span>
          {status && <span className="shrink-0 text-sm font-semibold tabular-nums">{status}</span>}
        </span>
        {overview && <StepBar overview={overview} size="sm" />}
      </Link>
      <span className="flex items-center gap-3">
        <span className="min-w-0 flex-1 text-sm">
          {rehearsal ? 'Rehearsal' : 'Practice'}
          {overview && <> · <Link to={attemptRoute(attempt.id, overview.current, overview.kind)} className="font-semibold underline-offset-4 hover:underline">Continue in {attemptViewLabel(overview.current, overview.kind)}</Link></>}
        </span>
        <DeleteButton onDelete={onDelete} />
      </span>
    </div>
  )
}

/** A finished attempt: a row leading to its results, with a figures brief's score. */
function SubmittedRow({ attempt, onDelete }: { attempt: ProjectAttempt; onDelete: () => void }) {
  const c = findCase(attempt.caseId)
  const figures = !!c && projectKind(c) === 'figures'
  return (
    <div className={cn(OUTLINE_ROW_RULE, 'flex items-center gap-2 py-3')}>
      <Link to={attemptRoute(attempt.id, 'results')} className={cn('flex min-w-0 flex-1 items-center gap-3 rounded-lg', FOCUS)}>
        {c && <BriefTile caseId={c.id} size="sm" />}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] font-semibold">{c?.title ?? attempt.caseId}</span>
          <span className="block text-[13px]">{figures ? 'Delivered' : 'Submitted'} {new Date(attempt.submittedAt!).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · {attempt.grade ? scoreLine(attempt.grade.figures) : 'See results'}</span>
        </span>
      </Link>
      <DeleteButton onDelete={onDelete} />
    </div>
  )
}

export default function ProjectsHome({ canStart }: { canStart: boolean }) {
  return canStart ? <AttemptsHome /> : <BriefsCatalogue />
}

function AttemptsHome() {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const allAttempts = usePcpaAttempts(s => s.attempts)
  const remove = usePcpaAttempts(s => s.remove)
  const programmes = useOpenProgrammes()
  const exam = useProjectExam(programmes)
  const [creating, setCreating] = useState(false)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 60_000)
    return () => window.clearInterval(id)
  }, [])

  const attempts = useMemo(() => allAttempts.filter(a => visibleTo(a, userId) && programmes.some(p => p.briefs.some(b => b.id === a.caseId))), [allAttempts, userId, programmes])
  const open = useMemo(() => attempts.filter(a => a.submittedAt === null), [attempts])
  const submitted = useMemo(
    () => attempts.filter(a => a.submittedAt !== null).sort((a, b) => (b.submittedAt ?? 0) - (a.submittedAt ?? 0)),
    [attempts],
  )

  return (
    <div className={cn(GROUND, 'flex min-h-dvh flex-col')}>
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-[22px] px-5 pb-8 pt-6 sm:px-6 lg:pt-10">
        <PageHeader />

        {open.length > 0 && (
          <section aria-label="In progress" className="flex flex-col gap-3">
            {open.map(a => <OpenAttemptCard key={a.id} attempt={a} now={now} onDelete={() => setDeleting(a.id)} />)}
          </section>
        )}

        {submitted.length > 0 && (
          <section>
            <SectionHeading>Finished</SectionHeading>
            <div className={cn(OUTLINE_TILE, 'flex flex-col px-4')}>
              {submitted.map(a => <SubmittedRow key={a.id} attempt={a} onDelete={() => setDeleting(a.id)} />)}
            </div>
          </section>
        )}

        {exam ? (
          <>
            <ExamScope programme={exam} />
            <ProgrammeBriefs programme={exam} />
          </>
        ) : attempts.length === 0 ? (
          <>
            <p className="text-base leading-normal">Pick a brief, then work it in R, Python or a spreadsheet.</p>
            {programmes.map(p => <ProgrammeBriefs key={p.id} programme={p} />)}
          </>
        ) : (
          programmes.map(p => <ProgrammeRow key={p.id} programme={p} />)
        )}

        {/* Where the attempts are kept and, signed out, how to keep them for good. */}
        {userId !== null ? (
          <p className="text-sm">Saved to your account. Open your projects on any device you sign in on.</p>
        ) : (
          <p className="text-sm">
            <span className="font-bold">Saved in this browser only.</span>{' '}
            Clearing site data deletes them, and a private window or another device won't see them.{' '}
            <Link to="/auth" state={{ from: '/project' }} className="font-semibold underline underline-offset-4">Sign in to keep them</Link>
          </p>
        )}
      </div>

      <Foot>
        <button type="button" onClick={() => setCreating(true)} data-sound="press" className={MAIN}>
          <Plus className="h-5 w-5" strokeWidth={2.5} aria-hidden />
          New project
        </button>
      </Foot>

      {creating && <NewProjectDialog attempts={attempts} owner={userId ?? undefined} programmes={exam ? [exam] : programmes} onClose={() => setCreating(false)} />}

      {deleting && (
        <ProjectDialog
          title="Delete this attempt?"
          onClose={() => setDeleting(null)}
          footer={<>
            <Button variant="edge" size="sm" onClick={() => setDeleting(null)}>Cancel</Button>
            <Button variant="destructive" size="sm" onClick={() => { void remove(deleting); setDeleting(null) }}>Delete</Button>
          </>}
        >
          <p className="text-[15px]">
            Its report, code and output files are removed {userId ? 'from your account and every device' : 'from this browser'}. This can't be undone.
          </p>
        </ProjectDialog>
      )}
    </div>
  )
}
