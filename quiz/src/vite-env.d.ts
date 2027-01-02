/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * Where Listen's recorded voice-overs are served from. Unset, they come from the
   * project's public Supabase Storage bucket `listen`; set it (`/listen`) to play
   * what scripts/listen-recording.mjs wrote to public/listen/ on a dev server.
   * See docs/listen-recordings.md.
   */
  readonly VITE_LISTEN_BASE_URL?: string
  /** Where the daily podcast's clips are served from (lib/podcast.ts); `/podcast` serves public/podcast/ in development. */
  readonly VITE_PODCAST_BASE_URL?: string
  /**
   * Optional error-monitoring collector endpoint. When set, captured errors are
   * beacon-POSTed here (a Sentry tunnel or any custom collector). See
   * lib/errorMonitoring.ts. Left unset, errors go to console + the GA4
   * `exception` event only.
   */
  readonly VITE_ERROR_ENDPOINT?: string
  /**
   * What an online Quiz Battle plays over: unset (or `supabase`) is a Supabase
   * Realtime broadcast channel, `local` the browser's BroadcastChannel — two
   * tabs of one browser, for a dev server with no Supabase project and for the
   * e2e suite. See lib/battleTransport.ts.
   */
  readonly VITE_BATTLE_TRANSPORT?: string
  readonly VITE_COWORK_PREVIEW?: string
  readonly VITE_PROJECTS_PREVIEW?: string
  readonly VITE_COMMUNITY_PREVIEW?: string
  readonly VITE_GAMES_PREVIEW?: string
  readonly VITE_RESUME_PREVIEW?: string
  readonly VITE_LEAGUES_PREVIEW?: string
  readonly VITE_TOOLS_PREVIEW?: string
  /**
   * `on` lets a page that asks for it (localStorage `actuarial_tutor_preview`)
   * see the Tutor signed out — the e2e suite's build. See `TUTOR_OPEN_TO_ALL`.
   */
  readonly VITE_TUTOR_PREVIEW?: string
}

// Google Analytics, defined by `initAnalytics()` (lib/analytics.ts) only on a
// visit that is measured — absent everywhere else.
interface Window {
  gtag?: (...args: unknown[]) => void
  dataLayer?: unknown[]
  /** gtag.js's documented kill switch: true stops the tag sending anything. */
  [disable: `ga-disable-${string}`]: boolean
}

declare module 'virtual:wiki-content' {
  import type { WikiIndexItem } from '@/lib/wikiIndex'
  const content: { files: Record<string, string>; index: WikiIndexItem[] }
  export default content
}

declare module 'virtual:cowork-vault' {
  import type { VaultDocument } from '@/lib/coworkVault'
  const documents: VaultDocument[]
  export default documents
}

declare module 'virtual:assumption-bank' {
  import type { AssumptionSet } from '@/lib/assumptionBank'
  /** Every `Assumptions/*.md` set, parsed — docs/assumptions-bank.md. */
  const sets: AssumptionSet[]
  export default sets
}

declare module 'virtual:calculator-keys' {
  import type { ExampleKeys } from '@/lib/calculator/keySequence'
  /** Every `Keystrokes/*.md` file, parsed, by concept — docs/calculator.md. */
  const keys: Record<string, ExampleKeys[]>
  export default keys
}

declare module 'virtual:calculator-question-keys' {
  import type { ModelKeys, CalculatorModel } from '@/lib/calculator/keySequence'
  /** The questions with keys, a bank at a time, and each bank's own chunk. */
  const banks: { ids: string[]; load: () => Promise<{ default: Record<string, Record<CalculatorModel, ModelKeys>> }> }[]
  export default banks
}

declare module 'virtual:exam-pages' {
  /** Every root `Exam *.md` syllabus page, keyed by file name. */
  const examPages: Record<string, string>
  export default examPages
}

declare module 'virtual:exam-syllabi' {
  import type { WikiExamSyllabus } from '@/lib/wikiParser'
  /** Every root syllabus page, parsed at build time (`parseExamSyllabus`), without concept excerpts. */
  const syllabi: WikiExamSyllabus[]
  export default syllabi
}

declare module 'virtual:podcast-scripts' {
  import type { PodcastScriptHashes } from '@/lib/podcast'
  /** Every concept page's podcast script hashes, by slug — see lib/podcast.ts. */
  const hashes: PodcastScriptHashes
  export default hashes
  /** The concepts whose brief reads a formula box, by slug (a class says it is worth writing down). */
  export const formulas: string[]
}

declare module 'virtual:reading-routes' {
  import type { ReadingRoutes } from '@/lib/readingRoutes'
  /** Each exam page's readings and the concepts tied to their divisions — see lib/readingRoutes.ts. */
  const routes: ReadingRoutes
  export default routes
}

declare module 'virtual:team-media' {
  import type { TeamMedia } from '@/lib/teamMedia'
  /** The concept figures and resource pages' covers a Community Project can show — see lib/teamMedia.ts. */
  const media: TeamMedia
  export default media
}

declare module 'virtual:question-counts' {
  /** How many questions a quiz on each exam can draw, by the exam's label in lower case. */
  const counts: Record<string, number>
  export default counts
}

declare module 'virtual:updates' {
  /** The weekly posts, newest first (docs/updates.md); drafts only outside production. */
  const posts: import('./lib/updates').UpdatePost[]
  export default posts
}

declare module 'virtual:updates-live' {
  /** Whether there is a post to open. */
  const live: boolean
  export default live
}

declare module 'virtual:formula-pages' {
  /** The concept pages that write each formula, for formulas on more than one, by `texKey` (lib/formulaSymbols.ts). */
  const pages: Record<string, string[]>
  export default pages
}

declare module 'virtual:formula-counts' {
  /** How many formulas each exam page's sheet holds, by its file name; an exam with none is absent (lib/formulaSheet.ts). */
  const counts: Record<string, number>
  export default counts
}

declare module 'virtual:concept-figures' {
  /** Each concept's generated figure, by its lower-cased name; a concept with none is absent (lib/conceptFigureIndex.ts). */
  const figures: import('./lib/conceptFigureIndex').ConceptFigureIndex
  export default figures
}

declare module 'virtual:fact-check-coverage' {
  /** Every content file's fact-check status, counted by kind (lib/factCheckCoverage.ts). */
  const rows: import('./lib/factCheckCoverage').CoverageRow[]
  export default rows
}

declare module 'virtual:learning-paths' {
  import type { LearningPaths } from '@/lib/learningPath'
  /** What each exam's Recommended path is worked out from, by wiki exam id (lib/learningPath.ts). */
  const paths: LearningPaths
  export default paths
}

declare module 'virtual:unaskable-concepts' {
  import type { UnaskableConcepts } from '@/lib/bankConcepts'
  /** Each syllabus's concepts its bank can't ask, by wiki exam id — see lib/bankConcepts.ts. */
  const unaskable: UnaskableConcepts
  export default unaskable
}

declare module 'virtual:store-books' {
  import type { StoreBook } from '@/lib/storeBooks'
  /** The textbooks a candidate buys, with the exams that assign them — see lib/storeBooks.ts. */
  const books: StoreBook[]
  export default books
}

declare module 'virtual:seo-pages' {
  import type { SeoPage } from '@/lib/seo'
  /** Every exam, concept and resource page, described — see lib/seo.ts. */
  const pages: SeoPage[]
  export default pages
}

declare module 'virtual:question-banks' {
  import type { QuestionIndex } from '@/lib/questionIndex'
  /** The question files, a chunk per exam — read through lib/questionBanks.ts. */
  export const index: QuestionIndex
  export const loaders: {
    own: () => Promise<{ default: string[] }>
    borrowed: (() => Promise<{ default: string[] }>) | null
  }[]
}

declare module 'virtual:exam-guides' {
  import type { ExamGuideFile } from '@/lib/examGuides'
  /** Every `Guides/<exam page>/<tip>.md`, one entry per tip page. */
  const guides: ExamGuideFile[]
  export default guides
}

declare module 'virtual:comprehension-checks' {
  const checks: string[]
  export default checks
}

declare module 'virtual:placement-questions' {
  /** An exam's progress key → its placement test's question files (lib/placement.ts). */
  const questions: Record<string, string[]>
  export default questions
}

declare module 'virtual:comprehension-questions' {
  /** A concept's lowercased name → the folder that holds its questions. */
  export const index: Record<string, string>
  /** A folder's questions: a concept's lowercased name → its question files. */
  export const loaders: Record<string, () => Promise<{ default: Record<string, string[]> }>>
}

declare module 'virtual:resource-timeline' {
  import type { TimelineRawEntry } from '@/lib/resourceTimeline'
  const timeline: TimelineRawEntry[]
  export default timeline
}

declare module 'virtual:concept-graph' {
  /** Every concept and resource page, laid out, with the links between them, and the practice questions beside their concepts (lib/knowledgeGraph.ts). */
  const graph: import('./lib/knowledgeGraph').KnowledgeGraphData
  export default graph
}
