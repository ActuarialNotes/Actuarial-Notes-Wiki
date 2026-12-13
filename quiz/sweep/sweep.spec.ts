// The route sweep (docs/bug-sweep.md): every screen of the app and a seeded
// sample of the vault's pages, opened at a phone's width and a desktop's, and
// checked for what a reader would see go wrong without doing anything —
// an uncaught exception, a console error, a failed request to the app itself,
// the crash screen, a 404 at an address that should draw a page, a page wider
// than the screen, and a page that draws nothing.
//
// Each page writes what it found to sweep-report/results/, which
// scripts/sweep-summary.mjs gathers into sweep-report/report.md. Run both with
// `npm run sweep`. Not part of the e2e suite: it reports, and the bug-fix agent
// (.claude/agents/bugfix.md) and the nightly workflow read the report.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { test, expect, type Page } from '../e2e/test'
import { KNOWN_NOISE } from './known-noise'
import { sweepRoutes } from './routes'

const SEED = process.env.SWEEP_SEED ?? new Date().toISOString().slice(0, 10)
const PER_KIND = Number(process.env.SWEEP_SAMPLE ?? 6)
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../sweep-report/results')

type IssueKind = 'page-error' | 'console-error' | 'request-failed' | 'crash-screen' | 'not-found' | 'overflow' | 'blank'

interface Issue {
  kind: IssueKind
  detail: string
}

const isNoise = (text: string) => KNOWN_NOISE.some((n) => n.pattern.test(text))

/** The elements sticking out past the right edge of the screen, and not inside a scroller. */
async function overflow(page: Page): Promise<string | null> {
  return page.evaluate(() => {
    const width = window.innerWidth
    if (document.documentElement.scrollWidth <= width + 1) return null
    const clipped = (el: Element) => {
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const x = getComputedStyle(p).overflowX
        if (x !== 'visible') return true
      }
      return false
    }
    const name = (el: Element) => {
      const cls = typeof el.className === 'string' ? el.className.trim().split(/\s+/).slice(0, 3).join('.') : ''
      const text = (el.textContent ?? '').trim().slice(0, 40)
      return `<${el.tagName.toLowerCase()}${cls ? `.${cls}` : ''}> "${text}"`
    }
    const offenders = [...document.body.querySelectorAll('*')]
      .filter((el) => el.getBoundingClientRect().right > width + 1 && !clipped(el))
      // The innermost ones say where the width comes from.
      .filter((el, _, all) => !all.some((o) => o !== el && el.contains(o)))
      .slice(0, 3)
      .map(name)
    return `page is ${document.documentElement.scrollWidth}px wide on a ${width}px screen; ${offenders.join(', ') || 'no single element'}`
  })
}

for (const route of sweepRoutes(SEED, PER_KIND, process.env.SWEEP_ONLY)) {
  test(`${route.kind} ${route.path}`, async ({ page, baseURL }, info) => {
    const origin = new URL(baseURL!).origin
    const issues: Issue[] = []
    const add = (kind: IssueKind, detail: string) => {
      if (!isNoise(detail)) issues.push({ kind, detail: detail.slice(0, 600) })
    }

    // Nothing leaves the machine: the sweep is about this build, not the
    // network. An outside request is answered empty rather than failed, so the
    // app's own handling of a third party being down isn't counted here.
    await page.route((url) => url.origin !== origin, (r) => r.fulfill({ status: 204, body: '' }))

    page.on('pageerror', (err) => add('page-error', `${err.name}: ${err.message}\n${err.stack ?? ''}`))
    page.on('console', (msg) => {
      if (msg.type() !== 'error') return
      const where = msg.location().url
      if (where && !where.startsWith(origin)) return
      add('console-error', msg.text())
    })
    page.on('requestfailed', (req) => {
      if (req.url().startsWith(origin)) add('request-failed', `${req.method()} ${req.url()} — ${req.failure()?.errorText}`)
    })
    page.on('response', (res) => {
      if (res.url().startsWith(origin) && res.status() >= 400) add('request-failed', `${res.status()} ${res.url()}`)
    })

    await page.goto(route.path)
    await page.waitForLoadState('load')
    await page.waitForTimeout(1500)
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
    await page.waitForTimeout(500)

    const heading = (await page.locator('h1').allInnerTexts()).join(' | ')
    if (/This page didn't load/.test(heading)) {
      const pre = await page.locator('pre').first().innerText().catch(() => '')
      add('crash-screen', `the crash screen is up${pre ? `: ${pre}` : ''}`)
    }
    if (/\b404\b/.test(heading) && (await page.getByText('Page not found').count())) add('not-found', 'the 404 page is drawn')

    const wide = await overflow(page)
    if (wide) add('overflow', wide)

    const text = (await page.locator('body').innerText()).trim()
    if (text.length < 20) add('blank', `the page shows ${text.length} characters`)

    fs.mkdirSync(OUT, { recursive: true })
    const file = `${info.project.name}__${route.path.replace(/[^a-z0-9]+/gi, '_').slice(0, 120)}.json`
    fs.writeFileSync(
      path.join(OUT, file),
      JSON.stringify({ seed: SEED, project: info.project.name, kind: route.kind, path: route.path, finalUrl: page.url(), issues }, null, 2),
    )

    expect(issues, issues.map((i) => `${i.kind}: ${i.detail}`).join('\n')).toEqual([])
  })
}
