import { cn } from '@/lib/utils'

interface TopicBadgeProps {
  label: string
  variant?: 'topic' | 'tag' | 'difficulty'
}

/**
 * A tag on a question: its exam, topic, difficulty or provenance. Every kind is
 * the same outlined pill in the text colour (style guide §13.1): a difficulty
 * carries no hue, since green and red on a redesigned screen mean an answer's
 * state (§13.3), and "hard" in red read as "wrong".
 */
const PILL = 'inline-flex items-center rounded-full border border-border bg-ground px-2.5 py-0.5 text-[13px] font-semibold text-foreground'

export function TopicBadge({ label, variant = 'topic' }: TopicBadgeProps) {
  return (
    <span className={cn(PILL, variant === 'difficulty' && 'capitalize')} data-variant={variant}>
      {label}
    </span>
  )
}
