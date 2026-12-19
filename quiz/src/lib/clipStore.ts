// **Your clips**: what the clipping tool saved (docs/actuarial-tools.md §20),
// kept in this browser. Pure: the record's shape, reading it back field by
// field (it is the browser's storage, so anything may be in it), and the
// numbers every number field's value sheet offers from it. The store that
// reads and writes localStorage is `stores/clips.ts`.

import { clipFigures as figuresOf, type ClipNumber } from './clip'

/** Where a clip was taken: the page, and for a PDF the document and its page. */
export interface ClipSource {
  title: string
  path: string
  /** A PDF's own address, and the page clipped. */
  document?: string
  page?: number
}

export interface Clip {
  id: string
  /** When it was clipped, ms since the epoch. */
  at: number
  /** The reader's own name for it; the source's title until they give one. */
  name: string
  source: ClipSource
  text: string
  table: string[][] | null
  /** A picture of the box, as a data URL, when something under it was a picture or a PDF page. */
  image: string | null
}

export const CLIPS_KEY = 'actuarial_clips_v1'
/** The most clips kept: the oldest goes when another is saved. */
export const CLIPS_MAX = 40
/** A picture past this size (characters of data URL) isn't kept with its clip; the text and table are. */
export const IMAGE_MAX = 900_000

const isObject = (v: unknown): v is Record<string, unknown> => v !== null && typeof v === 'object' && !Array.isArray(v)

function readClip(raw: unknown): Clip | null {
  if (!isObject(raw)) return null
  const { id, at, name, source, text, table, image } = raw
  if (typeof id !== 'string' || typeof at !== 'number' || typeof text !== 'string' || !isObject(source)) return null
  if (typeof source.title !== 'string' || typeof source.path !== 'string') return null
  const rows = Array.isArray(table) && table.every(r => Array.isArray(r) && r.every(c => typeof c === 'string')) ? (table as string[][]) : null
  return {
    id,
    at,
    name: typeof name === 'string' && name.trim() ? name : source.title,
    source: {
      title: source.title,
      path: source.path,
      ...(typeof source.document === 'string' ? { document: source.document } : {}),
      ...(typeof source.page === 'number' ? { page: source.page } : {}),
    },
    text,
    table: rows && rows.length ? rows : null,
    image: typeof image === 'string' && image.startsWith('data:image/') ? image : null,
  }
}

/** The stored clips, newest first; anything unreadable is dropped. */
export function parseClips(text: string | null): Clip[] {
  if (!text) return []
  try {
    const raw: unknown = JSON.parse(text)
    if (!Array.isArray(raw)) return []
    return raw.map(readClip).filter((c): c is Clip => c !== null).sort((a, b) => b.at - a.at).slice(0, CLIPS_MAX)
  } catch {
    return []
  }
}

/** A clip added at the front, its picture dropped if it is too large to keep, the oldest past the limit gone. */
export function withClip(list: readonly Clip[], clip: Clip): Clip[] {
  const kept = clip.image && clip.image.length > IMAGE_MAX ? { ...clip, image: null } : clip
  return [kept, ...list.filter(c => c.id !== clip.id)].slice(0, CLIPS_MAX)
}

export function withoutClip(list: readonly Clip[], id: string): Clip[] {
  return list.filter(c => c.id !== id)
}

export function renamed(list: readonly Clip[], id: string, name: string): Clip[] {
  return list.map(c => (c.id === id ? { ...c, name: name.trim() || c.source.title } : c))
}

/** A figure offered from a clip, with the clip it came from. */
export interface ClipFigure extends ClipNumber {
  clipId: string
  clipName: string
}

/**
 * The figures a value sheet offers: each clip's numbers, newest clip first,
 * the same figure from the same clip once. A field for a percent is offered
 * percents first, since that is most likely what it wants.
 */
export function clipFigures(clips: readonly Clip[], opts: { percent?: boolean; max?: number } = {}): ClipFigure[] {
  const max = opts.max ?? 12
  const out: ClipFigure[] = []
  for (const clip of clips) {
    const seen = new Set<string>()
    for (const n of figuresOf(clip.text, clip.table)) {
      const key = `${n.value}|${n.percent}`
      if (seen.has(key)) continue
      seen.add(key)
      out.push({ ...n, clipId: clip.id, clipName: clip.name })
    }
  }
  const ordered = opts.percent ? [...out.filter(f => f.percent), ...out.filter(f => !f.percent)] : out
  return ordered.slice(0, max)
}
