import { useState } from 'react'
import { Send, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { Input } from '@/components/ui/input'
import { CheckMark } from '@/components/CheckMark'
import { PROJECT_PAGE } from './ProjectParts'
import { ProjectDialog } from './shared'
import type { FigureUnit, ProjectCase } from '@/data/pcpaProjects'
import { usePcpaAttempts } from '@/hooks/usePcpaAttempts'
import { attemptPhase, caseDataVersion, type ProjectAttempt } from '@/lib/pcpaAttempt'
import { figureScore, gradeFigures, parseFigure, readAs } from '@/lib/figureGrade'
import { generateCase } from '@/lib/pcpaData'
import { trackProjectSubmitted } from '@/lib/analytics'
import { ANSWER_TEXT } from '@/lib/answerState'
import { cn } from '@/lib/utils'

/** What a figure's field says before anything is typed, by its unit. */
const FIGURE_HINT: Record<FigureUnit, string> = {
  probability: 'A probability, like 0.247 or 24.7%',
  dollars: 'In dollars, like 412.50',
  rate: 'A rate, like 5.812%',
  years: 'In years, like 5.256',
  number: 'A number, like 1.42',
}

/**
 * Delivering a figures brief (an Exam P, FM or MAS-I project): each figure the
 * brief asks for, and the note. Under a figure is how it was read, so 0.52
 * typed for 0.52% is seen to be 52% before it counts. Every figure must read
 * as one of its kind and the note must say something before Deliver is on.
 * Delivered, the answers are final: the grade is worked out here, once, kept
 * on the attempt, and the results open.
 */
export function FiguresDeliverView({
  attempt,
  projectCase,
  onDelivered,
}: {
  attempt: ProjectAttempt
  projectCase: ProjectCase
  onDelivered: () => void
}) {
  const update = usePcpaAttempts(s => s.update)
  const [confirming, setConfirming] = useState(false)
  const locked = attemptPhase(attempt, Date.now()) !== 'open'

  const figures = projectCase.questions.filter(q => q.figure)
  const read = (id: string) => parseFigure(attempt.answers[id] ?? '', figures.find(q => q.id === id)!.figure!.unit)
  const filled = figures.filter(q => read(q.id) !== null).length
  const noteWords = (attempt.answers.note ?? '').trim().split(/\s+/).filter(Boolean).length
  const ready = filled === figures.length && noteWords > 0

  const checklist = [
    { label: 'Every figure filled in', ok: filled === figures.length, detail: `${filled} of ${figures.length}` },
    { label: 'Note written', ok: noteWords > 0, detail: noteWords ? `${noteWords} word${noteWords === 1 ? '' : 's'}` : 'not yet' },
  ]

  function deliver() {
    const grade = { ...gradeFigures(attempt.answers, generateCase(attempt.caseId, attempt.seed), projectCase.questions), points: projectCase.strongReport }
    const { correct, close, total } = figureScore(grade.figures)
    update(attempt.id, { submittedAt: Date.now(), grade, dataVersion: caseDataVersion(attempt.caseId) })
    trackProjectSubmitted({ project: attempt.caseId, mode: attempt.mode, language: attempt.language, right: correct, close, total })
    setConfirming(false)
    onDelivered()
  }

  return (
    <div className={cn(PROJECT_PAGE, 'gap-8')} data-testid="project-deliver">
      <header className="space-y-1">
        <h1 className="text-[28px] font-bold leading-[1.15] tracking-tight">Deliver</h1>
        <p className="text-[15px]">Work the figures out in Code, then enter them here. Your answers are saved as you type.</p>
      </header>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">Figures</h2>
        {figures.map((q, i) => {
          const value = attempt.answers[q.id] ?? ''
          const echo = readAs(value, q.figure!.unit)
          const hint = FIGURE_HINT[q.figure!.unit]
          return (
            <div key={q.id} className="space-y-2">
              <label htmlFor={`figure-${q.id}`} className="block text-[15px] font-medium">{i + 1}. {q.prompt}</label>
              <Input
                id={`figure-${q.id}`}
                value={value}
                disabled={locked}
                inputMode="decimal"
                placeholder={hint}
                aria-invalid={echo?.ok === false || undefined}
                aria-describedby={echo ? `figure-${q.id}-read` : undefined}
                onChange={e => update(attempt.id, a => ({ answers: { ...a.answers, [q.id]: e.target.value } }))}
                className="max-w-xs"
              />
              {echo && (
                <p id={`figure-${q.id}-read`} className={cn('text-[13px] font-medium tabular-nums', !echo.ok && ANSWER_TEXT.incorrect)} data-testid="figure-read">{echo.text}</p>
              )}
            </div>
          )
        })}
      </section>

      {projectCase.questions.filter(q => !q.figure).map(q => (
        <section key={q.id} className="space-y-2">
          <h2 className="text-lg font-semibold tracking-tight">Note</h2>
          <label htmlFor={`answer-${q.id}`} className="block text-[15px]">{q.prompt}</label>
          <textarea
            id={`answer-${q.id}`}
            value={attempt.answers[q.id] ?? ''}
            disabled={locked}
            onChange={e => update(attempt.id, a => ({ answers: { ...a.answers, [q.id]: e.target.value } }))}
            rows={5}
            className="w-full rounded-[14px] border-[1.5px] border-foreground bg-ground px-3 py-2 text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </section>
      ))}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold tracking-tight">Checklist</h2>
        <div className={cn(OUTLINE_CARD, 'divide-y divide-border overflow-hidden')}>
          {checklist.map(item => (
            <div key={item.label} className="flex items-center gap-3 px-4 py-2.5 text-[15px]">
              {item.ok ? <CheckMark className={cn('h-5 w-5', ANSWER_TEXT.correct)} /> : <XCircle className={cn('h-5 w-5 shrink-0', ANSWER_TEXT.incorrect)} aria-hidden />}
              <span className="flex-1">{item.label}</span>
              <span className="text-[13px]">{item.detail}</span>
            </div>
          ))}
        </div>
      </section>

      {!locked && (
        <div className="border-t border-border pt-6">
          <Button onClick={() => setConfirming(true)} disabled={!ready}>
            <Send className="mr-2 h-4 w-4" /> Deliver
          </Button>
        </div>
      )}

      {confirming && (
        <ProjectDialog
          title="Deliver your figures?"
          onClose={() => setConfirming(false)}
          footer={<>
            <Button variant="edge" size="sm" onClick={() => setConfirming(false)}>Keep working</Button>
            <Button size="sm" onClick={deliver} data-sound="mailSlot" data-sound-covers>Deliver</Button>
          </>}
        >
          <p className="text-[15px]">
            Your figures and note are final once delivered. The results open next: each figure against what this
            attempt's data give, and the problems planted in the data.
          </p>
        </ProjectDialog>
      )}
    </div>
  )
}
