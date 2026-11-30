// An exam as a row of a grouped list (`components/ui/ListPanel.tsx`) — the one
// way the Quiz tab and the Study Guides tab list exams, so the same exam is the
// same object on both: its logo, its name with the material's status beside it,
// its topic, a line of facts, and a chevron.
//
// The two tabs differ only in what the facts are (a question count on one, how
// ready the reader is on the other) and where the row goes, so those are the
// props; everything about how an exam *looks* lives here. They used to be two
// card components, kept in step by hand and by comment — and they drifted.
//
// The exam's colour (`lib/examColors.ts`) is on its logo and nowhere else on
// the row (style guide §13.1); the press and hover wash is `ListRow`'s own.

import type { ReactNode } from 'react'
import { Hammer } from 'lucide-react'
import { ExamLogo } from '@/components/ExamLogo'
import { ListRow } from '@/components/ui/ListPanel'
import { EXAM_STATUS_LABEL, type ExamStatus } from '@/lib/examStatus'

export function ExamRow({
  examKey,
  title,
  topic,
  status,
  meta,
  trailing,
  to,
  onClick,
  tourId,
}: {
  /** The `exam_progress` key: `P`, `FM`, `MAS-I`, `CAS-5`, … */
  examKey: string
  title: string
  topic?: string | null
  /** How far along the exam's material is (`lib/examStatus.ts`). */
  status: ExamStatus
  /** The facts under the topic — `ExamRowMeta` keeps their separators. */
  meta?: ReactNode
  /** Before the chevron: today's plan count, a completed check. */
  trailing?: ReactNode
  to?: string
  onClick?: () => void
  tourId?: string
}) {
  const inDevelopment = status === 'development'

  return (
    <ListRow
      to={to}
      onClick={onClick}
      data-tour={tourId}
      // Decorative: the title beside it names the exam. An unbuilt exam keeps
      // its hue as a tint rather than a fill, so it never reads as material
      // to study from.
      leading={<ExamLogo examKey={examKey} size="lg" muted={inDevelopment} />}
      title={title}
      tag={<ExamStatusTag status={status} />}
      subtitle={topic}
      meta={meta}
      trailing={trailing}
      dimmed={inDevelopment}
    />
  )
}

/**
 * The dashed *In Development* tag: what isn't ready yet, an exam's material or
 * Workflows on Apply (roadmap A15).
 */
export function DevelopmentTag({ label = 'In Development' }: { label?: string }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border-[1.5px] border-dashed border-foreground px-[7px] py-px text-[13px] font-bold" data-testid="development-tag">
      <Hammer className="h-3 w-3" aria-hidden />
      {label}
    </span>
  )
}

/**
 * The material's status, as a tag beside the exam's name: an outlined word, as
 * the exam switcher draws it, and dashed for In Development, the "nothing here
 * yet" material. A finished exam (P, FM) carries none.
 */
function ExamStatusTag({ status }: { status: ExamStatus }) {
  const label = EXAM_STATUS_LABEL[status]
  if (!label) return null
  return status === 'development' ? (
    <DevelopmentTag label={label} />
  ) : (
    <span className="inline-flex shrink-0 items-center rounded-lg border-[1.5px] border-foreground px-[7px] py-px text-[13px] font-bold">
      {label}
    </span>
  )
}

/**
 * The row's facts, in order, with a dot between each — plain text, so nothing
 * under the title looks like a control. Empty entries are skipped, so a caller
 * can list what *might* be known.
 */
export function ExamRowMeta({ items }: { items: ReactNode[] }) {
  const shown = items.filter(item => item !== null && item !== undefined && item !== false && item !== '')
  if (shown.length === 0) return null
  return (
    <>
      {shown.map((item, i) => (
        <span key={i} className="contents">
          {i > 0 && <span aria-hidden className="opacity-60">·</span>}
          <span>{item}</span>
        </span>
      ))}
    </>
  )
}

/** A scheduled exam date in the meta line, set a weight heavier than the facts beside it. */
export function ExamDateMeta({ children }: { children: ReactNode }) {
  return <span className="font-bold">{children}</span>
}
