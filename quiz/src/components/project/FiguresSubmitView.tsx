import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ProjectDialog } from './shared'
import { FigureFields } from './FigureFields'
import { figuresProgress } from '@/lib/figureGrade'
import type { ProjectCase } from '@/data/pcpaProjects'
import { usePcpaAttempts } from '@/hooks/usePcpaAttempts'
import { attemptPhase, type ProjectAttempt } from '@/lib/pcpaAttempt'

/**
 * Delivering a figures brief (an Exam P or FM project): each figure the brief
 * asks for, and the note. Every figure must read as a number and the note must
 * say something before Deliver is on; the line over the button says what is
 * in. Once delivered, the answers are final and the results open.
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
  const { filled, total, noteWords, ready } = figuresProgress(attempt, projectCase)

  function submit() {
    update(attempt.id, { submittedAt: Date.now() })
    setConfirming(false)
    onSubmitted()
  }

  return (
    <div className="flex min-h-full flex-col">
      <div className="mx-auto w-full max-w-2xl flex-1 space-y-6 px-5 py-6">
        <header className="space-y-1">
          <h1 className="text-[28px] font-bold leading-[1.15] tracking-tight">Deliver</h1>
          {attempt.submittedAt && <p className="text-[15px]">Delivered {new Date(attempt.submittedAt).toLocaleString()}. Your answers are final.</p>}
        </header>

        <FigureFields attempt={attempt} projectCase={projectCase} locked={locked} />

        {projectCase.questions.filter(q => !q.figure).map(q => (
          <div key={q.id} className="space-y-2">
            <label htmlFor={`answer-${q.id}`} className="block text-[15px] font-medium">{q.prompt}</label>
            <textarea
              id={`answer-${q.id}`}
              value={attempt.answers[q.id] ?? ''}
              disabled={locked}
              onChange={e => update(attempt.id, a => ({ answers: { ...a.answers, [q.id]: e.target.value } }))}
              rows={5}
              className="w-full rounded-[14px] border-[1.5px] border-foreground bg-ground px-3 py-2 text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        ))}
      </div>

      {!locked && (
        <div className="sticky bottom-0 shrink-0 border-t border-border bg-ground px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3">
          <div className="mx-auto flex w-full max-w-xl flex-col gap-2.5">
            <p className="text-center text-sm font-medium tabular-nums" data-testid="deliver-status">
              {filled} of {total} figures · {noteWords ? `Note, ${noteWords} word${noteWords === 1 ? '' : 's'}` : 'Note not written'}
            </p>
            <Button size="main" className="w-full" onClick={() => setConfirming(true)} disabled={!ready}>Deliver</Button>
          </div>
        </div>
      )}

      {confirming && (
        <ProjectDialog
          title="Deliver your figures?"
          onClose={() => setConfirming(false)}
          footer={<>
            <Button variant="edge" size="sm" onClick={() => setConfirming(false)}>Keep working</Button>
            <Button size="sm" onClick={submit} data-sound="mailSlot" data-sound-covers>Deliver</Button>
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
