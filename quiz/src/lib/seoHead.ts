// The document heads the app sets on its own: the site's name and pitch, the
// head a route gets before (or without) its page's record, and the fixed heads
// of the Store, Tools, Data Sources and a missing page.
//
// Apart from `seo.ts` (which re-exports all of it) because that module reads
// page front matter with a YAML library the first paint has no use for: the
// app shell needs only these. Imports are relative, like `seo.ts`'s — the vite
// config pulls both into its own Node graph. See docs/seo.md.

import { examDisplayName, shortExamName, fromSlug, toSlug, wikiRoute } from './wikiRoutes'

export const SITE_ORIGIN = 'https://quiz.actuarialnotes.com'
export const SITE_NAME = 'Actuarial Notes'
export const SITE_LOGO = `${SITE_ORIGIN}/actuarialnotes-logo-black-512.png`

/** The site's own name and pitch — the home page, and every route with nothing better. */
export const DEFAULT_TITLE = 'Actuarial Notes — Study Guides & Practice Questions for Actuarial Exams'
export const DEFAULT_DESCRIPTION =
  'Study guides, concept pages and practice questions for the SOA and CAS actuarial exams, with worked solutions.'

/** Everything the document head says about a page. */
export interface PageHead {
  title: string
  description: string
  /** Absolute. Absent on a route that has no one URL (the SPA fallback). */
  canonical?: string
  noindex?: boolean
  ogType?: 'website' | 'article'
  jsonLd?: object[]
}

export function absoluteUrl(path: string): string {
  return `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`
}

/** "SOA Exam FM", for the exam page filed as `Exam FM-2 (SOA)`. */
export function examWithBody(fileName: string): string {
  const body = /\((SOA|CAS|CIA)\)\s*$/i.exec(fileName)?.[1]?.toUpperCase()
  return [body, shortExamName(fileName)].filter(Boolean).join(' ')
}

export const formulaSheetTitle = (fileName: string): string => `${examWithBody(fileName)} Formula Sheet (PDF) | ${SITE_NAME}`

const STATIC_TITLES: Record<string, string> = {
  '/': DEFAULT_TITLE,
  '/auth': `Sign In | ${SITE_NAME}`,
  '/auth/callback': SITE_NAME,
  '/quiz': `Practice Questions | ${SITE_NAME}`,
  '/review': `Review | ${SITE_NAME}`,
  '/dashboard': `Dashboard | ${SITE_NAME}`,
  '/search': `Search | ${SITE_NAME}`,
  '/practice/sprints': `Sprints | ${SITE_NAME}`,
  '/sprint': `Sprint | ${SITE_NAME}`,
  '/flashcards': `Flashcards | ${SITE_NAME}`,
  '/apply': `Apply | ${SITE_NAME}`,
  '/project': `Projects | ${SITE_NAME}`,
  '/games': `Games | ${SITE_NAME}`,
  '/battle': `Quiz Battle | ${SITE_NAME}`,
  '/craft': `Concept Craft | ${SITE_NAME}`,
  '/settings': `Settings | ${SITE_NAME}`,
  '/upgrade': `Pro Plans and Prices | ${SITE_NAME}`,
  '/store': `Actuarial Exam Store | ${SITE_NAME}`,
  '/store/gems': `Gem Shop | ${SITE_NAME}`,
  '/tools': `Actuarial Tools | ${SITE_NAME}`,
  '/data-sources': `Actuarial Data Sources | ${SITE_NAME}`,
  '/workflows': `Workflows | ${SITE_NAME}`,
  '/updates': `Updates | ${SITE_NAME}`,
  '/wiki': `SOA & CAS Actuarial Exam Study Guides | ${SITE_NAME}`,
  '/wiki/resources': `Actuarial Exam Syllabus Readings & Resources | ${SITE_NAME}`,
}

/** Routes that are one reader's own state — never a search result. */
const PRIVATE_ROUTES = new Set(['/auth/callback', '/review', '/settings'])

/**
 * The head a route gets before (or without) its page's own description: its
 * name, the site's description, and its canonical URL when it has one. A wiki
 * page's is its name read back off the URL; the page replaces it with the full
 * record once its chunk has loaded.
 */
export function fallbackHead(pathname: string): PageHead {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const wiki = /^\/wiki\/(exam|concept|resource)\/(.+)$/.exec(path)
  if (wiki) {
    const kind = wiki[1] as 'exam' | 'concept' | 'resource'
    let name: string
    try {
      name = fromSlug(wiki[2]!)
    } catch {
      return { title: SITE_NAME, description: DEFAULT_DESCRIPTION, noindex: true }
    }
    return {
      title: kind === 'exam' ? `${examDisplayName(name)} Study Guide & Syllabus | ${SITE_NAME}` : `${name} | ${SITE_NAME}`,
      description: DEFAULT_DESCRIPTION,
      canonical: absoluteUrl(wikiRoute({ kind, name })),
      ogType: 'article',
    }
  }
  const formulas = /^\/wiki\/formulas\/(.+)$/.exec(path)
  if (formulas) {
    try {
      const file = fromSlug(formulas[1]!)
      return {
        title: formulaSheetTitle(file),
        description: `The formulas on the ${examWithBody(file)} syllabus in order, to print or save as a PDF.`,
        canonical: absoluteUrl(`/wiki/formulas/${toSlug(file)}`),
        ogType: 'article',
      }
    } catch {
      return { title: SITE_NAME, description: DEFAULT_DESCRIPTION, noindex: true }
    }
  }
  const question = /^\/wiki\/question\/([a-z0-9-]+)$/i.exec(path)
  if (question) {
    return {
      title: `Practice Question ${question[1]} | ${SITE_NAME}`,
      description: DEFAULT_DESCRIPTION,
      canonical: absoluteUrl(path),
      ogType: 'article',
    }
  }
  const title = STATIC_TITLES[path]
  if (!title) return { title: SITE_NAME, description: DEFAULT_DESCRIPTION }
  return {
    title,
    description: DEFAULT_DESCRIPTION,
    canonical: PRIVATE_ROUTES.has(path) ? undefined : absoluteUrl(path),
    noindex: PRIVATE_ROUTES.has(path) || undefined,
    ogType: 'website',
  }
}

/** The Store's own head — what it holds, for the search result that lands on it. */
export const STORE_HEAD: PageHead = {
  title: STATIC_TITLES['/store']!,
  description:
    'Exam registration, study manuals and courses, the calculators SOA and CAS allow, and the syllabus textbooks, each linked to the seller who sells it.',
  canonical: absoluteUrl('/store'),
}

/** The Tools catalogue's head (docs/actuarial-tools.md). */
export const TOOLS_HEAD: PageHead = {
  title: STATIC_TITLES['/tools']!,
  description:
    'Actuarial calculators that each do one thing, from development factors and chain ladder to credibility standards and annuities, with the working shown.',
  canonical: absoluteUrl('/tools'),
}

/** The Data Sources page's head: the published tables and figures. */
export const DATA_SOURCES_HEAD: PageHead = {
  title: STATIC_TITLES['/data-sources']!,
  description:
    'Published actuarial data read from the publisher: US and Canadian life tables, price indexes, Treasury yield curves, insurer filings, and the figures documents state, each with its page.',
  canonical: absoluteUrl('/data-sources'),
}

/** The Updates index's head (docs/updates.md). */
export const UPDATES_HEAD: PageHead = {
  title: STATIC_TITLES['/updates']!,
  description:
    'What changed in Actuarial Notes each week: new features, and the study notes that were corrected, added and fact checked.',
  canonical: absoluteUrl('/updates'),
}

/** One weekly post's head. A draft is never indexed. */
export function updateHead(post: { week: string; title: string; summary: string; draft: boolean }): PageHead {
  return {
    title: `${post.title} | ${SITE_NAME}`,
    description: post.summary,
    canonical: absoluteUrl(`/updates/${post.week}`),
    ogType: 'article',
    noindex: post.draft || undefined,
  }
}

/**
 * One tool's head: its name, and the question it answers. `path` is its page
 * (`toolPath`): `/tools/<slug>`, or `/data-sources/<slug>` for a published table.
 */
export function toolHead(name: string, answers: string, path: string): PageHead {
  const table = path.startsWith('/data-sources/')
  return {
    title: `${name}${table ? '' : ' Calculator'} | ${SITE_NAME}`,
    description: table
      ? `${answers} Read from the publisher's own table, with its edition and licence.`
      : `${answers} A live ${name.toLowerCase()} calculator with the working shown, the method linked and an export to Excel.`,
    canonical: absoluteUrl(path),
  }
}

/**
 * A route that names nothing — an unknown path, a wiki page that won't load.
 * The app answers those 200, so without this they would be indexed as pages.
 */
export const NOT_FOUND_HEAD: PageHead = {
  title: `Page not found | ${SITE_NAME}`,
  description: DEFAULT_DESCRIPTION,
  noindex: true,
}
