import { useMemo } from 'react'
import { Code2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { CheckMark } from '@/components/CheckMark'
import { AnswerDot } from '@/components/AnswerDot'
import type { ProjectCase } from '@/data/pcpaProjects'
import type { ProjectAttempt } from '@/lib/pcpaAttempt'
import { generateCase } from '@/lib/pcpaData'
import { formatFigure, gradeFigures, scoreLine } from '@/lib/figureGrade'
import { ANSWER_LABEL, ANSWER_TEXT } from '@/lib/answerState'
import { cn } from '@/lib/utils'
import { usePcpaAttempts } from '@/hooks/usePcpaAttempts'
import { PROJECT_PAGE } from './ProjectParts'

/**
 * The results of a figures brief (an Exam P, FM or MAS-I project): each figure against what
 * this attempt's data give, a wrong one that matches a missed problem named as
 * that problem; the note, which the reader checks against a strong answer's
 * points and no one scores; then the examiner's notes: what was planted in the
 * data and the model's own figures. It reads the grade kept at delivery.
 */
export function FiguresResultsView({
  attempt,
  projectCase,
  onOpenWorkspace,
}: {
  attempt: ProjectAttempt
  projectCase: ProjectCase
  onOpenWorkspace: () => void
}) {
  const update = usePcpaAttempts(s => s.update)
  // Delivered before grades were kept, it is graded now, as it was then.
  const grade = useMemo(
    () => attempt.grade ?? gradeFigures(attempt.answers, generateCase(attempt.caseId, attempt.seed), projectCase.questions),
    [attempt.grade, attempt.answers, attempt.caseId, attempt.seed, projectCase.questions],
  )
  const rows = grade.figures.flatMap(g => {
    const q = projectCase.questions.find(x => x.id === g.id)
    return q?.figure ? [{ q, unit: q.figure.unit, g }] : []
  })
  // A sampled case (Exam P, MAS-I) has a model behind its data whose figures differ from the sample's; an FM case is worked from fixed terms, so its figures are the model's.
  const sampled = rows.some(r => r.g.model !== r.g.truth)
  const note = (attempt.answers.note ?? '').trim()
  const points = grade.points ?? projectCase.strongReport
  const ticked = points.filter(p => attempt.noteChecks?.includes(p))
  const tick = (point: string) => update(attempt.id, a => {
    const now = a.noteChecks ?? []
    return { noteChecks: now.includes(point) ? now.filter(p => p !== point) : [...now, point] }
  })

  return (
    <div className={cn(PROJECT_PAGE, 'gap-8')} data-testid="project-results">
      <header className="space-y-1">
        <h1 className="text-[28px] font-bold leading-[1.15] tracking-tight">Results</h1>
        <p className="text-[17px] font-semibold" data-testid="project-score">{scoreLine(grade.figures)}</p>
        {attempt.submittedAt !== null && (
          <p className="text-[15px]">
            Delivered {new Date(attempt.submittedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        )}
      </header>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold tracking-tight">Your figures</h2>
        <div className={cn(OUTLINE_CARD, 'divide-y divide-border overflow-hidden')}>
          {rows.map(({ q, unit, g }) => (
            <div key={q.id} data-testid="project-graded" data-mark={g.mark} className="space-y-1.5 p-4 text-[15px]">
              <p className="flex items-start gap-2.5">
                <AnswerDot state={g.mark} decorative className="mt-1.5" />
                <span className="flex-1 font-medium">{q.prompt}</span>
                <span className={cn('shrink-0 text-[13px] font-semibold', ANSWER_TEXT[g.mark])}>
                  {g.mark === 'partial' ? 'Close' : ANSWER_LABEL[g.mark]}
                </span>
              </p>
              <dl className="grid grid-cols-[7rem_1fr] gap-x-3 pl-5 tabular-nums">
                <dt>You gave</dt>
                <dd>{g.value === null ? 'Nothing' : formatFigure(g.value, unit)}</dd>
                <dt>The data give</dt>
                <dd className="font-semibold">{formatFigure(g.truth, unit)}</dd>
              </dl>
              {g.missed.length > 0 && (
                <p className="pl-5">
                  That is the figure you get by missing {g.missed.length > 1 ? 'these' : 'this'}: {g.missed.join('; ')}.
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="flex items-baseline justify-between gap-3 text-lg font-semibold tracking-tight">
          Your note
          <span className="text-[13px] font-semibold tabular-nums" data-testid="project-note-count">{ticked.length} of {points.length} ticked</span>
        </h2>
        {note && <p className={cn(OUTLINE_CARD, 'whitespace-pre-wrap p-4 text-[15px]')}>{note}</p>}
        <p className="text-[15px]">Tick what your note does. These are the points of a strong answer, and they don't change your score.</p>
        <ul className={cn(OUTLINE_CARD, 'divide-y divide-border overflow-hidden')}>
          {points.map(point => {
            const on = ticked.includes(point)
            return (
              <li key={point}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={on}
                  onClick={() => tick(point)}
                  className="flex w-full items-start gap-3 px-4 py-3 text-left text-[15px] leading-snug hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  {on ? <CheckMark className="mt-px h-5 w-5 shrink-0 text-foreground" /> : <span aria-hidden className="mt-px box-border h-5 w-5 shrink-0 rounded-full border-[1.5px] border-foreground" />}
                  <span className="flex-1">{point}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="space-y-6">
        <h2 className="text-lg font-semibold tracking-tight">Examiner's notes</h2>
        <div className="space-y-2">
          <h3 className="text-[15px] font-bold">What was in the data</h3>
          <div className={cn(OUTLINE_CARD, 'divide-y divide-border overflow-hidden')}>
            {grade.issues.map(i => (
              <div key={i.id} className="space-y-1 p-3 text-[15px]">
                <p className="flex items-baseline justify-between gap-2">
                  <span className="font-medium">{i.title}</span>
                  <span className="shrink-0 text-[13px] tabular-nums">{i.count.toLocaleString('en-US')} · {i.file}</span>
                </p>
                <p>{i.handling}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="text-[15px] font-bold">{sampled ? 'The model behind the data' : 'Along the way'}</h3>
          {sampled && (
            <p className="text-[15px]">
              Your data are one draw from this model, so its figures differ from the ones your data give.
            </p>
          )}
          <dl className="grid gap-x-4 gap-y-1 text-[15px] sm:grid-cols-[1fr_auto]">
            {sampled && rows.map(({ q, unit, g }) => (
              <div key={q.id} className="contents">
                <dt>{q.prompt}</dt>
                <dd className="font-semibold tabular-nums">{formatFigure(g.model, unit)}</dd>
              </div>
            ))}
            {grade.facts.map(f => (
              <div key={f.label} className="contents"><dt>{f.label}</dt><dd className="font-semibold tabular-nums">{f.value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <div className="border-t border-border pt-6">
        <Button variant="edge" onClick={onOpenWorkspace}>
          <Code2 className="mr-2 h-4 w-4" /> Open Code
        </Button>
      </div>
    </div>
  )
}
