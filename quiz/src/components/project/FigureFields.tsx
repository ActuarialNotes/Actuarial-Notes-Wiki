import { Input } from '@/components/ui/input'
import { CheckMark } from '@/components/CheckMark'
import type { FigureUnit, ProjectCase } from '@/data/pcpaProjects'
import { usePcpaAttempts } from '@/hooks/usePcpaAttempts'
import type { ProjectAttempt } from '@/lib/pcpaAttempt'
import { parseFigure } from '@/lib/figureGrade'
import { ANSWER_TEXT } from '@/lib/answerState'
import { cn } from '@/lib/utils'

/** What a figure's field says before anything is typed, by its unit. */
const FIGURE_HINT: Record<FigureUnit, string> = {
  probability: 'A probability, like 0.247 or 24.7%',
  dollars: 'In dollars, like 412.50',
  rate: 'A rate, like 5.812%',
  years: 'In years, like 5.256',
}

/**
 * The figures a figures brief asks for, one field each, saved as they are
 * typed. A field that reads as a number is ticked. Drawn on the Deliver view
 * and in the Work view's Answers popup (`idPrefix` keeps their ids apart).
 */
export function FigureFields({
  attempt,
  projectCase,
  locked,
  idPrefix = 'figure',
}: {
  attempt: ProjectAttempt
  projectCase: ProjectCase
  locked: boolean
  idPrefix?: string
}) {
  const update = usePcpaAttempts(s => s.update)
  return (
    <div className="space-y-4">
      {projectCase.questions.filter(q => q.figure).map((q, i) => {
        const value = attempt.answers[q.id] ?? ''
        const ok = parseFigure(value, q.figure!.unit) !== null
        const bad = value.trim() !== '' && !ok
        const id = `${idPrefix}-${q.id}`
        return (
          <div key={q.id} className="space-y-2">
            <label htmlFor={id} className="block text-[15px] font-medium">{i + 1}. {q.prompt}</label>
            <div className="flex items-center gap-2.5">
              <Input
                id={id}
                value={value}
                disabled={locked}
                inputMode="decimal"
                placeholder={FIGURE_HINT[q.figure!.unit]}
                aria-invalid={bad || undefined}
                onChange={e => update(attempt.id, a => ({ answers: { ...a.answers, [q.id]: e.target.value } }))}
                className="h-12 min-w-0 flex-1 text-base"
              />
              {ok
                ? <CheckMark className="h-5 w-5 shrink-0 text-foreground" aria-label="Filled in" />
                : <span aria-hidden className="box-border h-5 w-5 shrink-0 rounded-full border-[1.5px] border-foreground" />}
            </div>
            {bad && <p className={cn('text-[13px] font-medium', ANSWER_TEXT.incorrect)}>That doesn't read as a number.</p>}
          </div>
        )
      })}
    </div>
  )
}
