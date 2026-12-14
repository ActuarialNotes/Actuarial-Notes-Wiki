import { cn } from '@/lib/utils'

/**
 * **The** mark for an exam in Beta (`lib/examStatus.ts`): a bold B in a small
 * outlined square, the same object wherever an exam's status is shown — the
 * exam rows, the exam switcher, Add an exam, the study guide's status line and
 * the Quiz screen. Screen readers hear "Beta".
 *
 * `sm` sits beside a 13–17px title; `xs` inside a line of 13px text.
 */
export function BetaMark({ size = 'sm', className }: { size?: 'xs' | 'sm'; className?: string }) {
  return (
    <span
      title="Beta"
      data-testid="beta-mark"
      className={cn(
        'inline-flex shrink-0 select-none items-center justify-center rounded-[5px] border-[1.5px] border-current font-bold leading-none',
        size === 'xs' ? 'h-4 w-4 text-[10px]' : 'h-5 w-5 text-[12px]',
        className,
      )}
    >
      <span aria-hidden="true">B</span>
      <span className="sr-only">Beta</span>
    </span>
  )
}
