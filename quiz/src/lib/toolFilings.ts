// OSFI's filings, installed into the tools engine (docs/osfi-tools-design.md).
//
// The engine never carries them (the connector's engine is a committed bundle,
// and the file is ~400 KB): the app fetches the file the first time a card
// needs it and installs it, as `lib/toolBank.ts` installs the Assumptions Bank.
// It is a hashed asset of its own, so a reader who never opens Insurer Return
// or a filed MCT Ratio never downloads it.

import { filedRef, filingsInstalled, installFilingPage, installFilings, type FilingsFile, type ToolSpec } from '@/lib/tools'
// A URL, not a module: the file is fetched as a hashed asset, cached by the browser.
import filingsUrl from '@/lib/tools/data/filings/osfi-pc4-summary.json?url'

// Every other page of the returns is a hashed asset of its own, fetched when a run names it.
const pageUrls = import.meta.glob('@/lib/tools/data/filings/pages/*.json', { query: '?url', import: 'default', eager: true }) as Record<string, string>
const pageUrl = (key: string) => Object.entries(pageUrls).find(([path]) => path.endsWith(`/osfi-pc-${key}.json`))?.[1]

/** The tools that read OSFI's filings whatever their input. */
export const FILING_TOOLS: ReadonlySet<string> = new Set(['data.insurer_return', 'data.insurer_comparison'])

let loading: Promise<void> | null = null
const loadingPage = new Map<string, Promise<void>>()

const read = (url: string) =>
  fetch(url).then(r => {
    if (!r.ok) throw new Error(`OSFI's filings answered ${r.status}`)
    return r.json() as Promise<FilingsFile>
  })

function loadSummary(): Promise<void> {
  if (filingsInstalled()) return Promise.resolve()
  loading ??= read(filingsUrl)
    .then(file => installFilings(file))
    .catch(err => {
      loading = null
      throw err
    })
  return loading
}

function loadPage(key: string): Promise<void> {
  const url = pageUrl(key)
  if (!url) return Promise.reject(new Error(`OSFI's filings have no page ${key}`))
  let pending = loadingPage.get(key)
  if (!pending) {
    pending = read(url)
      .then(file => installFilingPage(file))
      .catch(err => {
        loadingPage.delete(key)
        throw err
      })
    loadingPage.set(key, pending)
  }
  return pending
}

/** Fetch and install the summary and the pages named, each once; a failed fetch is forgotten so the next call retries. */
export function loadFilings(pages: readonly string[] = []): Promise<void> {
  return Promise.all([loadSummary(), ...pages.map(loadPage)]).then(() => undefined)
}

/** Whether a card needs the filings: a tool that reads them, or a draft holding a filed value. */
export function needsFilings(spec: ToolSpec, draft: Record<string, unknown>): boolean {
  return FILING_TOOLS.has(spec.id) || Object.values(draft).some(v => filedRef(v) !== null)
}
