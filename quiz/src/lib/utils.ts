import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/**
 * The type ramp's names (tailwind.config.ts `fontSize`, style guide §13.14).
 * tailwind-merge takes an unknown `text-…` for a colour, and would drop
 * `text-title` beside `text-foreground`; this says they are sizes.
 */
export const TYPE_RAMP = ['caption', 'footnote', 'subhead', 'body', 'title', 'display', 'figure', 'hero'] as const

const twMerge = extendTailwindMerge({
  extend: { classGroups: { 'font-size': [{ text: [...TYPE_RAMP] }] } },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
