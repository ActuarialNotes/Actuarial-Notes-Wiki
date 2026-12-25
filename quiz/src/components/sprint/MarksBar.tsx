import { ANSWER_SOLID } from '@/lib/answerState'
import { cn } from '@/lib/utils'

/** A sprint's answers in order, green and red. */
export function MarksBar({ marks }: { marks: readonly boolean[] }) {
  const right = marks.filter(Boolean).length
  return (
    <div className="flex gap-[3px]" role="img" aria-label={`${right} of ${marks.length} right`}>
      {marks.map((ok, i) => (
        <span key={i} className={cn('h-1.5 flex-1 rounded-full', ANSWER_SOLID[ok ? 'correct' : 'incorrect'])} />
      ))}
    </div>
  )
}
