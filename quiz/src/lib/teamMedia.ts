// The pictures and icons a Community Project is drawn with (docs/team-projects.md,
// "Pictures and icons"). Nothing here is made up for the project: a picture is
// one the vault already has — a concept's generated figure (Media/Figures) or
// a resource page's cover — and an icon is read off the words the brief already
// uses. Pure, with relative imports only, so the vite config can build the list
// of pictures with it (`virtual:team-media`).

/** What the build knows about the vault's pictures, for the project screens. */
export interface TeamMedia {
  /** Every generated concept figure, by file name (`Flood_Insurance.svg`). */
  figures: string[]
  /** A resource or concept page's path → the vault path of its first picture. */
  covers: Record<string, string>
}

export const EMPTY_TEAM_MEDIA: TeamMedia = { figures: [], covers: {} }

const IMAGE_EXT = /\.(png|jpe?g|gif|svg|webp|avif)$/i

/** A concept's figure's file name: its name with spaces as underscores (`scripts/generate_concept_figures.py`). */
export function figureFileName(concept: string): string {
  return `${concept.trim().replace(/\s+/g, '_')}.svg`
}

/** The vault path of a concept's figure, or null when the vault draws none. */
export function conceptFigurePath(concept: string, figures: ReadonlySet<string>): string | null {
  const file = figureFileName(concept)
  return figures.has(file) ? `Media/Figures/${file}` : null
}

/**
 * A page's first picture, as the vault path the build serves: an Obsidian embed
 * (`![[X - Cover.svg]]`, a bare file name under Media/Attachments) or a path
 * under Media/. Null when the page has none.
 */
export function firstPicture(markdown: string): string | null {
  const m = /!\[\[([^\]|#]+)(?:[|#][^\]]*)?\]\]/.exec(markdown)
  if (!m) return null
  const target = m[1].trim()
  if (!IMAGE_EXT.test(target)) return null
  const path = target.includes('/') ? target : `Media/Attachments/${target}`
  return path.startsWith('Media/') && !path.split('/').includes('..') ? path : null
}

/** The build's picture list from the figure files and the pages' text. */
export function buildTeamMedia(figureFiles: string[], pages: { path: string; markdown: string }[]): TeamMedia {
  const covers: Record<string, string> = {}
  for (const page of pages) {
    const pic = firstPicture(page.markdown)
    if (pic) covers[page.path] = pic
  }
  return { figures: figureFiles.filter(f => f.endsWith('.svg')).sort(), covers }
}

// ---------------------------------------------------------------------------
// Icons

/** The icons a project may be drawn with; each maps to one lucide icon in `components/team/teamIcons.ts`. */
export type TeamIcon =
  | 'flood' | 'storm' | 'premium' | 'deductible' | 'wallet' | 'gap' | 'people' | 'home'
  | 'scale' | 'trend' | 'map' | 'data' | 'report' | 'slides' | 'code' | 'risk' | 'target'
  | 'book' | 'flag' | 'objective'

// The first rule whose words a title holds wins, so the more particular come first.
const RULES: readonly [RegExp, TeamIcon][] = [
  [/\b(backwater|valve|sump|home|house|homes|dwelling|basement)/i, 'home'],
  [/\b(flood|flooding|water|river|creek|stage-damage)/i, 'flood'],
  [/\b(storm|rain|rainfall|idf|climate|weather|intensif)/i, 'storm'],
  [/\b(afford|income|household budget|share of)/i, 'wallet'],
  [/\b(gap|gaps|exclusion|uninsured|uncovered)/i, 'gap'],
  [/\b(deductible|limit|limits)/i, 'deductible'],
  [/\b(premium|price|pricing|rate|rating|cost)/i, 'premium'],
  [/\b(who bears|bears the loss|split|share the loss|government|governments|insurer)/i, 'scale'],
  [/\b(trend|future|scenario|projection|2050|2070)/i, 'trend'],
  [/\b(map|maps|mapping|neighbourhood|neighborhood|ward|spatial|geo)/i, 'map'],
  [/\b(data|dataset|records|census)/i, 'data'],
  [/\b(code|script|model|repository|notebook)/i, 'code'],
  [/\b(slide|slides|presentation|deck|poster|talk)/i, 'slides'],
  [/\b(report|memo|paper|brief|write-up|summary|appendix)/i, 'report'],
  [/\b(risk|loss|losses|severity|frequency)/i, 'risk'],
  [/\b(people|team|resident|residents|community|households?)/i, 'people'],
]

/** The icon a title is drawn with, read off its words; `fallback` when none fits. */
export function iconFor(text: string, fallback: TeamIcon = 'objective'): TeamIcon {
  for (const [re, icon] of RULES) if (re.test(text)) return icon
  return fallback
}

/** A deliverable's icon: what kind of thing is handed in. */
export function deliverableIcon(title: string): TeamIcon {
  if (/\b(slide|slides|presentation|deck|poster|talk)/i.test(title)) return 'slides'
  if (/\b(code|scripts?|repository|repo\b|notebook|model)/i.test(title)) return 'code'
  if (/\b(data|dataset|table|tables)/i.test(title)) return 'data'
  if (/\b(map|maps|dashboard)/i.test(title)) return 'map'
  return 'report'
}

/** Each part of the brief's fixed icon, by its title; an extra section gets the book. */
export const BRIEF_ICON: Record<string, TeamIcon> = {
  Context: 'book',
  Problem: 'risk',
  Success: 'target',
  'Use of results': 'people',
  'In scope': 'target',
  'Out of scope': 'gap',
  Release: 'flag',
  Objectives: 'objective',
  'Top risks': 'risk',
}

/**
 * The project's picture, for the overview's head and its card: the figure of
 * the concept whose name shares the most words with the project's title
 * ("Hamilton Flood Insurance" → Flood Insurance), else the first figure among
 * its tasks' concepts in the order of the work. Null when none is drawn.
 */
export function projectFigure(conceptsInOrder: string[], figures: ReadonlySet<string>, title = ''): { concept: string; path: string } | null {
  const words = new Set(title.toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 2))
  const drawn = conceptsInOrder.flatMap(concept => {
    const path = conceptFigurePath(concept, figures)
    return path ? [{ concept, path }] : []
  })
  if (drawn.length === 0) return null
  const shared = (c: string) => c.toLowerCase().split(/[^a-z0-9]+/).filter(w => words.has(w)).length
  return drawn.reduce((best, d) => (shared(d.concept) > shared(best.concept) ? d : best), drawn[0])
}
