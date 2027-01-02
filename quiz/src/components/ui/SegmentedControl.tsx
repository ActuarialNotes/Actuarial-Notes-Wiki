import { useRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { playSound } from '@/lib/soundEngine'
import type { SoundEvent } from '@/lib/soundConfig'

/**
 * The app's segmented control: a small row of mutually exclusive choices.
 *
 * Four of these had been hand-rolled (the quiz builder's mode, count and
 * exam-body pickers, and the Study Guides body picker) in two different shapes,
 * none of them announcing themselves as a group of choices. This is the one
 * shape, with the radiogroup semantics that come with it — arrow keys move
 * between options, and `role="radio"` also earns the app's `select` cue from
 * the delegated sound listener (see docs/sound-design.md).
 *
 * The selected option is deliberately a *raised neutral* rather than a
 * `bg-primary` fill: a segmented control is a refinement, not the view's
 * primary action, and a solid primary here competes with the button that
 * actually commits (style guide §1.2).
 */

export interface SegmentedOption<T extends string> {
  value: T
  label: ReactNode
  /** Accessible name, when `label` alone doesn't read well (icons, counts). */
  ariaLabel?: string
  /** Relative width. Defaults to 1; give a wider option 2. */
  flex?: number
  disabled?: boolean
}

interface SegmentedControlProps<T extends string> {
  value: T
  onChange: (value: T) => void
  options: SegmentedOption<T>[]
  /** Accessible name for the group as a whole, e.g. "Question count". */
  label: string
  /**
   * `xs` is a view toggle tucked beside the thing it changes; `xl` fits a
   * two-line label — a name with a short line under it.
   */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  /**
   * Fully rounded ends, for a control that sits beside a page title rather than
   * inside a form: at that size the default radius reads as a stray box, while
   * a pill reads as one object you flip (style guide §4).
   */
  pill?: boolean
  /**
   * Size each option to its label, with the same padding either side, rather
   * than splitting the width evenly — even widths leave a short label floating
   * in space beside a long one that nearly fills its segment.
   */
  fit?: boolean
  /**
   * A grey track with a raised thumb that slides to the choice, every option
   * the same width: for a switch over the figures below it (Analytics' days),
   * where a solid pick would outweigh them.
   */
  tray?: boolean
  /** A cue in place of `select` for picking an option (docs/sound-design.md). */
  sound?: SoundEvent
  className?: string
}

const SIZES = {
  xs: 'h-7 text-[13px]',
  sm: 'h-9',
  md: 'h-10',
  lg: 'h-11',
  xl: 'h-14',
} as const

export function SegmentedControl<T extends string>({
  value,
  onChange,
  options,
  label,
  size = 'md',
  pill = false,
  fit = false,
  tray = false,
  sound,
  className,
}: SegmentedControlProps<T>) {
  const groupRef = useRef<HTMLDivElement>(null)

  // Arrow keys move the selection, wrapping at both ends — what a radiogroup is
  // expected to do, and the reason this is a group rather than loose buttons.
  function handleKeyDown(e: React.KeyboardEvent) {
    const delta = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1
      : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1
      : 0
    if (delta === 0) return
    const enabled = options.filter(o => !o.disabled)
    if (enabled.length === 0) return
    e.preventDefault()
    const at = enabled.findIndex(o => o.value === value)
    const next = enabled[(at + delta + enabled.length) % enabled.length]
    // An arrow key is a pick the delegated press listener never sees.
    if (next.value !== value) playSound(sound ?? 'select')
    onChange(next.value)
    // Move focus with the selection so the next arrow press continues from here.
    const btn = groupRef.current?.querySelector<HTMLButtonElement>(
      `[data-segment="${CSS.escape(next.value)}"]`,
    )
    btn?.focus()
  }

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label={label}
      onKeyDown={handleKeyDown}
      className={cn(
        // Ink (style guide §7.0): no tray — the options are words, and the
        // chosen one goes solid in the pick.
        'flex items-center',
        tray ? 'relative rounded-full bg-foreground/[0.07] p-[3px] dark:bg-foreground/[0.14]' : 'gap-1',
        className,
      )}
    >
      {tray && (
        <span
          aria-hidden="true"
          className="absolute inset-y-[3px] left-[3px] rounded-full bg-card shadow-[0_1px_4px_rgba(0,0,0,0.18)] transition-transform duration-300 ease-out motion-reduce:transition-none dark:bg-foreground/25"
          style={{
            width: `calc((100% - 6px) / ${options.length})`,
            transform: `translateX(${100 * Math.max(0, options.findIndex(o => o.value === value))}%)`,
          }}
        />
      )}
      {options.map(option => {
        const isActive = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={option.ariaLabel}
            data-segment={option.value}
            data-sound={sound}
            disabled={option.disabled}
            // Only the selected option is in the tab order; arrows move within
            // the group. This is the standard radiogroup interaction.
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(option.value)}
            style={{ flex: fit ? 'none' : (tray ? 1 : option.flex ?? 1) }}
            className={cn(
              'flex min-w-0 items-center justify-center gap-1.5 text-sm font-medium transition-colors',
              'rounded-full',
              pill ? 'px-4' : 'px-3',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background',
              'disabled:pointer-events-none disabled:opacity-40',
              SIZES[size],
              tray
                ? cn('relative text-foreground', isActive && 'font-semibold')
                : isActive
                ? 'bg-pick font-semibold text-pick-foreground'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
