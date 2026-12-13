// The pages the route sweep visits (docs/bug-sweep.md, "The route sweep").
//
// Two halves: every screen of the app at a fixed address, and a sample of the
// vault's own pages (exams, concepts, resources, questions) read off the repo
// at collection time. The sample is drawn with a seed — the day's date unless
// SWEEP_SEED is set — so each run covers different pages and a run can be
// repeated exactly.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export interface SweepRoute {
  /** The address, as a reader would type it. */
  path: string
  /** What kind of page it is, for the report's grouping. */
  kind: 'screen' | 'exam' | 'concept' | 'resource' | 'question'
}

/** Every screen the app routes to (App.tsx), at an address that draws it. */
export const SCREENS: string[] = [
  '/',
  '/practice/quiz',
  '/papers',
  '/flashcards',
  '/search',
  '/search?q=loss&tab=questions',
  '/quiz?ids=p-004',
  '/quiz?ids=cas5-2018f-q3,cas5-2018f-q4',
  '/dashboard',
  '/dashboard?show=analytics',
  '/practice/history',
  '/wiki',
  '/wiki?exams=all',
  '/wiki/resources',
  '/apply',
  '/tools',
  '/data-sources',
  '/workflows',
  '/project',
  '/games',
  '/battle',
  '/craft',
  '/you',
  '/you/league',
  '/you/stickers',
  '/settings',
  '/upgrade',
  '/store',
  '/store/gems',
  '/community',
  '/auth',
]

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

/** The app's slug for a page name (lib/wikiRoutes.ts `toSlug`). */
function toSlug(name: string): string {
  return encodeURIComponent(name.trim()).replace(/%20/g, '+')
}

function mdFiles(dir: string, deep = false): string[] {
  const abs = path.join(REPO, dir)
  if (!fs.existsSync(abs)) return []
  const out: string[] = []
  for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
    if (entry.isDirectory() && deep) out.push(...mdFiles(path.join(dir, entry.name), true))
    else if (entry.isFile() && entry.name.endsWith('.md')) out.push(path.join(dir, entry.name))
  }
  return out
}

/** A small seeded generator (mulberry32), so a seed draws the same sample twice. */
function rng(seed: string): () => number {
  let h = 1779033703
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 3432918353)
  let a = h >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function sample<T>(items: T[], n: number, next: () => number): T[] {
  const pool = [...items].sort()
  const out: T[] = []
  while (out.length < n && pool.length) out.push(pool.splice(Math.floor(next() * pool.length), 1)[0])
  return out
}

function questionId(file: string): string | null {
  const head = fs.readFileSync(path.join(REPO, file), 'utf8').slice(0, 400)
  return head.match(/^id:\s*"?([^"\n]+)"?/m)?.[1] ?? null
}

export function sweepRoutes(seed: string, perKind: number, only?: string): SweepRoute[] {
  // SWEEP_ONLY: just these addresses (a fix being checked again).
  if (only) return only.split(',').map((p) => ({ path: p.trim(), kind: 'screen' as const })).filter((r) => r.path)
  const next = rng(seed)
  const name = (f: string) => path.basename(f, '.md')
  const exams = fs.readdirSync(REPO).filter((f) => /^Exam .*\.md$/.test(f))
  const concepts = mdFiles('Concepts')
  const resources = mdFiles('Resources', true)
  const banks = fs.existsSync(path.join(REPO, 'questions')) ? fs.readdirSync(path.join(REPO, 'questions')) : []
  const questions = banks.flatMap((b) => mdFiles(path.join('questions', b)))

  return [
    ...SCREENS.map((p) => ({ path: p, kind: 'screen' as const })),
    ...sample(exams, perKind, next).map((f) => ({ path: `/wiki/exam/${toSlug(name(f))}`, kind: 'exam' as const })),
    ...sample(concepts, perKind, next).map((f) => ({ path: `/wiki/concept/${toSlug(name(f))}`, kind: 'concept' as const })),
    ...sample(resources, perKind, next).map((f) => ({ path: `/wiki/resource/${toSlug(name(f))}`, kind: 'resource' as const })),
    ...sample(questions, perKind, next)
      .map(questionId)
      .filter((id): id is string => !!id)
      .map((id) => ({ path: `/wiki/question/${encodeURIComponent(id)}`, kind: 'question' as const })),
  ]
}
