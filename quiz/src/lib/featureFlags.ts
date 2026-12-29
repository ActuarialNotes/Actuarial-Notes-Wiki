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
 * Stickers (docs/stickers.md), which replaced the daily quests on 2026-12-06.
 * When ON, moments across the app (quizzes, pages read, streaks, cards
 * collected, games, the podcast, tools) add to running counts, and a sticker
 * is unlocked for good when its count reaches its target: announced where it
 * happens and kept in the sticker book at /you/stickers. Off, nothing is
 * counted and You has no Stickers row.
 */
export const STICKERS_ENABLED: boolean = true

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
 * The Projects preview override: Projects (Apply's card, `/project…`) open to
 * every viewer rather than to `PROJECTS_APPROVED_EMAILS` alone
 * (`canUseProjects` in `lib/projectsAccess.ts`). Only the e2e suite's build
 * sets `VITE_PROJECTS_PREVIEW=on` (playwright.config.ts).
 */
export const PROJECTS_OPEN_TO_ALL: boolean = import.meta.env.VITE_PROJECTS_PREVIEW === 'on'

/**
 * **Actuarial Tools** (docs/actuarial-tools.md) — the Tools tab (`/tools`):
 * calculators that each do one thing, the same engine the MCP connector's
 * `run_tool` runs. Off sends `/tools` to the
 * dashboard; the connector's calculators are unaffected.
 */
export const TOOLS_ENABLED: boolean = true

/**
 * **Jobs** (`/apply/jobs`, lib/jobs.ts): the career centres, job boards and
 * recruiters, a card of Apply open to every reader. Off hides the card and
 * sends `/apply/jobs` to Apply.
 */
export const JOBS_ENABLED: boolean = true

/**
 * The **resume builder** (`/apply/jobs/resume`, pages/Resume.tsx, lib/resume.ts),
 * hidden for now: off drops Jobs' Resume button and a posting's "Make a resume
 * for this job" row, and sends `/apply/jobs/resume` to Jobs. Nothing is deleted.
 * Only the e2e suite's build sets `VITE_RESUME_PREVIEW=on` (playwright.config.ts),
 * so its flow keeps running. Re-enabling is a one-line change: set this to `true`.
 */
export const RESUME_ENABLED: boolean = JOBS_ENABLED && import.meta.env.VITE_RESUME_PREVIEW === 'on'

/**
 * Tools and Data Sources open to every viewer, rather than to
 * `TOOLS_APPROVED_EMAILS` alone (`canUseTools` in `lib/toolsAccess.ts`): the
 * Tools card on Apply, the search's Tools tab, `/tools…` and `/data-sources…`.
 * Only the e2e suite's build sets `VITE_TOOLS_PREVIEW=on`
 * (playwright.config.ts); setting this to `true` opens them to everyone.
 */
export const TOOLS_LISTED: boolean = import.meta.env.VITE_TOOLS_PREVIEW === 'on'

/**
 * **The Tutor** (docs/tutor.md) — the reader's own Gem Shop character as a
 * quiet companion that walks a candidate
 * through their exam: it serves a past-paper part at the moment it is worth
 * most, schedules each concept's next check, and reads the record for what is
 * confusing. Purely algorithmic: no model is called. ON, for Exam 5, and only
 * for the accounts its rollout stage admits (`TUTOR_STAGE` and
 * `TUTOR_APPROVED_EMAILS` in `lib/tutor/access.ts` — Preview: no account since 2026-12-15).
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
 * Community's card on Today (`components/today/CommunityTodayRow.tsx`): drawn
 * only once Community is out of Preview, which is when it is open to everyone.
 * Until then the way in is the account menu's Community row alone; the e2e
 * build, which opens Community to all, draws it.
 */
export const COMMUNITY_TODAY_CARD: boolean = COMMUNITY_ENABLED && COMMUNITY_OPEN_TO_ALL

/**
 * Games — Quiz Battle and Concept Craft — are still under development, so the
 * Quiz tab's Games row (`components/landing/QuizGamesPanel.tsx`) is hidden.
 * The pages themselves (`/games`, `/battle`, `/craft`) are left intact and still
 * open by address. Only the e2e suite's build sets `VITE_GAMES_PREVIEW=on`
 * (playwright.config.ts), so its flows through the Games row keep running.
 * Re-enabling is a one-line change: set this to `true`.
 */
export const GAMES_ENABLED: boolean = import.meta.env.VITE_GAMES_PREVIEW === 'on'

/**
 * The soundtrack (docs/sound-design.md, "The soundtrack") is built but not
 * shipped: its Settings row is hidden and `components/Soundtrack.tsx` never
 * fetches the player. The voice at key moments has its own flag, below.
 * Re-enabling is a one-line change: set this to `true`.
 */
export const SOUNDTRACK_ENABLED: boolean = false

/**
 * The voice at key moments (docs/sound-design.md, "The voice") is off for now
 * (2026-12-20): its Settings → Sound row is hidden and `components/GuideVoice.tsx`
 * never fetches its listener, even for a reader who switched it on before.
 * The stored choice is kept. Re-enabling is a one-line change: set this to `true`.
 */
export const GUIDE_VOICE_ENABLED: boolean = false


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

// ── Team projects (docs/team-projects.md) ───────────────────────────────────
//
// Student teams working a partner's real project from a shared brief: a card
// on Apply, a cohort page and a project workspace under `/apply/team`. Access
// comes from a cohort membership (Supabase), not from Pro: an account with
// none never sees a card, and its reads come back empty. Off hides the card
// and sends `/apply/team/…` back to Apply. On: the migrations are applied, and
// membership is the gate. While in Preview they are also open only to
// `PROJECTS_APPROVED_EMAILS` (lib/projectsAccess.ts), like Projects.
export const TEAM_PROJECTS_ENABLED: boolean = true

/**
 * Today's cover (roadmap X20 step 3, style guide §14.6): Today drawn in the
 * cover look. On a phone the exam switcher, the search, the profile button,
 * the days left and the exam date sit on a short cover in the exam's colour;
 * at every width the page is the grey ground with filled cards, the session's
 * steps carry icon tiles, its bar is a piece a step, and the week has a card
 * of its own under the session.
 *
 * Off, Today is the redesign's: one ground, outlined cards, the week inside
 * the session card. Both are kept; flipping this is the whole switch.
 */
export const TODAY_COVER_ENABLED: boolean = true
