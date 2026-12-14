import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { EXAM_STATUS_NOTICE } from '@/components/FloatingSearchBar'
import { EXAM_STATUS_POINTS, type ExamStatus } from '@/lib/examStatus'
import { cn } from '@/lib/utils'

/**
 * The Quiz screen's word on how far along an exam's material is: one small
 * outlined line (the status's mark, its name and the short sentence) that
 * unfolds what the status means, point by point. It replaced a full notice
 * above the quiz card, which pushed Start down the screen for something read
 * once. A ready exam has none.
 */
export function ExamStatusLine({ status, className }: { status: ExamStatus; className?: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  if (status === 'ready') return null
  const { icon: Icon, title, short } = EXAM_STATUS_NOTICE[status]
  const points = EXAM_STATUS_POINTS[status]
  return (
    <div
      data-testid="exam-status-line"
      className={cn(
        'rounded-xl border border-border text-[13px]',
        status === 'development' && 'border-dashed',
        className,
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(o => !o)}
        className="flex min-h-[36px] w-full items-center gap-2 rounded-xl px-3 py-1.5 text-left transition-colors hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="min-w-0 flex-1 truncate">
          <span className="font-semibold">{title}</span>
          <span aria-hidden="true"> · </span>
          {short}
        </span>
        <span className="shrink-0 font-semibold">{open ? 'Less' : 'Details'}</span>
        <ChevronDown
          className={cn('h-3.5 w-3.5 shrink-0 transition-transform', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>
      {open && (
        <ul id={id} className="flex flex-col gap-2 border-t border-border px-3 pb-3 pt-2.5">
          {points.map(p => (
            <li key={p.label} className="leading-snug">
              <span className="font-semibold">{/[.?!]$/.test(p.label) ? p.label : `${p.label}.`}</span> {p.detail}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
