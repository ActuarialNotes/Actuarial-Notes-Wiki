import { useMemo } from 'react'
import { FolderOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { AnswerDot } from '@/components/AnswerDot'
import type { ProjectCase } from '@/data/pcpaProjects'
import type { ProjectAttempt } from '@/lib/pcpaAttempt'
import { generateCase } from '@/lib/pcpaData'
import { figureScore, formatFigure, gradeFigure, trapIssues } from '@/lib/figureGrade'
import { ANSWER_LABEL, ANSWER_TEXT } from '@/lib/answerState'
import { cn } from '@/lib/utils'

/**
 * The results of a figures brief (an Exam P, FM or MAS-I project): each figure against what
 * this attempt's data give, a wrong one that matches a missed problem named as
 * that problem, then the examiner's notes: what was planted in the data, the
 * model's own figures, and what a strong answer does.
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
  const generated = useMemo(() => generateCase(attempt.caseId, attempt.seed), [attempt.caseId, attempt.seed])
  const figures = projectCase.questions.filter(q => q.figure)
  const rows = figures.flatMap(q => {
    const truth = generated.figures?.[q.id]
    if (!truth) return []
    return [{ q, truth, grade: gradeFigure(attempt.answers[q.id], truth, q.figure!) }]
  })
  const score = figureScore(rows.map(r => r.grade))
  const issueTitle = (id: string) => generated.issues.find(i => i.id === id)?.title ?? id
  // A sampled case (Exam P, MAS-I) has a model behind its data whose figures differ from the sample's; an FM case is worked from fixed terms, so its figures are the model's.
  const sampled = rows.some(r => r.truth.model !== r.truth.value)
  const note = (attempt.answers.note ?? '').trim()

  return (
    <div className="mx-auto max-w-2xl space-y-8 px-4 py-6 pb-24">
      <header className="space-y-1">
        <h1 className="text-display font-bold leading-[1.15] tracking-tight">Results</h1>
        <p className="text-[15px]">
          {score.correct} of {score.total} figures right{score.close > 0 ? `, ${score.close} close` : ''}.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold tracking-tight">Your figures</h2>
        <div className={cn(OUTLINE_CARD, 'divide-y divide-border overflow-hidden')}>
          {rows.map(({ q, truth, grade }) => (
            <div key={q.id} className="space-y-1.5 p-4 text-[15px]">
              <p className="flex items-start gap-2.5">
                <AnswerDot state={grade.mark} decorative className="mt-1.5" />
                <span className="flex-1 font-medium">{q.prompt}</span>
                <span className={cn('shrink-0 text-[13px] font-semibold', ANSWER_TEXT[grade.mark])}>
                  {grade.mark === 'partial' ? 'Close' : ANSWER_LABEL[grade.mark]}
                </span>
              </p>
              <dl className="grid grid-cols-[7rem_1fr] gap-x-3 pl-5 tabular-nums">
                <dt>You gave</dt>
                <dd>{grade.value === null ? 'Nothing' : formatFigure(grade.value, q.figure!.unit)}</dd>
                <dt>The data give</dt>
                <dd className="font-semibold">{formatFigure(truth.value, q.figure!.unit)}</dd>
              </dl>
              {grade.trap && (
                <p className="pl-5">
                  That is the figure you get by missing {trapIssues(grade.trap).length > 1 ? 'these' : 'this'}: {trapIssues(grade.trap).map(issueTitle).join('; ')}.
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {note && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight">Your note</h2>
          <p className={cn(OUTLINE_CARD, 'whitespace-pre-wrap p-4 text-[15px]')}>{note}</p>
          <p className="text-[15px]">Read it against what a strong answer does, below.</p>
        </section>
      )}

      <section className="space-y-6">
        <h2 className="text-lg font-semibold tracking-tight">Examiner's notes</h2>
        <div className="space-y-2">
          <h3 className="text-[15px] font-bold">What was in the data</h3>
          <div className={cn(OUTLINE_CARD, 'divide-y divide-border overflow-hidden')}>
            {generated.issues.map(i => (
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
              Your data are one draw from this model, so its figures differ from your sample's by sampling noise.
            </p>
          )}
          <dl className="grid gap-x-4 gap-y-1 text-[15px] sm:grid-cols-[1fr_auto]">
            {sampled && rows.map(({ q, truth }) => (
              <div key={q.id} className="contents">
                <dt>{q.prompt}</dt>
                <dd className="font-semibold tabular-nums">{formatFigure(truth.model, q.figure!.unit)}</dd>
              </div>
            ))}
            {generated.facts.map(f => (
              <div key={f.label} className="contents"><dt>{f.label}</dt><dd className="font-semibold tabular-nums">{f.value}</dd></div>
            ))}
          </dl>
        </div>
        <div className="space-y-2">
          <h3 className="text-[15px] font-bold">What a strong answer does</h3>
          <ul className="list-disc space-y-1.5 pl-5 text-[15px]">
            {projectCase.strongReport.map(s => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </section>

      <div className="border-t border-border pt-6">
        <Button variant="edge" onClick={onOpenWorkspace}>
          <FolderOpen className="mr-2 h-4 w-4" /> Back to your workspace
        </Button>
      </div>
    </div>
  )
}
