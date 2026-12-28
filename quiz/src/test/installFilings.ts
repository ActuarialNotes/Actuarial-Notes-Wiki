// Every unit test runs with OSFI's filings installed in the engine, as the app
// and the connector run it: a tool that reads them (Insurer Return) can then be
// held to the same registry rules as every other tool. The file is the one the
// app fetches (docs/osfi-tools-design.md). The connector's bundled engine is a
// module of its own, so it is given them too, as `api/_mcp/` does. Read from
// disk rather than imported, so the type checker never infers a 400 KB literal.
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { installFilingPage, installFilings, type FilingsFile } from '../lib/tools'
// @ts-expect-error — the committed bundle is plain JS with no types.
import { installFilings as installInBundle, installFilingPage as installPageInBundle } from '../../api/_tools/engine.js'

export const FILINGS_FILE = resolve(__dirname, '../lib/tools/data/filings/osfi-pc4-summary.json')
const filings = JSON.parse(readFileSync(FILINGS_FILE, 'utf8')) as FilingsFile

installFilings(filings)
installInBundle(filings)

/**
 * Every other page of the returns, as the app and the connector load one when a
 * run names it. A test that reads a page other than the summary calls this:
 * six megabytes in every worker would be paid by tests that never look.
 */
export const FILING_PAGES_DIR = resolve(__dirname, '../lib/tools/data/filings/pages')
export function installFilingPages(): void {
  for (const name of readdirSync(FILING_PAGES_DIR)) {
    const page = JSON.parse(readFileSync(resolve(FILING_PAGES_DIR, name), 'utf8')) as FilingsFile
    installFilingPage(page)
    installPageInBundle(page)
  }
}
