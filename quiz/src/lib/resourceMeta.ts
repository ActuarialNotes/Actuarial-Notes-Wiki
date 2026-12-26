import fm from 'front-matter'
import type { Element, ElementContent, Root } from 'hast'
import { rawGithubUrl } from '@/lib/github'
import { vaultMediaUrl } from '@/lib/vaultAssets'
import { copySources, type CopySource } from '@/lib/copyPlaces'

export { copySources, isbnDigits, type CopySource } from '@/lib/copyPlaces'

const IMAGE_EXT_RE = /\.(png|jpe?g|gif|svg|webp|avif)$/i

export interface ResourceMeta {
  title?: string
  author?: string
  year?: string
  edition?: string
  publisher?: string
  isbn?: string
  type?: string
  code?: string
  coverImageUrl?: string
  getCopyUrl?: string
  /**
   * Where a book with no authored link can be found, one row per place — the
   * "Get a copy" menu (`lib/copyPlaces.ts`), for a US reader; the menu asks
   * again for the reader's own region. Only set when `getCopyUrl` is itself the
   * ISBN search, so an authored link is never buried under a menu of guesses.
   */
  copySources?: CopySource[]
}

function extractUrl(value: string): string | undefined {
  const m = value.match(/\(([^)]+)\)/)
  return m ? m[1] : (value.startsWith('http') ? value : undefined)
}

/**
 * A library-catalogue search for a book, built from the ISBN its page already
 * transcribes.
 *
 * This exists because the alternative kept being wrong. WorldCat's
 * `/title/<n>` paths take an OCLC control number, so a title-and-author slug
 * written into that position ("…/title/mathematical-interest-theory-vaaler")
 * is a guess, and every one of those guesses 404s. Even a real control number
 * is a poor thing to author by hand: it pins one manifestation, so it can
 * quietly point at a different edition than the page describes.
 *
 * An ISBN search cannot be wrong in either way — it is derived from a number
 * taken off the book itself, and it names a search rather than claiming a
 * record exists. The URL shape is the one OCLC documents for deep links
 * (`worldcat.org/isbn/<isbn>`, which redirects here).
 *
 * Returns nothing unless the ISBN is a well-formed 10- or 13-character one:
 * no button at all beats a button onto an empty result page.
 */
export function librarySearchUrl(isbn?: string): string | undefined {
  return copySources(isbn)[0]?.url
}

export function parseResourceMeta(raw: string): ResourceMeta {
  let attrs: Record<string, unknown> = {}
  try {
    attrs = fm<Record<string, unknown>>(raw).attributes ?? {}
  } catch {
    return {}
  }
  const str = (v: unknown) => (v != null ? String(v).trim() || undefined : undefined)

  const isbn = str(attrs['ISBN'])
  // An authored link is where the source actually *is* — a publisher's PDF, a
  // standards body's page. Only when a page names no such place (a textbook
  // that is simply for sale) does the card fall back to finding it in a
  // library.
  const linkStr = str(attrs['Find at your local library at']) ?? str(attrs['Available from'])
  const authoredUrl = linkStr ? extractUrl(linkStr) : undefined
  const isbnSources = authoredUrl ? [] : copySources(isbn)
  const getCopyUrl = authoredUrl ?? isbnSources[0]?.url

  const body = raw.replace(/^---\n[\s\S]*?\n---\n?/, '')
  const imgMatch = /!\[\[([^\]|]+)\]\]/.exec(body)
  let coverImageUrl: string | undefined
  if (imgMatch) {
    const imgPath = imgMatch[1].trim()
    if (IMAGE_EXT_RE.test(imgPath)) {
      const resolved = imgPath.includes('/') ? imgPath : `Media/Attachments/${imgPath}`
      coverImageUrl = vaultMediaUrl(resolved) ?? rawGithubUrl(resolved)
    }
  }

  return {
    title: str(attrs['Title']),
    author: str(attrs['Authors']) ?? str(attrs['Author']),
    year: str(attrs['Year']),
    edition: str(attrs['Edition']),
    publisher: str(attrs['Publisher']),
    isbn,
    type: str(attrs['Type']),
    code: str(attrs['Code']),
    coverImageUrl,
    getCopyUrl,
    copySources: isbnSources.length > 0 ? isbnSources : undefined,
  }
}

/** Whether the resource's own link is a PDF, read in the app's reader. */
export function isPdfSource(meta: ResourceMeta): boolean {
  return meta.getCopyUrl ? /\.pdf$/i.test(meta.getCopyUrl) : false
}

/**
 * The site a resource's own (non-PDF) link goes to, named for its button:
 * "View on ClimateData.ca". The publisher's name when it is the site's own
 * address written another way (ClimateData.ca for climatedata.ca), else the
 * address without its "www.".
 */
export function copySiteName(meta: ResourceMeta): string | null {
  if (!meta.getCopyUrl) return null
  let host: string
  try {
    host = new URL(meta.getCopyUrl).hostname.replace(/^www\./i, '')
  } catch {
    return null
  }
  const publisher = meta.publisher?.trim()
  return publisher && publisher.toLowerCase() === host.toLowerCase() ? publisher : host
}

/** One bibliographic fact on a resource page's reference card. */
export interface ResourceFact {
  label: string
  value: string
}

/**
 * The bibliographic facts the reference card lists, in citation order:
 * edition (with its year), publisher, code, ISBN. Only what the frontmatter
 * holds — a page that names no edition shows its year alone, and a standard
 * whose publisher is its author says the body once.
 */
export function resourceFacts(meta: ResourceMeta): ResourceFact[] {
  const facts: ResourceFact[] = []
  if (meta.edition) {
    const withYear = meta.year && !meta.edition.includes(meta.year) ? `${meta.edition}, ${meta.year}` : meta.edition
    facts.push({ label: 'Edition', value: withYear })
  } else if (meta.year) {
    facts.push({ label: 'Year', value: meta.year })
  }
  if (meta.publisher && meta.publisher !== meta.author) facts.push({ label: 'Publisher', value: meta.publisher })
  if (meta.code) facts.push({ label: 'Code', value: meta.code })
  if (meta.isbn) facts.push({ label: 'ISBN', value: meta.isbn })
  return facts
}

// Remove the first cover image embed — it is shown in the metadata card instead.
export function stripFirstCoverImage(md: string): string {
  return md.replace(/!\[\[[^\]|]+\.(png|jpe?g|gif|svg|webp|avif)\]\][ \t]*\n?/i, '')
}

/**
 * One exam a resource is a reading for, as its page's `> [!info] On the
 * syllabus` callout states it (docs/resource-pages.md): the exam page linked,
 * the name it was linked under, and what of the resource that exam assigns.
 */
export interface SyllabusAssignment {
  /** The exam page's vault name — "Exam MAS-I (CAS)". */
  exam: string
  /** How the callout names it — "Exam MAS-I". */
  label: string
  /** The rest of the bullet, after its dash — objectives and chapters. */
  detail?: string
}

const SYLLABUS_CALLOUT_RE = /^>\s*\[!info\][-+]?\s+On the syllabus\s*$/i
const SYLLABUS_ENTRY_RE = /^>\s*[-*+]\s+\[\[([^\]|]+)(?:\|([^\]]+))?\]\]\s*(?:[—–-]\s*(.+))?$/

/**
 * Lift the "On the syllabus" callout out of a resource page, so the app can
 * draw it as its own card under the metadata card rather than as a callout
 * part-way down the article. The callout is removed only when every line of
 * it reads as an entry — anything the parser doesn't understand is left on
 * the page for the article to render as written.
 */
export function extractSyllabusAssignments(md: string): {
  markdown: string
  assignments: SyllabusAssignment[]
} {
  const lines = md.split('\n')
  const start = lines.findIndex(line => SYLLABUS_CALLOUT_RE.test(line))
  if (start < 0) return { markdown: md, assignments: [] }
  let end = start + 1
  const assignments: SyllabusAssignment[] = []
  for (; end < lines.length && lines[end].startsWith('>'); end++) {
    if (lines[end].replace(/^>\s*/, '') === '') continue
    const m = SYLLABUS_ENTRY_RE.exec(lines[end])
    if (!m) return { markdown: md, assignments: [] }
    const exam = m[1].trim()
    const detail = m[3]?.trim()
    assignments.push({
      exam,
      label: (m[2] ?? exam).trim(),
      ...(detail ? { detail: detail.charAt(0).toUpperCase() + detail.slice(1) } : {}),
    })
  }
  if (assignments.length === 0) return { markdown: md, assignments: [] }
  // Take one blank line after the callout with it, so no double gap is left.
  if (end < lines.length && lines[end].trim() === '') end++
  return {
    markdown: [...lines.slice(0, start), ...lines.slice(end)].join('\n'),
    assignments,
  }
}

export function preprocessResourceMarkdown(raw: string): string {
  return extractSyllabusAssignments(stripFirstCoverImage(raw)).markdown
}

// "1", "1.4", "1.4.2", "0.1", "1.01", "A.2", "1." — a chapter/section label.
// A lone letter isn't one ("A trending procedure…"), nor is a year ("2009 …").
const SECTION_LABEL_RE = /^(?:\d{1,3}(?:\.\d+)*|[A-Z](?:\.\d+)+)\.?\s+\S/

/** A list item that numbers itself — drawn without a marker. */
export const OUTLINE_ITEM_CLASS = 'outline-item'
/** A list every item of which numbers itself — drawn flush, without indent. */
export const OUTLINE_LIST_CLASS = 'outline-list'

/** An item's own words, without the lists nested under it. */
function ownText(node: Element | ElementContent): string {
  if (node.type === 'text') return node.value
  if (node.type !== 'element' || node.tagName === 'ul' || node.tagName === 'ol') return ''
  return node.children.map(ownText).join('')
}

function addClass(el: Element, name: string) {
  const cls = el.properties.className
  const list = Array.isArray(cls) ? cls.map(String) : typeof cls === 'string' ? cls.split(/\s+/) : []
  el.properties.className = [...list, name]
}

function markOutline(node: Root | Element) {
  for (const child of node.children) {
    if (child.type !== 'element') continue
    markOutline(child)
    if (child.tagName !== 'ul' && child.tagName !== 'ol') continue
    const items = child.children.filter((c): c is Element => c.type === 'element' && c.tagName === 'li')
    let labelled = 0
    for (const li of items) {
      if (!SECTION_LABEL_RE.test(ownText(li).trimStart())) continue
      addClass(li, OUTLINE_ITEM_CLASS)
      labelled++
    }
    if (items.length > 0 && labelled === items.length) addClass(child, OUTLINE_LIST_CLASS)
  }
}

/**
 * A book's table of contents already numbers itself ("1.4.2 Accumulated
 * Value…"), so a list marker beside such a row is a second, conflicting
 * numbering. This rehype plugin marks each row that carries its own section
 * label, and each list made only of such rows, so `RESOURCE_ARTICLE_CLASS`
 * can drop their markers. It decides row by row, not page by page: an ASOP's
 * numbered sections and the description bullets under them sit on one page,
 * and both are drawn the way they are on every other resource page.
 */
export function rehypeOutlineItems() {
  return (tree: Root) => markOutline(tree)
}

// Applied to the WikiArticle of every resource page, so one page's headings
// and lists look like the next one's: chapter headings sized closer to the
// entries they head, and a self-numbered row (rehypeOutlineItems) drawn
// without a marker, its nesting carried by the indent.
export const RESOURCE_ARTICLE_CLASS =
  'prose-h2:text-lg prose-h2:mt-5 prose-h2:mb-1 ' +
  '[&_li.outline-item]:list-none [&_li.outline-item]:pl-0 ' +
  '[&_.outline-list]:pl-0 [&_li>.outline-list]:pl-4'
