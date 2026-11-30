// Centralized, build-time feature flags for the quiz app.
//
// These are plain module constants (not env vars) so they tree-shake cleanly
// and are trivially greppable. To flip a feature, change the value here — no
// other file needs to change. Each flag is annotated `: boolean` on purpose:
// it keeps TypeScript from narrowing the value to a literal, so both branches
// of every gate stay type-checked and neither the compiler nor the linter
// reports the disabled branch as dead/unreachable code.

/**
 * Research "Ask AI" assistant — currently OFF.
 *
 * The Research tab ships as a pure markdown/UX workflow for now: search the
 * corpus, browse the resource timeline, and collect sources into projects —
 * with no AI calls anywhere. This flag gates *every* AI surface so the tab
 * leaves no visible trace of an assistant while it's off:
 *
 *   • The "Ask AI" button in the corpus search bar
 *     (components/research/ResearchTopSearch.tsx) and the grounded-answer panel
 *     it opens (components/research/AiAnswerPanel.tsx via
 *     hooks/useResearchQuery.ts → POST /api/research).
 *   • The project-level "Ask" CTA and the FAQ / Research Report / Actuarial
 *     Justification views built from its answers
 *     (components/research/ProjectFaq.tsx, AskDialog.tsx, CompiledView.tsx via
 *     hooks/useProjectQuestions.ts → POST /api/research-ask).
 *   • The "Review agents" department picker and the agents badge, which exist
 *     only to steer those AI answers (DepartmentsField in
 *     components/research/ProjectScopeFields.tsx; the badge in
 *     pages/Research/ProjectsView.tsx).
 *
 * Everything behind the flag is intentionally left intact — the React code,
 * the hooks, the Supabase tables (research_project_questions), and the
 * serverless endpoints (api/research.js, api/research-ask.js). Re-enabling is a
 * one-line change: set this to `true` and the full assistant returns with no
 * other edits. See docs/research-ai-disabled.md for the rationale and the
 * complete re-enable checklist.
 */
export const RESEARCH_AI_ENABLED: boolean = false

/**
 * Research tab (the whole surface, not just the AI assistant) — currently OFF.
 *
 * The nav no longer shows a "Research" entry, and the `/research` route
 * redirects to the wiki. Its way in is a row on Study Guides' home
 * (pages/wiki/WikiHome.tsx), drawn only while the flag is on — see the
 * `RESEARCH_TAB_ENABLED` checks there and on the `/research` route in App.tsx.
 *
 * All the underlying code, routes, and Supabase tables are left intact.
 * Re-enabling is a one-line change: set this to `true`.
 */
export const RESEARCH_TAB_ENABLED: boolean = false

/**
 * Daily streak system (roadmap P1.1) — the first piece of the retention loop.
 *
 * When ON, a flame streak badge appears in the Sidebar and Dashboard
 * and a day of study extends the streak (see lib/streak.ts / lib/streakStore.ts).
 * Gated so the surface can be dark-launched or rolled back independently; the
 * pure streak engine and its tests stay compiled either way. The `: boolean`
 * annotation keeps both branches type-checked (see the flags above).
 */
export const STREAK_ENABLED: boolean = true

/**
 * Daily goal + XP system (roadmap P1.2) — the second piece of the retention loop.
 *
 * When ON, completing a quiz awards XP (weighted toward hard and decaying
 * concepts — see lib/xp.ts), and the level and the daily goal are drawn on You
 * (`/you`) and as the ring on Today's level badge; the goal is changed from You's Today card or Settings. The pure XP/goal engine and
 * its tests stay compiled either way; the `: boolean` annotation keeps both
 * branches of every gate type-checked (see the flags above). Gate it off to
 * dark-launch or roll back independently of the streak.
 */
export const XP_ENABLED: boolean = true

/**
 * Daily quests (roadmap P1.4) — the piece that turns the flat gem economy into
 * a loop. When ON, a personalized board of 3 daily quests (authored in
 * data/quests.ts, generated/evaluated by the pure lib/quests.ts engine —
 * revive quests only when concepts are actually forgotten, a focus quest from
 * today's study plan) appears on the Dashboard, advances as quizzes complete,
 * and pays gems + XP when the student collects a cleared quest
 * (lib/questStore.ts; a collect prompt also pops after the quiz that cleared
 * it). The engine and its tests stay compiled either way; the `: boolean`
 * annotation keeps both branches of every gate type-checked (see the flags
 * above). Gate it off to dark-launch or roll back independently of streaks/XP.
 */
export const QUESTS_ENABLED: boolean = true

/**
 * Weekly XP leagues (roadmap P4.1) — opt-in, privacy-first light social. When
 * ON, You has a League row (signed-in only) that opens the league's screen,
 * `/you/league`, where a reader joins and leaves. Joining places the
 * student in a cohort of up to 30 at their tier for the current UTC week,
 * ranked by weekly XP; at week end the top of the cohort promotes a tier and
 * the bottom relegates (Duolingo-style — pure math in lib/leagues.ts, the
 * server-authoritative ranking/rollover in supabase/migrations/20260710_leagues.sql,
 * design in docs/leagues.md).
 *
 * Privacy: nothing is shared until the student explicitly joins; joining
 * snapshots only their display name, avatar, and weekly XP for cohort-mates to
 * see (never user ids or emails — board reads are RPC-only), and leaving
 * deletes the shared copies. The engine and its tests stay compiled either
 * way; the `: boolean` annotation keeps both branches of every gate
 * type-checked (see the flags above). Gate it off to dark-launch or roll back
 * independently of the other engagement surfaces.
 */
export const LEAGUES_ENABLED: boolean = true

/**
 * Leagues are shown as *Coming soon* (2026-11-30, roadmap X14): the profile's
 * League row carries the tag and `/you/league` describes the league and the
 * live classes taken through it, with no way to join. Nothing behind it is
 * removed — the table, joining, leaving and the server's rollover all stay
 * compiled, and quiz completion still credits XP to anyone already a member
 * (a no-op for everyone else). Only the e2e build sets
 * `VITE_LEAGUES_PREVIEW=on` (playwright.config.ts), so the league's flows keep
 * running. Opening leagues is setting this to `true`.
 */
export const LEAGUES_OPEN: boolean = import.meta.env.VITE_LEAGUES_PREVIEW === 'on'

/**
 * Daily study-plan email — an opt-in daily email listing what the study plan
 * has scheduled for today. When ON, the Dashboard's reminders modal
 * (signed-in only) carries the opt-in toggle and a local send-time picker,
 * persisted to the user_email_prefs table. The email itself is sent
 * server-side by the daily-plan-email edge function on an hourly pg_cron
 * schedule (see docs/daily-plan-email.md) — the cron keeps running either
 * way, but with no way to opt in nobody has a row to send to, so gating the
 * card effectively gates the feature. The pure derivation core
 * (lib/dailyEmail.ts) and its tests stay compiled either way; the `: boolean`
 * annotation keeps both branches of every gate type-checked (see the flags
 * above).
 */
export const DAILY_PLAN_EMAIL_ENABLED: boolean = true

/**
 * The daily podcast — Today's Study Plan read aloud (docs/daily-podcast.md), a
 * Pro feature like the plan it reads. When ON, the Pro Today's Study Plan card
 * offers today's episode, the player rides the resume dock, and the daily
 * email links to it. Its episodes are recorded clips in the public `podcast`
 * bucket (scripts/podcast-segments.mjs); with none recorded the button simply
 * doesn't appear. The engine (lib/podcast.ts) and its tests stay compiled
 * either way.
 */
export const PODCAST_ENABLED: boolean = true

/**
 * Fix-mistakes card — surfaces the questions a learner most recently got wrong
 * and, for each, ranks the concept(s) most likely to blame (weighted by the
 * learner's miss-rate on that concept plus its current mastery level — see
 * lib/recentMistakes.ts). When ON, a compact card appears on the Dashboard
 * (signed-in only) naming the concept behind the latest miss, with an orange
 * count of what's still outstanding and how many misses have since been
 * corrected; tapping it opens MistakesReviewModal — the missed questions
 * themselves, one at a time, answered in place (the quiz's own QuestionCard)
 * and paged with Previous/Next, in the concept popup's resizable bottom panel. Answers are banked on close through
 * recordReviewAnswers, so a question corrected there drops off the list. It
 * reads only data the Dashboard already loads
 * plus the learner's question-response history — no new heavy fetch. The pure engine and its tests
 * stay compiled either way; the `: boolean` annotation keeps both branches of
 * every gate type-checked (see the flags above). Gate it off to dark-launch or
 * roll back independently of the other surfaces.
 */
export const MISTAKES_REVIEW_ENABLED: boolean = true

/**
 * Guided onboarding tour — currently OFF.
 *
 * The 17-step walkthrough (components/OnboardingTour.tsx, driven by the
 * zustand store in hooks/useOnboardingTour.ts) spotlights controls across the
 * study guide, concept popup, flashcards and quiz. Its cross-page step
 * choreography is fragile enough to misfire — spotlighting the wrong element,
 * or stranding a step whose target never appears — so the tour is gated off
 * pending a simpler rebuild.
 *
 * When OFF, two things disappear: the `<OnboardingTour />` mount in App.tsx
 * (so nothing auto-launches for a first-time visitor and the collapsed
 * bottom-right launcher never appears) and the "Take the tour" replay row in
 * Help, on You.
 *
 * Everything behind the flag is intentionally left intact — the component, the
 * store, its localStorage keys, and the `data-tour` target attributes sprinkled
 * across the app (they're inert markers and cost nothing while the tour is
 * off). Re-enabling is a one-line change: set this to `true`. The `: boolean`
 * annotation keeps both branches of every gate type-checked (see the flags
 * above).
 */
export const TOUR_ENABLED: boolean = false

/**
 * VERIFY — the fact-check layer's student-facing surfaces. ON.
 *
 * "Fact Check" is what this is called on screen; VERIFY is the vault-side
 * toolchain that feeds it. When ON, three things appear: the fact-check badge
 * on questions and wiki pages (`components/FactCheckBadge.tsx`), the "Fact
 * Check" item in a concept or resource page's action menu, and the "Report an
 * issue" affordance that files into `content_reports`.
 *
 * Note what the badge says on a freshly backfilled vault: **Not fact checked**,
 * on almost every page. That is the honest state and the reason to ship it on —
 * a trust signal that only ever appears once something is green is not a trust
 * signal, it is marketing. Showing the work includes showing how much of it is
 * still to do.
 *
 * The quiz-side exclusion of questions with an open critical finding is *not*
 * behind this flag — it is a correctness guard, not a surface, and it stays on
 * (`hooks/useShowFlaggedQuestions.ts`, no longer surfaced in Settings).
 *
 * See docs/verification.md.
 */
export const FACT_CHECK_UI_ENABLED: boolean = true

/**
 * **Workflows** and the **Data Sources' publishers** — what was Cowork, the
 * app's second mode, and is now part of the one app. ON, in Preview.
 *
 * When ON, approved accounts (`PREVIEW_APPROVED_EMAILS` in
 * `lib/workflowsAccess.ts`) get the Workflows card on Apply and the
 * `/workflows` routes. Everyone else has Projects and Tools there. Data Sources itself (assumptions,
 * sources, documents) is open to everyone.
 *
 * Gating the flag off hides all of that for everyone; nothing behind it is
 * deleted, and the pure engines (`lib/cowork*.ts`, `lib/workflow*.ts`) and
 * their tests stay compiled either way.
 * The `: boolean` annotation keeps both branches of every gate type-checked
 * (see the flags above). See `docs/cowork.md`.
 */
export const COWORK_ENABLED: boolean = true

/**
 * The preview override: Cowork open to every viewer, signed out included,
 * rather than to `PREVIEW_APPROVED_EMAILS` alone (`canUseWorkflows` in
 * `lib/workflowsAccess.ts`). Only the e2e suite's build sets `VITE_COWORK_PREVIEW=on`
 * (playwright.config.ts), so Workflows and the publishers are exercised without an
 * approved account; no deployed build does, and there the comparison is a
 * constant `false`.
 */
export const COWORK_OPEN_TO_ALL: boolean = import.meta.env.VITE_COWORK_PREVIEW === 'on'

/**
 * **Actuarial Tools** (docs/actuarial-tools.md) — the Tools tab (`/tools`):
 * calculators that each do one thing, the same engine the MCP connector's
 * `run_tool` runs. Off sends `/tools` to the
 * dashboard; the connector's calculators are unaffected.
 */
export const TOOLS_ENABLED: boolean = true

/**
 * The Tools card on Apply's home (`pages/Apply.tsx`) is hidden for now. The
 * pages themselves (`/tools`, a tool's page, `/data-sources`) still open by
 * address, so the connector's `app_url` links keep working. Only the e2e
 * suite's build sets `VITE_TOOLS_PREVIEW=on` (playwright.config.ts), so its
 * flows through the card keep running. Re-enabling is a one-line change: set
 * this to `true`.
 */
export const TOOLS_LISTED: boolean = import.meta.env.VITE_TOOLS_PREVIEW === 'on'

/**
 * **The Tutor** (docs/tutor.md) — the reader's own Gem Shop character as a
 * quiet companion that walks a candidate
 * through their exam: it serves a past-paper part at the moment it is worth
 * most, schedules each concept's next check, and reads the record for what is
 * confusing. Purely algorithmic: no model is called. ON, for Exam 5, and only
 * for the accounts its rollout stage admits (`TUTOR_STAGE` and
 * `TUTOR_APPROVED_EMAILS` in `lib/tutor/access.ts` — Preview: one account).
 * Off, the Tutor is gone for everyone; its code is a lazy chunk either way, so it
 * never weighs on anyone's first paint.
 */
export const TUTOR_ENABLED: boolean = true

/**
 * The preview override: the Tutor open to a signed-out viewer, as a guest, so
 * the e2e suite can walk it without the approved account. Only the suite's
 * build sets `VITE_TUTOR_PREVIEW=on` (playwright.config.ts) — and even there
 * the Tutor appears only on a page that asks for it (`tutorPreviewRequested` in
 * `lib/tutor/access.ts`), so no other spec ever meets it. No deployed build
 * sets it, and there the comparison is a constant `false`.
 */
export const TUTOR_OPEN_TO_ALL: boolean = import.meta.env.VITE_TUTOR_PREVIEW === 'on'

/**
 * **Community** (docs/community.md) — the Community tab (`/community`): what
 * actuaries are saying in public forums, the meetings coming up near the
 * reader, and the forums, societies, CAS regional affiliates and local clubs
 * where the profession gathers, browsed and followed by topic. ON, and open to
 * the approved accounts alone (`COMMUNITY_APPROVED_EMAILS` in
 * `lib/community/access.ts` — Preview: one account); to anyone else there is
 * no Community row on You and `/community` redirects to the dashboard. One lazy chunk.
 */
export const COMMUNITY_ENABLED: boolean = true

/**
 * The preview override: Community open to every viewer, signed out included.
 * Only the e2e suite's build sets `VITE_COMMUNITY_PREVIEW=on`
 * (playwright.config.ts); no deployed build does.
 */
export const COMMUNITY_OPEN_TO_ALL: boolean = import.meta.env.VITE_COMMUNITY_PREVIEW === 'on'

/**
 * Games — Quiz Battle and Concept Craft — are still under development, so the
 * Quiz tab's Games row (`components/landing/QuizGamesPanel.tsx`) is hidden.
 * The pages themselves (`/games`, `/battle`, `/craft`) are left intact and still
 * open by address. Only the e2e suite's build sets `VITE_GAMES_PREVIEW=on`
 * (playwright.config.ts), so its flows through the Games row keep running.
 * Re-enabling is a one-line change: set this to `true`.
 */
export const GAMES_ENABLED: boolean = import.meta.env.VITE_GAMES_PREVIEW === 'on'


// ── Classes, taught by Ami (docs/classes.md) ────────────────────────────────
//
// One class per exam, taught out loud from the podcast's recordings, with a
// question after each concept and a vote on what comes next, in a room other
// candidates are in (chat over Supabase Realtime, nothing stored). On demand:
// it runs while someone is in it. Pro only: a row on Today, `/class/<exam>`.
// Off hides the row and sends `/class/…` back to Today.
export const CLASSES_ENABLED: boolean = true

/**
 * Classes are in Preview, open to the approved accounts in
 * `lib/classAccess.ts`. Only the e2e suite's build sets `VITE_CLASSES_PREVIEW=on`
 * (playwright.config.ts), which opens them to every viewer so e2e/class.spec.ts runs.
 */
export const CLASSES_OPEN_TO_ALL: boolean = import.meta.env.VITE_CLASSES_PREVIEW === 'on'
