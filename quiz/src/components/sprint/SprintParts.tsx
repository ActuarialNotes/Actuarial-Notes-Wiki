import { Fragment } from 'react'
import { CheckMark } from '@/components/CheckMark'
import { MarkdownText } from '@/components/MarkdownText'
import type { Calculation } from '@/data/sprintSkills'
import { AUTOMATIC_SECONDS, isAutomatic, skillSeconds } from '@/lib/sprint'
import type { SkillTimes } from '@/lib/sprintStore'
import { cn } from '@/lib/utils'

// The pieces the Sprints screens share (docs/sprints.md).

/** A skill's bar runs to this many seconds; a slower one fills it. */
const BAR_SECONDS = 12

const italics = (text: string) => text.split('*').map((piece, i) => (i % 2 ? <i key={i}>{piece}</i> : piece))

/** A label with its letters in italics and its powers raised: `*v*ⁿ`, `*e*^{0.5}` (data/sprintSkills.ts). */
export function MathLabel({ children }: { children: string }) {
  return (
    <>
      {children.split(/\^\{([^}]*)\}/).map((piece, i) => (
        <Fragment key={i}>{i % 2 ? <sup className="text-[0.7em]">{italics(piece)}</sup> : italics(piece)}</Fragment>
      ))}
    </>
  )
}

/** The same label as a screen reader says it. */
export function plainLabel(label: string): string {
  return label.replace(/\^\{([^}]*)\}/g, ' to the power $1').replace(/\*/g, '')
}

/**
 * One formula. The braces keep KaTeX from breaking a long one in two: it
 * scrolls instead. On a card, which is itself pressed, it breaks (`wrap`).
 */
export function FormulaLine({ formula, wrap = false, className }: { formula: string; wrap?: boolean; className?: string }) {
  return (
    <span className={cn('block', !wrap && 'overflow-x-auto overflow-y-hidden', className)} data-math-magnify="none">
      <MarkdownText inline>{wrap ? `$\\displaystyle ${formula}$` : `$\\displaystyle {${formula}}$`}</MarkdownText>
    </span>
  )
}

/**
 * A calculation's formula, with what its letters are. It doesn't magnify on a
 * tap (lib/mathFocus.ts): a dialog over the sprint would stop the clock.
 */
export function Formula({ calculation, className }: {
  calculation: Pick<Calculation, 'formula' | 'where'>
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)} data-math-magnify="none">
      <FormulaLine formula={calculation.formula} className="py-1 text-base sm:text-lg" />
      {calculation.where && <p className="text-[15px]"><MathLabel>{calculation.where}</MathLabel></p>}
    </div>
  )
}

export function secondsText(seconds: number): string {
  return `${seconds.toFixed(1)} s`
}

/**
 * One skill's time against the five-second line: before a sprint with its
 * formulas under its name, on the results with the time it was.
 */
export function SkillRow({ name, formulas = [], times, before = null }: {
  name: string
  formulas?: readonly string[]
  times: SkillTimes | undefined
  before?: number | null
}) {
  const seconds = skillSeconds(times)
  const moved = seconds !== null && before !== null && secondsText(before) !== secondsText(seconds)
  return (
    <li className="border-b border-border py-3" data-testid="sprint-skill">
      <div className="flex min-h-[24px] items-center gap-2.5 text-base">
        <span className="min-w-0 flex-1 font-medium leading-snug">{name}</span>
        {isAutomatic(times) && <CheckMark className="h-5 w-5 shrink-0" label="Automatic" />}
        <span className="shrink-0 text-[15px] tabular-nums">
          {seconds === null ? 'Not tried yet' : (
            <>
              {moved && <>{secondsText(before)} <span aria-label="to">→</span> </>}
              <span className="font-semibold">{secondsText(seconds)}</span>
            </>
          )}
        </span>
      </div>
      {formulas.map(formula => <FormulaLine key={formula} formula={formula} className="mt-1 py-0.5 text-[15px]" />)}
      {seconds !== null && (
        <div className="relative mt-2.5 h-1.5 rounded-full bg-border" aria-hidden="true">
          <span
            className="absolute inset-y-0 left-0 rounded-full bg-foreground"
            style={{ width: `${Math.min(100, (seconds / BAR_SECONDS) * 100)}%` }}
          />
          <span
            className="absolute -inset-y-1 w-[3px] -translate-x-1/2 rounded-full border-x border-ground bg-foreground"
            style={{ left: `${(AUTOMATIC_SECONDS / BAR_SECONDS) * 100}%`, boxSizing: 'content-box' }}
          />
        </div>
      )}
    </li>
  )
}
