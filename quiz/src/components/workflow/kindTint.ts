import type { CardKind } from '@/lib/workflowBoard'

/**
 * Each kind of step's mark: the stripe down a card's left edge on the board, and
 * its block in a library card's drawing. Neutral, in the text colour at three
 * strengths (style guide §13.1: hue is for answers only); the kind is also
 * named in words and by its icon on every card.
 */
export const KIND_TINT: Record<CardKind, string> = {
  source: 'hsl(var(--foreground) / 0.45)',
  data: 'hsl(var(--foreground) / 0.45)',
  tool: 'hsl(var(--foreground))',
  concept: 'hsl(var(--foreground) / 0.7)',
  workflow: 'hsl(var(--foreground) / 0.7)',
}
