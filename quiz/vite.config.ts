/// <reference types="vitest/config" />
import { defineConfig, loadEnv, type Logger, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { PDFJS_ASSET_DIRS } from './src/lib/pdfjsAssets'
import { PLACEMENT_EXAMS } from './src/lib/placement'
import { sharedFormulaPages } from './src/lib/formulaSymbols'
import { conceptFormulas, formulaCount, sheetMarkdown, wholeSheet } from './src/lib/formulaSheet'
import path from 'path'
import { execFile } from 'child_process'
import { promisify } from 'util'
import { mkdir, readdir, readFile, writeFile } from 'fs/promises'
import { readdirSync } from 'fs'
import fm from 'front-matter'
import { buildResourceExamMap, examsForResource } from './src/lib/resourceExams'
import { buildStoreBooks, type BookPageSource } from './src/lib/storeBooks'
import { buildReadingRoutes, type ConceptPageInput, type ResourcePageInput } from './src/lib/readingRoutes'
import { examPillLabel } from './src/lib/resourceExams'
import { syllabusEditions } from './src/data/syllabusVintages'
import { retiredReadings } from './src/lib/resourceVintages'
import { isResourcePage, RESOURCE_FOLDERS, SHARED_RESOURCE_FOLDERS } from './src/lib/resourceFolders'
import { parseResourceTopics } from './src/lib/resourceTopics'
import { readVaultDocument, type VaultDocument } from './src/lib/coworkVault'
import { parseKeystrokes, type ExampleKeys } from './src/lib/calculator/keySequence'
import { parseQuestionKeys } from './src/lib/calculator/questionKeys'
import { parseAssumptionSet, type AssumptionSet } from './src/lib/assumptionBank'
import { examDisplayName, examIdFromFile } from './src/lib/wikiRoutes'
import { resourcePdfUrl } from './src/lib/examPdf'
import {
  KNOWLEDGE_BASE_ASSET,
  buildKnowledgeBase,
  buildLlmsTxt,
  readKnowledgeBaseSources,
  type VaultReader,
} from './src/lib/knowledgeBase'
import { PUBLIC_SITE_URL, SKILL_ASSET, connectorUrl, skillUrl } from './src/lib/aiConnector'
import { buildZip } from './src/lib/xlsx'
import { VAULT_MEDIA_DIR, vaultMediaUrl } from './src/lib/vaultAssets'
import { buildSeoPages, countQuestionsByExam, lastModifiedFromGitLog, NOT_FOUND_HEAD, pageHead, sitemapXml, SITEMAP_APP_PATHS, type SeoCrumb, type SeoPage } from './src/lib/seo'
import { renderStaticPage, staticBody } from './src/lib/seoPrerender'
import { bankRunOpenings, buildQuestionSeoPages, CONCEPT_QUESTION_LINKS, hasQuestionPage, questionConcepts, questionMarkdown, questionName, questionNeighbours, questionPagesByConcept, questionRoute, questionRuns } from './src/lib/seoQuestions'
import { readUpdate, updateMarkdown, type UpdateCounts, type UpdatePost } from './src/lib/updates'
import { UPDATES_PATH, updatePath } from './src/lib/updatesPath'
import { UPDATES_HEAD, updateHead } from './src/lib/seoHead'
import { filterQuestions, type Question } from './src/lib/parser'
import { parseAllQuestions, parseQuestion } from './src/lib/questionParser'
import { buildQuestionIndex } from './src/lib/questionIndex'
import { sourceQuestionId, type SharedList } from './src/lib/sharedQuestions'
import { contentPathFromVerification } from './src/lib/verification'
import { buildFormulaSlugs, buildScriptHashes } from './src/lib/podcastScripts'
import { isSyllabusPage, parseExamMetadata, parseExamSyllabus } from './src/lib/wikiParser'
import { askableSyllabus } from './src/lib/bankConcepts'
import { buildPlanData } from './src/lib/planData'
import { buildUnaskableConcepts } from './src/lib/bankConceptsBuild'
import { buildConceptFigureIndex } from './src/lib/conceptFigureIndex'
import { buildTeamMedia } from './src/lib/teamMedia'
import { buildLearningPaths } from './src/lib/learningPathBuild'
import { attachQuestions, buildKnowledgeGraph, layoutGraph, type GraphPage, type GraphQuestion } from './src/lib/knowledgeGraph'
import { buildCoverage, verificationStatusOf } from './src/lib/factCheckCoverage'

const REPO_ROOT = path.resolve(__dirname, '..')

const _buildEnv = loadEnv('', __dirname, 'VITE_')
const GITHUB_REPO = _buildEnv.VITE_GITHUB_REPO || 'ActuarialNotes/Actuarial-Notes-Wiki'
const GITHUB_BRANCH = _buildEnv.VITE_GITHUB_BRANCH || 'main'

const IMAGE_EXT_RE = /\.(png|jpe?g|gif|svg|webp|avif)$/i

function extractCoverImageUrl(content: string): string | undefined {
  const m = /!\[\[([^\]]+)\]\]/.exec(content)
  if (!m) return undefined
  const imagePath = m[1].trim()
  if (!IMAGE_EXT_RE.test(imagePath)) return undefined
  const resolved = imagePath.includes('/') ? imagePath : `Media/Attachments/${imagePath}`
  const own = vaultMediaUrl(resolved)
  if (own) return own
  const encoded = resolved.replace(/^\/+/, '').split('/').map(encodeURIComponent).join('/')
  return `https://raw.githubusercontent.com/${GITHUB_REPO}/${GITHUB_BRANCH}/${encoded}`
}

interface WikiIndexItem {
  category: 'exam' | 'concept' | 'document'
  name: string
  path: string
  topic?: string
  exams?: string[]
  author?: string
  year?: number
  title?: string
  edition?: string
  publisher?: string
  topics?: string[]
  coverImage?: string
  pdf?: boolean
}

interface WikiBundleData {
  files: Record<string, string>
  index: WikiIndexItem[]
}

async function collectWikiContent(): Promise<WikiBundleData> {
  const files: Record<string, string> = {}
  const index: WikiIndexItem[] = []

  // Exam files at repo root
  const examPages: { name: string; markdown: string }[] = []
  const rootEntries = await readdir(REPO_ROOT).catch(() => [] as string[])
  for (const name of rootEntries) {
    if (!name.endsWith('.md') || !isSyllabusPage(name)) continue
    const text = await readFile(path.join(REPO_ROOT, name), 'utf-8').catch(() => null)
    if (text == null) continue
    files[name] = text
    const bare = name.replace(/\.md$/i, '')
    // `name` stays the file name (it is the route key); `title` is what a
    // surface shows, with the examining-body suffix stripped.
    index.push({ category: 'exam', name: bare, path: name, title: examDisplayName(bare) })
    examPages.push({ name: bare, markdown: text })
  }

  // Which exams each resource is a syllabus reading for — inverted from the
  // exam pages' Source Material callouts, since the resource pages themselves
  // don't name an exam.
  const examMap = buildResourceExamMap(examPages)

  // Concepts/
  const conceptEntries = await readdir(path.join(REPO_ROOT, 'Concepts')).catch(() => [] as string[])
  for (const name of conceptEntries) {
    if (!name.endsWith('.md')) continue
    const text = await readFile(path.join(REPO_ROOT, 'Concepts', name), 'utf-8').catch(() => null)
    if (text == null) continue
    files[`Concepts/${name}`] = text
    index.push({ category: 'concept', name: name.replace(/\.md$/i, ''), path: `Concepts/${name}` })
  }

  // Resources/ — every folder. A resource page (docs/resource-pages.md) can
  // sit in any of the type folders (`lib/resourceFolders.ts`), and is indexed
  // as a `document` wherever it is; the timeline entries and Tools data pages
  // that share some of those folders ride along in `files` only, so a page
  // that links or opens one never needs the network.
  const resourceFiles = await readdir(path.join(REPO_ROOT, 'Resources'), { recursive: true }).catch(() => [] as string[])
  for (const entry of resourceFiles.map(f => f.split(path.sep).join('/')).sort()) {
    if (!entry.endsWith('.md')) continue
    const rel = `Resources/${entry}`
    const text = await readFile(path.join(REPO_ROOT, rel), 'utf-8').catch(() => null)
    if (text == null) continue
    files[rel] = text
    if (!isResourcePage(rel, text)) continue
    const name = rel.slice(rel.lastIndexOf('/') + 1)
    const attrs = (fm<Record<string, unknown>>(text).attributes ?? {}) as Record<string, unknown>
    const yearNum = attrs['Year'] ? parseInt(String(attrs['Year']), 10) : undefined
    const bare = name.replace(/\.md$/i, '')
    const exams = examsForResource(examMap, bare)
    index.push({
      category: 'document',
      name: bare,
      path: rel,
      exams: exams.length > 0 ? exams : undefined,
      author: (attrs['Authors'] || attrs['Author']) ? String(attrs['Authors'] || attrs['Author']) : undefined,
      year: Number.isFinite(yearNum) ? yearNum : undefined,
      title: attrs['Title'] ? String(attrs['Title']) : undefined,
      edition: attrs['Edition'] ? String(attrs['Edition']) : undefined,
      publisher: attrs['Publisher'] ? String(attrs['Publisher']) : undefined,
      topics: parseResourceTopics(attrs['Topics']).length > 0 ? parseResourceTopics(attrs['Topics']) : undefined,
      coverImage: extractCoverImageUrl(text),
      pdf: resourcePdfUrl(attrs['Available from']) ? true : undefined,
    })
  }

  // Guides/<exam page>/<tip>.md — the exam-page orientation tips. Their
  // markdown rides along in `files` so the concept viewer opens one without a
  // network fetch, but they stay out of `index`: a tip is read from its exam's
  // card, not found by searching the wiki for a concept. The list of them is
  // its own module (`virtual:exam-guides`, below).
  // A guide page sitting at the top level of Guides/ belongs to no exam — it is
  // an orientation to the course of study itself, listed on the Study Guides
  // home page (`data/examGuides.ts`, GENERAL_GUIDES). It rides along in `files`
  // for the same reason a tip does, and stays out of `index` and out of
  // `virtual:exam-guides` (which only walks the exam folders).
  const guideEntries = await readdir(path.join(REPO_ROOT, 'Guides'), { withFileTypes: true }).catch(() => [])
  for (const entry of guideEntries) {
    if (entry.isDirectory()) {
      const dir = path.join(REPO_ROOT, 'Guides', entry.name)
      for (const name of await readdir(dir).catch(() => [] as string[])) {
        if (!name.endsWith('.md')) continue
        const text = await readFile(path.join(dir, name), 'utf-8').catch(() => null)
        if (text != null) files[`Guides/${entry.name}/${name}`] = text
      }
      continue
    }
    if (!entry.name.endsWith('.md')) continue
    const text = await readFile(path.join(REPO_ROOT, 'Guides', entry.name), 'utf-8').catch(() => null)
    if (text != null) files[`Guides/${entry.name}`] = text
  }

  return { files, index }
}

// ── Exam pages ───────────────────────────────────────────────────────────────
// Just the root `Exam *.md` syllabus pages, as their own tiny module.
//
// `virtual:wiki-content` already carries these, but it also carries every
// concept and resource page — megabytes that only the wiki routes need, and
// which is why that module is imported from `WikiLayout` (its own lazy chunk).
// The syllabi, by contrast, are needed by the Dashboard, the Sidebar, the quiz
// builder and Flashcards, none of which mount `WikiLayout`. Those surfaces used
// to reach GitHub's Contents API at runtime for them, which meant an API
// outage, an offline user or an unauthenticated rate-limit (60 requests/hour
// per IP) left the app with *no* exams at all — a new account could add an exam
// and never see it appear. Bundling the ~80 KB of markdown removes that
// dependency entirely. See `useWikiSyllabus`.
async function collectExamPages(): Promise<Record<string, string>> {
  const files: Record<string, string> = {}
  const rootEntries = await readdir(REPO_ROOT).catch(() => [] as string[])
  for (const name of rootEntries) {
    if (!name.endsWith('.md') || !isSyllabusPage(name)) continue
    const text = await readFile(path.join(REPO_ROOT, name), 'utf-8').catch(() => null)
    if (text != null) files[name] = text
  }
  return files
}

function examPagesPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:exam-pages'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'exam-pages',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      return `export default ${JSON.stringify(await collectExamPages())}`
    },
  }
}

// Every syllabus page, parsed (`parseExamSyllabus`) — what decides which exams
// exist, read by `useWikiSyllabus` in the first-paint bundle. Parsed here
// rather than in the browser, so a phone doesn't spend its first frames
// reading 1 MB of markdown, and shipped as a JSON string, which the engine
// reads faster than the same object written as JavaScript. Each concept's
// `excerpt` (its whole syllabus line, repeated per concept: most of the bytes)
// is left out; the Tutor, the one reader of it, parses its page itself. The raw
// pages stay in `virtual:exam-pages` for the few lazy screens that read the markdown.
async function collectExamSyllabi() {
  const out: ReturnType<typeof parseExamSyllabus>[] = []
  for (const [name, content] of Object.entries(await collectExamPages())) {
    try {
      const meta = parseExamMetadata(content)
      if (!meta) continue
      out.push(parseExamSyllabus(content, meta.examId, meta.examLabel, meta.examTopic, name.replace(/\.md$/i, '')))
    } catch {
      // A malformed page shouldn't take the other exams down with it.
    }
  }
  return out
}

function examSyllabiPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:exam-syllabi'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'exam-syllabi',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      const json = JSON.stringify(await collectExamSyllabi(), (key, value) => key === 'excerpt' ? undefined : value)
      return `export default JSON.parse(${JSON.stringify(json)})`
    },
  }
}

function wikiContentPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:wiki-content'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'wiki-content',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      const data = await collectWikiContent()
      return `export default ${JSON.stringify(data)}`
    },
  }
}

// ── The Store's textbooks ────────────────────────────────────────────────────
// The books a candidate buys — `Resources/Books` pages typed Textbook or
// Casebook with an ISBN — each with the exams it is a reading for and the
// chapters each assigns (`lib/storeBooks.ts`). A few kilobytes, so the Store
// shows its Textbooks aisle without loading the wiki bundle.
async function collectStoreBooks() {
  const examFiles = await collectExamPages()
  const examPages = Object.entries(examFiles).map(([name, markdown]) => ({ name: name.replace(/\.md$/i, ''), markdown }))
  const books: BookPageSource[] = []
  const bookEntries = await readdir(path.join(REPO_ROOT, 'Resources/Books')).catch(() => [] as string[])
  for (const name of bookEntries) {
    if (!name.endsWith('.md')) continue
    const text = await readFile(path.join(REPO_ROOT, 'Resources/Books', name), 'utf-8').catch(() => null)
    if (text == null) continue
    let attrs: Record<string, unknown> = {}
    try {
      attrs = (fm<Record<string, unknown>>(text).attributes ?? {}) as Record<string, unknown>
    } catch {
      continue
    }
    books.push({ name: name.replace(/\.md$/i, ''), attrs, coverImage: extractCoverImageUrl(text) })
  }
  return buildStoreBooks(examPages, books)
}

// ── Readings in the daily study plan ─────────────────────────────────────────
// For every exam page, the readings on its current syllabus and the syllabus
// concepts tied to each of a reading's own divisions (`lib/readingRoutes.ts`).
// Today's card reads it to say what to read for the day's new concepts. Loaded
// lazily, so it stays out of first paint.
async function collectReadingRoutes() {
  const examFiles = await collectExamPages()
  const exams = Object.entries(examFiles).map(([file, markdown]) => {
    const name = file.replace(/\.md$/i, '')
    return { name, markdown, dropped: Array.from(retiredReadings(syllabusEditions(examPillLabel(name)))) }
  })
  const resources: ResourcePageInput[] = []
  const resourceFiles = await readdir(path.join(REPO_ROOT, 'Resources'), { recursive: true }).catch(() => [] as string[])
  for (const entry of resourceFiles.map(f => f.split(path.sep).join('/')).sort()) {
    if (!entry.endsWith('.md')) continue
    const rel = `Resources/${entry}`
    const text = await readFile(path.join(REPO_ROOT, rel), 'utf-8').catch(() => null)
    if (text == null || !isResourcePage(rel, text)) continue
    let title: string | undefined
    try {
      const attrs = (fm<Record<string, unknown>>(text).attributes ?? {}) as Record<string, unknown>
      if (attrs['Title']) title = String(attrs['Title'])
    } catch { /* an unreadable front matter: the page's name is its title */ }
    resources.push({ name: rel.slice(rel.lastIndexOf('/') + 1).replace(/\.md$/i, ''), path: rel, title, markdown: text })
  }
  const concepts: ConceptPageInput[] = []
  const conceptEntries = await readdir(path.join(REPO_ROOT, 'Concepts')).catch(() => [] as string[])
  for (const file of conceptEntries) {
    if (!file.endsWith('.md')) continue
    const text = await readFile(path.join(REPO_ROOT, 'Concepts', file), 'utf-8').catch(() => null)
    if (text == null) continue
    let sources: string[] = []
    try {
      const block = (fm<Record<string, unknown>>(text).attributes?.verification ?? {}) as Record<string, unknown>
      if (Array.isArray(block.sources)) sources = block.sources.map(s => String(s))
    } catch { /* no readable front matter: no citations */ }
    concepts.push({ name: file.replace(/\.md$/i, ''), sources })
  }
  return buildReadingRoutes(exams, resources, concepts)
}

function readingRoutesPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:reading-routes'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'reading-routes',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      return `export default ${JSON.stringify(await collectReadingRoutes())}`
    },
  }
}

// ── The daily podcast's script hashes ───────────────────────────────────────
// For every concept page, the hash of the script its podcast clips are recorded
// from (lib/podcast.ts). The player plays a recording only when its hash is
// this one, so a clip made from an older page is never heard. ~60 KB, in the
// podcast player's own chunk.
function podcastScriptsPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:podcast-scripts'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'podcast-scripts',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      const names = await readdir(path.join(REPO_ROOT, 'Concepts')).catch(() => [] as string[])
      const pages: Array<{ name: string; markdown: string }> = []
      for (const name of names.sort()) {
        if (!name.endsWith('.md')) continue
        const markdown = await readFile(path.join(REPO_ROOT, 'Concepts', name), 'utf-8').catch(() => null)
        if (markdown != null) pages.push({ name: name.replace(/\.md$/i, ''), markdown })
      }
      return `export default ${JSON.stringify(buildScriptHashes(pages))}\nexport const formulas = ${JSON.stringify(buildFormulaSlugs(pages))}`
    },
  }
}

// ── The Assumptions Bank ─────────────────────────────────────────────────────
// Every set under `Assumptions/` (docs/assumptions-bank.md), parsed by
// `lib/assumptionBank.ts`: a published document's figures and facts, each with
// its locator, edition and fact check. Small, and read only by the chunks that
// use it (Cowork's catalogue now; the Tools in Phase 1). A file the parser
// can't read fails the build — `scripts/assumption_lint.py` says why.
async function collectAssumptionBank(): Promise<AssumptionSet[]> {
  const names = await readdir(path.join(REPO_ROOT, 'Assumptions')).catch(() => [] as string[])
  const sets: AssumptionSet[] = []
  for (const name of names.sort()) {
    if (!name.endsWith('.md')) continue
    const rel = `Assumptions/${name}`
    sets.push(parseAssumptionSet(rel, await readFile(path.join(REPO_ROOT, rel), 'utf-8')))
  }
  return sets
}

function assumptionBankPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:assumption-bank'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'assumption-bank',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      return `export default ${JSON.stringify(await collectAssumptionBank())}`
    },
  }
}

// ── Calculator keys ──────────────────────────────────────────────────────────
// The keys beside a concept's worked examples (`Keystrokes/<Concept>.md`,
// docs/calculator.md), parsed here and read by the calculator's own lazy chunk.
// A file that can't be read fails the build.
async function collectCalculatorKeys() {
  const folder = path.join(REPO_ROOT, 'Keystrokes')
  const keys: Record<string, ExampleKeys[]> = {}
  for (const name of (await readdir(folder)).sort()) {
    if (name.endsWith('.md')) keys[name.replace(/\.md$/, '')] = parseKeystrokes(await readFile(path.join(folder, name), 'utf-8'))
  }
  return keys
}

function calculatorKeysPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:calculator-keys'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'calculator-keys',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      return `export default JSON.parse(${JSON.stringify(JSON.stringify(await collectCalculatorKeys()))})`
    },
  }
}

// The same for practice questions (`Keystrokes/questions/<bank>/<id>.md`), a
// chunk per bank behind a manifest of which questions have keys, as the
// question banks themselves are.
function calculatorQuestionKeysPlugin(): Plugin {
  const MANIFEST = 'virtual:calculator-question-keys'
  const BANK = `${MANIFEST}/`
  const root = path.join(REPO_ROOT, 'Keystrokes', 'questions')
  const idsIn = async (bank: string) => (await readdir(path.join(root, bank))).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3)).sort()
  return {
    name: 'calculator-question-keys',
    resolveId: (id) => id === MANIFEST || id.startsWith(BANK) ? '\0' + id : undefined,
    load: async (id) => {
      if (id === '\0' + MANIFEST) {
        const banks = await Promise.all((await readdir(root)).sort().map(async bank => (
          `{ ids: ${JSON.stringify(await idsIn(bank))}, load: () => import(${JSON.stringify(BANK + bank)}) }`
        )))
        return `export default [${banks.join(', ')}]`
      }
      if (!id.startsWith('\0' + BANK)) return
      const bank = id.slice(BANK.length + 1)
      const keys: Record<string, ReturnType<typeof parseQuestionKeys>> = {}
      for (const question of await idsIn(bank)) {
        keys[question] = parseQuestionKeys(await readFile(path.join(root, bank, `${question}.md`), 'utf-8'))
      }
      return `export default JSON.parse(${JSON.stringify(JSON.stringify(keys))})`
    },
  }
}

// ── Cowork's vault documents ─────────────────────────────────────────────────
// Every resource page a practitioner would cite, read for Cowork's catalogue
// (`lib/coworkVault.ts`): title, publisher, type, year, link, the lead's first
// sentence and the exams that read it. `data/coworkSources.ts` files each under
// its publisher's entity. A few hundred small records, in Cowork's own chunk.
async function collectCoworkVault() {
  const examFiles = await collectExamPages()
  const examMap = buildResourceExamMap(Object.entries(examFiles).map(([name, markdown]) => ({ name: name.replace(/\.md$/i, ''), markdown })))
  const documents: VaultDocument[] = []
  for (const folder of RESOURCE_FOLDERS) {
    const names = await readdir(path.join(REPO_ROOT, 'Resources', folder)).catch(() => [] as string[])
    for (const name of names.sort()) {
      if (!name.endsWith('.md')) continue
      const rel = `Resources/${folder}/${name}`
      const text = await readFile(path.join(REPO_ROOT, rel), 'utf-8').catch(() => null)
      if (text == null || !isResourcePage(rel, text)) continue
      const doc = readVaultDocument(rel, text, examsForResource(examMap, name.replace(/\.md$/i, '')))
      if (doc) documents.push(doc)
    }
  }
  return documents
}

function coworkVaultPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:cowork-vault'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'cowork-vault',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      return `export default ${JSON.stringify(await collectCoworkVault())}`
    },
  }
}

function storeBooksPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:store-books'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'store-books',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      return `export default ${JSON.stringify(await collectStoreBooks())}`
    },
  }
}

// ── Resource timeline ────────────────────────────────────────────────────────
// A flat, dated index of the content that powers the Resources heatmap: books
// (Resources/Books), historical events (Resources/Events), regulation
// (Resources/Regulation), and regulator-published loss-trend/capital benchmarks
// (Resources/Benchmarks). Kept separate from the wiki-content index above so the
// search/index logic — which only understands 'exam' | 'concept' | 'document' —
// is unaffected.

type TimelineKind = 'book' | 'event' | 'regulation' | 'benchmark'

const TIMELINE_SOURCES: { dir: string; kind: TimelineKind }[] = [
  { dir: 'Resources/Books', kind: 'book' },
  // The type folders that hold nothing but resource pages read as books do.
  ...RESOURCE_FOLDERS.filter(f => f !== 'Books' && !SHARED_RESOURCE_FOLDERS.includes(f))
    .map(f => ({ dir: `Resources/${f}`, kind: 'book' as const })),
  { dir: 'Resources/Events', kind: 'event' },
  { dir: 'Resources/Regulation', kind: 'regulation' },
  { dir: 'Resources/Benchmarks', kind: 'benchmark' },
]

interface TimelineRawEntry {
  id: string
  kind: TimelineKind
  /** 'YYYY-MM-DD' (full date) or 'YYYY' (year-only, e.g. textbooks). */
  date: string
  title: string
  name: string
  path: string
  summary?: string
  jurisdiction?: string
  lob?: string[]
  impactLevel?: string
  status?: string
  issuingBody?: string
  author?: string
  publisher?: string
  edition?: string
  year?: number
  coverImage?: string
}

// front-matter delegates to js-yaml, which parses an unquoted `date: 1965-03-18`
// into a JS Date (UTC midnight). Normalise both Dates and strings to a plain key.
function toDateString(v: unknown): string | undefined {
  if (v == null) return undefined
  if (v instanceof Date && !isNaN(v.getTime())) return v.toISOString().slice(0, 10)
  const s = String(v).trim()
  return s || undefined
}

function yearFromFilename(name: string): string | undefined {
  const m = /\((\d{4})\)/.exec(name)
  return m ? m[1] : undefined
}

const MD_LINK_RE = /\[([^\]]+)\]\([^)]+\)/g
const MD_BOLD_RE = /\*\*([^*]+)\*\*/g
const MD_ITALIC_RE = /(?<!\*)\*([^*]+)\*(?!\*)/g

// First descriptive paragraph of the body, stripped of headings and markdown.
function extractSummary(raw: string): string | undefined {
  const body = raw.replace(/^---[\s\S]*?\n---[ \t]*\r?\n?/, '')
  let cur = ''
  let first = ''
  for (const lineRaw of body.split('\n')) {
    const line = lineRaw.trim()
    if (/^#{1,6}\s/.test(line) || line === '') {
      if (cur.trim()) { first = cur.trim(); break }
      continue
    }
    cur += (cur ? ' ' : '') + line
  }
  if (!first && cur.trim()) first = cur.trim()
  if (!first) return undefined
  let s = first
    .replace(MD_LINK_RE, '$1')
    .replace(MD_BOLD_RE, '$1')
    .replace(MD_ITALIC_RE, '$1')
    .trim()
  if (s.length > 260) s = s.slice(0, 257).trimEnd() + '…'
  return s
}

async function collectResourceTimeline(): Promise<TimelineRawEntry[]> {
  const entries: TimelineRawEntry[] = []

  for (const { dir, kind } of TIMELINE_SOURCES) {
    const names = await readdir(path.join(REPO_ROOT, dir)).catch(() => [] as string[])
    for (const name of names) {
      if (!name.endsWith('.md')) continue
      const text = await readFile(path.join(REPO_ROOT, dir, name), 'utf-8').catch(() => null)
      if (text == null) continue
      const attrs = (fm<Record<string, unknown>>(text).attributes ?? {}) as Record<string, unknown>
      const bare = name.replace(/\.md$/i, '')

      // Effective/published date. Books usually carry only `date`/`Year`; events &
      // regulation carry a full ISO `date`. Fall back to a year in the filename.
      const date =
        toDateString(attrs['date']) ??
        toDateString(attrs['Year']) ??
        yearFromFilename(bare)
      if (!date) continue // no resolvable date → omit from the timeline (still in the grid)

      const yearNum = parseInt(date.slice(0, 4), 10)
      const isBook = kind === 'book'
      // A file in Resources/Regulation may declare `type: event`; honour it.
      const declaredType = String(attrs['type'] ?? '').toLowerCase()
      const resolvedKind: TimelineKind =
        declaredType === 'event' ? 'event'
        : declaredType === 'regulation' ? 'regulation'
        : kind

      entries.push({
        id: attrs['id'] ? String(attrs['id']) : bare,
        kind: resolvedKind,
        date,
        title: String(attrs['title'] || attrs['Title'] || bare),
        name: bare,
        path: `${dir}/${name}`,
        summary: isBook ? undefined : extractSummary(text),
        jurisdiction: attrs['jurisdiction'] ? String(attrs['jurisdiction']) : undefined,
        lob: Array.isArray(attrs['lob']) ? attrs['lob'].map(String) : undefined,
        impactLevel: attrs['impact_level'] ? String(attrs['impact_level']) : undefined,
        status: attrs['status'] ? String(attrs['status']) : undefined,
        issuingBody: attrs['issuing_body'] ? String(attrs['issuing_body']) : undefined,
        author: (attrs['Authors'] || attrs['Author']) ? String(attrs['Authors'] || attrs['Author']) : undefined,
        publisher: attrs['Publisher'] ? String(attrs['Publisher']) : undefined,
        edition: attrs['Edition'] ? String(attrs['Edition']) : undefined,
        year: Number.isFinite(yearNum) ? yearNum : undefined,
        coverImage: isBook ? extractCoverImageUrl(text) : undefined,
      })
    }
  }

  entries.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0))
  return entries
}

function resourceTimelinePlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:resource-timeline'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'resource-timeline',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      const data = await collectResourceTimeline()
      return `export default ${JSON.stringify(data)}`
    },
  }
}

/** Every question file, by its bank's folder under `questions/`. */
async function collectQuestionBanks(): Promise<{ dir: string; files: string[] }[]> {
  const banks: { dir: string; files: string[] }[] = []
  const questionsDir = path.join(REPO_ROOT, 'questions')
  const examDirs = await readdir(questionsDir).catch(() => [] as string[])
  for (const dir of examDirs) {
    const examPath = path.join(questionsDir, dir)
    const names = await readdir(examPath).catch(() => [] as string[])
    const files: string[] = []
    for (const name of names) {
      if (!name.endsWith('.md')) continue
      const text = await readFile(path.join(examPath, name), 'utf-8').catch(() => null)
      if (text != null) files.push(text)
    }
    if (files.length > 0) banks.push({ dir, files })
  }
  return banks
}

async function collectQuestions(): Promise<string[]> {
  return (await collectQuestionBanks()).flatMap(b => b.files)
}

// The bank parsed once per build, for the modules below that read it.
let parsedBank: Promise<Question[]> | null = null
function parseBankOnce(): Promise<Question[]> {
  parsedBank ??= Promise.all([
    collectQuestions(),
    readFile(path.join(REPO_ROOT, 'scripts/shared_questions.json'), 'utf8'),
  ]).then(([raw, shared]) => parseAllQuestions(raw, (JSON.parse(shared) as { exams: SharedList }).exams))
  return parsedBank
}

// How many questions a quiz on each exam can draw (`filterQuestions` with the
// exam alone), keyed by the exam's label in lower case. A few bytes, so
// Practice's home shows the count without fetching the question bank's chunk,
// which is many megabytes.
async function collectQuestionCounts(): Promise<Record<string, number>> {
  const bank = await parseBankOnce()
  const counts: Record<string, number> = {}
  for (const exam of new Set(bank.map(q => q.exam.toLowerCase()))) {
    counts[exam] = filterQuestions(bank, { exam }).length
  }
  return counts
}

function questionCountsPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:question-counts'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'question-counts',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      return `export default ${JSON.stringify(await collectQuestionCounts())}`
    },
  }
}

// How many formulas each exam's sheet holds (docs/formula-sheet.md), for the
// row on its study guide: reading every concept page of the exam to print one
// number is the build's work, not a phone's.
async function collectFormulaCounts() {
  const counts: Record<string, number> = {}
  const pages = new Map<string, string>()
  for (const name of await readdir(path.join(REPO_ROOT, 'Concepts'))) {
    if (name.endsWith('.md')) pages.set(name.slice(0, -3), await readFile(path.join(REPO_ROOT, 'Concepts', name), 'utf8'))
  }
  for (const name of await readdir(REPO_ROOT)) {
    if (!isSyllabusPage(name)) continue
    const count = formulaCount(await readFile(path.join(REPO_ROOT, name), 'utf8'), concept => pages.get(concept))
    if (count > 0) counts[name.slice(0, -3)] = count
  }
  return counts
}

function formulaCountsPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:formula-counts'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'formula-counts',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      return `export default ${JSON.stringify(await collectFormulaCounts())}`
    },
  }
}

// Which concepts have a generated figure, and its file: what Today's level
// squares show above a concept's name when one is pointed at. Loaded lazily.
function conceptFiguresPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:concept-figures'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'concept-figures',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      const pages: [string, string][] = []
      for (const name of (await readdir(path.join(REPO_ROOT, 'Concepts'))).sort()) {
        if (name.endsWith('.md')) pages.push([name.slice(0, -3), await readFile(path.join(REPO_ROOT, 'Concepts', name), 'utf8')])
      }
      return `export default ${JSON.stringify(buildConceptFigureIndex(pages))}`
    },
  }
}

// Which concept pages write the same formula (docs/formula-symbols.md): one of
// them often explains a symbol another leaves to it. Only formulas on more than
// one page, so a few kilobytes, in the magnified formula's own chunk.
function formulaPagesPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:formula-pages'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'formula-pages',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      const pages: [string, string[]][] = []
      for (const name of (await readdir(path.join(REPO_ROOT, 'Concepts'))).sort()) {
        if (!name.endsWith('.md')) continue
        const markdown = await readFile(path.join(REPO_ROOT, 'Concepts', name), 'utf8')
        pages.push([name.slice(0, -3), conceptFormulas(markdown).map(f => f.tex)])
      }
      return `export default ${JSON.stringify(sharedFormulaPages(pages))}`
    },
  }
}

// How much of the vault has been fact checked (lib/factCheckCoverage.ts): every
// content file VERIFY covers — the root syllabus pages, questions/,
// comprehension-questions/, Concepts/, Resources/ and Assumptions/, as `verify_lib.iter_content_files` lists them —
// counted by kind and status. A few hundred bytes, for About › How it's checked.
async function collectFactCheckCoverage() {
  const files: { path: string; status: ReturnType<typeof verificationStatusOf> }[] = []
  for (const name of await readdir(REPO_ROOT)) {
    if (!name.endsWith('.md') || !isSyllabusPage(name)) continue
    files.push({ path: name, status: verificationStatusOf(await readFile(path.join(REPO_ROOT, name), 'utf8')) })
  }
  for (const dir of ['questions', 'comprehension-questions', 'Concepts', 'Resources', 'Assumptions']) {
    const names = await readdir(path.join(REPO_ROOT, dir), { recursive: true }).catch(() => [] as string[])
    for (const name of names) {
      if (!name.endsWith('.md')) continue
      const rel = `${dir}/${name.split(path.sep).join('/')}`
      files.push({ path: rel, status: verificationStatusOf(await readFile(path.join(REPO_ROOT, rel), 'utf8')) })
    }
  }
  return buildCoverage(files)
}

function factCheckCoveragePlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:fact-check-coverage'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'fact-check-coverage',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      return `export default ${JSON.stringify(await collectFactCheckCoverage())}`
    },
  }
}

// Updates (docs/updates.md): the weekly posts in the vault's Updates/ folder,
// newest first. A post whose introduction isn't written is a draft: a
// production deploy leaves it out, and every other build shows it marked Draft.
async function collectUpdates(): Promise<UpdatePost[]> {
  const dir = path.join(REPO_ROOT, 'Updates')
  const weeks = (await readdir(dir).catch(() => [] as string[]))
    .filter(name => /^\d{4}-\d{2}-\d{2}\.md$/.test(name)).map(name => name.slice(0, -3)).sort().reverse()
  const posts = await Promise.all(weeks.map(async week => {
    const counts = JSON.parse(await readFile(path.join(dir, `${week}.json`), 'utf8')) as UpdateCounts
    // Only the pages the post names are read, never the whole vault.
    const texts = new Map(await Promise.all(counts.corrected.map(async ({ path: p }) =>
      [p, await readFile(path.join(REPO_ROOT, p), 'utf8').catch(() => null)] as const)))
    return readUpdate(await readFile(path.join(dir, `${week}.md`), 'utf8'), counts, {
      exists: p => texts.get(p) != null,
      question: p => {
        const q = parseQuestion(texts.get(p) ?? '')
        return q && { name: questionName(q), to: hasQuestionPage(q) ? questionRoute(q.id) : undefined }
      },
    })
  }))
  return process.env.VERCEL_ENV === 'production' ? posts.filter(p => !p.draft) : posts
}

function updatesPlugin(): Plugin {
  const POSTS = 'virtual:updates'
  // Whether there is a post to open, for the account menu in the first-paint bundle.
  const LIVE = 'virtual:updates-live'
  return {
    name: 'updates',
    resolveId: (id) => id === POSTS || id === LIVE ? '\0' + id : undefined,
    load: async (id) => {
      if (id === '\0' + LIVE) return `export default ${(await collectUpdates()).length > 0}`
      if (id === '\0' + POSTS) return `export default ${JSON.stringify(await collectUpdates())}`
    },
  }
}

// The pictures a Community Project can show (lib/teamMedia.ts): the generated
// concept figures by file name, and each resource page's first picture. A few
// tens of KB, read only by the project screens' lazy chunk.
async function collectTeamMedia() {
  const figures = await readdir(path.join(REPO_ROOT, VAULT_MEDIA_DIR, 'Figures')).catch(() => [] as string[])
  const pages: { path: string; markdown: string }[] = []
  for (const folder of RESOURCE_FOLDERS) {
    const dir = path.join(REPO_ROOT, 'Resources', folder)
    const names = await readdir(dir).catch(() => [] as string[])
    for (const name of names) {
      if (!name.endsWith('.md')) continue
      pages.push({ path: `Resources/${folder}/${name}`, markdown: await readFile(path.join(dir, name), 'utf8') })
    }
  }
  return buildTeamMedia(figures, pages)
}

// The knowledge graph (docs/knowledge-graph.md): every concept page and every
// resource page, the links between them, and the whole vault laid out once from
// a fixed seed, so the map is the same on every visit. Read only by the graph's
// lazy page.
async function collectVaultLinks() {
  const pages: GraphPage[] = []
  const conceptDir = path.join(REPO_ROOT, 'Concepts')
  for (const name of await readdir(conceptDir).catch(() => [] as string[])) {
    if (!name.endsWith('.md')) continue
    pages.push({ path: `Concepts/${name}`, markdown: await readFile(path.join(conceptDir, name), 'utf8') })
  }
  for (const folder of RESOURCE_FOLDERS) {
    const dir = path.join(REPO_ROOT, 'Resources', folder)
    for (const name of await readdir(dir).catch(() => [] as string[])) {
      if (!name.endsWith('.md')) continue
      const repoPath = `Resources/${folder}/${name}`
      const markdown = await readFile(path.join(dir, name), 'utf8')
      if (isResourcePage(repoPath, markdown)) pages.push({ path: repoPath, markdown })
    }
  }
  return buildKnowledgeGraph(pages)
}

// What the study plan needs of the map's Recommended path (lib/learningPath.ts):
// each exam's concepts, their scores and the links between them.
async function collectLearningPaths() {
  return buildLearningPaths(await collectExamSyllabi(), await collectVaultLinks())
}

function learningPathsPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:learning-paths'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'learning-paths',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      return `export default JSON.parse(${JSON.stringify(JSON.stringify(await collectLearningPaths()))})`
    },
  }
}

async function collectKnowledgeGraph() {
  const { paths, links, dir } = await collectVaultLinks()
  const { x, y } = layoutGraph(paths.length, links)
  // The practice questions join after the layout, each beside its concepts, so the
  // pages' map is the same with them or without. A question no quiz may serve
  // (an open critical finding) or no syllabus covers is left off.
  const questions: GraphQuestion[] = (await parseBankOnce())
    .filter(q => hasQuestionPage(q) && !q.off_syllabus)
    .map(q => ({ path: `questions/${q.id}.md`, title: questionName(q), exam: q.exam, concepts: questionConcepts(q) }))
  return attachQuestions({ paths, x, y, links, dir }, questions)
}

function knowledgeGraphPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:concept-graph'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'concept-graph',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      return `export default JSON.parse(${JSON.stringify(JSON.stringify(await collectKnowledgeGraph()))})`
    },
  }
}

function teamMediaPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:team-media'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'team-media',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      return `export default JSON.parse(${JSON.stringify(JSON.stringify(await collectTeamMedia()))})`
    },
  }
}

// The syllabus concepts each exam's bank can't ask, by wiki exam id
// (lib/bankConcepts.ts): a few names, so the study plan books only what a quiz
// can ask without waiting for the question bank's chunk.
async function collectUnaskableConcepts() {
  const syllabi = Object.entries(await collectExamPages()).flatMap(([name, markdown]) => {
    const meta = parseExamMetadata(markdown)
    return meta ? [parseExamSyllabus(markdown, meta.examId, meta.examLabel, meta.examTopic, name.replace(/\.md$/i, ''))] : []
  })
  return buildUnaskableConcepts(syllabi, await parseBankOnce())
}

function unaskableConceptsPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:unaskable-concepts'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'unaskable-concepts',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      return `export default ${JSON.stringify(await collectUnaskableConcepts())}`
    },
  }
}

// What the study planner reads of the vault, a file per exam at
// `/study-plan/<exam key>.json`: the daily email's function builds the day's
// plan with it before the reader opens the app (lib/planForDay.ts).
async function collectPlanData() {
  const unaskable = await collectUnaskableConcepts()
  return buildPlanData((await collectExamSyllabi()).map(s => askableSyllabus(s, unaskable)), await collectLearningPaths())
}

const planDataJson = (data: unknown) => JSON.stringify(data, (key, value) => key === 'excerpt' ? undefined : value)

function studyPlanDataPlugin(): Plugin {
  return {
    name: 'study-plan-data',
    configureServer(server) {
      server.middlewares.use('/study-plan/', async (req, res, next) => {
        try {
          const key = decodeURIComponent((req.url ?? '').split(/[?#]/)[0].replace(/^\//, '').replace(/\.json$/, ''))
          const data = (await collectPlanData())[key]
          if (!data) return next()
          res.setHeader('Content-Type', 'application/json')
          res.end(planDataJson(data))
        } catch (err) {
          next(err)
        }
      })
    },
    async generateBundle() {
      for (const [key, data] of Object.entries(await collectPlanData())) {
        this.emitFile({ type: 'asset', fileName: `study-plan/${key}.json`, source: planDataJson(data) })
      }
    },
  }
}

// The question files, a chunk per exam (lib/questionBanks.ts). The manifest,
// `virtual:question-banks`, is the index (lib/questionIndex.ts) and a loader per
// bank; `virtual:question-bank/<folder>` is a bank's own files, and
// `virtual:question-borrowed/<folder>` the other exams' files it borrows
// (scripts/shared_questions.json), so opening an exam never downloads the banks
// it borrows from.
async function collectQuestionBankModules() {
  const banks = await collectQuestionBanks()
  const parsed = await parseBankOnce()
  const byId = new Map(parsed.map(q => [q.id, q]))
  const rawById = new Map<string, string>()
  const labels = banks.map(({ dir, files }) => {
    let label: string | undefined
    for (const raw of files) {
      const id = parseQuestion(raw)?.id
      const q = id ? byId.get(id) : undefined
      if (!q) continue
      rawById.set(q.id, raw)
      label ??= q.exam
      // A bank is found by its exam's label, so a folder holds one exam's questions.
      if (q.exam !== label) throw new Error(`questions/${dir} holds both ${label} and ${q.exam} (${q.id})`)
    }
    return label ?? ''
  })
  const twice = labels.find((l, i) => labels.indexOf(l) !== i)
  if (twice !== undefined) throw new Error(`Two folders of questions/ hold ${twice || 'no'} questions`)
  const index = buildQuestionIndex(banks.map(({ dir }, i) => ({
    dir, label: labels[i], questions: parsed.filter(q => q.exam === labels[i]),
  })))
  const borrowed = labels.map(label => parsed
    .filter(q => q.shared_from && q.exam === label)
    .map(q => rawById.get(sourceQuestionId(q.id))!))
  return { index, banks: banks.map((b, i) => ({ ...b, borrowed: borrowed[i] })) }
}

function questionBanksPlugin(): Plugin {
  const MANIFEST = 'virtual:question-banks'
  const OWN = 'virtual:question-bank/'
  const BORROWED = 'virtual:question-borrowed/'
  let modules: ReturnType<typeof collectQuestionBankModules> | null = null
  return {
    name: 'question-banks',
    resolveId: (id) => id === MANIFEST || id.startsWith(OWN) || id.startsWith(BORROWED) ? '\0' + id : undefined,
    load: async (resolved) => {
      if (!resolved.startsWith('\0virtual:question-b')) return
      const id = resolved.slice(1)
      const { index, banks } = await (modules ??= collectQuestionBankModules())
      if (id === MANIFEST) {
        const loaders = banks.map(b => {
          const load = (prefix: string) => `() => import(${JSON.stringify(prefix + b.dir)})`
          return `{ own: ${load(OWN)}, borrowed: ${b.borrowed.length > 0 ? load(BORROWED) : 'null'} }`
        })
        return `export const index = JSON.parse(${JSON.stringify(JSON.stringify(index))})\nexport const loaders = [${loaders.join(',\n')}]`
      }
      const own = banks.find(b => id === OWN + b.dir)
      if (own) return `export default ${JSON.stringify(own.files)}`
      const lent = banks.find(b => id === BORROWED + b.dir)
      if (lent) return `export default ${JSON.stringify(lent.borrowed)}`
    },
  }
}

// Comprehension checks: one markdown file per concept under
// comprehension-checks/<exam-id>/<Concept Name>.md, parsed at runtime by
// lib/comprehensionCheckParser.ts. Structured just like the question bank above.
// No surface renders them since flashcard collection stopped gating on them
// (see data/comprehensionChecks.ts).
async function collectComprehensionChecks(): Promise<string[]> {
  const rawFiles: string[] = []
  const root = path.join(REPO_ROOT, 'comprehension-checks')
  const examDirs = await readdir(root).catch(() => [] as string[])
  for (const examDir of examDirs) {
    const examPath = path.join(root, examDir)
    const files = await readdir(examPath).catch(() => [] as string[])
    for (const name of files) {
      if (!name.endsWith('.md')) continue
      const text = await readFile(path.join(examPath, name), 'utf-8').catch(() => null)
      if (text != null) rawFiles.push(text)
    }
  }
  return rawFiles
}

function comprehensionChecksPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:comprehension-checks'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'comprehension-checks',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      const checks = await collectComprehensionChecks()
      return `export default ${JSON.stringify(checks)}`
    },
  }
}

// Comprehension questions: three short questions per concept that check the
// reader understood its page, under comprehension-questions/<exam-id>/<id>.md
// in the question bank's file format but outside the bank. A chunk per exam
// folder, each a map from a concept's lowercased name to its files, behind an
// index of which folder holds a concept's questions, so a concept page learns
// whether it has a check without downloading any (lib/comprehensionQuestions.ts).
async function collectComprehensionQuestions(): Promise<{ index: Record<string, string>; folders: Record<string, Record<string, string[]>> }> {
  const root = path.join(REPO_ROOT, 'comprehension-questions')
  const index: Record<string, string> = {}
  const folders: Record<string, Record<string, string[]>> = {}
  const dirs = (await readdir(root).catch(() => [] as string[])).sort()
  for (const dir of dirs) {
    const names = (await readdir(path.join(root, dir)).catch(() => [] as string[])).filter(n => n.endsWith('.md')).sort()
    for (const name of names) {
      const text = await readFile(path.join(root, dir, name), 'utf-8').catch(() => null)
      const topic = text?.match(/^topic:\s*"?([^"\n]+?)"?\s*$/m)?.[1]
      if (!text || !topic) continue
      const key = topic.toLowerCase()
      // A concept's questions are in one folder: the first that has any.
      index[key] ??= dir
      if (index[key] !== dir) continue
      ;((folders[dir] ??= {})[key] ??= []).push(text)
    }
  }
  return { index, folders }
}

function comprehensionQuestionsPlugin(): Plugin {
  const MANIFEST = 'virtual:comprehension-questions'
  const FOLDER = 'virtual:comprehension-questions/'
  let collected: ReturnType<typeof collectComprehensionQuestions> | null = null
  return {
    name: 'comprehension-questions',
    resolveId: (id) => id === MANIFEST || id.startsWith(FOLDER) ? '\0' + id : undefined,
    load: async (resolved) => {
      if (!resolved.startsWith('\0' + MANIFEST)) return
      const id = resolved.slice(1)
      const { index, folders } = await (collected ??= collectComprehensionQuestions())
      if (id === MANIFEST) {
        const loaders = Object.keys(folders).map(dir => `${JSON.stringify(dir)}: () => import(${JSON.stringify(FOLDER + dir)})`)
        return `export const index = JSON.parse(${JSON.stringify(JSON.stringify(index))})\nexport const loaders = {${loaders.join(',\n')}}`
      }
      const folder = folders[id.slice(FOLDER.length)]
      if (folder) return `export default ${JSON.stringify(folder)}`
    },
  }
}

// The placement test's few questions (lib/placement.ts), apart from their
// exam's folder above: a new reader's first screen waits for them.
function placementQuestionsPlugin(): Plugin {
  const ID = 'virtual:placement-questions'
  return {
    name: 'placement-questions',
    resolveId: (id) => id === ID ? '\0' + id : undefined,
    load: async (id) => {
      if (id !== '\0' + ID) return
      const exams = await Promise.all(Object.entries(PLACEMENT_EXAMS).map(async ([key, exam]) => [
        key,
        await Promise.all(exam.steps.map(s => readFile(path.join(REPO_ROOT, 'comprehension-questions', exam.folder, `${s.check}.md`), 'utf-8'))),
      ]))
      return `export default ${JSON.stringify(Object.fromEntries(exams))}`
    },
  }
}

// ── Exam guides ──────────────────────────────────────────────────────────────
// The tip pages behind an exam page's "How to Study" card: one markdown file
// per tip under Guides/<exam page>/<tip>.md, ordered by each page's `order:`
// frontmatter. Only the list is collected here — the markdown itself is already
// in the wiki bundle above, since the concept viewer reads a tip exactly like
// any other wiki page. Mirrors `ExamGuideFile` in src/lib/examGuides.ts, which
// can't be imported here (it resolves `@/…`, which tsconfig.node.json doesn't).
interface ExamGuideFileEntry {
  examId: string
  examPage: string
  examLabel: string
  title: string
  path: string
  order: number | null
}

async function collectExamGuides(): Promise<ExamGuideFileEntry[]> {
  const root = path.join(REPO_ROOT, 'Guides')
  const entries: ExamGuideFileEntry[] = []
  for (const examDir of await readdir(root).catch(() => [] as string[])) {
    const dir = path.join(root, examDir)
    for (const name of (await readdir(dir).catch(() => [] as string[])).sort()) {
      if (!name.endsWith('.md')) continue
      const text = await readFile(path.join(dir, name), 'utf-8').catch(() => null)
      if (text == null) continue
      const attrs = (fm<Record<string, unknown>>(text).attributes ?? {}) as Record<string, unknown>
      const order = Number(attrs['order'])
      entries.push({
        examId: examIdFromFile(examDir),
        examPage: `${examDir}.md`,
        examLabel: examDisplayName(examDir),
        title: name.replace(/\.md$/i, ''),
        path: `Guides/${examDir}/${name}`,
        order: Number.isFinite(order) ? order : null,
      })
    }
  }
  return entries
}

function examGuidesPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:exam-guides'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  return {
    name: 'exam-guides',
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      const guides = await collectExamGuides()
      return `export default ${JSON.stringify(guides)}`
    },
  }
}

// ── AI connector assets ──────────────────────────────────────────────────────
// What Claude and ChatGPT read the vault through (docs/ai-connector.md):
//
//   ai/knowledge-base.json       every page and question, processed by
//                                lib/knowledgeBase.ts — the MCP endpoint
//                                (api/mcp.js) loads it from its own deployment
//   ai/actuarial-notes-skill.zip the Agent Skill in quiz/skills/actuarial-notes/,
//                                zipped the way Claude and ChatGPT upload it
//   llms.txt                     a short index for an assistant that is only
//                                browsing the site
//   ai/osfi-pc4-summary.json     OSFI's filed MCT summaries, which the
//                                connector's calculators install (the app
//                                fetches its own hashed copy, lib/toolFilings.ts)
//   ai/osfi-pc-P<page>.json      every other page of PC1 and PC4, and each column of a provincial page of PC2, loaded when
//                                a run names it
//
// Emitted into the build rather than bundled: the app itself never imports any
// of it, and the export is ~25 MB.

const vaultReader: VaultReader = {
  list: async (dir) =>
    (await readdir(path.join(REPO_ROOT, dir), { withFileTypes: true }).catch(() => []))
      .map(entry => ({ name: entry.name, isDirectory: entry.isDirectory() })),
  read: (file) => readFile(path.join(REPO_ROOT, file), 'utf-8').catch(() => null),
}

async function collectKnowledgeBase() {
  const sources = await readKnowledgeBaseSources(vaultReader)
  return buildKnowledgeBase({
    ...sources,
    site: {
      url: _buildEnv.VITE_SITE_URL || PUBLIC_SITE_URL,
      repo: GITHUB_REPO,
      branch: GITHUB_BRANCH,
      // Vercel exposes the commit being built; elsewhere the export is undated by commit.
      commit: process.env.VERCEL_GIT_COMMIT_SHA || null,
      builtAt: new Date().toISOString(),
    },
  })
}

const SKILL_DIR = 'quiz/skills/actuarial-notes'

/** The skill folder as a zip whose root is the folder itself — the layout the upload dialogs expect. */
async function buildSkillZip(): Promise<Uint8Array> {
  const files: { name: string; data: Uint8Array }[] = []
  const walk = async (dir: string, prefix: string) => {
    for (const entry of (await vaultReader.list(dir)).sort((a, b) => a.name.localeCompare(b.name))) {
      if (entry.name.startsWith('.')) continue
      if (entry.isDirectory) {
        await walk(`${dir}/${entry.name}`, `${prefix}${entry.name}/`)
        continue
      }
      const data = await readFile(path.join(REPO_ROOT, dir, entry.name)).catch(() => null)
      if (data) files.push({ name: `${prefix}${entry.name}`, data: new Uint8Array(data) })
    }
  }
  await walk(SKILL_DIR, `${path.basename(SKILL_DIR)}/`)
  return buildZip(files)
}

/** Mirrors FILINGS_PATH in api/_mcp/load.js. */
const FILINGS_ASSET = 'ai/osfi-pc4-summary.json'
const readFilings = () => readFile(path.join(REPO_ROOT, 'quiz/src/lib/tools/data/filings/osfi-pc4-summary.json'), 'utf-8')
// Every other page of the returns, one asset each (`ai/osfi-pc-P2010.json`), named as filingPagePath in api/_mcp/load.js names them.
const FILING_PAGES_DIR = path.join(REPO_ROOT, 'quiz/src/lib/tools/data/filings/pages')
const FILING_PAGES = readdirSync(FILING_PAGES_DIR).filter(name => /^osfi-pc-P\d{4,6}\.json$/.test(name))

function aiConnectorAssetsPlugin(): Plugin {
  const origin = _buildEnv.VITE_SITE_URL || PUBLIC_SITE_URL
  const assets: Record<string, { type: string; build: () => Promise<string | Uint8Array> }> = {
    [KNOWLEDGE_BASE_ASSET]: { type: 'application/json', build: async () => JSON.stringify(await collectKnowledgeBase()) },
    [SKILL_ASSET]: { type: 'application/zip', build: buildSkillZip },
    [FILINGS_ASSET]: { type: 'application/json', build: readFilings },
    ...Object.fromEntries(FILING_PAGES.map(name => [`ai/${name}`, { type: 'application/json', build: () => readFile(path.join(FILING_PAGES_DIR, name), 'utf-8') }])),
    'llms.txt': {
      type: 'text/plain; charset=utf-8',
      build: async () => buildLlmsTxt(await collectKnowledgeBase(), connectorUrl(origin), skillUrl(origin)),
    },
  }
  return {
    name: 'ai-connector-assets',
    // In dev each asset is rebuilt on request, so an edit to the vault shows up
    // on the next fetch — and `vercel dev` can run the connector against the
    // working tree. (scripts/mcp-local.mjs reads a production build instead.)
    configureServer(server) {
      for (const [file, asset] of Object.entries(assets)) {
        server.middlewares.use(`/${file}`, async (_req, res, next) => {
          try {
            const body = await asset.build()
            res.setHeader('Content-Type', asset.type)
            res.end(body)
          } catch (err) {
            next(err)
          }
        })
      }
    },
    async generateBundle() {
      const kb = await collectKnowledgeBase()
      this.emitFile({ type: 'asset', fileName: KNOWLEDGE_BASE_ASSET, source: JSON.stringify(kb) })
      this.emitFile({ type: 'asset', fileName: SKILL_ASSET, source: await buildSkillZip() })
      this.emitFile({ type: 'asset', fileName: FILINGS_ASSET, source: await readFilings() })
      for (const name of FILING_PAGES) this.emitFile({ type: 'asset', fileName: `ai/${name}`, source: await readFile(path.join(FILING_PAGES_DIR, name), 'utf-8') })
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: buildLlmsTxt(kb, connectorUrl(origin), skillUrl(origin)) })
    },
  }
}

// ── Vault media: the vault's images, served by the app itself ───────────────
// Book jackets, generated concept figures and exam diagrams live under the
// vault's `Media/` folder. They are copied into the build at the same path
// (`/Media/Attachments/…`) and served by the dev server from the repo, so no
// image in the app hangs on raw.githubusercontent.com answering for the repo
// (it stopped, and every cover vanished at once). `lib/vaultAssets.ts` is the
// URL side of this.
function vaultMediaPlugin(): Plugin {
  const ROOT = path.join(REPO_ROOT, VAULT_MEDIA_DIR)
  const TYPES: Record<string, string> = {
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.avif': 'image/avif',
  }
  return {
    name: 'vault-media',
    configureServer(server) {
      server.middlewares.use(`/${VAULT_MEDIA_DIR}/`, async (req, res, next) => {
        let rel: string
        try {
          rel = decodeURIComponent((req.url ?? '').split(/[?#]/)[0].replace(/^\/+/, ''))
        } catch {
          return next()
        }
        const file = path.resolve(ROOT, rel)
        const type = TYPES[path.extname(file).toLowerCase()]
        if (!type || !file.startsWith(ROOT + path.sep)) return next()
        try {
          const body = await readFile(file)
          res.setHeader('Content-Type', type)
          res.end(body)
        } catch {
          next()
        }
      })
    },
    async generateBundle() {
      let names: string[]
      try {
        names = await readdir(ROOT, { recursive: true })
      } catch {
        return
      }
      for (const name of names) {
        const rel = name.split(path.sep).join('/')
        if (!TYPES[path.extname(rel).toLowerCase()]) continue
        this.emitFile({
          type: 'asset',
          fileName: `${VAULT_MEDIA_DIR}/${rel}`,
          source: await readFile(path.join(ROOT, name)),
        })
      }
    },
  }
}

/**
 * Serves the asset directories pdf.js loads at runtime, from `/pdf-<dir>/`.
 *
 * The exam-PDF viewer draws pages itself (see `lib/pdfjsSetup.ts`), and pdf.js
 * keeps a surprising amount of itself outside its bundle, fetched on demand
 * from URLs the caller has to supply. Miss one and the failure is silent: the
 * part of the page that needed it simply isn't drawn, with a `warn()` in the
 * console and no error anywhere the reader can see.
 *
 *   standard_fonts  A PDF that names Helvetica/Times/Courier without embedding
 *                   it — routine for anything produced from Word — renders
 *                   blank text without these font programs.
 *   wasm            The image codecs. **CCITT fax and JBIG2 live here**, which
 *                   is to say every bitonal scan: the examining bodies' older
 *                   papers are photocopies, and their ink is a CCITT image.
 *                   JPEG 2000 (openjpeg) and colour management (qcms) too.
 *                   Without it `JBig2CCITTFaxImage.decode` throws "failed to
 *                   initialize", the image object resolves to null, and the
 *                   scan is never painted — a ghost page carrying only
 *                   whatever else the page happened to draw.
 *   cmaps           Character maps for CID-keyed fonts that name a predefined
 *                   encoding rather than embedding one.
 *   iccs           The fallback ICC profile.
 *
 * They ship inside pdfjs-dist rather than in `public/`, so they're copied into
 * the build here and read straight from node_modules in dev. Nothing is
 * fetched until a document actually needs it, so none of this is weight on a
 * reader who never opens a paper.
 */
function pdfjsAssetsPlugin(): Plugin {
  // Directory in pdfjs-dist → the path it is served from. `lib/pdfjsAssets.ts`
  // is the shared list; `lib/pdfjsSetup.ts` builds the matching URLs from it.
  const DIRS: Record<string, string> = PDFJS_ASSET_DIRS
  const CONTENT_TYPES: Record<string, string> = {
    '.wasm': 'application/wasm',
    '.js': 'text/javascript',
    '.mjs': 'text/javascript',
    '.bcmap': 'application/octet-stream',
    '.icc': 'application/vnd.iccprofile',
    '.pfb': 'application/x-font-type1',
    '.ttf': 'font/ttf',
  }
  const dirFor = (name: string) => path.resolve(__dirname, 'node_modules/pdfjs-dist', name)
  // Flat directories of ordinary filenames — anything else isn't ours to serve.
  const safeName = (name: string) => /^[\w.-]+$/.test(name) && name !== '..'

  return {
    name: 'pdfjs-assets',
    configureServer(server) {
      for (const [dir, prefix] of Object.entries(DIRS)) {
        server.middlewares.use(`/${prefix}/`, async (req, res, next) => {
          const name = decodeURIComponent((req.url ?? '').replace(/^\/+/, '').split('?')[0])
          if (!safeName(name)) return next()
          try {
            const body = await readFile(path.join(dirFor(dir), name))
            res.setHeader('Content-Type', CONTENT_TYPES[path.extname(name).toLowerCase()] ?? 'font/otf')
            res.end(body)
          } catch {
            next()
          }
        })
      }
    },
    async generateBundle() {
      for (const [dir, prefix] of Object.entries(DIRS)) {
        for (const name of await readdir(dirFor(dir))) {
          if (!safeName(name)) continue
          this.emitFile({
            type: 'asset',
            fileName: `${prefix}/${name}`,
            source: await readFile(path.join(dirFor(dir), name)),
          })
        }
      }
    },
  }
}

// ── SEO: every page described, a static file per page, and the sitemap ──────
// Each exam, concept and resource page is described once (`lib/seo.ts`: its
// title, its description, what it links up to) and the record is used three
// ways:
//   - `virtual:seo-pages` hands the records to the app, which writes a page's
//     head as it opens (`hooks/usePageHead.ts`);
//   - at the end of a build each page gets its own
//     `dist/wiki/<kind>/<slug>/index.html` — the app's shell with that page's
//     head and a crawlable copy of its article (`lib/seoPrerender.ts`). Vercel
//     serves a file before the SPA rewrite, so a crawler that fetches a page
//     gets its title, description and words without running the app;
//   - `dist/sitemap.xml` lists every page worth indexing — generated, so it
//     can't fall behind the vault the way a hand-kept one did.
// See docs/seo.md.
/**
 * The day each vault file last changed, by its repo-relative path — the
 * sitemap's `lastmod`. Empty when git isn't there to ask (a tarball deploy),
 * which leaves the sitemap undated rather than failing the build.
 */
async function vaultLastModified(): Promise<Map<string, string>> {
  const git = (...args: string[]) => promisify(execFile)('git', ['-C', REPO_ROOT, ...args], { maxBuffer: 64 * 1024 * 1024 })
  try {
    const { stdout: log } = await git('-c', 'core.quotePath=false', 'log', '--format=%x01%H %cs', '--name-only', '--', 'Concepts', 'Resources', 'Exam*.md', '*(SOA).md', '*(CAS).md', '*(CIA).md', 'questions')
    const { stdout: shallowFile } = await git('rev-parse', '--git-path', 'shallow')
    const shallow = await readFile(path.resolve(REPO_ROOT, shallowFile.trim()), 'utf-8').catch(() => '')
    return lastModifiedFromGitLog(log, new Set(shallow.split('\n').map(l => l.trim()).filter(Boolean)))
  } catch {
    return new Map()
  }
}

function seoPagesPlugin(): Plugin {
  const VIRTUAL_ID = 'virtual:seo-pages'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  let outDir = ''
  let isBuild = false
  let logger: Logger | undefined
  let site: Promise<{ files: Record<string, string>; pages: SeoPage[]; rawQuestions: string[] }> | null = null
  const loadSite = () => (site ??= (async () => {
    const { files } = await collectWikiContent()
    const rawQuestions = await collectQuestions()
    const pages = buildSeoPages(files, countQuestionsByExam(rawQuestions))
    return { files, pages, rawQuestions }
  })())

  return {
    name: 'seo-pages',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
      isBuild = config.command === 'build' && !process.env.VITEST
      logger = config.logger
    },
    resolveId: (id) => id === VIRTUAL_ID ? RESOLVED_ID : undefined,
    load: async (id) => {
      if (id !== RESOLVED_ID) return
      const { pages } = await loadSite()
      // Which vault file a page came from is the build's business, not the app's.
      return `export default ${JSON.stringify(pages.map(page => ({ ...page, source: undefined, sources: undefined })))}`
    },
    async closeBundle() {
      if (!isBuild) return
      const template = await readFile(path.join(outDir, 'index.html'), 'utf-8')
      const { files, pages, rawQuestions } = await loadSite()
      const indexable = pages.filter(p => !p.noindex)
      const canonical = new Map(indexable.map(p => [p.path.toLowerCase(), p.path]))
      const resolve = (route: string) => canonical.get(route.toLowerCase())
      const crumb = (p: SeoPage) => ({ name: p.name, path: p.path })
      const hubSections = [
        { heading: 'Exams', links: pages.filter(p => p.kind === 'exam').map(crumb) },
        { heading: 'Formula sheets', links: indexable.filter(p => p.kind === 'formulas').map(crumb) },
        { heading: 'Syllabus readings', links: indexable.filter(p => p.kind === 'resource').map(crumb) },
      ]
      // A page per practice question — stem, options and parts, never the
      // answer (lib/seoQuestions.ts) — each linking the questions either side
      // of it on its paper, so a crawler can walk a whole paper from one.
      const questions = parseAllQuestions(rawQuestions)
      const examByBank = new Map<string, SeoPage>()
      for (const p of pages) if (p.kind === 'exam' && p.bank && !examByBank.has(p.bank)) examByBank.set(p.bank, p)
      const questionPages = buildQuestionSeoPages(questions, q => {
        const exam = examByBank.get(q.exam)
        return exam ? crumb(exam) : undefined
      })
      const questionPath = new Map(questionPages.map(({ question, page }) => [question.id, page]))
      const runs = questionRuns(questions)
      // Each concept page links the questions that test it, and each exam page
      // a way into every paper and set in its bank, so a crawler reaches a
      // question from the pages about it, not only from the sitemap.
      const ordered = [...runs.values()].flat()
        .map(q => questionPath.get(q.id) && { question: q, page: questionPath.get(q.id)! })
        .filter((e): e is { question: Question; page: SeoPage } => Boolean(e))
      const byConcept = questionPagesByConcept(ordered)
      const sectionsFor = (page: SeoPage) => {
        if (page.kind === 'hub') return hubSections
        if (page.kind === 'concept' && page.source) {
          const tested = byConcept.get(path.basename(page.source, '.md').toLowerCase()) ?? []
          return [{ heading: 'Practice questions', links: tested.slice(0, CONCEPT_QUESTION_LINKS).map(e => crumb(e.page)) }]
        }
        if (page.kind === 'exam') {
          const sheet = indexable.filter(p => p.kind === 'formulas' && p.parent?.path === page.path).map(crumb)
          const openings = (page.bank ? bankRunOpenings(runs, page.bank) : [])
            .map(({ name, question }) => ({ name, path: questionPath.get(question.id)?.path }))
            .filter((l): l is SeoCrumb => Boolean(l.path))
          return [{ heading: 'Formula sheet', links: sheet }, { heading: 'Past papers and practice questions', links: openings }]
        }
        return []
      }
      const markdownOf = (page: SeoPage) => {
        const source = page.source ? files[page.source] : undefined
        return page.kind === 'formulas' && source ? sheetMarkdown(wholeSheet(source, name => files[`Concepts/${name}.md`])) : source
      }
      // A page drawn from several files is as new as the newest of them.
      const lastModified = (page: SeoPage, modified: Map<string, string>) =>
        (page.sources ?? (page.source ? [page.source] : [])).map(f => modified.get(f)).filter((d): d is string => Boolean(d)).sort().pop()
      for (const page of pages) {
        const body = staticBody({
          page,
          markdown: markdownOf(page),
          resolve,
          sections: sectionsFor(page),
        })
        // The route is `toSlug` output; on disk it is the decoded path, which is
        // what Vercel matches a request against (it decodes before it looks).
        const file = path.join(outDir, ...decodeURIComponent(page.path).split('/'), 'index.html')
        if (!file.startsWith(outDir + path.sep)) throw new Error(`SEO page would be written outside dist: ${page.path}`)
        await mkdir(path.dirname(file), { recursive: true })
        await writeFile(file, renderStaticPage(template, pageHead(page), body))
      }
      for (const { question, page } of questionPages) {
        const { previous, next } = questionNeighbours(runs, question)
        const either = [previous, next]
          .map(q => q && questionPath.get(q.id))
          .filter((p): p is SeoPage => Boolean(p))
          .map(p => crumb(p))
        const body = staticBody({
          page,
          markdown: questionMarkdown(question),
          resolve,
          sections: [{ heading: 'More questions from this set', links: either }],
        })
        const file = path.join(outDir, ...decodeURIComponent(page.path).split('/'), 'index.html')
        if (!file.startsWith(outDir + path.sep)) throw new Error(`SEO page would be written outside dist: ${page.path}`)
        await mkdir(path.dirname(file), { recursive: true })
        await writeFile(file, renderStaticPage(template, pageHead(page), body))
      }
      // Any other path under a page kind has no file, and is a real 404 — not
      // the SPA rewrite (quiz/vercel.json). Vercel serves this for it: the app
      // still boots and handles the path (an alias, an old link it redirects),
      // but a crawler is told there is no such page.
      // Updates: the list and each public post (a draft has no file, wherever it is built).
      const posts = (await collectUpdates()).filter(p => !p.draft)
      const updatePages = posts.length === 0 ? [] : [
        { route: UPDATES_PATH, head: UPDATES_HEAD, name: 'Updates', markdown: posts.map(p => `- [${p.title}](${updatePath(p.week)}): ${p.summary}`).join('\n') },
        ...posts.map(p => ({ route: updatePath(p.week), head: updateHead(p), name: p.title, markdown: updateMarkdown(p) })),
      ]
      for (const { route, head, name, markdown } of updatePages) {
        const body = staticBody({ page: { kind: 'hub', path: route, name, title: head.title, description: head.description }, markdown, resolve })
        const file = path.join(outDir, ...route.split('/'), 'index.html')
        await mkdir(path.dirname(file), { recursive: true })
        await writeFile(file, renderStaticPage(template, head, body))
      }
      await writeFile(path.join(outDir, '404.html'), renderStaticPage(template, NOT_FOUND_HEAD, ''))
      const modified = await vaultLastModified()
      const listed = [
        ...SITEMAP_APP_PATHS,
        ...updatePages.map(p => p.route),
        ...indexable.map(p => ({ path: p.path, lastmod: lastModified(p, modified) })),
        ...questionPages.map(({ question, page }) => {
          const source = contentPathFromVerification(question.verification)
          return { path: page.path, lastmod: source ? modified.get(source) : undefined }
        }),
      ]
      await writeFile(path.join(outDir, 'sitemap.xml'), sitemapXml(listed))
      const dated = listed.filter(e => typeof e !== 'string' && e.lastmod).length
      logger?.info(`seo: ${pages.length} static pages (${pages.length - indexable.length} noindex stubs), ${questionPages.length} question pages, ${listed.length} URLs in sitemap.xml (${dated} dated)`)
    },
  }
}

export default defineConfig({
  plugins: [react(), examPagesPlugin(), examSyllabiPlugin(), wikiContentPlugin(), storeBooksPlugin(), readingRoutesPlugin(), coworkVaultPlugin(), assumptionBankPlugin(), calculatorKeysPlugin(), calculatorQuestionKeysPlugin(), podcastScriptsPlugin(), resourceTimelinePlugin(), questionBanksPlugin(), questionCountsPlugin(), formulaCountsPlugin(), formulaPagesPlugin(), conceptFiguresPlugin(), factCheckCoveragePlugin(), updatesPlugin(), unaskableConceptsPlugin(), studyPlanDataPlugin(), teamMediaPlugin(), knowledgeGraphPlugin(), learningPathsPlugin(), comprehensionChecksPlugin(), comprehensionQuestionsPlugin(), placementQuestionsPlugin(), examGuidesPlugin(), pdfjsAssetsPlugin(), vaultMediaPlugin(), seoPagesPlugin(), aiConnectorAssetsPlugin()],
  resolve: {
    alias: { '@': path.resolve(__dirname, 'src') },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  // The PCPA workspace's Python runs in a module worker that imports Pyodide
  // from its CDN at run time (lib/project/pythonWorker.ts). The default `iife`
  // worker bundle is a classic script, where that dynamic import isn't
  // guaranteed; emit workers as ES modules to match `{ type: 'module' }`.
  worker: {
    format: 'es',
  },
  // Unit tests (vitest) live alongside the modules they cover under src/. Scope
  // collection to src/ so the Playwright E2E specs in e2e/*.spec.ts — which
  // import @playwright/test and only run under `playwright test` — aren't swept
  // up by vitest's default **/*.spec.ts glob.
  test: {
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    // OSFI's filings, installed into the engine for every test (src/test/installFilings.ts).
    setupFiles: ['src/test/installFilings.ts'],
  },
})
