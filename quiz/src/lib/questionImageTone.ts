import tones from '@/data/questionImageTones.json'

/**
 * How a question's exam diagram is shown in dark mode
 * (`docs/image-refresh-plan.md`, decision I4).
 *
 * The diagrams are scans cut from the examining body's PDFs: white paper with
 * print on it, a bright slab on the app's black ground. A greyscale scan on
 * white paper is inverted, so the page goes black and the print white. A scan
 * with colour, or on paper that isn't white, keeps what the examiners drew and
 * sits on a white plate instead. Light mode shows every one as it is.
 *
 * Which scans invert is decided once, from the pixels, by
 * `scripts/question_image_tones.py` (`data/questionImageTones.json`).
 */

const INVERT: ReadonlySet<string> = new Set(tones.invert)

export type ImageTone = 'invert' | 'plate'

/** A scan's dark-mode treatment, or null for an image that isn't a scan in `Media/Attachments/`. */
export function questionImageTone(src: string | undefined): ImageTone | null {
  if (!src) return null
  const path = src.split(/[?#]/)[0]
  const m = /\/Media\/Attachments\/([^/]+\.(?:png|jpe?g|gif|webp))$/i.exec(path)
  if (!m) return null
  let name: string
  try {
    name = decodeURIComponent(m[1])
  } catch {
    return null
  }
  return INVERT.has(name) ? 'invert' : 'plate'
}

/** The classes that apply a tone; dark mode only. */
export const IMAGE_TONE_CLASS: Record<ImageTone, string> = {
  invert: 'dark:invert',
  plate: 'dark:rounded-[18px] dark:bg-white dark:p-3',
}
