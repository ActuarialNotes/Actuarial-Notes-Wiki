import fs from 'node:fs'
import { chromium, defineConfig, devices } from '@playwright/test'
import base from './playwright.config'

// The route sweep (sweep/sweep.spec.ts, docs/bug-sweep.md): the e2e suite's
// production build and server, every page at a phone's width and a desktop's.
// Run with `npm run sweep`, which also writes sweep-report/report.md.

// One seed for the whole run, so every worker draws the same sample of pages.
process.env.SWEEP_SEED ??= new Date().toISOString().slice(0, 10)

// The repository pins its Playwright, whose browser CI installs. A Claude Code
// cloud session has a different one preinstalled at /opt/pw-browsers/chromium:
// use it when the pinned build isn't there, so the agent's run needs no download.
const PREINSTALLED = '/opt/pw-browsers/chromium'
const launchOptions =
  !fs.existsSync(chromium.executablePath()) && fs.existsSync(PREINSTALLED)
    ? { executablePath: PREINSTALLED }
    : {}

export default defineConfig({
  ...base,
  testDir: './sweep',
  retries: 0,
  reporter: [['list']],
  use: { ...base.use, trace: 'off' },
  projects: [
    { name: 'phone', use: { ...devices['Pixel 7'], launchOptions } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], launchOptions } },
  ],
})
