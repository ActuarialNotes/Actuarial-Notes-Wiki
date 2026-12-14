import { locale } from '@fortune-sheet/core'

/**
 * **The spreadsheet's font is the app's.** Fortune-sheet draws a cell with no
 * font of its own in the first font of its list, Times New Roman, so every
 * figure in the question's sheet came out in a serif face no other screen
 * uses. The list's first entry is replaced with the system face the app's
 * text is set in (Tailwind's `font-sans` resolves to it), once, for every
 * Fortune-sheet in the app: the question's sheet and the Projects workspace's.
 *
 * Only the first entry changes, so a cell saved with another font of the list
 * (stored as its index) keeps it.
 */
export const SHEET_FONT = 'system-ui'

let done = false

export function applyAppFontToSheets(): void {
  if (done) return
  done = true
  const fonts = (locale({ lang: 'en' } as Parameters<typeof locale>[0]) as { fontarray?: string[] }).fontarray
  if (fonts?.length) fonts[0] = SHEET_FONT
}
