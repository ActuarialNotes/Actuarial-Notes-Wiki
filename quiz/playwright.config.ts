import { defineConfig, devices } from '@playwright/test'

// E2E smoke suite (roadmap P0.5). Guards the critical paths — landing, wiki,
// running a quiz, collecting a card, and the store/auth shells — against
// regressions from feature work and the god-component refactors (P3.1).
//
// The suite runs against a *production build* served by `vite preview`, so it
// exercises the same bundled markdown content and code splitting users get.
// Auth/sync (Supabase) is never hit: every asserted flow works from a fresh,
// signed-out browser using the bundled question/wiki content and localStorage
// fallbacks, so dummy Supabase env vars are enough to build and boot the app.

const PORT = Number(process.env.E2E_PORT ?? 4173)
const HOST = '127.0.0.1'
const baseURL = `http://${HOST}:${PORT}`

// Supabase throws at import time without these, so provide inert placeholders
// for the build/preview the webServer runs. They never receive a real request.
const buildEnv = {
  VITE_SUPABASE_URL: process.env.VITE_SUPABASE_URL ?? 'https://e2e.placeholder.supabase.co',
  VITE_SUPABASE_ANON_KEY: process.env.VITE_SUPABASE_ANON_KEY ?? 'e2e-placeholder-anon-key',
  // An online Quiz Battle plays over BroadcastChannel instead of Supabase
  // Realtime, so two pages of one browser can battle each other
  // (e2e/battle.spec.ts, lib/battleTransport.ts).
  VITE_BATTLE_TRANSPORT: 'local',
  // Workflows and the Data Sources' publishers are open to approved accounts
  // alone; the suite's build opens them to everyone, so they are tested
  // signed out (e2e/data-sources.spec.ts, e2e/workflow.spec.ts,
  // `COWORK_OPEN_TO_ALL`).
  VITE_COWORK_PREVIEW: 'on',
  // Projects are open to one approved account; the suite opens them to everyone
  // (e2e/apply.spec.ts, e2e/pcpa-project.spec.ts, `PROJECTS_OPEN_TO_ALL`).
  VITE_PROJECTS_PREVIEW: 'on',
  // The Tutor is open to one approved account; the suite's build lets a page
  // that asks for it (localStorage `actuarial_tutor_preview`) meet it signed
  // out, so e2e/tutor.spec.ts walks it and no other spec ever sees the owl.
  VITE_TUTOR_PREVIEW: 'on',
  // The Community tab is open to one approved account; the suite's build opens
  // it to every viewer (e2e/community.spec.ts, `COMMUNITY_OPEN_TO_ALL`).
  VITE_COMMUNITY_PREVIEW: 'on',
  // Games (Quiz Battle, Concept Craft) are hidden from the Quiz tab while in development.
  VITE_GAMES_PREVIEW: 'on',
  // Leagues are Coming soon in production (LEAGUES_OPEN); the suite opens them.
  VITE_LEAGUES_PREVIEW: 'on',
  // The Tools card is hidden from Apply's home for now.
  VITE_TOOLS_PREVIEW: 'on',
  // Classes with Ami are open to one approved account; the suite opens them (`CLASSES_OPEN_TO_ALL`).
  VITE_CLASSES_PREVIEW: 'on',
  // The resume builder is hidden from Jobs for now (`RESUME_ENABLED`); the suite opens it.
  VITE_RESUME_PREVIEW: 'on',
}

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  // On CI, the HTML report too: CI uploads it (playwright-report/), and it holds
  // the trace of every first retry, which is how a click that hangs only on
  // the runner can be read afterwards.
  reporter: process.env.CI ? [['github'], ['list'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL,
    trace: 'on-first-retry',
    // Collect animations (card ceremony, level-up toasts) resolve instantly,
    // keeping the smoke flows deterministic.
    reducedMotion: 'reduce',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORT} --host ${HOST} --strictPort`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    // The build alone takes longer than three minutes on the CI runner.
    timeout: 600_000,
    env: buildEnv,
  },
})
