import { useState } from 'react'
import { Send, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { Input } from '@/components/ui/input'
import { CheckMark } from '@/components/CheckMark'
import { ProjectDialog } from './shared'
import type { FigureUnit, ProjectCase } from '@/data/pcpaProjects'
import { usePcpaAttempts } from '@/hooks/usePcpaAttempts'
import { attemptPhase, type ProjectAttempt } from '@/lib/pcpaAttempt'
import { parseFigure } from '@/lib/figureGrade'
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
 * Handing back a figures brief (an Exam P, FM or MAS-I project): each figure the brief asks
 * for, and the note. Every figure must read as a number and the note must say
 * something before Submit is on; once submitted, the answers are final and the
 * results open.
 */
export function FiguresSubmitView({
  attempt,
  projectCase,
  onSubmitted,
}: {
  attempt: ProjectAttempt
  projectCase: ProjectCase
  onSubmitted: () => void
}) {
  const update = usePcpaAttempts(s => s.update)
  const [confirming, setConfirming] = useState(false)
  const locked = attemptPhase(attempt, Date.now()) !== 'open'

  const figures = projectCase.questions.filter(q => q.figure)
  const read = (id: string) => parseFigure(attempt.answers[id] ?? '', figures.find(q => q.id === id)!.figure!.unit)
  const filled = figures.filter(q => read(q.id) !== null).length
  const typedBad = figures.filter(q => (attempt.answers[q.id] ?? '').trim() !== '' && read(q.id) === null)
  const noteWords = (attempt.answers.note ?? '').trim().split(/\s+/).filter(Boolean).length
  const ready = filled === figures.length && noteWords > 0

  const checklist = [
    { label: 'Every figure filled in', ok: filled === figures.length, detail: `${filled} of ${figures.length}` },
    { label: 'Note written', ok: noteWords > 0, detail: noteWords ? `${noteWords} word${noteWords === 1 ? '' : 's'}` : 'not yet' },
  ]

  function submit() {
    update(attempt.id, { submittedAt: Date.now() })
    setConfirming(false)
    onSubmitted()
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8 px-4 py-6 pb-24">
      <header className="space-y-1">
        <h1 className="text-display font-bold leading-[1.15] tracking-tight">Hand back</h1>
        <p className="text-[15px]">
          {attempt.submittedAt
            ? `Handed back ${new Date(attempt.submittedAt).toLocaleString()}. Your answers are final.`
            : 'Work the figures out in the workspace, then enter them here. Your answers are saved as you type.'}
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">Figures</h2>
        {figures.map((q, i) => {
          const value = attempt.answers[q.id] ?? ''
          const bad = typedBad.includes(q)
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
                aria-invalid={bad || undefined}
                onChange={e => update(attempt.id, a => ({ answers: { ...a.answers, [q.id]: e.target.value } }))}
                className="max-w-xs"
              />
              {bad && <p className={cn('text-[13px] font-medium', ANSWER_TEXT.incorrect)}>That doesn't read as a number.</p>}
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
            <Send className="mr-2 h-4 w-4" /> Hand back
          </Button>
        </div>
      )}

      {confirming && (
        <ProjectDialog
          title="Hand back your figures?"
          onClose={() => setConfirming(false)}
          footer={<>
            <Button variant="edge" size="sm" onClick={() => setConfirming(false)}>Keep working</Button>
            <Button size="sm" onClick={submit} data-sound="mailSlot" data-sound-covers>Hand back</Button>
          </>}
        >
          <p className="text-[15px]">
            Your figures and note are final once handed back. The results open next: each figure against what this
            attempt's data give, and the problems planted in the data.
          </p>
        </ProjectDialog>
      )}
    </div>
  )
}
