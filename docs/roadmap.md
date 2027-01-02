# Roadmap: Actuarial Notes

_Last reviewed: **2026-11-01** against `main` @ `9173ef7` (CI, L9, and the learning review: `learning-review.md`) · Next review due: **2026-11-15**_

This is the **one roadmap** for everything in this repository: Study Mode, the content vault,
Fact Check, the AI connector, Actuarial Tools, Cowork, and the experiments around them. It
says what exists, what is next and in what order, who decides, and where the detail lives.
The detail itself stays in the **subplans** (§8). This document holds their status and their
priority relative to each other.

> Read `CLAUDE.md` first for the map of the repo. This document is about *where we are going
> and in what order*, not about how a module works.

---

## 0. How this document governs the work

### 0.1 Who decides what

| Role | Who | Decides |
|---|---|---|
| **Maintainer** | Jordan | What is in **Now**; every decision in §6; anything that changes an account, a secret, a repo setting, money, or who can see a product; promoting an exam's status. |
| **Contributors** | Claude Code sessions, and any human contributor | How to build an item; proposing items; moving an item they finished to ✅; keeping this file and the subplans in step with the code. |

A contributor may **propose** a new item or a priority change, by adding it to §3.4
*Proposed* in a PR. A contributor may not promote an item into Now, or settle a decision
listed in §6. When a session hits one of those decisions, it builds with the default listed
there, or it stops and asks.

### 0.2 Status and priority vocabulary

**Status:**

| Mark | Meaning |
|---|---|
| ✅ | Shipped and working. |
| 🟢 | Shipped, but needs an operating step only the maintainer can take (a secret, a deploy, a setting). |
| 🟡 | Partially shipped. |
| ⬜ | Not started. |
| 🅿️ | Parked. Built or designed, but deliberately off. Don't build on it, and don't delete it. |
| 🗑 | Retired. Superseded or removed; kept here so nobody re-plans it. |

**Priority tiers:**
- **Now** is being worked on, or is the very next thing in its lane. Keep it to about **five
  items per lane**.
- **Next** is queued in order, and is the next to pull when a Now item closes.
- **Later** is wanted but not sequenced yet.
- **Parked** waits for a decision or a precondition, which the item names.

### 0.3 How an item is ranked

Score a candidate by asking these questions **in order**. The first question that gets a
"yes" decides its tier.

1. **Is a promise to the reader unbacked?** This covers a badge with no pipeline behind it, a
   feature that is switched on but not actually operating, or a gate that has gone red.
   → **Now.** Trust comes before features. *(Example: a red CI that every PR merges over.)*
2. **Does it unblock two or more other items?** → **Now** or the top of **Next**. *(Example:
   the retention event that every A/B test waits on.)*
3. **Does it move a learner's exam readiness?** Weigh it by how many candidates sit that
   exam. → **Next**, ordered by learner impact divided by cost.
4. **Is it a new surface or a new product line?** → **Later**, until rules 1–3 are clear
   for the lane it lives in.

There are two standing tie-breakers:
- **Finish before you start.** A 🟡 item outranks a ⬜ item of the same value.
- **Operate before you extend.** A shipped system that isn't running outranks a new
  feature for that system.

### 0.4 Definition of done

An item is ✅ only when all of the following are true:

- It is merged with **CI green**.
- It is behind a flag in `lib/featureFlags.ts` if it is a risky or new surface.
- Its logic is in **pure, tested `lib/` modules**.
- It sends the **analytics events** that tell us whether it worked. *(This is the half of
  the template that slipped in August and September; see E-L1.)*
- Its **doc** under `docs/` is written or updated, and its area's rule in `.claude/rules/` (listed in `CLAUDE.md`) names it.
- Its **line in this roadmap is updated in the same PR.**

### 0.5 Keeping this file true

- **In every PR:** when a PR changes an item's status, it updates that item's line here.
  When a PR starts something that isn't on this roadmap, it adds the item, normally under
  §3.4 *Proposed*.
- **Every two weeks, in a review pass:**
  - Re-measure §2 with the commands in Appendix A.
  - Move items between tiers.
  - Append an entry to Appendix B.
  - Update the "Last reviewed" date at the top.
- **Subplans keep their own detail.** When a subplan's status changes, update the subplan
  first, then its one-line summary here. If this file and a subplan disagree about
  *status*, the code wins and both get fixed. If they disagree about *how* to build
  something, the subplan wins.
- **Don't track work in GitHub issues.** The repo uses none. Planning happens here, in
  the subplans, and in PR titles.

---

## 1. The products at a glance

| Product | Who it's for | State | Gate | Subplan |
|---|---|---|---|---|
| **Study Mode** (quiz, flashcards, study plan, readiness, gamification) | Exam candidates | ✅ live | — | §4.2; `concept-learning-progression.md`, `study-plan-generation.md`, `exam-readiness.md` |
| **Content vault**: 84 exam pages (15 CAS, 40 SOA, 29 CIA), 1,392 concepts, 806 resources, 3,932 questions (2026-10-25) | Candidates and practitioners | ✅ live. 7 exams ready, 10 beta, 67 in development | `examStatus.ts` | §4.3; `content-plan.md` |
| **Fact Check / VERIFY** | Every reader | 🟢 operating by hand. 76.9% of files verified, every served question among them (2026-10-25); sweeps run by hand (D19) | `FACT_CHECK_UI_ENABLED` | §4.4; `verification.md`, `verification-plan.md` |
| **AI connector** (MCP server + Agent Skill) | Claude and ChatGPT users | ✅ live, read-only, no sign-in | — | §4.5; `ai-connector.md` |
| **Actuarial Tools**: 32 calculators + 3 data sources | People and agents | ✅ live at `/tools` (calculators) and `/data-sources` (one catalogue of values, tables and documents since 2026-11-15), and over MCP | `TOOLS_ENABLED` | §4.5; `actuarial-tools.md` |
| **Workflows** (was Cowork, its own mode until 2026-11-14; Data Sources' sources and documents opened to everyone on 2026-11-14). The work product since 2026-11-29 (A14) | Practitioners | 🟡 Preview, one approved account; to be shown to everyone as *In Development* (A15) | `COWORK_ENABLED` + `PREVIEW_APPROVED_EMAILS` (`workflowsAccess.ts`) | §4.5; `cowork.md`, `workflows.md`, `cowork-source-inventory.md` |
| **Projects**: the PCPA simulator | PCPA candidates (Pro) | ✅ live, 3 briefs, Pro only | — | `pcpa-project.md` |
| **Team projects**: student teams on a partner's real project, by cohort (A16) | Program cohorts (membership, not Pro) | 🟡 Phases 1 and 2 built (the hub, shared code, the team's edits), on, seen only by cohort members; the first project is Hamilton flood coverage | `TEAM_PROJECTS_ENABLED` | `team-projects.md` |
| **Quiz Battle** | Candidates | ✅ live | — | `quiz-battle.md` |
| **Concept Craft** | Candidates | ✅ live. Its relation labels are AI-written and not yet reviewed | — | `concept-craft.md` |
| **Store** and Gem Shop | Candidates | ✅ live. Sells nothing; links to sellers | — | `store.md` |
| **Actuaria Online** (game layer) | Candidates | 🗑 removed 2026-11-11, from the app and the database (`20261111_drop_actuaria.sql`) | — | — |
| **Tutor** (a guided walk through the exam; purely algorithmic) | Exam 5 candidates | 🟡 Phase 1 built, Preview: one approved account | `TUTOR_ENABLED` + `TUTOR_STAGE` / `TUTOR_APPROVED_EMAILS` | `tutor.md` |
| **Community** (events, groups and posts) | Candidates and practitioners | 🟡 built, Preview: one approved account | `COMMUNITY_ENABLED` + `COMMUNITY_APPROVED_EMAILS` | §4.7 X9; `community.md` |
| **Listen recordings** | Candidates (Pro) | 🟡 nightly recorder built 2026-12-24, first run pending | — | `listen-recordings.md` |
| **Simulated learner** | Us, for content QA | 🟡 first live run (MAS-II, 2026-10-25); the answerability check beside it | — | `simulated-learner.md` |
| **Research tab** (Canadian P&C corpus + AI Ask) | Upper-exam candidates | 🅿️ parked | `RESEARCH_TAB_ENABLED` / `RESEARCH_AI_ENABLED` = false | `research-ai-disabled.md`, `research-corpus-plan.md` |
| **Actuarial Agent** (an in-app agent) | Practitioners | 🅿️ Phase A shipped *as the connector*; the in-app part waits on decision D2 | — | `actuarial-agent-product-plan.md` |

---

## 2. Where we are: measured 2026-10-17

These numbers were re-derived from the code, not copied from older documents. The commands
are in Appendix A.

**Engineering health**

| Measure | Value | Trend since 2026-08-31 |
|---|---|---|
| Unit tests | 214 files, **4,181 tests, all passing** | ↑ from 1,392 |
| Lint | 0 errors, 45 warnings | ↓ from 53 warnings |
| E2E | 23 specs, 116 tests. **All passing locally** (113 passed, 3 tour tests skipped while `TOUR_ENABLED` is off), one worker, no retries, on 2026-10-17. Fixed: tour ×3 (gated on the flag), exam-pdf ×2, wiki, flashcard-focus and the flaky store test, all of them tests that had fallen behind the UI | was 11 failing |
| CI on `main` | **Red since 2026-08-23** (last green: #596, 2026-08-21), and **no runs at all since 2026-10-10** (re-checked later on 2026-10-17). PRs merge without a gate | ⚠️ about 8 weeks |
| Entry chunk | **2,626 kB raw / 730 kB gzip** (first paint, entry + CSS: 749 kB). The question bank is a lazy 11.6 MB chunk since E3; it was 14,196 kB / 3,667 kB | ↓ 5× |
| `_virtual_wiki-content` chunk | 13,359 kB raw / 4,158 kB gzip (lazy) | ↑ |
| Bundle-size check in CI | `npm run size`: first paint ≤ 900 kB gzip (E3) | new |
| Components over 600 / over 1,000 lines | 25 / 5 `.tsx` files. The largest: `Flashcards` 3,181, `ReadinessCard` 1,722, `Landing` 1,720 (still growing), `Settings` 1,131, `Search` 1,079 | `Landing` +287 |
| `prefers-reduced-motion` | used in 12 files | ↑ from 5 |
| `npm audit --omit=dev` | **14 vulnerabilities, 0 high** (10 moderate, 4 low) after `npm audit fix`. What's left needs a major upgrade (`react-router` 7, `katex`) or has no fix (`uuid` via `@fortune-sheet`). Dependabot configured | ↓ from 15 (2 high) |
| Supabase | 48 migrations, 10 edge functions | — |
| Merged PRs | about 128 since 2026-08-31 (#1374 → #1630) | — |

**Content and Fact Check**

| Bank | Questions | Concepts covered in its own bank | Exam status |
|---|---:|---|---|
| Exam P | 733 | 72 / 72 | **ready** (again since 2026-12-19, 8 / 8; beta 2026-12-07 to 19 for G4 and G8) |
| Exam FM | 461 | 91 / 91 | **ready** (again since 2026-12-26, 8 / 8; beta 2026-12-07 to 26 for G4) |
| MAS-I | 281 | 178 / 178 | **ready** (again since 2026-10-31, 8 / 8; beta 2026-10-25 to 31 for G8) |
| DISC-DA / RM / IA | 70 / 146 / 221 | 100% each | **ready** again since 2026-10-31 (8 / 8; beta 2026-10-25 to 31 for G8) |
| Exam 7 | 144 | 26 / 29 | **ready** (again since 2026-10-31, 8 / 8; beta 2026-10-25 to 31 for G8) |
| MAS-II | 168 (44 off-syllabus) | 98 / 98 | **ready** (since 2026-10-31, 8 / 8) |
| Exam 5 | 349 | 129 / 138 | **ready** (since 2026-10-31, 8 / 8) |
| Exam 6C | 394 (73 off-syllabus) | 137 / 159 | beta |
| Exam 8 | 139 | 32 / 38 | beta |
| Exam 9 | 280 (179 off-syllabus) | 56 / 66 | **ready** (since 2026-10-31, 8 / 8) |
| SRM | 77 | 41 / 41 | **ready** (since 2026-10-31, 8 / 8) |
| FAM | 274 | 80 / 80 | **ready** (since 2026-10-31, 8 / 8) |
| PCPA | 14 of our own, 59 borrowed | all, 3 or more | beta |
| Exam 6U | 376 from its papers, 29 written, 53 borrowed | every one served is fact checked | beta |
| The 23 SOA fellowship courses | banked and fact checked | all, 3 or more | beta |
| Exam 6I | 58 of the CAS's, 54 of our own, 35 borrowed | all, 3 or more | beta |
| Exam 6T | none | — | development |
| Non-exam requirements (VEE ×3, PAF, ASF, FAP, APC, DMAC, FAC, COP) | none | — | development |
| CIA: F1PC, F2PC, F3PC | 30, 30 and 62, with 96, 94 and 60 borrowed | all, 3 or more | beta |
| CIA: F1ILA, F2ILA, F3ILA, F1GB, F2GB, F3GB, F3RET, F1RET, F2RET, F1FIE, F2FIE, the ACIA Capstone | 50, 46, 55, 57, 52, 40, 57, 133, 78, 57, 91 and 231, with 28, 61, 90, 46, 16, 53, 67, 58, 51, 102, 147 and 460 borrowed | all, 3 or more | beta |
| CIA: the rest of the ACIA and FCIA | none | — | development |

Fact Check status by file type:

| | Verified | In review | Disputed | Stale | Unverified | Total |
|---|---:|---:|---:|---:|---:|---:|
| Concepts | 608 | 9 | 2 | 0 | 770 | 1,389 |
| Exam pages | 21 | 3 | 0 | **19** | 0 | 43 |
| Questions | 2,012 | 1 | 0 | 2 | 1,326 | 3,341 |
| Resources | 40 | 0 | 0 | 0 | 708 | 748 |
| **All** | **2,681 (48.6%)** | 13 | 2 | 21 | 2,804 | 5,521 |

There are **2 open critical findings**, both on Exam 6C: *MCT* and *Capital Required*. *(Both closed 2026-10-18 by V6; the vault is now 54.8% verified with 0 disputed files — Appendix B.)* The
percentage verified fell from 49.9% because about 1,560 new pages were added unverified,
not because anything regressed.

**Built, but not operating.** These are the "promise unbacked" items, and they rank first:

- ~~**CI is red,** so the gate isn't stopping anything.~~ Green on `main` since 2026-11-01
  (the runs after #1733 and #1734). It still isn't a *required* check (D14), so nothing stops
  a red PR from merging.
- **The weekly Validate Sweep has never run the agent.** Its runs skip the agent step,
  so `ANTHROPIC_API_KEY` is evidently not set, and the 2026-10-05 run failed at "Check the record". Every one of the 24 `_runs` summaries
  is from a hand-run session.
- **Reader reports aren't syncing.** The sync step has no Supabase credentials, so readers'
  reports never reach the `.verify` logs.
- **The daily study-plan email may not be sending.** It was found undeployed on 2026-09-28
  and then wired into `deploy-functions.yml`, but no record shows the Resend setup or a
  successful smoke test.
- **Listen recordings play nowhere yet.** The nightly recorder is built (2026-12-24); its first run is pending.
- **Errors aren't collected.** `VITE_ERROR_ENDPOINT` is unset, so production errors reach
  only GA4 `exception` events.

---

## 3. Priorities

Each lane runs in parallel; within a lane, items are worked in the order listed. IDs refer
to §4. Where an item has a former roadmap ID (P0–P4), §4 gives it.

### 3.1 Now

**Lane 1, engineering health (fix the gate first):**
1. **E1: get CI green, then enforce it.** 🟡 2026-10-30: Actions run again, and the lint ·
   typecheck · test · build job was green, but `main` merged red for days on the e2e job
   (10 of 130). One was a real regression: the Study Guides page lost Exam P's
   `data-tour="exam-p"` marker when its SOA track began to be drawn in chunks. The other
   nine were tests behind the content and the UI (Exam 5 now has multiple-choice questions
   and races; renamed and re-verified questions; a rewritten Lift page; the CIA's third
   body on the Study Guides picker). Fixed, and the suite passes as CI runs it. 2026-11-01:
   red again on two counts. First paint crept to 902 kB, over the 900 kB budget (Settings,
   Search, the Gem Shop, Upgrade, the parked tour and the PDF reader's panel are lazy chunks
   now: 881 kB). And the flashcard-focus test read the wrong card once the deck began to be
   filed by exam. Four tests (two quiz, the Tutor, a Workflows link) still pass only on a
   retry: each click hangs to the 30 s timeout on CI's runner. **CI is green on `main` again
   (2026-11-01: the runs after #1733 and #1734 passed).** 2026-12-07: red again since at least
   2026-12-03, on both counts: first paint at 917 kB (Flashcards and Games are lazy routes now:
   887 kB), and seven e2e tests behind the UI (the Read step counted as questions, the week's
   tick counted per exam, the quiz's concept reader with no Practice, Concept Craft's medal
   wording) plus one real regression: the PDF reader no longer said *why* a document failed to
   load, and says it again. Left: **D14**: make the CI checks required on `main`, which is what
   keeps a red e2e job from merging again. Until then, every other "✅ with tests" in this
   file is weaker than it looks. 2026-12-10: first paint is **371 kB** gzip, from 897
   (the speed pass: Today, the question screen and the results are lazy routes warmed while
   idle; syllabi parsed at build time, `virtual:exam-syllabi`; the YAML reader, the SEO
   builder and the focus overlays off the entry; Practice's count at build time,
   `virtual:question-counts`, so `/` no longer downloads the bank). The full e2e suite
   passes locally (269, 4 skipped). 2026-12-18: red again on all three counts, now fixed. Verify
   Check: the new *Exclusion* page left "exclusions" unlinked on four CIA pages (linked; F1PC's
   "vulnerability" recorded plain, since *Vulnerability* is the IPCC sense). Unit: two vault-scale
   tests past the 5 s default on CI's runner (given 60 s). E2E: two real bugs behind flaky tests.
   `holdInPlace` let go of a tapped objective card after a fixed 320 ms while the opened card was
   still landing (it now holds until the page is still, capped at 1.5 s), and Today could build a
   Pro reader's session before Analytics' answers arrived, so the Biggest win didn't go first
   (`useAccuracyTrend` reports loading from its first render). Left: the CI-only click hang
   (a different few tests each run, each click stuck at "performing click action", not reproduced
   locally even at 6× CPU throttling, `E2E_CPU_THROTTLE`). CI now writes the HTML report, so the
   next hang's first-retry trace is uploaded to be read.
   2026-12-25: red again since 2026-12-18 on CI, Verify Check and Content Validation. One real bug:
   a link in a table (`[[Page\|text]]`, 32 concept pages) opened a page that doesn't exist, in the app
   and in the link check; both now read the escaped pipe. The rest were checks behind the content
   and the UI: F1PC, F2PC and F3PC missing from the DEFAULT track, `fsa_write.py` not loading on
   CI's Python 3.11, five false leaks in the learner's isolation test, seven e2e specs, and
   Concept Craft's dealt share at its limit (raised from 0.60 to 0.62: Exam 6I's and 7's new
   concepts). Left: D14, and the CI-only click hang (13 tests passed only on a retry on 12-24).
2. ~~**E3: move the question bank out of the entry chunk, and add a size budget to CI.**~~
   ✅ 2026-10-17: `fetchAllQuestions` dynamic-imports the bank; the entry is 730 kB gzip
   (from 3,667), and `npm run size` holds first paint to 900 kB in CI. E12 is unblocked.
3. **E4: dependency hygiene.** 🟡 2026-10-17: `npm audit fix` (0 high left), and
   `.github/dependabot.yml` (weekly, grouped). The `@supabase/supabase-js@2.39.0` pin is
   documented there and kept out of Dependabot. Left: the majors (`react-router` 7,
   `katex`), and lifting the Supabase pin in a PR of its own, tested signed in.
4. ~~**E10: small cruft.**~~ ✅ 2026-10-25 (from 2026-10-17): the stray check moved to `exam-fm`, the `+`
   encoding is in `CLAUDE.md`, the README is current (G7 ✅), and **lint is at 0 warnings**
   (the 11 `exhaustive-deps` fixed; the 34 `only-export-components` exports moved out of
   their component files). The 4 stranded question files moved by copy-and-withdraw
   (V9, 2026-10-25).
5. ~~**E6: golden vectors for the duplication contracts.**~~ ✅ 2026-10-17, pulled from Next:
   `lib/duplicationContracts.test.ts` runs the email edge function's mirrored helpers
   against the same vectors as `dailyEmail.ts`, and evaluates the newest leagues rollover
   SQL against `leagues.ts` for every rank, cohort size and tier.

**Lane 2, operations (maintainer actions; no code needed):**
1. ~~**V1: the Validate Sweep.**~~ ✅ 2026-10-17: **D19 settled — by hand, no schedule.** The
   workflow's cron is gone (`workflow_dispatch` only), and `validation-agent.md` says how a
   sweep is run. "Check the record" passes locally, PyMuPDF or not; it can't be re-checked
   in CI until Actions run again (see E1).
2. **V2: get reader reports syncing.** It needs `SUPABASE_URL` and
   `SUPABASE_SERVICE_ROLE_KEY` as repository secrets, and a hand-run of the sweep (or
   `python3 scripts/sync_reports.py --commit` locally) to move them, now that nothing runs
   it weekly.
3. **G1: confirm the daily email is live.** Complete the Resend domain, edge secrets and
   vault secrets, then run the smoke test (`daily-plan-email.md`), and record the result
   in that doc.

**Lane 3, content and Fact Check** (ordered by `content-plan.md`'s phases since 2026-10-18):
0000. **Exams out of development (decided 2026-12-22, D53 to D55).** Content plan Phase B: the beta
   bar is built and held in CI (step 0), then Exam 6U, then PCPA's bank (it has a
   40-question exam and no questions), then GI-101, 301, 302 and 201, ahead of the recovery below. Done 2026-12-25; on 2026-12-26 the maintainer put the recovery below next.
000. **Every ready exam back to beta (2026-12-07).** `publication_readiness.py` found all twelve
   ready exams (P, FM, FAM, SRM, MAS-I, MAS-II, the three DISCs, Exams 5, 7 and 9) failing G4 and
   G8: the concept pages rewritten in the short shape since 2026-11-06 were edited, so their fact
   checks went stale (P4) and the quotes the answerability records cite left the pages. The
   maintainer moved them all to `beta` the same day. To promote each again: re-verify its concept
   pages, re-run `check-answerable` on its bank and close the items, then `--check`. FM is nearest
   (one concept page, one question). `--hold` only guarded structural gates then, which is why CI said
   nothing.
   **2026-12-13: the content plan's Phase R** orders the recovery (CI green, a quote guard, FM, the
   quotes, the 703 stale pages, then each exam's leftovers), and adds rule 13: a page edit re-finds
   its quotes in the same PR. `answerability_lib.py relocate` (built the same day) re-found 468 of
   the 2,536 lost quotes without a model; 1,281 more have a close passage to review and 787 need the
   locator again.
0. **Content plan, Phase 2: every beta exam to `ready`.** The lane's focus from 2026-10-25 (the
   maintainer's priority). Phase Q's claim was re-checked file by file: 3,639 of 3,639 served
   questions are verified with current hashes. So G7 passes on all nine beta exams with a bank,
   and G6 on all but PCPA. What is left is G4 and G5, the fact check of 292 concept pages and
   95 readings once shared ones are counted once, plus PCPA's bank (C6) and 6C's page (C5). And
   since 2026-10-25, **G8** (C20, D29): each bank's answerability check, then its open items
   closed. The same day the maintainer moved P, FM, MAS-I, the three DISCs and Exam 7 back to
   `beta`, since their banks hadn't been checked against G8. **Exams P and FM are `ready` again
   since 2026-10-30, and MAS-I and the three DISCs since 2026-10-31** (all eight gates;
   `--hold` now holds them); with Exam 7 the same day, all seven are ready again (step 10 done).
   **MAS-II is `ready` since 2026-10-31** (step 1 done), and **Exam 9** the same day (step 2 done).
   In order (content plan §4):
   - **Step 0:** the ISLR and Dobson deltas, so MAS-I is 7 / 8 (the CIA commit made them
     stale), and `check-answerable` on the seven demoted exams' banks (runs only, about $445).
   - **Steps 1–3:** ~~MAS-II~~ ✅, ~~Exam 9~~ ✅ and SRM. Each is one packet from ready.
   - **Steps 4–7:** Exam 5, then FAM, ASTAM and ALTAM, loading the shared Klugman, Brown & Lennox
     and AMLCR once.
   - **Steps 8–9:** PCPA and 6C.
   - **Step 10:** the seven demoted exams' G8 items, from step 0's runs, then each one promoted
     again. Each is one gate from ready, so one whose items come back few moves ahead of steps 1–9.

   It runs on D27's open-text method. About 9–12M tokens, half of it 6C, before G8. G8 adds about
   $770 of checks and an item backlog that step 0's runs will size (MAS-II: 141 items). **Exam 8, and 6C's six
   study-kit readings, stay unverified until the CAS study kit is read (D28, settled: hold).**
00. ~~**V11, content plan Phase Q: every question file verified**~~ ✅ 2026-10-25 (the lane's focus
   from 2026-10-23; it goes ahead of everything left in Phases 2–4). 817 served questions are not
   verified; 494 of them are the SOA prelims' banks, transcribed by a model from page images. The
   waves, batched by source document: **Q1**, those 494 (SRM, FAM, ASTAM, ALTAM; 16 packets on 23
   free SOA PDFs); **Q2**, Exam 6C's 13 papers (321 served, 73 off-syllabus); **Q3**, the residue
   (in-review and stale questions, V10's retags, the 49 report-paragraph deltas, Exam P's
   re-issued samples); **Q4**, the other off-syllabus questions (D6, settled *yes*). No bank grows
   by unverified files while it runs. **Q1 ✅ 2026-10-23: 490 of 494 verified** (two critical
   transcription errors fixed; four questions held on an SOA-side conflict for the maintainer); SRM's
   G7 passes. **Q2 ✅ 2026-10-23: all 394 Exam 6C questions verified** (6C's G7 passes; 194
   report opening paragraphs restored that C13's scorer had missed). **Q4 ✅ and Q3's report re-read ✅
   2026-10-24:** all 156 off-syllabus questions on Exam 9's and 8's papers verified, and every report and
   explanation on Exams 7, 8 and 9 re-read against the printed paper (almost none was CAS's text; all
   restored). **Q5 ✅ 2026-10-25, Phase Q closed: 3,639 of 3,639 served questions verified**, 291 of 293
   off-syllabus (DISC-RM's two retired ones `in_review` on an unreachable source). Exam P re-cited to the
   SOA's re-issued sample files; the held questions keep the publisher's text with a marked editor's note
   beside the error; D10 and 6C's scope calls made; 62 printed figures cropped onto their questions; V9
   done by copy-and-withdraw. Lane 3 returns to the content plan's phases, Phase 2 first.
0. ~~**Content plan, Phase 1: ready means ready.**~~ ✅ 2026-10-18: every `ready` exam passes all
   seven gates (P and FM were at 5 and 6, C8); `publication_readiness.py --hold` guards them in CI;
   no open critical finding is left (V6: *MCT*, *Capital Required* and seven more pages, ÷1.5 not
   ×1.5); V10's topic tags and C18's slips done, bar four FM retags. Next is Phase 2: the
   converter (C13), then the beta exams.
0a. ~~**Content plan, Phase 2's first round**~~ ✅ 2026-10-18: C13 done (83 report paragraphs
   restored); every beta exam with a bank passes G3 and G6; D8, D22, D23 and D24 settled and
   applied (Exam 5's and MAS-II's pages verified); Exam 9's open-text packets; Exam 5's 14 papers.
   The phase continues as item 0 above.
0b. **Content plan, Phase 3: the SOA ASA prelims** (started 2026-10-18): C9's campaign table written (content plan
   §3.1a — what the SOA publishes for each prelim, the readings, the order SRM → FAM → ASTAM,
   ALTAM → PA, ATPA); the linker fixed (C17 and the noise/cut-short links), so G2 passes on all six
   prelims and G3 on all but ALTAM, every changed page re-checked against its syllabus PDF. **SRM is
   beta** (18 Oct): its bank is the SOA's 72 live sample questions, converted, plus five
   vault-written questions (verified) for the concepts the set misses; G1, G2, G3 and G6 pass.
   **FAM is beta** (19 Oct): its bank is the SOA's two sample sets, 268 live questions (FAM-S 103,
   FAM-L 165), converted, plus six vault-written questions (verified) for the concepts the sets miss;
   G1, G2, G3 and G6 pass. **ASTAM is beta** (19 Oct): its bank is the SOA's written-answer sample
   set (23 questions) and its seven released sittings, Spring 2023–Spring 2026 (37), transcribed
   from the page images with the SOA's model solutions and examiners' comments, every file
   re-checked against the PDF by a second agent — the seven Excel-workbook questions left out — plus
   two vault-written trend questions (verified); G1, G2, G3 and G6 pass. **ALTAM is beta** (19 Oct):
   its sample set (57 questions, most of them old MLC and LTAM papers') and seven sittings (37),
   transcribed and re-checked the same way, nine Excel questions left out; its one catch-all
   cleared by teaching G3's rename test a head noun shared across "and"; G1, G2, G3 and G6 pass.
   Their G7 passed in Phase Q, and their G4 and G5 are Phase 2's (item 0). Next here: PA and
   ATPA, after Phase 2.
1. ~~**C0: refresh the generated reports.**~~ ✅ 2026-10-17: both reports regenerated and
   passing `--check`, CONCEPT_GAPS' generated half refreshed (0 missing resources), and
   Exam 8's `"source_pages": "partial"` dropped.
2. ~~**V3: delta re-verify the stale exam pages.**~~ ✅ 2026-10-17: the 18 FSA pages are
   verified again (run `ad0b`). Exam 6U is back to `in_review` (its 2026-10-09 findings are
   still open). 6C stays stale behind its critical findings (V6).
3. ~~**V4 (Wave 3a): verify FM Q351–Q462.**~~ ✅ 2026-10-17: all 112 verified (runs `48b2`,
   `63b1`); every key agrees. 12 minor findings stay open: 10 topic tags that aren't in
   `ontology_map.py`, and SOA's own day-1/day-10 wording on fm-358.
4. **C1: Exam 8 to ready.** 🟡 6 of 8 gates (*Risk* verified 2026-10-18, run `rsk1`). G8 is
   free to close now: its bank's check and items. Then G5 is left: the ISO CGL rating plan, supplied in the CAS study kit and on the exam, with no
   public copy. Under **D20**, re-affirmed as **D28** on 2026-10-25, it stays `in_review` until the
   manual itself is read. Then `publication_readiness.py
   --check 8`, and the promotion is the maintainer's.

### 3.2 Next

These are in order within each lane.

**Engineering health:**
- **E5: split the god components.** `Landing.tsx` is split (1,720 → 697 lines); next
  `Flashcards.tsx`.
- **E7:** an error collector (an endpoint or Sentry).

**Learning engine:** the 2026-11-01 learning review (`learning-review.md`) ranks eight new
items against the goal of passing, L11–L18 in §3.4; until the maintainer ranks them, the
order below stands.
- ~~**L1: instrument learning.**~~ ✅ 2026-10-17: `concept_retention`, `reminder_opened` /
  `reminder_session` and `mistake_reviewed` (`lib/learningSignals.ts`; how to read them is in
  `analytics-and-monitoring.md`). The email's link carries UTM parameters, so it deploys with
  the edge function. L5, L6 and §7's two rows are unblocked; they need data to accrue.
- **L2:** confidence and calibration.
- **L3:** a spaced mistakes deck. It consumes L2.
- **L4:** finish the Practice Exam: a post-exam readiness delta and a hand-off to what to
  review next (syllabus-weighted, paper-shaped assembly is done — `lib/practiceExam.ts`).

**Content:**
- C2–C6 (Exam 9, Exam 5, MAS-II, 6C, PCPA) and the four beta prelims' campaigns moved to **Now**
  (Lane 3, item 0) on 2026-10-25.
- ~~**C9's rest:** PA and ATPA to beta.~~ ✅ 2026-11-24, ahead of Phase 2 by the maintainer's
  choice: each bank is the vault's own questions (PA 37, ATPA 51), every syllabus concept covered
  (G6), each question re-read by a second agent. Their G7 and G8 are owed (content plan Phase 3).
- ~~**C9: write the SOA ASA-prelim publication plan.**~~ ✅ 2026-10-18, content plan §3.1a.
- **C11:** the concept-gap leftovers (*Total Risk*, the 9 ambiguous targets, 21 stubs, 11
  link fixes).

**Experiences:**
- **X2:** a human review of Concept Craft's 5,598 AI-written relation labels. README's rule
  is that nothing is published 100% AI-written without review.
- **X8:** the visual-noise backlog, §3.3–§3.8, plus the edits it calls for in the style
  guide.

**AI and practitioner:**
- **A2:** the rest of Tools §15 items 0–1: the Search page's Tools pill, grid undo, Tail
  Factor, and Annuity solving for any unknown.
- **A3:** Cowork's corpus — the IFRS 17 page (blocked on reading the standard), and entities for the 106 publishers whose 121 practice pages Cowork doesn't list yet.

**Growth:**
- **G2:** a path-preserving redirect from `wiki.actuarialnotes.com`, and Search Console.
- **G3:** confirm the GA4 admin checklist is done.

### 3.3 Later and parked

**Later:**
- E8 the accessibility pass
- E9 codifying `components/ui/` against the style guide
- E11 running the Supabase SQL tests in CI
- E12 PWA and offline
- L5 interleaving
- L6 tunable spacing
- L7 web push
- C6 a PCPA bank
- C7 6U
- C10 the FSA modules
- C12 the rest of the syllabus pipeline
- C14 concept figures for the upper exams
- C15 more distribution simulators
- C16 resource-page leftovers
- A1 personal progress over the connector (OAuth)
- A2 Tools Phase 2 and later
- G4 monetization packaging
- G6 the leagues deferrals
- X4 Listen at scale
- X5 a simulated-learner live run
- X6 more Projects briefs

**Parked:**

| Item | What would bring it back |
|---|---|
| R1 the Research tab | A decision to re-launch it, with E1, E3 and the upper-exam content (C2–C5) done first |
| R2 comprehension checks | Decision D11 |
| R3 the onboarding tour | A simpler rebuild |
| A5 the in-app agent | Decision D2 |
| G5 referrals | The economy metrics actually being read |

### 3.4 Proposed (not yet ranked)

- **A22: drag a number to change it (the maintainer's request, proposed and built 2026-12-29).** A
  calculation's number, in a workflow or on a tool's page, is pulled sideways to raise or lower it
  and the answer follows (`style-guide.md` §13.17). Not built: dates, and dragging a cell to fill
  the ones beside it.
_Contributors add items here in a PR. The maintainer ranks them at the next review._

- **E14: routines, run by one daily prompt (the maintainer's request, built 2027-01-02).** "Create a
  system for me to run a daily prompt that then launches the right routines." 41 recurring jobs, one file
  each in `.routines/`, from every day to once a year and the exam calendar's own dates; `/daily` runs
  what is due and reports (`routines.md`). The fact check's daily batch keeps D19: it runs because the
  maintainer typed the prompt, not on a timer. Waiting on the maintainer: `USAGE_REPORT_CONFIG` on the
  cloud environment, and whether the bug sweep's branch is merged or its scheduled task turned off.

- **X: smooth folds, and no page that moves as it loads (the maintainer's request, built 2027-01-02).**
  "Opening learning objective collapse menus sometimes is glitchy." Everything that unfolds under a
  row now does it with one component, `components/ui/Fold.tsx` (`style-guide.md` §9.2); a question
  bank is parsed a few milliseconds at a time, so it no longer stops a move half way; the concept
  sheet rises before its article is typeset; and a concept page keeps its title and figure's place
  while it loads. Not built: the native `<details>` rows (the Store, Classes, tool cards) still
  open at once, a few lists' "Show more" too, and an exam page opened straight from its address
  still moves down a little when its header arrives.

- **X: one click under every press, and no whooshes (the maintainer's request, built 2027-01-02).**
  Every control plays the same click, a press that changes something adds its own sound as the
  button comes back up, and every sliding-air sound but a page turning is gone; page moves are silent (`sound-design.md`, *The click and its
  layer*). The session bell rings once, after the quiz is saved. Not built: a sound when a save or an
  upload fails, and counting how often sound is turned off.

- **G13: printed workbooks (proposed 2026-12-27; Exam P's and FM's files built the same day).** A coil-bound book of an
  exam's concepts, a spread each, with ruled notes at the foot, a formula sheet and distribution pages at the back, and in Exam FM's five questions a concept beside the notes, typeset from the vault by `npm run book`. Printed on
  demand by Lulu and sold first through its bookstore. Letter size; the same command makes every exam's
  book and cover, and P and FM are boxed as the Preliminary Actuarial Exam Starter Pack (`npm run book:box`). The maintainer's: colour or black
  pages, the price ($39 proposed), and whether we ever take the payment ourselves. Next: printed proofs of both, and a box maker's quote. `study-guide-book.md`.
- **A21: Workflows made easier to use (the maintainer's request, proposed 2026-12-29).** "I unfortunately
  still find workflows confusing to use." A review of every Workflows screen against the Laws of UX
  listed 100 changes, twelve to do first: say when a new step took nothing from the step before it,
  put the workflow's answer and goal at the top, show progress as steps finished, make each line of
  Still to do a button, and open the step that needs the reader. **Built 2026-12-29:** the library is
  a starting page that browses everything (the reader's workflows with how many steps use their
  numbers, the templates, and every calculation and data table by practice area), with an icon for
  each and a colour and a drawn cover for each practice area (`docs/workflows.md`, "The library").
  Not built: the workflow's own page.
  **A second review, of creating a workflow and connecting data (the maintainer's request,
  2026-12-29)**, uploaded real files and listed 100 more changes, ten to do first
  (`workflows-data-first.md`, which has all of them with their status). **Built the same day, the
  first three:** an uploaded triangle stays connected, so a replaced file reaches every step; no
  answer is shown that the file doesn't support (columns are matched by name, and an example's
  answer isn't shown beside the reader's file); and the app says what happened to a file (Total rows
  left out, spreadsheet files refused, a step that took nothing says what it needs).
  **Built 2026-12-30:** an empty table or triangle offers the reader's own file first (item 51); and
  the new start: an empty workflow asks for the data first, triangles are read with "12 mo" or
  "Dev 1" headers, title rows or as a list, the reader checks what a file was read as and answers
  what it doesn't say (paid or reported, how long a period is, whether amounts are running totals),
  then chooses a goal such as Ultimate claims and gets every step (items 13, 14, 18, 29 to 32 and 41
  to 44).
  **Proposed, in order:** keep data in one place; swap the "filled in" popup for a line that says
  what changed, with Undo; put the answer at the top. Four of the 100 change a decision and need the
  maintainer's yes (its items 20, 35, 71 and 94).


- **C25: a fourth examining body (proposed 2026-12-29).** Every requirement of the SOA, the CAS and
  the CIA has a page (84: 2 ready, 57 beta, 25 in development, `scripts/exam_catalog.json`), and no
  plan covers another body. The one search made was for question papers (`question-sources.md`,
  Appendix C, November 2026): the UK's IFoA put its papers behind a member login on 15 October
  2025, the Actuaries Institute (Australia) keeps its own for members, and the Institute of
  Actuaries of India posts SP7, SP8 and SA3 papers and solutions openly. D35 kept India's papers
  out of Exam 6I's bank because they follow another syllabus; as India's own exams they would follow
  their own. Proposed, in order:
  - **The three bodies' exams reach ready first** (Phase R, then Phase 2). A fourth body adds pages
    under the *In Development* tag while 82 of 84 are short of ready.
  - **A body is tested before any work starts** on four things, each read on its own site: a
    syllabus document anyone can open, questions anyone can open or a way to borrow them (D54),
    English (D35's reason for Taipei), and terms that allow the use.
  - **Pages first.** A reader for the body's syllabus in `syllabus_extract.py` and its credential
    tracks in `data/tracks.ts` put every requirement online as a study guide in development, as
    C19 did for the CIA.
  - **The body that can borrow the most questions goes first**, since B3 asks three questions on
    every concept.
  - **The app takes a fourth name**: `GuideBody` in `lib/bodyFilter.ts` is a fixed list of three,
    and a body needs its colours, logo and progress keys (`.claude/rules/exam-catalogue.md`).

  **Researched 2027-01-02 (the maintainer's request):** `docs/actuarial-bodies.md` is a database of every
  actuarial body found, how its members qualify, every exam it sets, and the four tests read for each
  (`scripts/actuarial_bodies.json`, `actuarial_bodies.py`). No body's terms allow reuse without asking.
  Proposed order: the US Joint Board's Enrolled Actuary exams (EA-1 is waived for FM, FAM and ALTAM, so our
  banks can be borrowed; 18 open papers), then India, then South Africa. The IFoA's terms bar commercial
  use, scraping and AI services. Proposed next: ask the first three for written permission. Open
  decision: D65.

- **A19: what can be typed in, and bringing data in (the maintainer's request, proposed and built
  2026-12-28).** "It's difficult to distinguish what can be edited vs what is displayed / calculated."
  In Tools and Workflows **a box means it can be typed in** (`style-guide.md` §13.17,
  `components/ui/well.ts`): a shaded box is the reader's own number, an outlined box one a step or a
  file filled, and anything read or worked out has no box. Data comes in through **one box**
  (`components/workflow/DataDrop.tsx`): a file dropped or chosen, or cells pasted from a spreadsheet,
  on an empty workflow, in Add a step and on a CSV's own step, whose table now shows every row on
  request with its numbers set right. Next: `.xlsx` files, and the same box on a tool's table.
- **Emerging Risk Library (the maintainer's request, 2026-12-28; the filter built the same day).**
  Sources on risks that are still taking shape, kept as resource pages and found through a
  **Topic** filter on the Resources shelf. A page names its topics in `Topics` frontmatter from a
  short fixed list (`resourceTopics.ts`, held to the lint's list): Climate change and Artificial
  intelligence to start, with 25 existing pages filed and 10 added (OSFI, OSFI and FCAC, the AMF,
  Statistics Canada, EIOPA, the CIA). The new pages are AI-written from the extracted documents
  and await the maintainer's review. Open: a way in of its own (a Library page listing the
  topics, each a link into the filtered shelf), and
  whether a topic's sources should be Fact Checked first. A search on 2026-12-28 found 534
  candidate documents under 19 further topics (`docs/emerging-risk-library-sources.md`, and the
  same list as data beside it); 371 links were opened and checked. **First batch built 2026-12-30:** ten
  more topics in the filter and 20 pages, two under each, AI-written from the extracted documents
  and awaiting the maintainer's review. Next: file existing pages under the new topics, write the
  rest of the "add first" documents, then the second-wave topics (vehicles, energy, critical
  infrastructure, social cohesion).

- **Comprehension Check (the maintainer's request, 2026-12-28; built for Exam FM the same day, and for
  Exam P on 2027-01-02).**
  Three short, easy questions on each concept's page that check the reader understood
  it; getting all three right marks the page read, with a tick on its title and on its pill on the
  exam page. Moved from the end of the page to the foot, beside Practice, and the tick made a green
  disc (the maintainer's request, 2027-01-02). The questions are `comprehension-questions/<exam-id>/`, apart from the question bank
  (no quiz draws one, no level moves), written by the `concept-comprehension-questions` skill; the
  read mark syncs through `user_read_concepts`. AI-written and awaiting the
  maintainer's review; under Fact Check since 2027-01-02, all 489 checked. Open: the other exams, and whether
  Today's Learn step should use the read mark.
- **Updates** (Idea 94, `docs/updates.md`): built 2026-12-25. Weekly public posts at `/updates` on
  what changed in the app and which study notes were corrected, added and fact checked. Not public
  until the maintainer writes a post's introduction. Later: a notice on Today when a page the reader
  has studied is corrected.
- **L38: Calculator keys and simulator (proposed 2026-12-25; Phases 1 and 2 built the same day).** The BA II
  Plus and TI-30XS keys beside a worked example, for every calculation with a shortcut, and a working
  simulator that presses them. Built for Exam FM's examples (179 of 276), on the concept page and in the
  reader, behind a button that shows only while the example is unfolded. Keys are shown only when the
  simulator, run on them in CI, ends on the answer the example prints. Phase 2 put a blank calculator in
  the quiz's More menu and keys in the solutions of 240 of FM's 460 practice questions, shown only once
  the answer is checked. Free. Next: Exam P and the MAS exams (Phase 3). `calculator.md`; D56 to D60 taken.

- **X20: the cover look, tried on Workflows (the maintainer's direction, 2026-12-29; the plan narrowed
  the same day, then Today added; steps 1 and 2 built).** The look of the Workflows starting page: a dark **cover** of band
  art drawn from a name, **one colour for each family** (a practice area on Apply, an exam
  elsewhere), an **icon tile** for every thing, and **filled cards on a grey ground**
  (`style-guide.md` §14). It was first planned for every place. It is now **a trial on
  Workflows only**, which approved accounts alone see (D1), because its starting page is a library
  where colour and icons help a reader find one thing among dozens, the redesign (X11) is a month old with its consistency backlog open, and a cover costs
  a third of a phone's screen on pages opened every day. Steps:
  1. ✅ **The pieces** (`lib/coverArt.ts` with ten cover designs, twenty since 2027-01-01, `lib/familyColor.ts`,
     `components/ui/Cover.tsx`, `IconTile.tsx`, `FilledCard.tsx`), shown at `/design/base`. No
     screen a reader sees has changed.
  2. ✅ **Workflows' starting page** (`components/workflow/WorkflowLibrary.tsx`, 2026-12-29): the
     cover, cover art on its cards and a colour and design for each practice area (`AREA_LOOK`),
     on the redesign's outlined tiles. Not on it: `FilledCard` and `IconTile`. Open: the areas'
     hues are the mock's and have not been checked against the exams' hues. **A workflow's page**
     took the look the same day (the maintainer's request): its art as the top bar, an icon tile in
     its area's colour on every step and in Add a step, and the boxes a reader types in shaded with
     the step's area. A tool's own page is unchanged.
  3. ✅ **Today's cover** (the maintainer's decision, 2026-12-29; `style-guide.md` §14.6): the exam
     switcher, search, profile button, days left and date on a short cover in the exam's colour;
     filled cards on the grey ground; icon tiles on the session's steps; the week in a card of its
     own. Built 2026-12-29 behind `TODAY_COVER_ENABLED`, which is **on**. Start stays on the
     first screen (`e2e/today-cover.spec.ts`). Open: how a red exam's tiles read beside the
     Analytics chart, and a wide screen's right-hand column.
  4. ✅ **D64, answered early (2026-12-29).** The maintainer liked Today and Workflows and asked
     for the look through the whole app, with reading text kept black and filled cards allowed
     everywhere.
  5. ✅ **The look, app-wide** (`style-guide.md` §13.1, §14.7; 2026-12-29). Every screen is a grey
     ground with filled cards, by changing what `OUTLINE_CARD`, `OUTLINE_TILE` and `ListPanel`
     draw. A screen that is read (a question and its feedback, a concept, a resource, the concept
     popup) is **paper**: white with outlined cards (`.on-paper`). Practice, Learn's home and Apply
     open on a short cover in the exam's colour on a phone (`PlaceCover`), their cards and You's
     rows wear icon tiles, and You's rows are grouped cards. Three tokens were darkened to keep
     their contrast on the grey. **A first pass over the less-visited screens, 2026-12-29:**
     Notifications, Resume, Jobs, a project's brief, About, Community's city card and the exam
     switcher draw the filled surface; menus take the sheet's edge; the Store and Tools open on a
     cover on a phone; a tool's page is one filled card; Settings' rows have icons; the Quiz screen
     has the study guide's cover, growing out of Practice's, and Start at its foot. **Jobs,
     2027-01-02:** the globe stands for its cover, and its postings are filled cards grouped by
     distance (`jobs.md`, *The cover look*). Open: Data
     Sources' cover; folding `FilledCard` and `todayLook.ts` into the one surface; one layout
     for back and title and one for a picked tab (`redesign-consistency-review.md` §4.3, §4.4);
     the feedback and results screens, Classes and Team projects have not been looked at.
  **The family colour stays off every screen that shows answers**, and no button wears it.
- **X19: Apple's feel, our look (proposed 2026-12-28; four of five steps built the same day).**
  Changes to how the app behaves, none adding a colour or a filled card. Built: **material bars**
  (the place bar, `StickyFoot` and `PopupFoot` blur what scrolls under them; style guide §13.14);
  **the title follows the reader** (Learn's scroll-up bar, now on Today with the days left and on
  Practice); **one type ramp** (eight named sizes, the large four tracked; §13.15); **smooth
  corners and half-pixel row hairlines** (§13.16). The press was already there (§9.2). Left: the
  scroll-up bar as material (a rendering fault, §13.14), the small and off-ramp type sizes
  (§13.15), insetting `OUTLINE_ROW_RULE` lists (§13.16), and **the page stepping back for a
  sheet**, which changes the popup's dim that `docs/redesign-spec.md` §2.3 sets at about 30%, so
  it needs the maintainer's word first.

- **X18: Community makeover (proposed 2026-12-15).** Pictures for every kind of thing (a reader's
  Gem Shop character, a pattern drawn from an r/actuary username, organisers' own logos, a date
  tile on a map of the venue city), a People tab and opt-in **live profiles** to connect and, in
  a later phase, post, under the community guidelines with every post checked. Decided by the
  maintainer: the colour rule is reversed (colour with intention), and profiles are off by
  default. `docs/community-makeover.md` is the plan, `docs/community-content-policy.md` the
  guidelines; the design and 100 further ideas are on its canvas. **Phase 1 built 2026-12-15**
  (live profile, People tab, follows, face piles, reports and the moderator screen;
  `community-makeover.md` §4.1). D49 (18) and D50 (maintainer alone) settled; open: D48, D51, D52.

- **A19: the data Workflows is still missing (proposed 2026-12-28; item 2 started the same day).** A review of
  what a workflow's inputs can take from a published source today: five tables (Statistics
  Canada's CPI and life table, the BLS indexes, the NCHS life tables, US Treasury par yields), one
  capital page of each insurer's OSFI filing, three sets in the Assumptions Bank (AIRB, GISA's
  Ontario ULAE factors, OSFI's MCT ratios) and one document's table (FSRA's loss trend benchmarks,
  every figure blank). **Loss development** is the one need on the Data Sources page with no table
  and no value. Six sources, in the order proposed:
  1. **Industry loss development and loss ratios** (GISA's exhibits; OSFI's older annual returns,
     A11 phase 4): benchmark patterns, tail factors, expected loss ratios and the complement of
     credibility. Open: GISA's terms of use have to be read before a table ships.
  2. **OSFI's filings, every page and every insurer** (A11 phases 1 and 2; A18's next item):
     premiums and claims by class and province, the capital factors, and peers as one table.
     **Built 2026-12-28:** every page of PC1 and PC4 in Insurer Return, and Insurer Comparison, one
     line for every insurer (`osfi-tools-design.md` §9). The year-end IFRS 17 roll-forwards turned
     out to be on the portal. Q3 2026 was added the same day, with no earlier quarter restated.
     **Built 2026-12-29:** PC2's three provincial pages, a class of insurance in a province, in both
     tools (§10 there): premiums written (93.30, on the portal from Q2 2024), insurance revenue
     (67.40) and insurance service expenses (67.50). Each is read by address, so a quarter of PC2
     isn't paged whole. None of them is claims alone: no page of claims by class and province has
     been found yet. Still to do: the rest of PC2, PC3, Capital Factors.
  3. **Canadian yield curves** (Bank of Canada): the only curve today is the US Treasury's. Waits
     on D3, whose default is to leave it out.
  4. **Regulators' trend benchmarks, entered** (FSRA, the AMF, the AIRB, the Atlantic boards):
     A9's waiting item. FSRA's and the AMF's sites refuse automated reads, so the maintainer
     supplies the files.
  5. **The reader's own workbook**: an Excel file with a sheet per table, a clip as a data step
     (A17's next item) and a table kept across workflows. Today a workflow takes one CSV at a time.
  6. **Wage and construction cost indexes** (Statistics Canada, Open Licence), through the CPI
     dataset's pipeline: severity drivers the five CPI series don't carry.

  Not answered: no open source was found for a **catastrophe load** (CatIQ is a subscription).
  Insured mortality, improvement scales and LICAT stay where A9 phase 4 and A11 phase 5 put them.
  Every source keeps the Data Sources' rules: a licence that allows redistribution, figures read
  off the publisher or left blank.

- **A18: steps a person answers, in Workflows (the maintainer's direction, 2026-12-28; task and
  judgment steps, the strict run and arithmetic down a table built 2026-12-28, the rest not).** A practising actuary's workflow is more than
  calculations: something has to be read, looked up, decided and approved. **Task** and **Judgment** are
  steps (`docs/workflows.md`, "Tasks and judgments"), and an answer or an approval stops counting when a
  figure it rested on changes. A **strict run** (`docs/workflows.md`, "A strict run") is a workflow's
  own switch: it shows no result that rests on a missing or default number, where a plain run draws it
  grey, and says which step each one waits on. **Column Arithmetic** (`general.column_arithmetic`, `actuarial-tools.md` §16) is arithmetic down a table: two
  columns added, subtracted, multiplied or divided row by row, and their totals the same way; one's
  answers can be another's column. Every insurer's filed OSFI figures as one table is built too
  (Insurer Comparison, A19 item 2).

- **A17: Clips, the clipping tool (proposed and built 2026-12-19).** A box dragged over any page
  (a PDF exhibit, a concept's table, a sentence) is read into text, a table and figures, saved on
  the Tools screen's **Clips** page, and used in a tool: the figures on every value sheet under
  *From your clips*, a table opened in the tools that take one. Same accounts as Tools.
  `actuarial-tools.md` §20. Next: clips kept with the account, and a clip as a Workflows data step.

- **A20: the tools around a method (proposed 2026-12-28; first three built the same day, seven more 2026-12-29).** The
  calculators cover the methods; an analyst's work also needs the steps before and after them.
  Built: **Triangle from Claim Listing** and **Expected Emergence**, each held to a Friedland
  exhibit in CI, and **Reconcile**, in General, which has no
  published check (`actuarial-tools.md` §16.4). Then **Frequency-Severity**, **Case Outstanding
  Development**, **Case Adequacy Adjustment**, **Settlement Rate Adjustment**, **Classical ULAE**,
  **Kittel ULAE** and **Credibility Weighting**, each held to a Friedland or Werner & Modlin
  exhibit, and Expected Emergence takes its percentages from Development to Ultimate (§16.5).
  Tail Factor is not built: no published worked example has been found to check it against.
  Proposed next, none built: table steps in a
  workflow (filter, group and sum, join), comparing two runs of a workflow, a sensitivity run
  (one assumption changed, both results side by side), a payment pattern so Present Value can
  discount unpaid claims, and large-loss and catastrophe loading. Formula and picking a number
  stay held (A13), and `run_workflow` over the connector stays with A7.

- **A16: team projects in Apply (proposed and Phase 1 built 2026-12-14; Phase 2 built 2026-12-14).** Student teams working a
  partner's real project, program → cohort → project, access by cohort membership through an invite
  code, never Pro, held by row-level security. Built: the model (`lib/teamProjects.ts`), the
  migration and its SQL tests, the cohort and project pages (Overview, Tasks, Code, Data,
  Deliverables, Team, Brief), and a **Code** view that is the PCPA workspace on files the team
  shares (`team_files`), whose import takes scripts and only data from a public source, logged in
  `public/SOURCES.md`. No brief or seed is committed; `quiz/scripts/team-seed.mjs` loads one kept
  elsewhere. Phase 2 is the team's edits from the app (`components/team/TeamEdits.tsx`): task
  status and assignees, the weekly update, deliverable links (and a mentor's and the lead
  mentor's review steps), data request dates and milestones, which the team marks ready and only
  the lead mentor records as reviewed by the partner. `20261216_team_projects_edits.sql` adds the
  rules as triggers, each tested both ways in `supabase/tests/team_projects.sql`. Next: Phase 3,
  the project's toolkit of Tools, and a teammate's edits shown while a view is open.

- **L37: the CAS's new question formats (proposed 2026-12-12).** Since the October/November 2023
  exams the CAS sets seven item types (the SOBE): Multiple Choice, Multiple Selection, Point and
  Click, Fill in the Blank, Matching (Enhanced Matching on Exams 5, 7 and 9 from April/May 2027),
  Constructed Response and Spreadsheet, on every CAS exam the bank serves and on PCPA's exam. The
  app serves the first, the last two and one-blank fill-ins; Multiple Selection and Point and
  Click not at all, matching only faked as a multi-part question, and a fill-in typed with its %
  sign is marked wrong. The SOA's 2026 syllabi set nothing new (multiple choice; written answer in
  Word, Excel or a booklet). `docs/question-formats.md` is the review and the plan: four question
  types (`multiple-select`, `fill-in`, `matching`, `point-click`), each marked all or nothing as
  the CAS's FAQ and MAS summaries say, built in six phases from the % fix to converting the CAS's
  own sample items. No released paper has these formats (the bank's CAS papers end in 2019), so
  the questions are the vault's own. Decisions D43–D46, settled 2026-12-12 with the defaults.
  **Approved 2026-12-12**; Phase 0 built the same day (a trailing % is ignored in every free
  entry, in the app and the connector; the Dates and fees panel lists Enhanced Matching for 5, 7
  and 9 and PCPA's exam's types). A clickable demo of the four formats was published for review
  before Phases 1–5 are built. Phase 1, Multiple Selection, built the same day: the type, its
  checkboxes, all-or-nothing marking in the app and the connector, and 14 unverified questions
  (2 per MAS-I and MAS-II section). Phase 2, Fill in the Blank with several blanks, built the
  same day: `{{n}}` blanks in the stem with a box at each, all-or-nothing marking in the app and
  the connector (knowledge base version 4), and 6 unverified questions on MAS-I, MAS-II and
  Exam 5. Phase 3, Matching, built 2026-12-13: `## Items` and `## Matches` with a row of letters
  an item, all-or-nothing marking in the app and the connector (knowledge base version 5), and
  the 11 CAS questions written as repeated-option multi-parts moved to it (fact checks stale).
  New MAS-II matching questions are still to write.

- **L36: exam credit and exemptions (proposed 2026-12-11).** Show a reader what their university
  courses, passed exams and designations already count for at the SOA, the CAS and the CIA, and stop
  planning study for it. A table of credit rules transcribed from the societies' pages
  (`data/examCredits.ts`, draft: the VEE routes and the CIA's three pathways, with the Pathway 2
  table and Pathway 3B's fast-track exams); a credit checker on the Credential Path page; "Ways to
  get credit" on each requirement's page; a **Credited** progress state that the route, Today and
  Add an exam treat as done, tagged *By credit*; one question in Add an exam and a *Your credits*
  row in Settings (since 2026-12-13 **Completed**, one list of passed and credited requirements). The maintainer's choices: v1 is the VEEs and the CIA pathways (cross-body exam
  credit and transition rules after); a reader's course is **searched inside the app**, so the SOA's
  VEE directory and the CIA's accredited programs' mandatory courses are imported by a script,
  hashed and dated, and re-run each term; Credited counts as done. **Blocked on the SOA's
  permission:** its Website Terms of Use (read 2026-12-11) forbid using "any type of spider, web
  crawler, or robot" to "extract information from the Website" and any "public or commercial"
  use of its information without written permission, so the VEE directory is not scraped. Ask the
  SOA (customerservice@soa.org, vee@soa.org) for the data or permission; until then a course
  links out to the directory. The CIA's side is built: `scripts/cia_programs.py` reads its accredited programs'
  mandatory courses into `data/ciaPrograms.json` (hashed, dated, `--check` for a stale copy), and
  `lib/ciaCourses.ts` searches them by code, title or university. **The screens are built**
  (2026-12-11), reworked the same day after a UX review: the credit checker is a popup
  (`components/credits/CreditChecker.tsx`, `stores/creditChecker.ts`) opened from the Credential
  Path page (`%%credit-checker%%` draws its row), a requirement's page, Completed in Settings and
  Add an exam. It asks only what the answers so far make matter (designations; without one, whose
  exams and which of the CIA's listed ones are passed; a CIA-accredited university, then its
  mandatory courses as a checklist), keeps the answer pinned at the top ("Pathway 2: 2 steps left
  to the ACIA"), leads each pathway with what it skips, draws two pathways that both fit side by
  side, and saves everything with one *Save to my route* (`lib/creditGuide.ts`). *Ways to get
  credit* at the foot of a VEE's or an ACIA requirement's page folds each route under a plain
  heading; *By credit* on the route says, when tapped, which rule gave it. A credit is saved as
  `completed` in `exam_progress` and recorded, with its rule and the checker's answers, in
  `user_metadata.exam_credits` (`lib/examCreditClaims.ts`, `hooks/useExamCredits.ts`), so no
  migration. **Reworked as a route finder (2026-12-12)**, after the maintainer's review: the
  checker walks the reader one question at a time (where they start; whose exams, both if they
  hold some of each; which they passed, **retired exams** included; the field they want to work
  in; where; an accredited program only for Canada) and suggests the shortest route for their
  field, with a second option when another fits, or lists **every pathway** without answering
  (`lib/routeFinder.ts`). Only Canada brings in the CIA's pathways. The retired exams are the
  SOA's and the CAS's transition tables, transcribed with their sources (`data/retiredExams.ts`:
  MLC, C, MFE, STAM, LTAM, IFM, the old FSA exams, Exam S, Exam 4 and the rest); one saves as a
  credit under its row's rule. **One connected Your path (2026-12-13)**, after the maintainer's
  review: Settings' and You's *Your path* row open the credential, Completed, Add and What's left in
  one popup; Add starts from what the reader did (a retired exam is found by its code and says what
  it counts for, `lib/creditSearch.ts`), each requirement lists its ways, and the route finder is
  *Help me choose* on the credential view, reading what is done instead of asking. Still open:
  cross-body exam credit.

- **L35: quiz history (asked for and built 2026-12-09, Pro).** Every quiz the reader finishes, in a
  table on a wide screen and by day on a phone: kind (Today's session, Quiz, Practice Exam), exam,
  questions, score as a bar in the answer colours, time; filtered by the exam in focus or all
  exams, kind and span, with the totals for the rows shown. A row opens that quiz's results screen
  again, without the ceremony, streak, rewards or syllabus gain. Rows on the Quiz screen and on You;
  a free reader's row opens a popup with Upgrade to Pro. The maintainer's choices: no free taste, no
  deleting a quiz from the history, and the Tutor's, a class's and Quiz Battle's answers left out.
  `docs/quiz-history.md`.

- **L32: let the study plan set the pace (proposed 2026-12-03, from `docs/study-plan-fm-journey.md`).**
  A simulated Exam FM journey through the real plan, session, bank and mastery code found the plan
  correct but outpaced: an FM question carries five concept tags on average and a right answer
  advances all of them, so a learner doing 1–5 questions a day reaches Level 3 on 82 of 91 concepts
  before their planned introduction and 100% readiness after 216 answers, seven weeks early. And
  **Behind** shows only when the plan can no longer fit (a struggling learner read *On track* while
  15+ points under the plan's line for a month). Proposed: advance only the concepts a quiz was drawn
  for (maintainer's decision), Behind measured against the plan's line, FM's 11 off-syllabus tags
  and six thin concepts as content items. The simulation is `quiz/src/lib/examJourney.sim.test.ts`
  (`EXAM_JOURNEY=fm`). **Re-run on Exam 5 (2026-12-07, `docs/study-plan-exam5-journey.md`): all three
  findings hold there** (On track shown on 57 days a realistic learner was 15+ points under the line;
  Today's plan a median of 130 minutes, up to 530, at Exam 5's ~10 minutes a question), and the run
  found L33 and L34 below. **Behind measured against the plan's line is built (2026-12-07)**:
  Behind when Level 3 is 15+ points under the line from the plan's seventh day (`PACE_MARGIN`,
  `BEHIND_AFTER_DAYS` in `lib/studyPlan.ts`). Still open: advance only drawn concepts (maintainer),
  a ceiling on Today's plan, and the content items.

- **L33: book only what the bank can ask (proposed 2026-12-07, from
  `docs/study-plan-exam5-journey.md` §4.2).** Exam 5's page links *Insurer* and *Risk* in objective
  B's lead sentence; the app's syllabus parser counts them, G6 (numbered lines only) does not, and no
  question tests them. The paid plan booked *Insurer* as its one new concept every day for 80 days,
  so nothing else was introduced (the reserving methods slid into the last two weeks), the card
  could never read Done, and the plan read Behind for a learner with everything else at Level 3.
  Proposed: the plan and Today's session book only concepts the exam's bank can ask, as the free
  session already does (default: an exam with no bank keeps every concept), and the app's syllabus
  and G6 count the same concepts, held by a test. A rough scan suggests MAS-I, MAS-II, Exam 7, 9, FAM,
  ASTAM and ALTAM have such concepts too. Can be built with that default. **Built 2026-12-07**: the
  plan books from `askableSyllabus` (`lib/bankConcepts.ts`, a build-time table
  `virtual:unaskable-concepts`), Today's session holds a cached plan to the bank, and G6 counts
  every concept the objectives link, lead sentences included, held to the app's syllabus by
  `syllabusAgreement.test.ts`. G6 now fails on the exams whose lead sentences link untested
  concepts (Exam 5, 7, 9, MAS-II, FAM, ALTAM, ASTAM, PA, ATPA, P): content items.

- **L34: what partial credit does to levels (proposed 2026-12-07, from
  `docs/study-plan-exam5-journey.md` §4.1).** **✅ Built 2026-12-24, the maintainer's decision**: a
  partly right answer earns its share of a concept's points, to the nearest half (`pointsEarned`,
  `docs/concept-learning-progression.md`); the question stays in Fix mistakes until it has full
  marks. The two notes at the end of this item are still open. As proposed: a written question counts as right only with full
  credit on every part (`effectiveIsCorrect`), so a part graded Partial writes a wrong answer to all
  ~5 tagged concepts and puts the question in Fix mistakes. A realistic Exam 5 learner got full
  credit on 28% of questions and ended at **29% readiness**; counting half credit as right took the
  same learner to 99% in a fifth of the answers. Options: right at half credit or more; Partial as an
  attempt that moves nothing; or per-part concepts (the Tutor's split). Maintainer's decision, to be
  taken with L32's first item, since together they set the pace on every written exam (5–9, ASTAM,
  ALTAM). Also from the run: *Heaviest topics first* does nothing where section weights tie (Exam 5's
  two at 45–55%), and 24 thin concepts and 38 off-syllabus tag pages as content items.

- **L31: classes, taught by Ami (proposed 2026-11-30; built the same day, Pro; reworked the same
  day; v2 built 2026-12-01: Ami's canvas, players as icons, Raise hand, asides, a quicker chat,
  silence in the track for a locked screen, and a class that runs on ten minutes after the room
  empties then pauses, `docs/classes.md` §11).** **One class per exam**, opened from **Today** (a row under the podcast saying who is in
  it now). It is **on demand**: the first reader into an empty room starts it, the next joins it
  where it is, and it ends when the last one leaves. **The room steers it by voting**: after each
  concept a vote offers the next concept of the objective, the next of a few other objectives, and
  Finish; the most votes wins (none: the first), and the vote closes once everyone has voted. Each
  concept is taught out loud from the podcast's recordings: its brief, its worked example (a clip
  kind, `example/<slug>`), a multiple-choice check from the exam's bank; Finish plays the recap and
  **Practice these N**. Everyone in the sitting shares one clock (a function of its start and the
  path voted), answers the same question in the same window (the room's count shown) and talks in
  the room's chat, open beside the board on a wide screen and under it on a phone (Supabase
  Realtime, nothing stored, Mute only). **Ami** leads it: the podcast's voice, drawn as a ribbon of
  ink loops that moves with the voice and pulses on every word at its recorded time. Answers are
  banked like the Tutor's. Decided with the maintainer: the podcast's voice, Pro only with no free
  class, formulas in the second voice, Ami never the corner Tutor, checks not read aloud, no
  speech input; one class per exam, on demand, from Today, steered by votes. **Next: Ami watching
  the chat and answering the room in short spoken asides**, which needs a model (C6, and a change
  to D2 for her asides alone, C9); chat moderation beyond Mute is open (C8).
  `docs/classes.md` has all of it.

- **X14: leagues as cohorts with live classes (the maintainer's direction, 2026-11-30).**
  Leagues are shown to every reader as *Coming soon* (built: `LEAGUES_OPEN` off, the League row
  on You tagged, `/you/league` describing the league and its classes, no way to join; the e2e
  build opens them). Classes will be taken by joining a league. `docs/community-strategy.md`
  reviews how leagues, classes, the Community tab and Quiz Battle fit together and proposes
  the order: a cohort sign-up built with A15's, one Exam 5 pilot class, then leagues reopened
  as cohorts by sitting. Its decisions are D38 to D41.

- **X15: the gem economy, enforced and paced (built 2026-11-30).** `gem-economy.md`. Prices and
  payments moved into the database (`gem_prices`, a once-only `gem_awards` ledger, `award_gems`
  taken from the browser), every balance ×10 so a quiz pays 10 gems a point of credit (written
  parts by their points), the Gem Shop repriced to take about one exam's study (a new animal
  above a skin, skins for the six newer animals), the core quest sized to today's session, a
  goal counted in the reader's days of study, and streak freezes for sale. Open: answers are still
  as honest as the browser's `question_responses`, and banners are still browser-written.

- **X17: stickers replace the daily quests (the maintainer's direction, built 2026-12-06).**
  `stickers.md`. The quests took most of the profile and asked for a Collect every day; they are
  gone, and a sticker book takes their place: 36 stickers earned once each, from moments across
  the app (quizzes, pages read, streaks, cards collected, Level 3, games, the podcast, classes,
  tools, projects, the Gem Shop), announced where they happen and kept at `/you/stickers`. Open:
  stickers pay no gems, so the gem economy earns about an eighth of what X15 paced the shop to
  (D42).
- **X16: the session intro (built 2026-11-30).** Today's Start plays one screen before the
  first question: today's concepts, every question on them riffled in above, then the session
  built from that list one question at a time, each lighting up the concepts it tests, the misses
  first (simplified 2026-11-30). The quiz is drawn on Today and asked as shown. Adds one rule: no
  question brings in a New concept outside today's Learn unless nothing else is left.
  `docs/redesign-spec.md` §4.3. Open: whether it plays on every Start or once a day; whether
  a question testing mostly review concepts should count as Review (`lib/sessionSteps.ts` files
  any question touching a Learn concept as Learn, so a long session can show no Review step).

- **X13: images in the redesign's look (built 2026-11-29).** The 545 concept figures redrawn in
  the black-and-white Mass style (`scripts/figures/`), the 779 generated covers in ink on paper,
  and one way to show a figure on the concept page and in the reader: shown by default, Hide on
  its corner, folded to a row with Show, tap for the viewer on both. Question scans are served
  from the app's own `/Media/` and, in dark mode, inverted or put on a white plate.
  `docs/image-refresh-plan.md` has the review and decisions I1 to I4. Settles spec §10 question
  4. Left: a handful of figures flagged for a second look (the plan's §7).

- **C22: question sources for the exams with no bank (proposed 2026-11-28).** The CAS, SOA and
  CIA publish questions for 42 of the 66 exams and requirements that have no bank: fourteen
  Exam 6U papers, three Exam 6I sample workbooks, a curated set of past questions and up to
  three released sittings for each of the 23 FSA courses, and 27 CIA papers. The CAS also posts
  retired questions from its 2023 to 2026 sittings of Exams 5, 6C, 7, 8 and 9.
  `docs/question-sources.md` has the inventory, the conversion order (6U first) and six
  decisions (D32 to D37). **All of it converted by 26 Dec**, and fact checked but for
  70 CAS questions (Exam 6C's 48; practice items for Exams 5, 7, 8 and 9), a check on hold at the
  maintainer's request. **Next, decided 26 Dec** after a second search (that doc's Step 6): Spring 2017
  Exam S as a pilot for MAS-I, then the rest of the 21 papers of Exams S, ST, LC and 3L (up to 575
  questions), then Exam PA's tasks. The CIA's March 2026 Capstone, Exam 5's Spring 2018 make-up and five
  integrative questions fit in between. Exam C and STAM are skipped. D61 to D63 settled.

- **A14: Workflows is the work product (the maintainer's direction, 2026-11-29).** Study Mode's
  job is to build an audience of actuaries. The product to build a business on is **Workflows**:
  a piece of actuarial work as a list of steps, run on the Tools and the Data Sources, by the
  reader's own assistant through the connector. Decided with the maintainer:
  - **The first customer** is a Canadian P&C actuary at a small insurer, branch or consultancy.
    The vault, the Assumptions Bank and the OSFI filings already cover that work.
  - **The plans are named for what they hold:** **Study** (today's Pro), **Workflows**, and
    **Workflows for Teams**. No price is set. Nothing on screen says these names yet; Pro stays
    Pro in the app until the plan is sold (the `app-copy` glossary changes in that PR).
  - **The paid line is one card.** Tools and Data Sources stay free and open to everyone.
    Workflows sells keeping the work: saved workflows on the account, the signed-in connector,
    and a **workpaper**, the record of a run that lists each input and where it came from, each
    tool and its version, and each judgment.
  - **No model in the app, for now** (D2). The agent is the reader's own Claude or ChatGPT.
  - **One maintainer, no outside money.** So nothing in the plan needs a person on call or a
    sales conversation.

  The order proposed, each already on this roadmap: A13 (the list of steps), A7 (sources and
  workflows over MCP), A9 Phase 2 (the bank over MCP), then A1 (sign-in for the connector) with
  saved workflows on the account, then the Workflows plan in Stripe (G4, D13, D4). Before any
  of it: A15 below, and interviews with practitioners about one real piece of their work. The
  business plan (market, prices, costs) is a private document and is not in this repository.
  For the maintainer to rank: whether these open a practitioner lane in Now, and which Study
  Mode surfaces pause to make room (§10, *Breadth outruns depth*).

- **A15: show Workflows as in development, with a sign-up for updates (the maintainer's
  direction, 2026-11-29; not built).** Today a reader who isn't on the approved list has no
  Workflows card and `/workflows` sends them to Today, so nobody knows it is coming. Proposed:
  - **Apply's Workflows card is drawn for every reader**, under the dashed *In Development* tag
    the exam rows use, with one line saying what a workflow is.
  - **The card opens a page at `/workflows`** for a reader who can't use Workflows yet: what it
    will do, shown with one of the three templates as a picture (read-only), and one button,
    **Tell me when it's ready**. An approved account still gets the working preview.
  - **Signing up.** Signed in: one tap, and the button becomes "We'll email you at <address>".
    Signed out: an email field. Defaults until the maintainer decides: a `workflow_updates`
    table (email, user id when there is one, created at; insert-only under RLS, read by the
    service role alone, deleted with the account), no email sent until there is something to
    announce, and a way to take the address off the list on the same page and in every email.
  - **Events:** the card seen, the page opened, signed up (no address in any parameter).
    Sign-ups by week are the first measure of demand for A14.

  It needs a migration, so it is the maintainer's to approve (§0.1). `docs/cowork.md`, "Who sees
  what", changes in the PR that builds it.

- **X12: Practice and Apply regrouped (decided with the maintainer 2026-11-29; Practice's half
  built 2026-11-29; Projects' move revised the same day).** Apply is the place for work, and
  **Projects stays there** (the maintainer reversed the move to Practice: a project is work).
  - **Built: Practice opens on Quiz and Flashcards** (`pages/PracticeHome.tsx`), cards in
    Apply's shape under the search row. Quiz opens the **Quiz screen**, which holds what
    Practice's home held: the quiz card, Practice Exam and Past papers. It needed an address of
    its own, `/practice/quiz`; an old `/?topic=…` link opens it with the same query. Games stay
    hidden (`GAMES_ENABLED`), their row on the Quiz screen.
  - **Built: Projects is Apply's first card again, for every exam** (`pages/Apply.tsx`), and
    `/project` is in Apply (`deskPlace`, `placeOf`; the Projects page's back arrow leads to
    Apply). An exam with a project shows its briefs and the attempt in progress; any other
    exam shows the card marked *Coming soon*, whose popup previews the projects being built
    (X13): the four steps, the kind planned for that exam and its workspaces, and Upgrade to
    Pro for a reader without it (`components/practice/ProjectPreview.tsx`,
    `lib/projectPreview.ts`). Since 2026-12-13 the four steps are a **demo**: an invented
    reserving case played through them, a step every 3 seconds, each step a button that plays
    it (`components/practice/ProjectDemo.tsx`, `lib/projectDemo.ts`, whose triangle's
    selections and factor to ultimate are worked out, not typed; still with reduced motion).
    Since 2026-12-14 the case is **the exam in focus's own** (`demoCase`): a Poisson
    probability simulated then exact for P, a loan schedule for FM, a term insurance for FAM,
    a multiple-state model for ALTAM, Bühlmann credibility for ASTAM, cross-validation for SRM,
    a cutoff's cost for PA, a data check for ATPA, a Poisson GLM for MAS-I, a gamma-Poisson
    update for MAS-II, the triangle for Exam 5, Bornhuetter-Ferguson for 7, an experience mod
    for 8, return on capital for 9, a memo's points for Exam 6, the DISCs and the COP, and a
    colleague's workbook audited for any other exam. Every result row is computed from the
    rows above it.
  - **Built 2026-12-19: Exam P's projects**, the first exam with real projects after PCPA:
    three *figures* briefs, one per part of the syllabus (The Fraud Flag, The Deductible Menu,
    Will the Pool Hold?), each a few figures from invented data plus a short note, graded
    figure by figure against what the attempt's data give, a wrong figure named as the planted
    problem it missed (`docs/pcpa-project.md`, "Exam P projects"). Exam P's Projects card now
    shows its briefs instead of *Coming soon*.
  - **Built 2026-12-19: Exam FM's projects**, on the same framework: The Refinance (a
    mortgage's balance, a new payment and its effective cost against the printed APR), Fund
    the Settlement (a structured settlement's value and duration, matched with two zeros) and
    The Serial Bond Issue (spot and forward rates from a par curve, a callable bond priced to
    the call) (`docs/pcpa-project.md`, "Exam FM projects"). Exam FM's Projects card shows its
    briefs instead of *Coming soon*.
  - **Built 2026-12-19: MAS-I's projects**, on Exam P's figures briefs: Auto Rating Plan (a
    Poisson GLM with an exposure offset, section C), Storm-Season Staffing (a nonhomogeneous
    Poisson process, A) and The Excess Layer (a Pareto fitted to truncated, censored losses,
    B), each from a brainstorm of a hundred cut to three (`docs/pcpa-project.md`, "MAS-I
    projects"). MAS-I's Projects card shows its briefs instead of *Coming soon*.
  - **Built with it: Flashcards follows the exam in focus** (decided with the maintainer): a
    switch between that exam's cards and all of them; the Deck popup grouped by learning
    objective (or by the reader's exams, then *Not on your exams*), each card's level square
    after its name, and an Edit mode for removing and reordering; and **Add cards** rebuilt as
    one search drawn like the deck, naming only the exams the reader has added
    (`lib/flashcardScope.ts`, `components/flashcards/AddCardsSheet.tsx`).
  - **Not built: Apply holds three cards, in this order: Workflows, Tools, Data Sources.** Data
    Sources moves up from the row at the foot of Tools and needs a line of its own (default: how
    many values, tables and documents the catalogue holds). The place keeps the name Apply.
    Apply's home is Tools and Workflows until then. Build it with A15, since both redraw it.

  It reworks part of the redesign's Phases G and I (built 2026-11-23 and 24);
  `docs/redesign-spec.md` §7a.1, §7a.3 and §7c.1 carry the decision.

- **A13: Workflows redesign (proposed 2026-11-28; design decided the same day; Phase 0, the wrong-answer fixes, built 2026-12-26; Phase 1, the steps-and-links model, Phase 2, the numbered list, and Phase 3, connecting an input, 2026-12-27; Phase 4, a tool's page as a list of steps, 2026-12-28, with Q1 to Q3 answered yes; Phase 5, the brief for Claude and the clean-up, 2026-12-28; every phase built, Formula and picking a number held).**
  A review of the board against the Laws of UX found five kinds of step and four kinds of line
  with only one kind moving numbers, two templates whose lines carry nothing, and results that
  rest on the tools' default numbers looking finished. Decided with the maintainer: a workflow
  becomes a numbered list of steps in run order, each saying by name what it uses; a value is
  connected from the input that needs it and a new step fills itself in; the only marks are
  Default and Missing; concepts and documents sit on a step and are not steps; a custom
  formula is a tool. `docs/workflows-redesign.md` is the build plan: the decisions (W1 to W7),
  the words, the new model and how an old workflow is read into it, one registry of where a
  value can come from, the Formula tool, each screen mapped to code, and the phases.
  **Revised 2026-12-26** after a review of Tools and Workflows: a Phase 0 of wrong-answer fixes
  comes first (a triangle typed into Age-to-Age Factors doesn't reach Chain Ladder, and an edit
  over a linked value is lost), a phase that makes a tool's page the same list of steps is added
  and waits on the maintainer (its §2.1, Q1), and Formula and picking a number are held.

- **X11: design review and redesign (proposed 2026-11-15; decisions made and Phase 0 built the same day).** A review of every tab at desktop
  and phone size against the Laws of UX found well-made parts in a frame that lists features
  where a learner needs a path: up to twelve sidebar destinations, the exam chosen again on five
  surfaces, screens that end without a next step (a concept page, a wrong answer, the results),
  a worked solution set on the error colour and cut off on a phone, and no link from a concept
  to the tool that computes it. `docs/design-review.md` has the 19 findings and the proposal:
  four places in the order of the path, one exam in focus, a next step on every screen. Five
  phases. D-DR1 to D-DR5 are decided (its §7): the places are Today, Learn, Practice and Apply,
  with *practice* spelled with a c everywhere. Phase 0 (repairs) is built; Phases 1–4 are open,
  one per branch. Mock-ups: `docs/design-review-mockups.html`.
  **2026-11-23:** the screens were redesigned and `docs/redesign-spec.md` is the build spec, in
  phases A–F. Phase A (the visual base: level squares, answer colours, outlined cards, the popup;
  style guide §13) and Phase B (Today: the daily session sized by time and free to every
  account, the Syllabus and Analytics tiles, the Analytics overlay) are built. Phase C (the
  session: one row above the question, the progress bar, feedback with Try a similar one, the
  written part's Full / Partial / None, the results with To fix and Levelled up) was built the
  same day, and so was Phase D (Learn: the exam page's objectives as cards with their concepts
  as pills, the concept page, and "Practice this" at the foot of a concept there and in the
  reader). Phase I (Apply: the home at `/apply` with Projects, Tools and Workflows as cards, the
  Tools screen by exam, the tool page's outlined answer with Learn the method and Practice this,
  an attempt's overview, and briefs open to every reader) was built the same day. Phase H (You: the profile at `/you`, the league at
  `/you/league` and Settings as one grouped screen, replacing the level badge's popup and the
  sidebar's theme, sound and account menu) was built the same day. Phase G (Practice: the home with the quiz card and its rows, the
  setup popup, Past papers with a paper's last result, Flashcards as one card at a time with a
  Deck popup, and the one search at `/search`) was built the same day too.
  **Phase E (the exam switcher) is built (2026-11-24):** one exam in focus, kept with the
  account; the sheet, Add an exam and "When is your exam?"; a visitor has Today from the
  browser's record (R11). Today, the exam page, Study Guides, Practice, Resources and the
  Store read it, and their exam lists, strips and body pickers are gone.
  **Phase F (the navigation) is built (2026-11-24):** the four places, Today, Learn, Practice
  and Apply, as a bar at the bottom of a phone and a rail on a wide screen, with the profile
  button opening You; the sidebar, its hamburger and its rows for Flashcards, Projects, Tools,
  Workflows, Data Sources, the Store and Community are gone. Every phase of the spec is built;
  what still disagrees with its rules is `docs/redesign-consistency-review.md`.
- **C-RP2: resource page v2, the Reference Card (proposed 2026-11-11; phase 1 built the same day).** A phone review of the
  Ross page found the syllabus assignment written as a block of text, an outline that doesn't
  say what is assigned, and the outline taking up most of the page. `docs/resource-page-v2.md` is the
  build plan: a grouped facts list with a syllabus row per exam, folded contents, "Where it's
  used" from a build-time backlinks index, an optional "New in this edition" callout, and the
  syllabus assignment marked on the contents (`lib/readingAssignment.ts`, held to every exam's
  Source Material by a coverage test). Four phases; decisions D-RP1 to D-RP4 settled with their
  defaults. Phase 1 (the card and the folded contents) is built; phases 2–4 are open.

- **C-EX: split long example titles (proposed 2026-11-09).** 748 worked examples on 368 concept
  pages carry their whole setup in the card's title. The `actuarial-concept-definitions` skill now
  splits any title over 25 words: the question alone in the title, the setup in the card, the
  working in a nested `[!answer]-` box. `Concepts/Homogeneity.md`'s first example is converted;
  the rest are listed in `docs/long-example-titles.md`, regenerated by the skill's
  `long_example_titles.py`.

- **A10: tool template v2, navigation and connection (proposed and built 2026-11-09).** A phone review of the
  first template (`actuarial-tools.md` §19) found fixed and variable expense drawn in the same grey,
  published figures shown without their place, basis or meaning, no sense of where a tool sits
  among the others, and an exam logo that repeats the card's tint. `docs/tool-template-v2.md` is
  the build spec: one swatch per quantity, a breadcrumb, *Takes from* / *Gives to* from
  `spec.next` both ways, one "from" chip on every input, published figures and links explained in
  place, and per-row basis and meaning in the Assumptions Bank. Final mock-ups:
  `docs/tool-template-v2-mockups.html`. Decisions D-TT1 to D-TT3 there, built with their
  defaults (D-TT1 as columns). Built on the seven template tools, then simplified and moved to
  every tool (variation A, the spec's §8.1); §8 records what was built.

- **A12: tools UI/UX review (proposed 2026-11-09).** A phone review of the catalogue, all 39 tool
  pages and the Assumptions Bank after template v2 moved every tool over. `docs/tools-ux-review.md`
  ranks twelve headline findings (clipped grid columns showing plausible wrong numbers, long choice
  values overlapping their label, headline numbers losing their labels or misread as spans, MCT
  Ratio's example opening on a false warning, published expense figures offered to the wrong
  field, controls placed after long results, 25 tools with no hand-off), lists per-tool notes and
  current limitations, and proposes redesign rounds 0–5 with four questions for the maintainer. The maintainer
  chose direction A, *Ledger*; its build spec is `docs/tool-template-v3.md`, **built 2026-11-09 on
  Bond Price (solve for any unknown), Bornhuetter-Ferguson, Insurer Return and the catalogue**, its
  shared rules on every tool page. **Second pass, same day:** the review's round 0 (MCT Ratio's
  example no longer warns at 150.00%, the bank's expense kinds split into fixed / variable /
  total, each published figure named in its list, one precision per quantity, Age-to-Age
  Factors' picks kept through edits, Back and a shared link, the Data Sources' rows marked),
  Solve for on Annuity, Present Value and Loan Schedule (2.0.0: its hidden "0 = level / as
  needed" switches gone), the ratemaking, interest and bond chains, and the §3.7 hand-offs.
  Left: `docs/tool-template-v3.md` §8.

- **L2: show a reader they're improving (from a reader's review, built 2026-10-31).** An FM
  candidate wrote that they *estimated* their hit rate climbing from 20% to 70%, only learned a
  perfect quiz was all Hard by opening each question, and were weighing December against February
  four days before registration closed. Three changes, all built: an **Accuracy** card on the
  Dashboard (this week against last, by difficulty, a 30-day chart — `lib/accuracyTrend.ts`, from
  `question_responses`, signed-in only, lazy); the results screen's score **by difficulty**, with
  a line for a perfect quiz on hard questions (`lib/difficultyBreakdown.ts`); and a
  **registration deadline nudge** on the quiz builder and the Dashboard within 14 days of the
  exam's deadline, dismissible per sitting (`lib/registrationNudge.ts` over the Store's
  `registrationStatus`, lazy). Flows in `e2e/accuracy.spec.ts`. *(Built 2026-10-31.)*
  The card's second pass (2026-11-01): one span for every figure (7 / 30 / 90 days, remembered),
  a pooled rolling 7-day line with each day a dot sized by its answers, each difficulty's count,
  the weakest topics as quiz links, and a day's questions on a tap. Third pass (2026-11-03): it
  says how much its numbers rest on — a rate under 10 answers, the headline included, is stepped
  back to grey, and the chart waits for a second studied day; the line's window follows the span
  (3 / 7 / 14 days); a bar of answers per day replaces the dot sizes; the difficulty split is one
  quiet row; today's misses get a retry link; and the card is the first of a Dashboard
  **Analytics** section. Fourth pass, same day: the section's span picker covers every card, and
  three readings join the card (`lib/performanceAnalytics.ts`, `components/analytics/`) —
  **where you're losing marks** (each syllabus section's misses weighed by its share of the paper,
  each a quiz on the section), **pacing** (median time a question, or a point, against the
  sitting's allowance from `quizTiming.ts`, by difficulty), and **first try vs retry** on the
  accuracy card (a question answered before, from a second read of `question_responses` ids
  before the window). The rest of the section's ideas are L19. The section is **Pro**: a free
  account sees it locked (the study plan's locked card), and none of its answers are read.

- **Interactive Analytics (built 2026-11-29).** Every figure on Today's Analytics overlay opens
  what is behind it (`components/today/AnalyticsViews.tsx` over `lib/analyticsInsights.ts`): a
  **Biggest win** card leads (the concept costing the most marks, its section's marks lost shared
  among the concepts its misses were on, with Practice and Read it), and the same concept's misses
  go first in Today's Fix mistakes; accuracy is split into new questions and retries; a day's
  column opens that day's questions with Retry the misses; a section opens its **Learning
  Objectives** (the exam page's numbered lines, each with its concepts' level squares and scores,
  and Practice the weakest); *Missed more than once* lists questions still missed after two
  misses; the pace opens the slowest questions; a section not practised offers Start, and a thin
  row says how many more answers it needs instead of a dash. Flows in `e2e/accuracy.spec.ts`.
  **Redrawn 2027-01-02** (`redesign-spec.md` §4.5): filled cards on the grey ground, a sliding
  switch for the days, and a bar a day, read by sliding along it, in place of a dot an answer.
- **L19: the Analytics section, what comes next (proposed 2026-11-03).** Ideas from the Analytics
  review not yet built, roughly in value order; the first six need no new storage.
  1. ~~**Stubborn questions**~~ — built 2026-11-29 as *Missed more than once*, with the rest of
     the interactive Analytics below (S).
  2. **Practice exam history** — each practice-exam and past-paper session (`quiz_sessions`,
     `mode = 'mock-exam'`) as a score over time with its time taken (S).
  3. **Wrong-answer patterns** — questions where the reader keeps choosing the same wrong option
     (`chosen_answer`); the explanation already speaks to that option, so it links there (M).
  4. **Study consistency** — a calendar heatmap of answers per day, beside the streak (S).
  5. **Coverage of the bank** — per topic, the share of its questions ever seen; where the reader
     has never been tested (S).
  6. **Mastery health** — concepts due to decay this week and the count already Forgotten, from
     the ladder, with a revive quiz (S).
  7. **Readiness over time** — needs a daily snapshot table; readiness keeps no history today (M).
  8. **Calibration** — "how sure were you?"; needs a confidence tap per answer, which is L2/L3
     widened in the learning review (M).
  9. **Accuracy by format** — multiple choice against self-graded written parts, whose grades are
     kept apart from `question_responses`, in `written_part_grades` since 2026-11-28 (M).
  Two items from the card's review stay open as decisions: whether the **headline** counts first
  tries only (the split is now shown beside it, so the default is to keep all answers), and a
  **target line** — reader-set, or a pass mark only where one is published (default: none).

- **P1: make Pro compelling (the offer, not a feature list).** The Upgrade page sells four tools
  and no outcome. The proposal, `docs/pro-proposal.md`, ranks twelve candidates by expected
  effect on paid conversion, around one promise ("Know you're ready before you sit"): a readiness
  forecast with a date, a 14-day reverse trial, a Sitting Pass with an employer-reimbursable
  invoice, a pass promise (only once an exam is `ready`), a **Study Group** per exam (chat with
  others sitting the same exam, anonymous by default, moderated), the Tutor for Pro (kept), examiner
  marking for CAS written answers, and a comeback plan after a fail. It also proposes making a
  learner's own mastery levels free. **The Upgrade page's §3 changes are done (2026-10-31):** the headline is "Know you're ready before you sit", Learning Progress and the concept levels on the quiz builder are free, and the funding card is gone; the forecast it would show is item 1. Eight decisions (D-P1–D-P8) are the maintainer's; each has a
  default until decided. Ranking under §0.3: items 1–4 are packaging over existing code; the Study
  Group is a new surface, so Later until its privacy and moderation design exists. *(Proposed 2026-10-30.)*

- **Pro for MAS-I onwards (the maintainer's direction, 2026-11-28).** The buyer is a candidate
  sitting MAS-I or a later CAS exam. Four features were chosen to make Pro worth paying for; the second is
  built: (1) **exam-day simulation with a verdict**, a timed Practice Exam under the Pearson
  VUE spreadsheet rules ending in a debrief (an estimated score, where the time went, what to fix). **Decided 2026-11-28:** every Practice
  Exam gets the estimate, labelled as one and grounded in what the CAS publishes about scoring
  (the pass marks its examiner's reports print, the 0 to 10 scale with 6 a pass, the pass
  ratios); the first step of the build is to read those sources and write down the method (**built 2026-11-28**: `docs/practice-exam-debrief.md`; the SOA exams' estimate is still open); (2) **written-answer
  feedback across attempts** for Exams 5 to 9 (which command words lose credit, with the
  examiners' sentences), over L14's checklist and the suggested grade; **built 2026-11-28**
  (`docs/answer-checking.md`, "Feedback across attempts"): each graded written part is a row of
  `written_part_grades`, and Analytics has a Written answers section for Exams 5 to 9; (3) **study anywhere**: a
  hands-free audio quiz, the daily podcast as a feed for a podcast app, and a printable pack of the
  reader's misses and Forgotten concepts for the last week; (4) **the connector with the reader's
  record**, signed in, so Claude can quiz on what the reader is weak at. An AI-powered Tutor is
  the maintainer's longer aim and waits on paying for a model. **Done 2026-11-28:** Open in
  Spreadsheet is Pro (it was free); D13 is settled for it.

- **A7: the tools a Cowork agent needs.** `docs/cowork-agent-tools.md` reviews the connector's
  10 MCP tools and 37 calculators against Cowork: six tools are the core (`search`, `fetch`,
  `get_concept`, `list_tools`, `describe_tool`, `run_tool`), but the connector exposes nothing of
  Cowork. Proposed, in order: the source catalogue over MCP (`list_sources`, `get_source`,
  `get_document`, samples labelled and table figures blank), workflows over MCP (`run_workflow`
  on the bundled engine, `check_workflow`, the templates), a practitioner skill with the three
  prompts §7.1 of `actuarial-tools.md` plans, then Triangle from Claim Listing (built 2026-12-28, A20) and `map_table`,
  then Phase 2 tools led by Tail Factor and Credibility Weighting. The first three keep the
  connector read-only, public and keyless; the reader's own library waits on A1. *(Proposed
  2026-10-30.)*

- **A8: an eval of the connector, the tools and the skill (INS-ActBench).**
  `docs/ins-actbench.md` reviews INS-ActBench (Fudan; 12,050 items from 16 associations' exams:
  Know / Case / Practice). It finds frontier models strong on knowledge and 25–35 points behind
  human experts on case reasoning and spreadsheet/R work. It also finds Claude 10.5 points weaker
  on numerical items than on conceptual ones. The data isn't released and the repo has no licence,
  so nothing of it enters the vault. Proposed, in order: a connector mode that withholds questions
  (otherwise `fetch` hands the assistant the key); a connector eval beside the learner, comparing
  the same model with nothing, with the connector and with the skill, on our own vault-written
  questions (never published, so no contamination) and the 2025–26 sittings, scored the way the
  benchmark scores; two skill lines taken from its findings; then the benchmark itself, if the
  authors grant access, with the Practice items no tool answers ranked as a tools backlog.
  Three decisions (D-B1–D-B3). *(Proposed 2026-10-30.)*

- **A9: an Assumptions Bank, under the Tools.** `docs/assumptions-bank.md` reviews where
  published figures live today: the Tools' Data Sources (mechanical and hashed, but only time
  series), Cowork's ~90 `assumptions` rows (free text in TypeScript seed data, not fact checked,
  behind one account's gate, invisible to tools and MCP), Cowork's blank source tables, and
  the `Resources/Benchmarks|Data` pages. It proposes one vault-backed layer: `Assumptions/<set>.md`
  files, each a fact-checked table of typed rows (figure or fact, unit, kind, locator, edition,
  effective date). A `data.assumption` tool and *From the bank* field menus feed the calculators.
  Cowork derives its rows and tables from the bank instead of authoring them. The connector gains
  `search_assumptions`, `get_assumption` and `run_tool` references, ahead of A7's `get_document`.
  It would be built in phases: the bank and four re-read sets, then tools, then MCP, then
  migration and extraction, then breadth. Five decisions (D-AB1–D-AB5). *(Proposed 2026-11-08;
  the maintainer settled all five and asked for Phase 0 the same day. Its status is row A9 in §4.5.)*

- **A11: OSFI's insurer filings as data for Tools, the connector and Cowork.**
  `docs/osfi-pc-data.md`. OSFI's filings moved from Beyond 20/20 (retired 2026-06-10) to the Open
  Government Portal: CSVs and a filterable `datastore_search` API, 1996 to Q3 2026, under the Open
  Government Licence – Canada, with OSFI's labels on every cell. The maintainer also holds the
  Beyond 20/20 archive, 2000 to 2025 Q3, P&C and Life. A cell-by-cell check of one insurer's
  quarter found the portal identical to the archive for PC2 and PC4. It is **missing PC1's IFRS
  17 roll-forwards (20.12–20.18)**, which only the archive has. Proposed, in order: an extract
  (API pager, CSV backfill, archive reader, full parity diff) into dated, hashed snapshots, kept
  current by a weekly job that opens a PR; an **Insurer Return** Data Source; MCT Ratio proven
  against every filed ratio; IFRS 17 roll-forward and KPI, market-share and peer tools; the same
  over MCP plus `find_insurer`; filings as Cowork documents with tables filled from the extract;
  the IFRS 4 history; then Life. Seven decisions (D-OSFI-1–7); the licence is settled.
  *(Proposed 2026-11-08.)* **Phase 0 started 2026-11-09:** `scripts/osfi_extract.py` pages the
  API into hashed quarterly snapshots (Q1 2023 – Q2 2026 extracted), and every filed MCT ratio
  reproduces from its own lines. Three designs for Insurer Return and MCT Ratio (phase 1) are in
  `docs/osfi-tools-design.md`, recommending filed cells as a source an input can take. **Design C
  step 1 built 2026-11-09:** Insurer Return and MCT Ratio over PC4's summary page, Q1 2023 – Q2
  2026, every filed ratio reproduced (§8 of that doc).

- ~~**C20: answerability as a content check, then a gate.**~~ Ranked 2026-10-25 and built as G8:
  see C20 in §4.3 and D29. The proposal as written: `simulations/check-answerable`
  (`docs/simulated-learner.md`, *Answerability*) asks of every served question whether its
  official solution can be reached from the pages the vault gives for it, every claim of
  "taught here" backed by a quote checked in code. MAS-II's first run (2026-10-25, $31): 44%
  answerable, 18% reachable only through an untagged page, 38% with a gap. Three things follow:
  (1) the **Fall 2018 MAS-II paper's McElreath questions** (16, MCMC and WAIC, filed under
  *Introduction to Credibility*) look like D24's case — `off_syllabus` — but D24 only reached the
  2019 papers; (2) the gap backlog by page, led by *Linear Mixed Model* (10 questions) and
  *Principal Components Analysis* (4), written from West and ISLR, then fact checked; (3) the 25
  tagging gaps, each a `wiki_link` addition (which stales the question's fact check). Then run
  it on the other banks, and once the figures settle, consider a G-gate: every served question
  answerable from its tagged pages. *(Proposed 2026-10-25.)* The content plan now carries it:
  the measure is §2.2, the backlog §3.9, and Phase 2 runs the check at the start of each beta
  exam's campaign, routing each gap to the packet of the reading that should teach it. Whether
  it may hold a promotion back is D29 (default: report, don't gate).

- ~~**V9: a way to move or retire a content file under VERIFY.**~~ ✅ 2026-10-25: `verify_record.py withdraw` already retires a file (the log stays and the gate accepts its missing target), so a move is a copy to the new path plus a withdrawal; E10's four files moved that way (content plan, Phase Q, Q5). P3 (append-only) forbids
  deleting or renaming a `.verify/` log, and `verify_check.py` fails a log whose `target:` no
  longer exists, so a fact-checked file can't be moved or deleted at all. That blocks E10's
  4 stranded question files (`exam-p/probability/`, `exam-p/statistics/`, `exam-fm/interest/`),
  all verified, which the build never collects. One shape: an appended `moved_to:` /
  `retired:` entry that the gate accepts in place of the target. It changes the VERIFY
  rules, so it is the maintainer's call. *(Proposed 2026-10-17.)*
- ~~**C17: teach the syllabus writer the link names #1629 chose.**~~ ✅ 2026-10-18 (content plan Phase 3: the writer keeps a page's chosen reading links and *Key concepts:* lines; `--all --check` clean, held by a test). `syllabus_write.py --check`
  is no longer clean on 15 of the 18 FSA pages: re-rendering for a new sitting would put
  back the old, unwritten link names, and would link CP-312's "Part 1" citation to the
  Part 2 (2020) page, because the two pages share a title. The writer needs a citation →
  page table (or to read the existing page's links) before the next sitting is rendered.
  *(Found by V3, 2026-10-17.)*
- ~~**C18: two resource-page slips found by V3.**~~ ✅ 2026-10-18 (content plan Phase 1). The Atkinson & Dallas page carries the
  Ch. 9 reading's code (ILA101-103-25) though ILA-101 also assigns its Ch. 11 under
  ILA101-104-25, so that card shows the wrong code; the COPLFR page's file name says 2024
  but its `Year` is 2025. *(2026-10-17.)*
- ~~**V10: settle the FM topic tags.**~~ 🟡 2026-10-18 (content plan Phase 1): 13 topics added to
  `ontology_map.py`, 8 findings resolved; fm-370, 379, 391 and 421 still need a retag. V4 left 10 minor findings on fm-358…406: their
  `topic` values (*Effective Rate*, *Convexity*, *Real Rate of Interest* …) aren't in
  `scripts/ontology_map.py`. Either add the nine topics there (each is a syllabus term with
  a concept page), or retag the questions, which makes them stale until re-verified.
  *(2026-10-17.)*
- ~~**L9: a written part counts for what the reader marked it.**~~ ✅ built (on `main` by 2026-10-24):
  `questionCredit` (`lib/parser.ts`) counts a written part only as its self-grade, an ungraded
  one earns nothing, and a question with nothing graded is not correct (`effectiveIsCorrect` is
  its credit at 1). Found still listed here by the 2026-11-01 review. As proposed: the quiz records a written
  part's self-grade (`manualGrades`) but `effectiveIsCorrect` skips essay parts, and a
  question with no graded part left returns **correct**: 144 of Exam 5's 278 lettered
  questions and 58 of its 72 unlettered ones are written-only, so pressing *Check answers*
  on one levels up every concept it is tagged with, whatever was written. The same holds
  for the written CAS banks (6C, 7, 8, 9). Proposed: a written part counts as its
  self-grade (full credit correct, partial and no credit not — the rule the Tutor already
  uses, `lib/tutor/bank.ts`), and an ungraded one counts for nothing. It changes how every
  CAS written exam's mastery and readiness move, so it is the maintainer's call.
  *(Found planning the Tutor, 2026-10-18.)*
- **G8: keep the Singapore crawler out of GA4.** About 3,660 of the 90 days' reported users
  are one headless profile (Singapore, Windows 10 Chrome, 1280×1200, one wiki page each, never
  interacts) that passes `decideMeasurement`: a normal user agent and no `navigator.webdriver`.
  Still arriving (426 on 2026-10-18). Block or challenge it in the Vercel firewall from its
  logged user agent and IPs (a Vercel setting, so the maintainer's), or add its user agent to
  `isAutomatedUserAgent`. *(GA4 audit, 2026-10-19.)*
- **G9: a result count on the `search` event.** "Searches that lead nowhere" can't be read
  without one, and the 1.5 s pause fires mid-word (`liability`, `liability for`,
  `liability for in`). Add `result_count` (and register it), and fire on a pause plus leaving
  the box or opening a result. *(GA4 audit, 2026-10-19.)*
- **L10: why half of first quizzes end before the first answer.** Of 31 people who started a
  first quiz in 90 days, 17 answered a question. The pre-quiz concept list
  (`PreQuizConcepts`) or the first question is where they leave; the audit can't tell which.
  An event for leaving the concept list, or a look at the flow on a phone, would.
  *(GA4 audit, 2026-10-19.)*

- **L11–L18: preparing for the paper, not the bank (the 2026-11-01 learning review).**
  `docs/learning-review.md` reviews Study Mode against the research on learning and exam
  preparation, asking what it takes to *pass*: knowledge, transfer to unseen problems, the
  paper's format, its clock, and knowing where you stand against the pass mark. The app is
  strong on the first and measures only the first: *Exam ready* means three correct answers
  per concept on any difficulty, repeats included, with no timed paper. Its proposals, in the
  order it recommends:
  1. **L18, ask how the exam went** (S). After a sitting's results date, once, opt-in
     (D34). *(Built 2026-12-13.)* The app has no record of whether anyone passed, so nothing below can be checked.
     Its data takes longest to accumulate, so it starts first.
  2. **L12, count new questions, not remembered ones** (M). Weight mastery evidence by
     novelty (a first attempt counts fully, a spaced repeat less), unseen-first draws from
     `question_responses` across devices, and a held-out set per exam for practice exams
     (D33).
  3. **L15, a pacing report** (S). `time_spent_seconds` is stored and never shown: time
     against budget per question, the questions over twice their share, points per minute;
     triage advice; short fluency sets for the SOA's multiple-choice exams. *(The median
     against the budget, overall and by difficulty, is built — the Analytics section's Pacing
     card, 2026-11-03; the rest stands.)*
  4. **L2 and L3 widened** (M). Confidence tap in the quiz, plus an optional reason on a
     miss (didn't know / misread / slip / time); a slip doesn't push a concept toward
     Forgotten; sure-and-wrong leads relearning.
  5. **L14, a checklist for self-marking written parts** (M). The sample answer's points, cut
     mechanically, ticked before the grade (idea-unit scoring; Rawson & Dunlosky 2007).
     **Built 2026-11-08** (below, and `answer-checking.md` layer 2).
  6. **L11, a predicted score** (M). The expected share of points on the exam's blueprint,
     from first attempts on unseen questions, with a range, read against a transcribed pass
     mark where one is published. The same build as the Pro proposal's forecast; whether it
     becomes the headline number is D32.
  7. **L13, the Tutor's engine behind Today's Study Plan for every ready exam** (L). FSRS
     capped by days left, successive relearning and interleaved sessions, the ladder
     displayed from that state. Merges L3, L5 and L6; the biggest lever.
  8. **L16, completion problems** (faded worked examples from the publisher's own steps)
     and **L17, a placement check** (a short diagnostic that seeds Level 1), M each.
     **L17 is built for Exam FM (the maintainer's request, 2027-01-02),** as a card on Practice
     for a reader with no exams, which opens the exam list and then the quiz: two or three easy questions searching the learning
     objectives from the middle, then an exam question on the one found. It sets where a free
     session's Learn begins and seeds no level, since one easy question can be guessed. The
     exam date is asked on the results, then the account. Open: the other exams (each needs an
     easy question per objective, and objectives that build on one another), offering it to a
     reader who adds Exam FM another way, the start on the account, and the paid plan's order.
  *(Proposed 2026-11-01.)*
- **C21, next part: the other exams' concept pages at the standard of P, FM and 5 (content plan §3.3c).**
  The shape below is done. Since then those three exams and MAS-I have had each formula's condition put in
  its box, bare formulas named and long paragraphs split. Of the 1,500 pages outside them, 572 differ in
  something code can count. The order: write the three rules into the skill, clear the leftovers on P, FM
  and MAS-I, then tidy each Phase R exam just before its fact check. *(Proposed 2027-01-02.)*
- **C21: every concept page in the standard shape (content plan §3.3a).** A 2026-11-04 audit of
  the 1,298 concept pages an exam page links found 26 in the shape the
  `actuarial-concept-definitions` skill sets (definition → formula → bullets → *The idea* →
  examples → *How it appears on the exam* → *Exam traps*): 1,272 have no idea card (it is new to
  the standard), 798 lack the two closing sections, and 14 are broken (empty, a stub, no
  opening definition or no example — *Probability Distributions*, *Credit*, *Pension*, *Capital* …). Section
  headings are kept: the maintainer prefers them for readability (2026-11-04). The first batch
  is done: Exam P's 24 worst pages, restructured and re-verified the same day (§3.3a). The order
  proposed: the rest of Exam P (49 pages), FM, the 14 broken pages, then Exams 5, 7 and 9 —
  one PR per exam, the edit and its fact check together, so a ready exam's G4 is red for hours,
  not weeks. *(Proposed 2026-11-04.)*
- **L20: Open in Spreadsheet (built 2026-11-08).** A question from an exam sat with a spreadsheet
  (the CAS exams at Pearson VUE: MAS-I, MAS-II, 5–9) opens one beside it, docked by default and
  able to pop out into a window, holding the question's own tables. An **Insert** button drops the
  selected cell into the answer. Exam-day rules (Off / Warn / Enforce, per mode) check formulas
  against Pearson VUE's published function list, read off its file by
  `scripts/spreadsheet_functions.py`. See `docs/question-spreadsheet.md`. Its "Not yet" list is
  what's open. *(Built 2026-11-08.)* **Extended 2026-11-29** to the SOA's ALTAM and ASTAM, sat with
  Excel at Prometric (a second profile, no function list, the keys the SOA disables), and a reader
  without Pro keeps the buttons, each opening a Pro popup over the question.
- **L21: a suggested grade for a written part's final figure (built 2026-11-08).** The numeric
  check (`lib/numericCheck.ts`) reads the reader's final figure and the part's accepted figures —
  its `### Answer` line, or where each sample answer ends — and suggests Full credit, Partial or
  No credit beside the grade buttons, with the two figures it compared. The reader still grades.
  No model. It also rescues the 217 keyed parts whose key is written in words, which the exact
  match could never mark right. It is the calculation half of L14; the essay half is L14's
  checklist, and an on-device model that pre-ticks that checklist is the optional third layer.
  See `docs/answer-checking.md`. *(Built 2026-11-08.)*
- **L14: the essay checklist (built 2026-11-08).** An essay part's sample answer is its own
  checklist: a box beside each bullet and paragraph, cut where the examiners' text already
  breaks, nothing reworded (a bank test holds every word in place). The reader ticks what their
  answer makes; every point the question needs suggests Full credit, some suggests Partial,
  read against the sample the answer covers most of. The stem's own count ("list two") sets how
  many are needed, and the "Other acceptable …" paragraph stands in for a point. 1,369 of 2,190
  essay parts have one. See `docs/answer-checking.md`, layer 2. *(Built 2026-11-08.)* Since: a
  heading over candidates' responses ("Sample responses:", "Responses for Model 1") makes its list a
  pool, any one of which makes the point; "Accepted Answer N" headings split whole answers; and
  where the examiner's report lists what full credit needed ("Candidates were expected to:", "Any
  two of the following received full credit:"), that list is the checklist instead. 1,503 essay
  parts now have one, 46 of them from the report. *(2026-11-08.)*
- **X10: Quiz Battle redesign, the Deck (design agreed 2026-11-08).** Quiz Battle redrawn as a
  card game: a full-screen intro, a start screen of mode cards, a lobby you can browse the exam's
  cards in, and a new topic draft. Each player draws 4, strikes 1 of the other's, and each
  question is dealt to a pair, one card from each hand (a pair no question covers is settled by
  a coin flip). Signed-in players also get Stats and a Bronze-to-Grandmaster leaderboard. Three
  PRs: the look, the draft, the record. The record needs D36. See `docs/quiz-battle-redesign.md`
  and its canvas. *(Proposed 2026-11-08.)* **Phase 1 built 2026-11-09:** the intro, the start
  screen's hand, the lobby with browsing, the friend room, same-screen seating with half-screen
  buzzing, the round as a question card, the results with Practice, and today's topic pick in
  the deck look — no rule changed (`components/battle/deck/`, `e2e/battle.spec.ts`). **Phase 2
  built 2026-11-09:** the pairs draft in place of the topic pick, on every online room and both
  skins — draw 4, strike 1, the deal to pairs by Concept Craft's strength, and a coin the host
  tosses for a pair no question covers (`lib/battleDraft.ts`, protocol 4). Measured first: on
  random hands a coin settles 71% of rounds on Exam P, 66% on FM, 89% on MAS-I and 85% on
  MAS-II (25–70% when hands favour well-stocked topics); showing the strongest pairs on the
  draw screen is proposed, not built (redesign doc O9). Phase 3 is open.

- **L22–L29: eight ideas from a brainstorm with the maintainer (proposed 2026-11-28).** What
  would make the app more useful to a learner, beyond what is already ranked. Each is derived
  from what the vault already holds: no model, nothing authored, nothing invented. In the order
  proposed:
  1. **L22, how often a concept is tested** (S). On a concept page and an objective's card:
     the sittings it was on, the last one, and the points it usually carried, counted from the
     bank's `wiki_link` tags and sitting ids. Only for an exam with released sittings, and only
     over the papers the bank holds, named as such. Off-syllabus questions are left out. The
     count could later order the study plan.
  2. **L23, what the examiners said, on the concept page** (S–M). The Tutor reads the
     lost-credit sentences out of the examiners' reports for Exam 5 (`lib/tutor/examinerNotes.ts`,
     `lossPassages`). Show them verbatim as a card on the concept's page, each linked to its
     question, for every written exam (5 to 9).
  3. **L24, why I missed it** (M). One tap after a miss: didn't know it, misread it, arithmetic,
     ran out of time. Stored with the response, so Fix mistakes and Analytics can tell a gap in
     knowledge from a gap in exam technique. Needs a column on `question_responses`.
  4. **L25, a solution one step at a time** (M). Before the whole explanation, **Show the next
     step**, cut where the explanation's own lines of working already break. Never rewrites an
     explanation; one with no break to cut at opens whole. A lighter relative of L16.
  5. **L26, the command-word trainer** (M). For the written exams, a part's command word
     ("briefly describe", "calculate", "fully discuss") beside how much the sample answers
     wrote for its points, and practice by command word. `commandWord` in `lib/tutor/items.ts`
     and the Written answers section already read the words.
  6. **L27, a formula sheet per exam** (M). ✅ **Built 2026-12-25** (`docs/formula-sheet.md`).
     Every formula box of the exam's concept pages in syllabus order, filtered by level, printable.
  7. **L28, a syllabus change notice** (S). When `data/syllabusVintages.ts` gains an edition
     for one of the reader's exams, Today says what was added and dropped once, linking to the
     Resources shelf's Vintage view.
  8. **L29, Anki export** (S–M). The reader's deck as a file Anki imports, formulas kept as
     LaTeX.
  **L22 and L23 built 2026-11-28** as **On past papers**, a row of a concept's More menu that
  opens an overlay, on its page and in the reader (`lib/conceptPapers.ts`,
  `hooks/usePastPapers.tsx`, `components/learn/PastPapers.tsx`). It shows one exam, the one the
  concept is being read for: a line and a row of squares ("On 7 of 14 Exam 5 papers from 2013
  to 2019"), a moved question counted on the paper it was sat on, then **Where candidates lost
  credit**, newest paper first. A report's sentence is kept only where the part's prompt or the
  sentence itself names the concept, since a question is filed under several concepts and the
  first build showed comments about the others. Left out: the objective's card (an objective is
  on nearly every paper, so the line said little) and ordering the study plan by the count.
  L22, L23 and L27 are drawn by the app from the bank and the pages as they are. None edits a
  vault file, so no page's fact check goes stale (P4).
  L22 goes first: it is the smallest, every count is checkable against the bank, and L23 lands
  on the same card of the concept page straight after it. *(Brainstorm, 2026-11-28.)*

---

- **L30: readings in the daily study plan (asked for and built 2026-11-29).** Today's card
  gains a **Read** step: for the day's new concepts, the fewest of the exam's readings that
  cover them, each row naming the reading's own divisions and opening its page in the reader.
  Derived, not scheduled: the plan engine is unchanged. A concept is tied to a division by the
  resource page's links or by the chapter its fact check cites (`lib/readingRoutes.ts`,
  `virtual:reading-routes`); a tick per row is kept in the browser and covers that division's
  concepts from then on. Reading pays no XP and gates nothing. **Open, in order:** resource
  pages marking where a concept is *taught* as opposed to mentioned, with a test that every
  current reading teaches a syllabus concept (a content pass, Exam 6C first, where most
  concepts are linked from several readings); a textbook choice for exams that offer
  alternatives (P, FM); "N of M read" over the whole shelf; the ticks on the account; a line in
  the daily email (its duplication contract).

## 4. Tracks

Each track lists every open item, with its status, its tier and a link to the subplan that
holds the detail. Shipped work is summarised once, at the head of its track, so this file
doesn't repeat `CLAUDE.md`.

### 4.1 E: Engineering health

Shipped: app CI (`ci.yml`), content-validation CI, VERIFY CI (`verify-check.yml`), error
capture (`lib/errorMonitoring.ts`), typed analytics (`lib/analytics.ts`, 31 events),
23 e2e specs, route-level lazy loading (15 `lazyRoute` routes), and the style guide.

| ID | Item | Status | Tier | Notes and subplan |
|---|---|---|---|---|
| E1 | CI green on `main` | ✅ green on `main` 2026-11-01 (after #1733, #1734) | **Now** until E2 | Fixed: `tour.spec.ts` skips while `TOUR_ENABLED` is off; `exam-pdf` (zoom is keys and gestures now; Read PDF stacks in the popup), `wiki` (the exam strip replaced the Exam dropdown), `flashcard-focus` (cards got shorter) and `store` (a race on the measured column width). The cowork and reveal failures no longer reproduce. Left: a green CI run on `main`. Was P0.1 / P0.5. |
| E2 | Required status checks on `main` | ⬜ | **Now** | Maintainer action (D14). Without it, E1 decays again. |
| E3 | Question bank out of the entry chunk; CI size budget | ✅ 2026-10-17 | — | A chunk per exam since 2026-12-24 (`virtual:question-banks`, `lib/questionBanks.ts`): a surface downloads the exams it asks for, and only one that looks across them all downloads every bank. Entry 3,667 → 730 kB gzip. `npm run size` in `ci.yml`, budget 900 kB. Was P3.3. |
| E4 | Dependency vulnerabilities and Dependabot | 🟡 | **Now** | Done: `npm audit fix` (15 → 14, 2 high → 0); `.github/dependabot.yml`, npm and Actions weekly. Left: `react-router` 6 → 7 and `katex` (majors, moderate advisories); `uuid` via `@fortune-sheet` has no fix; lift the Supabase pin (2.39 → 2.1xx) in its own PR, tested against a real project — Dependabot ignores it until then. |
| E5 | Split the god components | 🟡 | Next | `Landing` split to 697 (2026-10-17: the builder's logic in `lib/quizBuilder.ts`, its parts in `components/landing/`, checked against the Quiz-tab e2e specs locally); `Flashcards` 3,181, `ReadinessCard` 1,722, `Settings` 1,131, `Search` 1,079. Rule: split whatever file you touch. Was P3.1. |
| E6 | Golden vectors for the duplication contracts | ✅ 2026-10-17 | — | `lib/duplicationContracts.test.ts`: the edge function's helpers are cut from its source and run on the same vectors as `dailyEmail.ts`; the newest `league_rollover_if_due()`'s constants are read and its CASE checked against `zoneForRank`. Proved by breaking each copy. |
| E7 | An error collector | ⬜ | Next | `VITE_ERROR_ENDPOINT` or Sentry, through `registerErrorSink` (`analytics-and-monitoring.md`). Where errors are kept (Sentry, a Supabase table behind a service-role endpoint, or Vercel's short-lived logs) and the secret it needs are the maintainer's; a session can build whichever is chosen. |
| E8 | Accessibility pass | 🟡 reduced motion in 12 files; no audit | Later | Add axe to e2e. Was P3.4. |
| E9 | Codify `components/ui/` against the style guide | 🟡 | Later | The style guide *is* the design system; the primitives aren't codified against it. Was P3.2. |
| E10 | Cruft | ✅ | **Now** | Done: the stray check is in `exam-fm`; the `+` encoding and the one-level `questions/<bank>/` rule are in `CLAUDE.md`; lint at 0 warnings (2026-10-17). The 4 stranded question files moved (V9, 2026-10-25). |
| E11 | `supabase/tests/run.sh` in CI | ⬜ | Later | Today it is run by hand; its one test, `drop_actuaria.sql`, checks that the Actuaria migrations are dropped cleanly. |
| E12 | PWA and offline | ⬜ | Later | E3 is done, so nothing blocks it now. Was P1.6. |

### 4.2 L: The learning engine (Study Mode)

Shipped:
- the mastery ladder with decay;
- the study plan (syllabus or heaviest-first order);
- the readiness score, its ring and its delta arrow;
- streaks, XP and the daily goal, quests and leagues;
- the daily study-plan email (built; see G1);
- the recent-mistakes card;
- **timed quizzes** (`quizTiming.ts`, 2026-09-25) and the **reveal mode** choice;
- the Practice Exam format and the past-paper shelf, the PDF reader, and live pass rates;
- quiz resume, question filters, the difficulty filter, and tappable concept mentions;
- flashcards collected at Level 1, with the level-up ceremony;
- flashcard sync across devices.

| ID | Item | Status | Tier | Notes and subplan |
|---|---|---|---|---|
| L1 | Learning instrumentation | ✅ 2026-10-17 | — | `concept_retention` (the first answer on a concept past its decay window, once per decay episode, `retained` true or false), `reminder_opened` / `reminder_session` (the email's `utm_source`, then the first quiz within 6 h), `mistake_reviewed`. Pure rules in `lib/learningSignals.ts`; GA4 custom definitions to add are in `analytics-and-monitoring.md` (G3). |
| L2 | Confidence and calibration | 🟡 in the Tutor (L8), Exam 5 | Next | One tap (sure / unsure / guessing) before the reveal; a calibration view; high-confidence errors feed L3. Built inside the Tutor (`lib/tutor/`); the quiz itself still has no tap. Was P2.7. |
| L3 | Spaced mistakes deck | 🟡 the card has shipped; successive relearning in the Tutor | Next | Re-ask a missed question after a delay (2–3 days), mixed into normal sessions, prioritised by L2. The Tutor relearns a missed part in-session, then +1 and +3 days (`log.ts`). Was P2.8. |
| L4 | Finish the Practice Exam | 🟡 timer, reveal and paper-shaped assembly ✅ | Next | Still to do: a post-exam readiness delta; a "review next" hand-off. `mock-exam-browser.md`. Was P2.2. |
| L5 | Interleaving in quiz assembly | 🟡 in the Tutor's sessions | Later | The study plan doesn't interleave either since keystone concepts were removed. A/B it once L1 exists. Was P2.6. |
| L6 | Tunable spaced-repetition intervals | ⬜ | Later | `DECAY_DAYS_*` are constants in `mastery.ts`. Needs L1. Was P2.1. |
| L7 | Web push reminders | ⬜ | Later | Blocked on E12. Same rules as the email: opt-in, quiet days, framed as an invitation. Was half of P1.3. |
| L8 | **The Tutor** | 🟡 Phase 1 built 2026-10-18, Preview | Next | `tutor.md`. The reader's own Gem Shop character, floating on every page, walking an Exam 5 candidate through the exam: phases from the exam date, a part served at the moment it is worth most (after reading, when due, to relearn a miss), an FSRS-4.5 scheduler capped by the days left, confidence before every reveal, self-grades banked through `recordReviewAnswers`, and a diagnosis of what is confusing (sure-and-wrong, persistent misses, confusable siblings on one syllabus line, shaky foundations, the weakest kind of part, calibration) with the examiners' reports quoted verbatim. No model. Simplified 2026-11-28: tapped, it says one sentence about what is on screen with at most one button, which opens one part; its tabs, sessions, day plan and all but the after-reading bubble were removed. Next: Phase 2 (timed sets, a `user_tutor_events` sync table), then Beta for Pro (D25). |
| L9 | Written parts count for their self-grade | ✅ by 2026-10-24 | — | `questionCredit` in `lib/parser.ts`: an ungraded written part is out of the tally; nothing graded, no credit. |
| L10 | Why half of first quizzes end before the first answer | ⬜ | Proposed | §3.4; `analytics-audit-2026-10-19.md`. L17 (built for Exam FM, 2027-01-02) skips the concept list and the setup screens, so its `placement_*` events will say whether those were the cause. |
| L11 | A predicted score beside coverage | ⬜ | Proposed | `learning-review.md` §3.1. Shares a build with the Pro proposal's forecast; D32. Needs L12; checked against L18. |
| L12 | Novelty-weighted mastery; unseen-first draws; a held-out set | ⬜ | Proposed | `learning-review.md` §3.2; D33. |
| L13 | The Tutor's scheduler behind the study plan, every ready exam | ⬜ | Proposed | `learning-review.md` §3.3. Merges L3, L5, L6; reuses `lib/tutor/memory.ts`, `log.ts`, `scheduler.ts`. |
| L14 | Checklist self-marking for written parts | ✅ 2026-11-08 | Built | `answer-checking.md` layer 2; `learning-review.md` §3.4. |
| L15 | Pacing report, triage, fluency sets | 🟡 fluency sets built 2026-12-25 | Built in part | **Sprints** (`sprints.md`): 90 seconds of one-step calculations on Practice, Exams P and FM, a card for each learning objective's sprints and for what to know first (2026-12-28), times kept in the browser. Next: Exam 5 and MAS-I skills with an account table, then calculator sprints. The pacing report and triage are still proposed: `learning-review.md` §3.5; the data is already in `quiz_sessions`. |
| L16 | Completion problems (faded worked examples) | ⬜ | Proposed | `learning-review.md` §3.7. |
| L17 | Placement test for a new reader | 🟡 Exam FM built 2027-01-02 | Built for Exam FM | §3.4; `learning-review.md` §3.7. `lib/placement.ts`. It sets a starting point and awards no level. Other exams need an easy question per learning objective. |
| L18 | Ask how the exam went | 🟢 | — | Built 2026-12-13; the migration `20261213_exam_outcomes.sql` is to be applied (until then answers stay in the browser only) with D34's default: a notice on Today (`components/today/ExamOutcomeNotice.tsx`) once an exam date the reader set has gone by, from the published results date where `examSittingDetails.ts` has one (`lib/examOutcome.ts`). Passed / Didn't pass / Didn't sit / Waiting for results (asks again in 14 days, or on the results date) / Rather not say; ✕ asks again in a week. Kept in the browser and `exam_outcomes` (own rows only). A pass is celebrated and offers Mark as passed; Didn't sit offers the date question; Didn't pass asks nothing more. Reading the answers in aggregate is still to do (the §7 outcome row). |
| L22 | How often a concept is tested | ✅ 2026-11-28 | Built | §3.4. `lib/conceptPapers.ts`, `hooks/usePastPapers.tsx`: **On past papers**, a row of the concept's More menu opening an overlay, for the exam being read for. Not on the objective's card. |
| L23 | What the examiners said, on the concept page | ✅ 2026-11-28 | Built | §3.4. **Where candidates lost credit**, in the same overlay: `lossPassages`, verbatim, only sentences whose part or own words name the concept, each linked to its question. |
| L24 | Why I missed it | ⬜ | Proposed | §3.4. One tap after a miss; a column on `question_responses`. |
| L25 | A solution one step at a time | ⬜ | Proposed | §3.4. Cut at the explanation's own breaks. Near L16. |
| L26 | Command-word trainer | ⬜ | Proposed | §3.4. Written exams; `commandWord`. |
| L27 | A formula sheet per exam | ✅ | Built 2026-12-25 | `docs/formula-sheet.md`. The concept pages' formula boxes, in syllabus order. |
| L28 | Syllabus change notice | ⬜ | Proposed | §3.4. From `data/syllabusVintages.ts`. |
| L29 | Anki export | ⬜ | Proposed | §3.4. The reader's deck. |
| L30 | Readings in the daily study plan | 🟡 built 2026-11-29 | Built | §3.4; `study-plan-generation.md`, "Readings". A **Read** step on Today's card: the fewest readings covering the day's new concepts, a tick per row kept in the browser (`lib/readingRoutes.ts`). Open: "taught here" links on resource pages (Exam 6C first), a textbook choice, ticks on the account, the email. |
| L35 | Quiz history | ✅ 2026-12-09 | Built, Pro | §3.4; `quiz-history.md`. Every finished quiz in a table (`/practice/history`) with its score, time and the figures for the rows shown, and its results screen opened again (`/practice/history/<id>`, `Review.tsx` in its past mode). Needs migration `20261209_quiz_history.sql` applied. |
| L37 | The CAS's new question formats | 🟡 Phases 0–3 built 2026-12-13 | Approved | §3.4; `question-formats.md`. Multiple Selection, Fill in the Blank with several blanks, Matching, Point and Click; D43–D46. |
| L38 | Calculator keys and simulator | 🟡 Phases 1 and 2 (Exam FM, the quiz) built 2026-12-25 | Proposed | §3.4; `calculator.md`. D56–D60. |
| — | Comprehension checks | 🗑 | — | Retired 2026-09-25. Collection happens at Level 1. Was P1.5; see R2. |
| — | "Fading concepts" card | 🗑 | — | Removed. `lib/masteryAnalytics.ts` stays for the heatmap. Was P2.5. |
| — | In-app "report this question" | ✅ | — | Built as part of VERIFY. What's left is operating it (V2). Was P2.3. |

### 4.3 C: Content and publication

Subplan: **`content-plan.md`, the one plan for the vault's content** (2026-10-18). It absorbed
the CAS publication plan (now removed), the waves and decisions of `verification-plan.md`, and
the open items of `CONCEPT_GAPS_PLAN.md`, `syllabus-pipeline-review.md`, `resource-pages.md`,
`concept-figures.md` and `distribution-simulators.md`, and orders them in four phases: **1, ready
means ready** (every `ready` exam passes its gates; no open critical) → **2, the converter, then
the beta exams** → **3, the SOA ASA prelims** → **4, the rest**. The method docs stay where they
are: `syllabus-pipeline.md`, `pdf-question-pipeline.md`, `resource-pages.md`,
`verification-plan.md` (packets), the `question-writer` skill.

The **rule** for this track: an exam changes status only through
`python3 scripts/publication_readiness.py --check <exam>`, and a `ready` exam keeps its structural
gates through `--hold` in CI.

| ID | Item | Status | Tier | Notes |
|---|---|---|---|---|
| C0 | Refresh the generated reports | ✅ 2026-10-17 | — | Both reports regenerated; CONCEPT_GAPS' generated half refreshed (0 missing resources); Exam 8's `source_pages: partial` dropped. Re-run them at each review (Appendix A). |
| C1 | Exam 8 → ready | 🟡 6 of 8 gates (2026-10-25) | **Now** | Content plan Phase 2. G8 (its bank's check and items), then G5: the ISO CGL plan, which is in the study kit only. It stays `in_review` until the kit is read (D20, re-affirmed as D28). The papers' printed-slip findings were closed in Phase Q (Q3). |
| C2 | Exam 9 → ready | ✅ 2026-10-31, 8 / 8 | Done | Phase 2, step 2. G4/G5: *Enterprise Risk Management* restated to the CAS's 2003 overview, CJS and Cummins 2008 verified at medium (D22). G8: 101 of 101 served questions answerable; D10 applied to the 2012–2015 Exam 7 ERM questions (30 `off_syllabus`); items written onto 21 pages and fact checked by different agents (content plan §4). |
| C3 | Exam 5 → ready | ✅ 2026-10-31, 8 / 8 | — | Phase 2, step 4 (content plan §4). 61 concepts and Friedland, ASOP 13 and 43 and CAS's ratemaking principles verified; G8 357 / 357 answerable (314 items closed: passages written onto 42 pages from Werner & Modlin and Friedland, each fact checked by a different agent). |
| C4 | MAS-II → ready | ✅ 2026-10-31, 8 / 8 | Done | Phase 2, step 1. D24 applied to Fall 2018 (17 questions `off_syllabus`); *Backward Shift Operator* and *Correlogram* restated off Cowpertwait; G8: 124 of 124 served questions answerable, its items sorted, written onto 19 pages and fact checked by different agents (content plan §4). |
| C5 | Exam 6C → ready | 🟡 4 of 8 (2026-10-25) | **Now** | Phase 2, step 9. G6 and G7 ✅ (all 394 questions verified, wave Q2). Left: the page's F-008–F-012 (G1), 137 concepts and 67 readings. Six of the readings are in the study kit only (D28). |
| C6 | A PCPA bank, then PCPA → ready | 🔶 (bank written 23 Dec: 59 borrowed, 14 of the vault's own, three or more on every concept, all fact checked; `--check-beta PCPA` passes. Left: the ready gates) | **Now** | Phase 2, step 8. Content plan Phase B, step 1b: three questions on each of its 30 concepts, borrowed where a reviewed list allows (C24), else vault-written (D5), each question checked by a different agent from its writer, plus 5 concepts and 12 readings (mostly commercial, D7/D27). |
| C7 | Exam 6U | ✅ beta (25 Dec) | — | Phase 4. The study guide is re-transcribed from the Spring 2027 outline and fact checked (23 Dec). All 45 reading pages exist, none verified; All 14 papers are fact checked, with notes where a rule has changed since. |
| C8 | Close P and FM's own gaps | ✅ 2026-10-18 | — | Content plan Phase 1. FM: the *Term of Annuity* catch-all unlinked, page re-verified (run `7679`). P: 9 vault-written questions `p-an-001`–`009` for the six untested concepts, checked by other agents (`7432`, `488d`); *Insurer* verified (`66d2`). Both 7 / 7 on the gates of the day (G8 came later, C20). |
| C9 | **An SOA ASA-prelim publication plan** | ✅ 2026-10-18 | — | Content plan §3.1a: for FAM, SRM, ALTAM, ASTAM, PA and ATPA, what the SOA publishes (found on its own pages: sample sets for all, written-answer papers for ALTAM/ASTAM, project sittings for PA, one ATPA sample; no FAM or SRM papers will be released), the readings (mostly commercial, D7), the gates and the order. Phase 3's linker step lifted all six to G2 (G3 all but ALTAM). SRM's bank converted and SRM promoted to beta, 18 Oct; FAM's two sets converted and FAM promoted to beta, 19 Oct; ASTAM's and ALTAM's sample sets and seven papers each converted and both promoted to beta, 19 Oct. Next: PA and ATPA. |
| C10 | The 23 FSA modules → beta | ⬜ | **Now** (the four GI courses), then Later | Content plan Phase B, steps 2 to 4. They have syllabus pages and concept pages, but no banks. |
| C23 | The beta bar and its CI gate | ✅ 2026-12-22 | Done | Content plan §1.1a: `publication_readiness.py --beta` / `--check-beta` / `--hold --base`. |
| C24 | One question served to a second exam, from a reviewed list | ✅ 23 Dec (`scripts/shared_questions.json`: 334 placements in 23 exams) | Done | D54. Unblocks B3 for 6U and the GI courses without writing what another bank already holds. |
| C11 | Concept-gap leftovers | 🟡 | Next | Measured again 2027-01-02: 3 ambiguous targets (D15), 4 stubs and 5 link fixes; *Total Risk* is closed; linker noise (D3 in that plan). |
| C12 | Syllabus pipeline packages 4–6 and 8 | 🟡 | Later | Provenance `syllabus:` blocks for the 14 hand-made pages; a concept-page lint. `syllabus-pipeline-review.md` §5. |
| C13 | The converter drops the opening paragraph of each examiner's report | ✅ 2026-10-18 | — | The drop was `question_write.py`'s (it wrote the paragraph only when no part had commentary of its own); it now opens the first part's report. `report_gaps.py` re-read 47 of the 50 written-answer CAS papers and restored it verbatim on 83 unverified Exam 6C and 9 questions. Left for their papers' delta packets: 49 verified Exam 7 and 8 questions. Exam 5's bank paraphrased its reports, so it waits for its own packets. Three papers the extractor can't segment (Exam 5 2013 Spring and Fall, 6C 2014 Fall) weren't surveyed. |
| C14 | Concept figures for 6U, 7, 8, 9, PCPA and the DISCs | ⬜ | Later | Builders exist only for P, FM, MAS-I, MAS-II, 5 and 6C. |
| C15 | More distribution simulators | ⬜ | Later | Pareto (both forms), Generalized Pareto, Weibull, Uniform, t, χ², F, GEV. All 10 static SVG embeds are already replaced. |
| C16 | Resource-page leftovers | ⬜ | Later | 3 texts whose contents aren't available; Baer/Rendall (`resource-pages.md` §5). |
| C17 | Study guides for every SOA and CAS requirement | ✅ 2026-10-18 | — | Pages for Exams 6I and 6T, the three VEEs, the SOA's PAF, ASF, FAP and DMAC modules (`syllabus_extract.py`'s module reader), the APC, the FAC and the CAS's Course on Professionalism, all `development`, with a `Resources/Books/` page for each new reading. Each credential's Study Guides list files them under *Modules and Courses* and *VEE Credits* (`NON_EXAM_SECTIONS` in `data/tracks.ts`); the FSA's list puts what every pathway shares first and groups its six pathways below it. Not covered: the Joint Board's EA exams on the FSA catalogue; 6T's version menu still lists the CAS-6 windows, which the AICT's exams don't follow. |

| C19 | The CIA's own route to Fellowship | ✅ 2026-10-19 | — | 29 study guides transcribed from the CIA's syllabi by a CIA reader in `syllabus_extract.py`: ACIA Modules 1 and 2 and the ACIA Capstone Exam (its background readings linked by ISBN), and for each of the five FCIA tracks (PC, ILA, GB, RET, FIE) its two modules and three exams, F3BNK the banking option — all `development`, with a `Resources/Books/` page for each of the six syllabus documents and for Boudreault & Renaud and McDonald. ACIA and FCIA credential tracks (`data/tracks.ts`, the FCIA's five tracks as pathways) and a **CIA** choice on the Study Guides tab's two pages (`GuideBody` in `lib/bodyFilter.ts`). Not covered: the CIA Professionalism Workshop and the APLC (no syllabus published), the FCIA and Capstone exam dates, questions; and the exam pages now put ~85 kB gzip more into first paint (`virtual:exam-pages`), leaving 16 kB of the budget. |
| C20 | Answerability: a content check, then the gate G8 | 🟡 G8 built 2026-10-25 | **Now** | `simulations/check-answerable` merges each run into a committed record per bank (`simulations/answerability/<bank>.json`), and `publication_readiness.py` re-reads it in code as **G8** (`scripts/answerability_lib.py`, D29): every served question checked since its text last changed, every requirement quoted on a page in reach (tagged, one link away, or a prerequisite exam's page) or recorded not required. MAS-II's record was rebuilt from its report: 74 of 141 answerable, 141 items open. P and FM pass (30 Oct). MAS-I passes (30 Oct): 281 of 281 answerable, 8 / 8 gates, awaiting promotion. Exam 7 and the DISCs: partly run. The runs and items ride Phase 2 (steps 0–10). Since 2027-01-02 `--hold` fails a PR that takes a quoted passage off a ready exam's page (the quote guard). |
| C21 | Every concept page in the standard shape, then at the standard of Exams P, FM and 5 | 🟡 Shape ✅ 2026-12-18 (1,952 of 1,954 on 2027-01-02; two left for the maintainer). Standard: P, FM, 5 and MAS-I done but for leftovers | Proposed (§3.4) | Content plan §3.3a and §3.3c. **2027-01-02:** 670 pages differ from what P, FM and 5 have now (`standard_check.py`), 572 of them outside those exams and MAS-I. Each exam is tidied just before its Phase R fact check, so a page is checked once. **2026-11-06: the short shape** (Exam P, MAS-I and Exam 5 converted) staled every converted page and moved the quotes G8 reads, and by 2026-12-07 no exam was ready; the content plan's Phase R restores them, and rule 13 keeps the next conversion from doing it again. 26 of 1,298 exam-linked concept pages had the full shape. Exam P batch: 24 pages restructured (opening order, idea card, the two closing sections; headings kept, every answerability quote verbatim) and re-verified by different agents, ~60k tokens a page; then rewritten to the skill's new sentence rules (the page's own terms, one clause a sentence) and re-checked, the same day. Left: 49 more Exam P pages, then FM, the 14 broken pages, the rest. **2026-12-18:** every page measured and closed: 750 long example titles split, 12 pre-November pages rewritten, 116 sentences split; 9 pages verified → stale; 286 answerability items re-quoted, none newly open (content plan §3.3a). |
| C23 | **The missing concept pages, in waves** | 🟡 Waves 1 and 2 of 4 written, 23 Dec; every SOA guide complete, 26 Dec; 70 of 84 guides complete, 2 Jan (327 names left, on 14 CIA guides) | Now | Content plan §3.3b, asked for by the maintainer. 1,008 linked concepts had no page; wave 1 is 38 pages and completes the links of 15 guides (6U, 6T, COP, APC, FAC, VEE-MS and nine FSA courses). Wave 2 is 69 pages and completes 12 more (GH-101, GH-201C, GH-301, GI-302, ASF, CP-321, CP-341, INV-101, RET-201, CFE-201, F2PC, VEE-AF): 27 of 84. Next: wave 3, 229 pages for 15 more. |

### 4.4 V: Fact Check (VERIFY)

Subplans: `verification.md` (the rules), `verification-plan.md` (the waves) and
`validation-agent.md`.

Waves 0 and 1 are done. Wave 2 is mostly done.

| ID | Item | Status | Tier | Notes |
|---|---|---|---|---|
| V1 | The sweep | ✅ settled 2026-10-17 | — | D19: **by hand, no schedule.** `validate-sweep.yml` is `workflow_dispatch` only; `validation-agent.md` § "How a sweep is run". "Check the record" passes locally with and without PyMuPDF. |
| V2 | Reader reports sync into the logs | ⬜ | **Now** | Needs `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` as repo secrets, then a hand-run of the sweep (or `sync_reports.py --commit` locally): with no schedule, nothing moves them on its own. Only 2 `human:` comments have ever reached the logs. |
| V3 | Delta re-check of the stale exam pages | ✅ 2026-10-17 | — | 18 FSA pages verified (run `ad0b`); 6U back to `in_review` (its open findings); 6C stays stale behind V6. Noted, not filed: `syllabus_write.py --check` is no longer clean on 15 of the 18 — re-rendering would undo #1629's link names. |
| V4 | Wave 3a: FM Q351–Q462 | ✅ 2026-10-17 | — | All 112 verified (runs `48b2`, `63b1`). 12 minor findings open: 10 topics not in `ontology_map.py` (add them, or retag), and fm-358's day-1/day-10 wording, which is SOA's. `verify_paper.py` now uses a question's printed number to pick its page. |
| V5 | Waves 3b–5 | 🟡 Exam 7 and the DISCs done | rides C1–C7 | Each exam's campaign carries its own packets. |
| V6 | The 2 open critical findings | ✅ 2026-10-18 | — | Runs `1567`, `dd77`: *MCT*, *Capital Required*, *Supervisory Target Capital Ratio*, *Probable Maximum Loss* verified; the ×1.5 and LICAT's "Base Solvency Buffer" fixed on 20 more pages (now `in_review`); the 6C figure builder fixed. Left: *Registered Reinsurance* F-002 (major), for a writer. |
| V7 | Run summaries for the Exam 7 and DISC-RM runs | ✅ 2026-10-18 | — | Reconstructed from the per-file logs: `.verify/_runs/2026-10-11T02-10Z-e7.md` and `…-dv14.md`. |
| V8 | Verify the 363 concept-gap pages | ⬜ | rides V5 | Written in phases A–D; human review required (that plan's D5). |
| V11 | **Every question file verified** (content plan, Phase Q) | ✅ 2026-10-25 | **Now** | 3,639 of 3,639 served questions verified (from 2,826), 291 of 293 off-syllabus (2026-10-25, after Q5; `generate_validation_status.py` now writes a *Question banks* table). The waves: Q1 SOA prelims (494), Q2 Exam 6C (394), Q3 the reports re-read, Q4 Exam 9's and 8's off-syllabus (156), Q5 the residue and the maintainer's calls. Takes over the G7 halves of C5 and C9. |

### 4.5 A: AI and practitioner products

Subplans:
- `ai-connector.md`
- `actuarial-tools.md` (§15 next, §16 built)
- `cowork.md`, `workflows.md`, `cowork-source-inventory.md`
- `cowork-agent-tools.md` (proposed, A7)
- `assumptions-bank.md` (A9, Phases 0–2 built)
- `actuarial-agent-product-plan.md`

Shipped:
- **The MCP connector:** search, fetch, syllabi, concepts, practice and marking, prompts,
  and the Agent Skill. It speaks both protocol eras.
- **Actuarial Tools:** 35 tools, each reproducing published work in CI, and run over MCP.
- **Cowork Sources:** 50 publishers, 430 documents, one of them a sample. 380 are derived from the vault's resource pages at build time (`lib/coworkVault.ts`).
- **Workflows:** the library, sub-workflows, CSV data, source tables, and *Run in Claude*.

A standing rule: **the app calls no model and holds no key** (see the decision log, §6.2).

| ID | Item | Status | Tier | Notes |
|---|---|---|---|---|
| A1 | Connector: personal progress (OAuth) and directory listings | ⬜ | Later | `ai-connector.md`, "Not yet". The listings happen outside the repo. |
| A2 | Tools: the rest of V2, then Phase 1 | 🟡 | Next | The Search page's Tools pill; grid undo; "From a saved run"; Tail Factor; Annuity solving for whichever of PV, payment, *n* or *i* is unknown; yield-to-worst. After that: the MCP prompts, the `%%tool%%` marker, saved runs, HTTP/OpenAPI, and analytics (§8.6). Phase 2 tools and later are **Later**. Blocked datasets wait on D3. |
| A3 | Cowork: fill the corpus | 🟡 most done, 2026-10-30 | Next | Done: every practice resource page (papers, reports, guidelines, educational notes, standards, statutes, returns, datasets — not textbooks, study notes, courses or syllabi) is derived into Cowork under its publisher (`virtual:cowork-vault`); 28 new entities; 23 of 24 samples replaced by real pages (MSA Researcher, a subscription database, stays a sample); every `Resources/` folder bundled; new pages go in type folders (`resource-pages.md` §0). Open: `IFRS 17 Insurance Contracts` (ifrs.org serves the standard only to signed-in users); entities for 106 one-off publishers (121 pages); the AMF capital guideline page is the January 2025 revision, not the one in force; whether `CIA CSOP` is the CIA's or the Canadian ASB's (the page says CIA). |
| A4 | Cowork: who can see it | 🅿️ one account | — | Waits on D1. After Preview, Cowork is planned to be Pro-only (D13). |
| A5 | An in-app Actuarial Agent | 🅿️ | Parked | Phase A was delivered *outside* the app, by the connector. Phases B–D (the ontology layer, an eval harness, task assistants) wait on D2. |
| A6 | Doc hygiene in the AI plans | 🟡 | Next | §16's "not built … all of V2" line is fixed (2026-10-17). Still to fix: §11 says "tools mode". The datasets are bundled into `engine.js`, not under `ai/datasets/`. Workflows overtook Phase 4's "Analyses". |
| A9 | The Assumptions Bank | 🟡 Phases 0–1 built 2026-11-08, Phase 2 2026-12-27 | Next | `assumptions-bank.md` §5.1–5.2. Phase 0: `Assumptions/` with three sets re-read off OSFI, GISA and the AIRB (each figure checked against its document's text by `assumption_lint.py --against`), the lint in CI, VERIFY over the folder, `lib/assumptionBank.ts`, and Cowork's rows derived from the bank. Phase 1: the bank installed into the tools engine; bank fields take `{assumption: id}` and the run records the source, verdict and edition; *From the Assumptions Bank* in field menus; the shelf (now `/data-sources/assumptions`) and the resource page's card. Waiting: the AMF and FSRA documents (both sites refuse automated reads — supply the files). Phase 2 (§5.3): the connector's `search_assumptions` and `get_assumption`, and `run_tool` taking a bank figure by reference; the `data.assumption` tool is left out. Next: Phase 3, the rest of Cowork's rows and extraction. D-AB1–D-AB5 settled. |

### 4.6 G: Growth, engagement and money

Subplans: `daily-plan-email.md`, `daily-podcast.md`, `leagues.md`, `seo.md`,
`analytics-and-monitoring.md`, `store.md`.

| ID | Item | Status | Tier | Notes |
|---|---|---|---|---|
| G1 | Confirm the daily email sends | 🟢 built; live state unknown | **Now** | Maintainer: Resend, the secrets, the smoke test. Record the outcome in the doc. |
| G10 | **The daily podcast** (Pro) | 🟢 built 2026-11-02; nothing recorded yet | Now | `daily-podcast.md`. Today's Study Plan read aloud: each concept's definition, two formulas, a few bullets, *The idea* and first exam trap, from its page through the Listen pipeline, with fixed links between (no model). Clips are shared and named by script hash; the browser joins them into one track. Played from the plan card and the email's Listen button; keeps playing across the app and on the lock screen. Kokoro-82M (`af_heart`) records nightly in Actions. Maintainer: apply the bucket migration and run the workflow once. Next: ElevenLabs (D35), a personal intro, an RSS feed. |
| G12 | The exam countdown email: bring early planners back at 60 days | 🟢 built 2026-12-14; dry run only | Next | `exam-countdown-email.md`. One email per exam date to an account that set its date more than 60 days ahead and hasn't practiced since signing up, when the exam is 7 to 60 days away, linking to Today on that exam. Eight such accounts on 2026-12-14, five already inside 60 days. Maintainer: apply `20261214_exam_countdown_email.sql`, read a dry run, settle D47, set `EXAM_COUNTDOWN_EMAIL_LIVE=on`. Measured by `reminder_opened` / `reminder_session`. |
| G2 | SEO outside the repo | ⬜ | Next | A path-preserving `wiki.actuarialnotes.com` redirect (today it sends every path to the home page); submitting the sitemap.  Also `VERCEL_DEEP_CLONE=true` on the Vercel project, so every sitemap entry gets its `lastmod` (a shallow clone dates only the last few commits' pages). |
| G8 | Search: question pages, real 404s, a dated sitemap | ✅ 2026-10-30 | — | Every served question has a page of its own, `/wiki/question/<id>` (stem, options, parts — the answer behind a click into the quiz; `lib/seoQuestions.ts`); a missing exam, concept, resource or question URL answers 404, not a 200 soft 404; sitemap entries carry `lastmod` from git. See `seo.md`. |
| G11 | Search visitors answer first, then give their exam date | 🟢 built 2026-12-11; nothing measured yet | Next | The 2027 business plan's first recommendation: only 8% of Google visitors started a quiz. A question page was already answered in place (G8); a visitor's first answer there is now followed by **When is your exam?** under the solution (`components/question/ExamDateAsk.tsx`, `lib/examDateAsk.ts`), which adds the exam with its date (or fills in the date) without leaving the question. Measured by `question_page_answered`, `exam_date_asked`, `exam_date_set` and `exam_date_skipped`, which the usage report reads for Google landings on a question page (`usage-report.md`). Next: a month of data against the 8% baseline; mark `question_page_answered` and `exam_date_set` as key events in GA4. |
| G3 | The GA4 admin checklist | ⬜ checked 2026-10-19: steps 1, 2, 5, 6 not done | Next | 8 manual steps in `analytics-and-monitoring.md`. The audit (`analytics-audit-2026-10-19.md`) found history-change page views still on (~47% of page views are duplicates), the Internal Traffic filter in Testing (internal devices are 66% of engagement time), and no custom definitions or key events. Steps 3, 4, 7, 8 can't be read through the API. |
| G4 | Monetization packaging | 🟡 "Pro" rename; Today's Study Plan is Pro-only, previewed on Today to a free reader whose exam is within 60 days (2026-12-14, `lib/planPreview.ts`; events `plan_preview_shown` / `plan_preview_clicked`) | Later | Stripe hasn't changed since July. Waits on D13. Rule: never paywall the core retrieval loop. Was P4.3. |
| G5 | Referrals | 🅿️ | Parked | Was P4.2. Comes back once the gem economy's metrics (§7) are actually read. |
| G6 | Leagues' deliberate deferrals | ⬜ | Later | Realtime boards, study-group leagues, league history. Leagues are *Coming soon* since 2026-11-30 and will reopen as cohorts with classes (X14, D40). |
| G7 | README is stale | ✅ 2026-10-17 | — | The exam table follows `examStatus.ts` (MAS-I, 7 and the DISCs complete; the SOA exams past FM listed as in development), and the counts are current (43 exam pages, ~1,400 concepts, ~750 sources, 3,300+ questions). |

### 4.7 X: Experiences and experiments

| ID | Item | Status | Tier | Notes and subplan |
|---|---|---|---|---|
| X1 | Quiz Battle | ✅ | — | `quiz-battle.md` "Next": its ideas (more players, written papers, a rating) are deliberately out. |
| X2 | Concept Craft: review the relation labels | ⬜ | Next | 5,598 AI-written labels in `data/craftRelations.json`. The doc's "two analytics events" should say three. Server-synced saves are Later. |
| X3 | Actuaria Online | 🗑 | — | Removed 2026-11-11, from the app and the database (`20261111_drop_actuaria.sql`), along with Quiz Battle's Monte Carlo Station skin and its abilities. |
| X4 | Listen recordings at scale | 🟡 built 2026-12-24 | Now | Whole pages in the podcast's voices, for Pro, recorded nightly (`listen-recordings.yml`), upcoming plan concepts first, up to a storage limit. Next: storage for the whole vault (about 2.3 GB). |
| X5 | Simulated learner: a first live run | ✅ 2026-10-25, MAS-II | Later | 86% over 21 questions, against 90% for the control learner with no pages: the model knew the material, so studying added nothing measurable. Its real finding came from comparing solutions with pages, which C20 now does for every question. Next: run it only on questions the control learner misses, as a before-and-after for a fixed page. |
| X6 | Projects: more briefs and exams | ✅ 3 PCPA briefs | Later | Another exam's project is one entry in `data/projects.ts`. |
| X7 | Store: Amazon prices | 🟢 | Later | Needs the `AMAZON_CREATORS_*` environment variables, or stays `price: null`. |
| X9 | **Community** | 🟡 built 2026-10-19, Preview | Next | `community.md`. The `/community` tab: r/actuary's newest posts (live, through the Arctic Shift archive, as posted), 26 upcoming meetings and 39 communities (forums, the CAS regional affiliates, local clubs) transcribed from their own pages, sorted by distance from a chosen city. Redesigned 2026-11-30 in the redesign's base: three tabs (Events, Groups, Posts), one city in the top row, Posts filtered by topic and opening on the reader's exams, a popup per row; following and the topic pages removed. 2026-12-14: a post opens with its top replies and leads into the app (the study guide and questions of each exam it names, the concepts it names); a Top sort. 2026-12-15: a **Media** tab — the SOA's and Akur8's podcasts, five bodies' YouTube channels and Actuarial Review, read off their own feeds and played, embedded or read in the app. 2026-12-19: **rebuilt map first** — the map behind three tabs (Nearby with layers and Next 3 months, Following as one list with unfollow in place, the Feed of posts and media), sitting counts per city (5 to show a city, 3 a total) and Going counts, an address and Copy link for every event and group, the city guessed from the time zone and kept on the account, links in from a concept's more menu and an exam page's foot, and a Today card drawn once it leaves Preview (`COMMUNITY_TODAY_CARD`). 2027-01-02: **drawn as Jobs is** (the globe behind, a three-stop sheet, filled cards, an icon a detail). Next: a refresh routine for the events table, more sources in the feed (GoActuary's Discourse JSON), feed follows on the account. |
| X10 | Quiz Battle redesign: the Deck | 🟡 phases 1–2 built 2026-11-09 | Proposed | `quiz-battle-redesign.md`. Phase 1 the look and flow (built), phase 2 the pairs draft (built; a coin settles most rounds on random hands, §4), phase 3 stats and tiers (waits on D36). |
| X8 | The visual-noise backlog | 🟡 §3.1, §3.2 and §3.9 done | Next | §3.3–§3.8 are open (the line references in the doc are stale), plus the style-guide edits in §6. The "Hover the graph" hint is false on touch screens. |

### 4.8 R: Parked

| ID | Item | Status | What would bring it back |
|---|---|---|---|
| R1 | The Research tab | 🅿️ both flags off | A maintainer decision, after E1 and E3, and after the upper-exam content (C2–C5). One doc fix is open: `research-corpus-plan.md`'s checklist hasn't been maintained (its boxes are unticked, though some of the topics now exist as `Resources/Books/` pages). (`research-ai-disabled.md` does mention `RESEARCH_TAB_ENABLED`.) Was P4.4. |
| R2 | Comprehension checks (357 files) | 🅿️ rendered nowhere | D11: delete them, or keep them parked. |
| R3 | The onboarding tour | 🅿️ `TOUR_ENABLED = false` | A simpler rebuild. Its e2e spec must follow the flag (E1). |

---

## 5. Dependencies to keep in mind

- **E1 → everything.** A refactor (E5) without a working regression net is a gamble —
  which is why E5's split was checked against the e2e specs locally.
- **E3 → E12 → L7.** E3 is done (a 730 kB entry); push still needs E12's service worker.
- **L1 → L5, L6, and §7's Learning and Re-engagement metrics.**
- **L2 → L3.** The mistakes deck is prioritised by confidence.
- **V1/V2 → the credibility of every Fact Check badge**, and the README's claim of review.
- **C (each exam) ↔ V (its packets).** An exam campaign is a verification campaign.
- **`lib/tools/` → `quiz/api/_tools/engine.js` (`npm run tools:bundle`) → the connector →
  Workflows' *Run in Claude*.** Tool names are public API.
- **Cowork's growth is resource-page growth.** A real document enters Cowork only as a
  resource page (in the folder its type names), and a practice page whose publisher has an
  entity joins Cowork by being written.
- **The approved-email lists.** The same one address is the whole of the Cowork list and the
  Tutor's. Opening either of them to more people (D1, D25) means changing each place; the
  Tutor's next step is one line (`TUTOR_STAGE = 'beta'`). Community's list
  (`lib/community/access.ts`) is the third.

---

## 6. Decisions

### 6.1 Open: the maintainer's to make

Where a default is given, sessions build with it until the decision is made.

| ID | Decision | Source | Blocks | Default meanwhile |
|---|---|---|---|---|
| D1 | Who beyond the one approved account sees **Workflows and the publishers** (was Cowork) | `workflowsAccess.ts` | A4 | Approved accounts only. Decided 2026-11-29: every reader will see Workflows as *In Development* with a sign-up for updates (A15, not built); using it stays with the approved accounts |
| D2 | Is an **in-app agent** still wanted, given that the app calls no model? If yes: student or practitioner first, in-app or separate, and how it's priced | agent plan §12 | A5 | No in-app agent; the connector is the agent surface. Confirmed "for now" by the maintainer, 2026-11-29 (A14): practitioner first when it comes |
| D3 | **Dataset licence terms** for the SOA tables, the CAS triangles, and the Bank of Canada data | tools §14 #6 | A2 datasets | Leave them out |
| D4 | Tools access and pricing; HTTP API keys; open-sourcing the engine | tools §14 #2–8 | A2 HTTP | Free; no HTTP endpoint |
| D5 | Does a bank written entirely by the vault count as **ready**? The DISCs were promoted on that assumption | content plan §6 (was CAS D1) | the C track | Yes, but record it |
| D6 | Verify the **off-syllabus** questions (249 CAS)? | content plan §6 (was CAS D2) | V5 sizing | ✅ settled 2026-10-23: yes, with the focus on every question file (V11); each rides its paper's packet |
| D7 | Is a **medium confidence ceiling** enough for commercial-only sources? | content plan §6 (was CAS D3) | C9, MAS-II | Yes |
| D8 | 6C's **F-001**, and Exam 5's **v02 outline** findings | content plan §6 (was CAS D4) | C3, C5 | ✅ settled 2026-10-18: transcribe CAS's words, the vault's additions on `*Key concepts:*` lines; 6C's objective filter dropped until CAS's codes agree (content plan §6) |
| D9 | The **46 orphan concepts** | content plan §6 | V5 | Leave them unverified |
| D10 | Exam 7 leftovers: questions on dropped readings (Patrik, Brehm/Goldfarb, England & Verrall); 2012 q20 filed under Exam 9 | content plan Appendix A.3 | — | ✅ settled 2026-10-25: `off_syllabus` where most of a question's points rest on a dropped reading (2012 Q9 only); the rest served; 2012 q20 stays. Re-applied 2026-10-31 by the maintainer: 2017 Q15 off-syllabus, the other ten served, the Patrik facts they use taught from Patrik and labelled as the earlier reading |
| D11 | **Delete** the retired comprehension checks (the folder, the parser, the skill), or keep them parked | `flashcard-collection.md` | R2 | Keep them parked |
| D12 | Listen: the voice; whether it is Pro-only. **Decided 2026-12-24: the podcast's voices, Pro** | `listen-recordings.md` | X4 | Done |
| D13 | **The free / Pro boundary** (Cowork after Preview, Tools saved runs, practice packs) | old P4.3, `cowork.md` | G4, A4 | No change. Decided 2026-11-28 for one feature: Open in Spreadsheet is Pro. Decided 2026-11-29 (A14): the plans will be Study, Workflows and Workflows for Teams; Tools and Data Sources stay free; no price set |
| D14 | **Make CI a required check on `main`** | the 2026-08-31 assessment | E2 | — (a repo setting) |
| D15 | The 9 ambiguous concept-gap targets, and the 21 stubs | CONCEPT_GAPS §13 | C11 | Link the existing pages, as proposed |
| D16 | Actuaria Phase 4: ranked play and seasons | — | — | 🗑 moot: Actuaria was removed 2026-11-11 |
| D17 | The DISC link design | content plan §6 (was CAS D5) | — | The current design |
| D18 | The open owner decisions in `syllabus-pipeline-review.md` §4 (D2, D3: applied implicitly, never written up) | that doc | C12 | As applied |
| D20 | A syllabus reading with no public copy (the ISO CGL plan, in the CAS study kit only): read a copy and verify it, or accept it as unverifiable for G5 | C1 | Exam 8's G5 | ✅ settled 2026-10-18: the default stands — `in_review`, the gate red, until the manual is read. Re-asked as D28 (2026-10-25): it now holds 6C too |
| D21 | Goldburd et al.: describe the 2025 revision Exam 8 assigns on the existing 2020 page, keep 2020 with a note, or give Exam 8 its own page (F-003 on that page) | C1 run `f01e` | — | The page as it is |
| D22 | Exam 9's unread readings: Brehm et al., Mildenhall & Major and Grossi & Kunreuther (study kit or sold, chapters unread), and the Cummins (2000, 2008) and Coval, Jurek & Stafford journal texts (paywalled, or SSRN/AEA blocked to the sessions): supply a copy, or name a free author-posted one a session can reach (the 2012 archived Wharton paper for Cummins 2000; SSRN 1057401 for Cummins 2008) | C2 run `6bfb` and the campaign's other reading packets | Exam 9's G4 and G5 | ✅ settled 2026-10-18: verify on open texts at D7's medium ceiling; only what no open source covers stays `in_review` |
| D23 | MAS-II's page carries 36 tasks where the 2026 outline lists 21: restore the outline's tasks (dropping about ten concepts that are in the readings and tagged on paper questions, *Posterior Distribution* and *AIC* among them), or keep the vault's finer tasks and mark which are its own | C4 run `4700` (page F-001) | MAS-II's G1 | ✅ settled 2026-10-18: the outline's 21 tasks, the vault's concepts on `*Key concepts:*` lines |
| D24 | MAS-II's 2019 papers test McElreath's Bayesian/MCMC reading (about 35 questions: MCMC, multilevel models, HPDIs, DIC, WAIC), which the 2026 outline no longer assigns: mark them `off_syllabus`, or keep them in quiz draws | C4 runs `f8d6`, `9dbf` | MAS-II's bank | ✅ settled 2026-10-18: `off_syllabus`. Applied to Fall 2018 on 2026-10-31 (17 of Q16–Q35; Q23, Q28, Q31 answerable from ISLR and Tse, served) |
| D26 | Who beyond the one approved account sees **Community**, and whether it stays free | `community/access.ts`, `community.md` | X9 | Approved account only |
| D25 | The Tutor after Beta: Beta is the approved accounts plus **Pro** (the maintainer's call, 2026-10-18); is the open stage free or Pro, and which exam comes after Exam 5 | `tutor.md` §10 | L8 | Preview: one account. Beta = Pro, when the maintainer moves `TUTOR_STAGE` |
| D27 | Extend D22's open-text method (commercial readings' pages at medium against contents, catalogue and outline; their concepts against open texts) from Exam 9 to every beta exam | content plan §6 | Phase 2 (C2–C6, C9) | Yes: it follows from D7 and D22 |
| D28 | A reading only in the **CAS study kit**, whose page states only what the outline says: verify the page at medium against the outline, or hold it `in_review` until the kit is read (D20, re-asked) | content plan §6 | C1, C5: Exam 8's and 6C's G5 | ✅ settled 2026-10-25: **hold** until the kit itself is read. Exam 8, and 6C's six kit-only readings, stay below `ready` until then |
| D29 | Should **answerability** (C20) hold a promotion back: an eighth gate, a bar on the gap share, or a figure the promotion PR only reports | content plan §6 | C20; Phase 2's promotions | ✅ settled 2026-10-25 by the maintainer: **a gate, G8**, on each item's resolution rather than the check's score; a prerequisite exam's pages count as in reach. The seven exams that were ready were **moved back to `beta`** the same day, each promoted again when `--check` passes all eight (Phase 2, steps 0 and 10) |
| D30 | G8's reach: should a page the exam's **own** learning objectives link count as in reach, as a prerequisite exam's pages already do | content plan §6 | C20; Phase 2's G8 items | ✅ settled 2026-10-30 by the maintainer: **yes** (tier `syllabus`). Exam P's out-of-reach items fell from 673 to 227 and FM's from 358 to 59, with no edit |
| D32 | Does readiness become a **predicted score** (L11) as its headline, or stay syllabus coverage with the forecast beside it | `learning-review.md` §3.1 | L11 | Coverage stays the headline; the forecast is shown beside it, labelled an estimate, until L18's outcomes check it |
| D33 | A **held-out set** per exam (never served in quizzes; kept for practice exams and the forecast), and its share | `learning-review.md` §3.2 | L12, L11 | No held-out set; build novelty weighting and unseen-first draws only |
| D34 | Ask readers **how their exam went** (opt-in, private, aggregate use only) | `learning-review.md` §3.8 | L18 | Ask, opt-in, pass / didn't pass / didn't sit / rather not say; no score |
| D35 | The daily podcast: **when to move to ElevenLabs** (which voice, which model), and whether to build the **private RSS feed** | `daily-podcast.md` | G10 | Kokoro `af_heart` until then; no feed |
| D36 | Quiz Battle **saves a record** for signed-in players (results, a rating per exam, an opt-in leaderboard), reversing §6.2's "Quiz Battle saves nothing". Still no mastery, XP or streak from a battle | `quiz-battle-redesign.md` §5 | X10 phase 3 | Nothing saved until decided; phases 1 and 2 don't need it |
| D38 | Who teaches a **class**: paid instructors, partners who already teach, peer-led study halls, or set sessions with a live host | `community-strategy.md` §4 | X14 | No classes; leagues *Coming soon* |
| D39 | Whether classes are **free, Pro or paid separately** | `community-strategy.md` §4 | X14 | Not offered until decided |
| D40 | What a league **groups by and ranks by**: tier and weekly XP as built, or the exam's sitting and something nearer passing (concepts levelled, plan days kept) | `community-strategy.md` §2–3 | X14, G6 | Built leagues kept, closed to new members |
| D41 | A live class's **platform, recording and conduct rules**: what is recorded and kept, who moderates, what joining shares | `community-strategy.md` §6 | X14 | Nothing live until decided |
| D42 | With the quests gone (X17), **where a day's gems come from**: stickers pay gems (a new once-only payment in the database), the answers pay more, or the Gem Shop's prices come down | `gem-economy.md`, `stickers.md` | X17, X15 | Stickers pay nothing; the shop takes about eight times longer |
| D43 | How the app scores the CAS's new item types: all or nothing, or partial credit by piece on Exams 5 to 9, where no source says | `question-formats.md` §6 | L37 | ✅ settled 2026-12-12 by the maintainer: **all or nothing**; each piece marked in the feedback |
| D44 | Move the vault's faked matching questions to the new type (stales their fact check) | `question-formats.md` §6 | L37 | ✅ settled 2026-12-12 by the maintainer: **yes** for the CAS banks that list matching (7); no for ATPA and PA |
| D45 | Accept a percentage typed as a decimal; keep writing ordering questions for SOA and CAS banks | `question-formats.md` §6 | L37 | ✅ settled 2026-12-12 by the maintainer: **no, and no** (existing ones stay) |
| D46 | Build Enhanced Matching as plain matching until the CAS's samples show the difference | `question-formats.md` §6 | L37 | ✅ settled 2026-12-12 by the maintainer: **yes** |
| D47 | Send the **exam countdown email** to accounts that never opted into email (one email per exam date the reader set, one-click opt-out; CASL / CAN-SPAM) | `exam-countdown-email.md` | G12 | Don't send: the function runs as a dry run until `EXAM_COUNTDOWN_EMAIL_LIVE=on` |
| D48 | Who can make a **live Community profile** in the pilot: invited readers, Pro, or every signed-in reader | `community-makeover.md` §6 | X18 | Invited readers in one cohort |
| D49 | ~~Minimum age for a live profile: 16 or 18~~ **Settled 2026-12-15: 18** | `community-content-policy.md` §3 | X18 | 18 |
| D50 | ~~Who moderates Community besides the maintainer~~ **Settled 2026-12-15: the maintainer alone** | `community-content-policy.md` §2 | X18 | Maintainer only |
| D51 | Whether Community gets free-text posts (Phase 3) or stays structured | `community-makeover.md` §4 | X18 | Phases 1–2 only |
| D52 | How long a paused profile's posts are kept before deletion | `community-makeover.md` §4 | X18 | 30 days |
| D53 | The **beta bar**: what an exam needs to leave development, and whether exams already in beta are held to it | content plan §6 | C23 | ✅ settled 2026-12-22 by the maintainer: content plan §1.1a, for new promotions only |
| D54 | May an exam count another exam's questions on the same concept | content plan §6 | C24 | ✅ settled 2026-12-22 by the maintainer: **yes**, from a reviewed list per exam |
| D55 | Moving exams to beta ahead of Phase R | content plan §6 | C7, C10 | ✅ settled 2026-12-22 by the maintainer: Phase B's steps 0 to 2 first, then decide again. Decided again 2026-12-26: content plan Phase R next |
| D56 | Calculator keys: free or Pro | `calculator.md` §6 | L38 | **Taken 2026-12-25:** Free |
| D57 | Where the keys are kept | `calculator.md` §6 | L38 | **Taken 2026-12-25:** `Keystrokes/`, apart from the concept page |
| D58 | How the calculators are drawn | `calculator.md` §6 | L38 | **Taken 2026-12-25:** Our own drawing, no TI logo |
| D59 | What counts as a shortcut | `calculator.md` §2 | L38 | **Taken 2026-12-25:** A worksheet, menu or memory key; both calculators shown |
| D60 | Which calculator a new reader sees first | `calculator.md` §6 | L38 | **Taken 2026-12-25:** BA II Plus for Exam FM, TI-30XS otherwise |
| D61 | Convert the CAS's Exams S, ST, LC and 3L into MAS-I's bank | `question-sources.md` §4 | C22 | ✅ settled 2026-12-26 by the maintainer: **yes**, Spring 2017 Exam S as the pilot |
| D62 | Convert Exam PA's written tasks | `question-sources.md` §4 | C22 | ✅ settled 2026-12-26 by the maintainer: **yes**, after D61's pilot |
| D63 | Convert the retired SOA Exam C and STAM sample sets | `question-sources.md` §4 | C22 | ✅ settled 2026-12-26 by the maintainer: **no**, skipped |
| D64 | Whether the **cover look** goes further than Workflows and Today | `style-guide.md` §14.7 | X20 steps 4–5 | ✅ settled 2026-12-29 by the maintainer, before the two weeks were up: **the look through the whole app**, reading text kept black on paper, filled cards allowed everywhere |
| D66 | The DISC pages that write a rule or an idea as algebra: replace the formula with words, a list or a table? | content plan §6 | C21 | Replace it, unless a served question computes it |
| D67 | Extend the *What it is for* card past Exam P's 12 pages? | content plan §6 | C21 | P only |
| D65 | Add a fourth examining body, and when: after the three bodies' exams are ready, or pages in development sooner? And ask the US Joint Board, India and South Africa for permission now? | `actuarial-bodies.md` | C25 | Not started. The three bodies' exams come first |
| D31 | Re-run `check-answerable --ids` after a page edit closes an item? | content plan §6 | C20 | ✅ settled 2026-10-30 by the maintainer: **no**; `resolve` proves the item closed in code. A question is re-run only when its own text changes |

### 6.2 Settled: don't re-open without a new reason

- **Nothing is invented.** Figures, ratios, links, chapters and prices are transcribed with
  their source, never constructed. This holds across the vault, the Store, Tools, Cowork
  and the pass rates.
- **The app calls no model and holds no key.** The in-browser API-key deploy in Workflows
  was removed as a security risk. *Run in Claude* goes through the connector instead.
- **Comprehension checks no longer gate collection.** A card is collected at Level 1
  (2026-09-25).
- **The Exam Readiness Score is the one readiness number.** Keystone concepts were removed
  (2026-10-02).
- **The Fading Concepts card was removed.** The heatmap keeps its engine.
- **The onboarding tour is parked**, pending a simpler rebuild.
- **The Research tab stays parked.** Stop re-litigating it at every review (the 2026-08-31
  assessment). See R1 for what would bring it back.
- **Referrals are parked** until the economy metrics are read.
- **Quiz Battle saves nothing.** Matchmaking pairs on the exam alone.
- **The Store sells nothing.** The Gem Shop is the only place gems are spent.
- **An exam's status changes only through `publication_readiness.py --check`.**
- **CAS D6 was settled the open-source way** (2026-10-11).
- **Actuaria Online was removed** (2026-11-11), from the app and the database.
- **The Actuarial Agent's Phase A ships as the MCP connector, outside the app.**
- **D19: the Validate Sweep runs by hand, not on a schedule** (2026-10-17). Restoring the
  workflow's `schedule:` trigger is the way back, once the API cost is worth it.

---

## 7. Success metrics

| Category | Metric | Status |
|---|---|---|
| Activation | % of new users finishing a first quiz on day 0 | Instrumented (`lib/funnel.ts`) |
| Retention | D1 / D7 / D30 return | Instrumented (`day2_return` + GA4) |
| Engagement | Median streak; daily-goal completion | Instrumented |
| Learning | Per-concept retention: correct on revisit after the decay window | Instrumented (`concept_retention`, L1) |
| Re-engagement | Daily email → session conversion | Instrumented (`reminder_opened` → `reminder_session`, L1); needs G1 live |
| Calibration | The gap between confidence and accuracy | ⬜ L2 |
| **Outcome** | Pass rate of readers who sat; forecast (L11) against result | 🟡 L18's question is built (2026-12-13) and answers collect in `exam_outcomes`; nothing reads them yet. The goal itself; every other row is a proxy for it |
| Economy | Gems earned vs spent; stickers unlocked | 🟡 `sticker_unlocked`, and every payment a row of `gem_awards` (`gem-economy.md`) |
| Social | League retention by final rank | ⬜ needs a rollover query |
| Content trust | % of files verified (48.6%); open critical findings (2); stale files (21) | Measured (`Validation Status.md`) |
| Publication | Exams ready (7 of 43); gates passed per beta exam | Measured (`publication_readiness.py`) |
| Reliability | Crash-free sessions; CI green on `main` | 🟡 the `exception` events exist; CI green on `main` since 2026-11-01, not yet required (D14) |
| Performance | First paint gzip (371 kB on 2026-12-10, budget 900 kB); LCP / INP | 🟡 the budget is in CI; LCP / INP unmeasured (a throttled lab run on 2026-12-10: `/` ready in 0.76 s from 1.39, Today 0.96 s from 1.48) |
| Monetization | Trial → paid; Pro retention | Stripe data |

---

## 8. Plan index

Every planning document in the repo, what it is for, and how healthy it is. A doc marked
**needs refresh** says something about status that the code no longer bears out; its row in
§4 gives the true status.

| Document | Role | Covers | State | Last touched |
|---|---|---|---|---|
| `docs/roadmap.md` | **This file**: governance, priorities, status | Everything | Active | 2026-11-01 |
| `docs/actuarial-bodies.md` | Database: every actuarial body in the world and its exams, and which could be covered next | C25 (§3.4) | Read 2027-01-02. Waits on D65 | 2027-01-02 |
| `docs/workflows-redesign.md` | Build plan: Workflows as a list of steps, links made from the input, the Formula tool | A13, A14 | Built, every phase. Formula and picking a number held | 2026-12-28 |
| `docs/workflows-data-first.md` | Review: creating a workflow and connecting data, 100 changes and the ten to do first | A21 | Seven of the ten to do first built, and item 51 of an eighth; the rest proposed | 2026-12-30 |
| `docs/design-review.md` | Review: the whole app against the Laws of UX, and a redesign proposal (mock-ups in `design-review-mockups.html`) | X11 (§3.4) | Active. Phase 0 built | 2026-11-15 |
| `docs/redesign-spec.md` | Build spec for the redesign: visual rules, decisions, each designed screen mapped to its code, phases A–I (screens on a linked design canvas) | X11 (§3.4) | Active. Every place designed on a phone; every phase, A to I, built (F, the navigation, last, 2026-11-24); see the spec | 2026-11-23 |
| `docs/redesign-consistency-review.md` | Backlog: where the app still disagrees with the redesign's rules, screen by screen | X11 (§3.4) | Active. §1 (the info popups) done | 2026-11-24 |
| `docs/resource-page-v2.md` | Subplan: resource page redesign (the Reference Card) | C-RP2 (§3.4) | Active. Phase 1 built | 2026-11-11 |
| `docs/learning-review.md` | Review: Study Mode against the research on exam preparation | L11–L18 (§3.4) | Proposed | 2026-11-01 |
| `docs/question-formats.md` | Review and plan: the question formats the SOA and CAS set, against what the app serves | L37 (§3.4) | Active, Phases 0–3 built | 2026-12-13 |
| `docs/content-plan.md` | **Subplan: all vault content**: the gates, every exam's standing, the workstreams, the phases, the content decisions, the campaign records | C1–C18, V3–V11 | Active. Phase Q (every question verified) closed 2026-10-25; Phase 2 next | 2026-10-25 |
| `docs/verification-plan.md` | Method: fact-check packets, tooling, sizing | V5 | Reference. Its waves and decisions moved to the content plan | 2026-10-18 |
| `CONCEPT_GAPS_PLAN.md` | Record of phases A–D, and the generated gap worklist | C11 | Record; its open items are in the content plan §3.3 | 2026-10-18 |
| `docs/cas-publication-plan.md` | — | — | 🗑 **Folded into `content-plan.md`** 2026-10-18 | — |
| `docs/actuarial-tools.md` | Subplan: Tools | A2 | Active. **Needs refresh** (A6) | 2026-10-10 |
| `docs/cowork-source-inventory.md` | Queue: Cowork sources | A3 | Active. **§4 counts are stale** | 2026-09-20 |
| `docs/cowork-agent-tools.md` | Proposal: the tools a Cowork agent needs | A7 (§3.4) | Proposed | 2026-10-30 |
| `docs/ins-actbench.md` | Proposal: evaluating the connector, tools and skill (INS-ActBench) | A8 (§3.4) | Proposed | 2026-10-30 |
| `docs/assumptions-bank.md` | Subplan: the Assumptions Bank, published figures and facts as data for the tools, Cowork and the connector | A9 | Active. Phases 0–2 built | 2026-12-27 |
| `docs/tool-template-v2.md` | Build spec: the tool page's second template (navigation, connection, published figures in place) | A10 (§3.4) | Built; §8 records the build; mock-ups in `tool-template-v2-mockups.html` | 2026-11-09 |
| `docs/tools-ux-review.md` | Review: every tool page, the catalogue and the Assumptions Bank on a phone, with redesign rounds | A12 (§3.4) | Proposed; nothing changed yet | 2026-11-09 |
| `docs/tool-template-v3.md` | Build spec: the Ledger template (one-line rows, solve for any unknown, provenance by exception, chains) | A12 (§3.4) | Built on every page; round 0, solve-for on the finance tools and the chains done; §8 lists what's left | 2026-11-09 |
| `docs/tool-template-v4.md` | The simplified tool page: answer, picture, one-line inputs, Use in rows, the rest in the More sheet | A12 (§3.4) | Page built, Trend Fit reads points a year from its periods; tables as phone rows are left (§4) | 2026-12-19 |
| `docs/osfi-pc-data.md` | Proposal: OSFI's insurer filings (open-data API + Beyond 20/20 archive) across Tools, the connector and Cowork | A11 (§3.4) | Proposed; Phase 0 started | 2026-11-09 |
| `docs/osfi-tools-design.md` | Three designs for Insurer Return and MCT Ratio, and what was built | A11 (§3.4) | Design C step 1 built | 2026-11-09 |
| `docs/actuaria-online.md` | — | — | 🗑 **Deleted** 2026-11-11, with Actuaria | — |
| `docs/quiz-battle-redesign.md` | Plan and build spec: Quiz Battle as a card game, the pairs draft, stats and tiers | X10 (§3.4), D36 | Active: phases 1–2 built, phase 3 open | 2026-11-09 |
| `docs/tutor.md` | Plan and build spec: the Tutor | L8 | Phase 1 built; Preview | 2026-10-18 |
| `docs/calculator.md` | calculator keys beside worked examples, and the simulator (mock-up in `calculator-mockup.html`) | L38 (§3.4), D56–D60 | Phases 1 and 2 built | 2026-12-25 |
| `docs/sprints.md` | Build spec: sprints | L15 | Step 1 built (P, FM) | 2026-12-25 |
| `docs/quiz-history.md` | Build spec: quiz history | L35 | Built, Pro | 2026-12-09 |
| `docs/classes.md` | Plan and build spec: classes, taught by Ami | L31 | Built, Pro, v2 (§11) too; Ami answering the room planned | 2026-12-01 |
| `docs/community.md` | Build spec: the Community tab | X9 | Built; Preview | 2026-10-19 |
| `docs/community-makeover.md` | Plan: pictures, People and live profiles | X18 | Phase 1 built | 2026-12-15 |
| `docs/community-content-policy.md` | Draft: the community guidelines and how they are kept | X18 | Draft | 2026-12-15 |
| `docs/community-strategy.md` | Review: leagues, live classes and Community together | X14, D38–D41 | Active: Coming soon built | 2026-11-30 |
| `docs/visual-noise-review.md` | Backlog: UI copy | X8 | Active. Its line references are stale | 2026-10-05 |
| `docs/syllabus-pipeline-review.md` | Record: the pipeline's design review | C12 | Record; its open packages are in the content plan §3.4 | 2026-10-18 |
| `docs/actuarial-agent-product-plan.md` | Plan: an in-app agent | A5 | 🅿️ Phase A shipped as the connector; the rest waits on D2 | 2026-10-09 |
| `docs/research-corpus-plan.md` | Plan: the Research corpus | R1 | 🅿️ its checklist hasn't been maintained | 2026-10-05 |
| `docs/research-ai-disabled.md` | Re-enable checklist | R1 | 🅿️ Needs to mention `RESEARCH_TAB_ENABLED` | 2026-06-14 |
| `docs/comprehension-check-backlog.md` | Backlog | R2 | 🅿️ parked | 2026-10-05 |
| `docs/assessment-2026-08-31.md` | A one-off audit | — | **Historical.** Its recommendations are folded in here | 2026-10-05 |
| `docs/analytics-audit-2026-10-19.md` | A one-off audit: GA4 | G3, G8, G9, L10 | Snapshot; its actions are those rows | 2026-10-19 |
| `docs/validation-agent-first-run.md` | A first-run record | — | Historical; every item closed | — |
| `docs/pcpa-project.md`, `quiz-battle.md`, `concept-craft.md`, `store.md`, `workflows.md`, `cowork.md`, `ai-connector.md`, `listen-recordings.md`, `simulated-learner.md`, `daily-plan-email.md`, `daily-podcast.md`, `leagues.md`, `seo.md`, `analytics-and-monitoring.md` | Feature design docs. Each has a short "next", "not yet" or "deferrals" list | X, A and G rows | Reference | various |
| All other `docs/*.md` | How a module works | — | Reference; no open items | various |

---

## 9. Principles

These hold for every item in §4. When two items tie on §0.3, the one that serves these
principles better wins.

**Engineering:**
- **Foundations before features.** A red gate, a stalled pipeline or a bloated entry chunk
  comes before a new surface.
- **Small, pure, tested modules.** Logic goes in `lib/`; React stays thin. Split a big file
  as you touch it.
- **Flag every risky launch.** Annotate the flag `: boolean`, so both branches still
  compile. Never "clean up" parked code as if it were dead.
- **Measure what matters.** No engagement or learning feature ships without the event
  that judges it.
- **Operate what you build.** A system with a badge on screen (Fact Check, the email, the
  recordings) has to be running before it is extended.

**Learning science** (the lens for Study Mode; the reasoning is in the 2026-07-24 revision
of this file, in git history):
1. **Retrieval beats re-reading.** Never pay the same XP for a passive surface.
2. **Spacing and desirable difficulty.** Decay forces revisits, and XP favours hard and
   decaying concepts. Interleaving (L5) is the open gap.
3. **Calibration.** Knowing what you know matters as much as knowing it (L2).
4. **Errors are the most valuable learning events.** A miss deserves elaborative feedback
   and a re-test after a delay (L3).
5. **Scaffold novices.** A first contact with a concept should be the concept page (the
   pre-quiz concept list), not a cold retrieval attempt.
6. **Self-determination, not coercion.** Rewards are informational and claimed by the
   learner; streak mechanics are forgiving; leagues are opt-in and reset weekly. Don't
   raise rewards to fix an engagement dip; fix the learning value instead.
7. **Implementation intentions.** A reminder fires at the time the learner chose, and
   reads as an invitation.
8. **Prepare for the paper, not the bank.** The exam is unseen questions, on a clock, in
   its own format, against a pass mark. Evidence from a remembered question counts for less
   than a new one; a readiness number has to predict a result; and the app should know how
   its readers did (`learning-review.md`, L11–L18).

**Content:** nothing is invented; the vault is never 100% AI-written without human review;
a fact is verified only against a citable source (`verification.md`, P1).

---

## 10. Risks

| Risk | Signal | Mitigation |
|---|---|---|
| **The gate is decorative.** CI has been red for 8 weeks and PRs merge over it | CI on `main` | E1 + E2 now. Treat a red `main` as a stop-the-line event. |
| **Trust surfaces with nothing behind them** (Fact Check, the email, Listen) | the §2 "built, not operating" list | Operate before extending. Lane 2 of Now. |
| **The bundle grows with the content** | entry chunk gzip | E3 done: the bank is lazy and `npm run size` fails CI over 900 kB. The lazy chunks (questions 2.9 MB, wiki 4.2 MB gzip) still grow with every page. |
| **Breadth outruns depth.** About 128 PRs since August, mostly new surfaces, while Phase 2 learning items didn't move | §4.2 rows unchanged at a review | §0.3 rule 4: new surfaces wait until their lane's rules 1–3 are clear. |
| **AI-written content without review** (Craft labels, concept-gap pages) | unverified counts | X2, V8. The README's promise of human review. |
| **Gamification drifting from learning** | quest-vs-plan ratio; per-concept retention | L1 first; keep rewards claim-based. |
| **Products gated to one account** | D1 open | Decide D1. A cohort feature can't be tested by one person. |
| **Dependency vulnerabilities** | `npm audit` | E4 + Dependabot. |
| **Copied logic drifting apart** (leagues SQL, email edge function) | none today | E6 golden vectors. |
| **God components spreading** | line counts | E5; split as you touch. |

---

## Appendix A: Re-measuring §2

Run these at every review. They are read-only, apart from `npm run build`, which writes to
`quiz/dist/`.

```bash
# Engineering
cd quiz && npm ci && npm test && npm run lint && npm run build   # build prints chunk sizes
npm audit --omit=dev
find src -name '*.tsx' -not -name '*.test.tsx' | xargs wc -l | sort -n | tail -15
grep -rl 'prefers-reduced-motion' src | wc -l
ls e2e/*.spec.ts | wc -l
# CI on main: GitHub → Actions → CI, branch main (or the GitHub MCP tool actions_list)

# Content and Fact Check (from the repo root)
python3 scripts/publication_readiness.py              # CAS gates; --body SOA, --exam <id> for detail
python3 scripts/verify_check.py                       # 0 errors expected
python3 scripts/generate_validation_status.py --check # exit 1 = Validation Status.md is stale
python3 scripts/generate_coverage_report.py --check   # exit 1 = the coverage report is stale
python3 scripts/find_concept_gaps.py                  # --check exits 1 while a pinned gap is open
for d in questions/*/; do echo "$d $(find "$d" -name '*.md' | wc -l)"; done
ls Concepts/*.md | wc -l; python3 -c "import sys; sys.path.insert(0, 'scripts'); import resource_folders as rf; print(len(rf.resource_pages('.')))"  # resource pages, every folder
```

## Appendix B: Revision history

- **2027-01-02, Jobs' rows redrawn (X20).** The maintainer's request: larger logos, tags as soft
  capsules, and the tabs a segmented control, which Community shares. `docs/jobs.md`, *The cover look*.
- **2027-01-02, the concept pages measured against Exams P, FM and 5 (C21, C11, C23, D66, D67).** The
  maintainer's request. Every page but two is in the shape, and 670 of 1,954 differ from the standard those
  exams have now. Each exam's pages are tidied before they are fact checked. Content plan §2.0 and §3.3c.
- **2027-01-02, Jobs reads Workday in turns.** The maintainer's request: over a hundred of the 126
  employers on Workday went unread every day behind a green run. A fifth are read each day, and a run
  that can't read most sources of one kind now fails. `docs/jobs.md`, *The daily list*.
- **2027-01-02, Community drawn as Jobs is (X9, X20).** The maintainer's request: the globe behind
  the whole screen, the list beside it or in a sheet with three stops, filled cards, an icon for each
  detail, a city's photo over the globe, and Online on its own. `docs/community.md`, *The look*.
- **2027-01-02, the study plan as a calendar to use.** The maintainer's request: press a day of the
  drawn plan for its concepts and a concept to read it, and open the plan again from Your plan
  (**Plan calendar**). `study-plan-generation.md`, "The plan calendar".
- **2027-01-02, the cover holds still on a wide screen (X20).** The maintainer's request: between two
  pages that open on a cover, the card stays put and takes the next one's size and picture, as a
  phone's does, and every place's card starts at the same height. Style guide §14.7.
- **2027-01-02, an added exam's cover flows on through (X20).** The maintainer's request: the art no
  longer folds onto the header. Its bands carry on the way they came in, and the page is already in
  place underneath. Style guide §14.6.
- **2027-01-02, the quote guard (Phase R, step 2).** `publication_readiness.py --hold` fails a PR
  that takes a passage off a page when a ready exam's answerability record quotes it, lists the
  passages by page, and prints the commands that find them again. It holds P, FM and MAS-I. Exam 5 is next.
- **2027-01-02, the MAS-II formula sheet complete (Phase R).** The sheet compared with every assigned
  reading: 40-odd formulas added to the pages (ARMA(1, 1), the general MA, random slopes, the fixed
  effects' *t* and *F*, a geometric count with a beta prior, BART), and conditions printed in their
  boxes. Nine sections that belong to other exams are off it, and on paper no formula breaks inside a
  bracket. Its stale pages were fact checked by agents that didn't write them, and so were the
  MAS-I pages given a missing condition. Exams 5, 6C and 6U next, for the same check.
- **2027-01-02, MAS-I ready again (Phase R).** `publication_readiness.py --check MAS-I`: 8 / 8. G7:
  its last six questions fact checked, no findings. G8: 17 questions run through `check-answerable`
  ($0.74), and 21 requirements quoted again from the pages as they read now, with no page edited.
  MAS-I is in `READY_EXAMS` and `exam_catalog.json`. The quote guard (step 2) is next, then Exam 5.
- **2027-01-02, an orchestra behind the exam themes (X20).** The maintainer's request: recorded
  strings, a double bass and a horn swell once under each tune, on a major ninth or six-nine chord, crest as its
  last note dies away and ring on in a measured concert hall. The tunes are slower and played rubato.
  `sound-design.md`, "The exam themes".
- **2027-01-01, the exam themes made simple (X20).** The maintainer's request: two to six strikes
  on one wooden bar, where each had been up to four instruments. A series shares one tune, a note higher
  for each exam. The same day, a hall of their own that follows the tune; on 2027-01-02, played on a kalimba, the
  maintainer's choice of nine, with a lighter ending that a phone's speaker can play. `sound-design.md`, "The exam themes".
- **2027-01-01, an arrival for each cover design (X20).** The maintainer asked whether the designs
  had animations to match. They had one between them, the bands rising. Now each arrives in the
  way it is shaped, in six moves: rise, sweep, grow, spin, open and drop. It plays where the one
  move did, on an added exam's screen. Style guide §14.1.
- **2027-01-01, twenty cover designs, and one for every exam (X20).** The maintainer's request: a
  review of the exams' covers and ten more designs. The review found 38 pairs of exams of a near colour
  wearing the same design (Exam P and Exam FM among them), a dot of ground at the centre of three
  designs, and three whose subject fell outside the slice a short cover shows. Ten designs added;
  `bell`, `fan` and `dunes` redrawn; every exam's design chosen so that none within 52° of hue
  share one. Style guide §14.1 and §14.6.
- **2027-01-02, the cover's study plan button opens its offer (X20).** The maintainer's request:
  without Pro, **Generate study plan** opens a popup over the cover with the reader's own plan
  drawing itself as a heatmap, what it does and **Get Pro**, where it couldn't be pressed. Style guide §14.6.
- **2027-01-01, an added exam's cover holds and offers a study plan (X20).** The maintainer's
  request: **Generate study plan** (shown but not pressable without Pro) and **Stay here**. Pro's
  two plan questions moved after it. Style guide §14.6.
- **2027-01-01, covers follow the theme (X20).** The maintainer's request: in light mode a cover is
  soft bands on white with black text, on every screen size. Dark is unchanged. Style guide §14.1.
- **2026-12-30, a theme for each exam (X20).** The maintainer's request: an added exam plays a short
  tune of its own with its cover, 55 in all. `sound-design.md`, "The exam themes".
- **2026-12-30, the covers on a wide screen (X20).** The maintainer's request: Today, Practice,
  Quiz, Study Guides, an exam's page, Resources, Apply, the Store and Tools open on their cover on
  a desktop too, as a card in the page's column. Style guide §14.7.
- **2026-12-29, the credential path takes the cover look (X20).** The maintainer's request: a
  designation's page is the grey ground, with a filled card for each stage. Style guide §13.7.
- **2026-12-29, an added exam opens with its cover (X20).** The maintainer's request: the exam's
  art fills the screen, then folds into Today's cover. Style guide §14.6.
- **2026-12-29, the cover look taken app-wide (X20 steps 4 and 5, D64).** The maintainer's
  answer, the day Today's cover was built: grey ground and filled cards on every screen, paper
  for what is read, a cover on Practice, Learn and Apply, icon tiles. Style guide §13.1, §14.7.
- **2026-12-29, Today's cover built (X20, step 3).** As the maintainer's mock: the cover, glass
  controls, filled cards, icon tiles and the week's own card, with `TODAY_COVER_ENABLED` on.
  Style guide §14.6.
- **2026-12-29, Today's cover added to the cover look (X20, step 3).** The maintainer chose to
  redraw Today with a short cover in the exam's colour, which the narrowed plan had left out. It
  is to be built behind a flag and switched on with D64. Style guide §14.6.
- **2026-12-29, the cover look narrowed to a trial on Workflows (X20, D64).** The plan to take the
  look to every place was replaced the same day: Workflows' starting page gets all of it, the maintainer uses it for
  two weeks, and D64 decides whether Practice, Learn, the Store and You take a lighter version
  (colour and icons on the outlined cards), the full look, or nothing. Today and the session
  take none. Style guide §14 and §14.5.
- **2026-12-29, the cover look's pieces (X20, step 1).** The maintainer chose the look of the
  Workflows starting page for the rest of the app. The cover and its ten designs, the family
  colour, the icon tile and the filled card are built as shared pieces and shown at
  `/design/base`. No screen uses them yet. Style guide §14.
- **2026-12-28, the title bar, the type ramp, corners and hairlines (X19, steps 2 to 4).** Today
  and Practice bring back a slim bar naming the page on a scroll up, as Learn's pages do. Eight
  type sizes have names and the large four their own tracking. Cards, tiles and grouped lists
  draw smooth corners where the browser can, and the line between rows is one device pixel
  (style guide §13.15, §13.16).
- **2026-12-28, material bars (X19, step 1).** The place bar and the held foot, on a page and in a
  popup, blur what scrolls under them. A browser that can't blur, and a reader who has asked for
  less transparency, get the solid bar as before (style guide §13.14).
- **2026-12-27, the Assumptions Bank over MCP (A9, Phase 2).** The connector finds a published
  figure (`search_assumptions`, `get_assumption`) and `run_tool` takes it by reference, with its
  source in the run and in the link to it. The `data.assumption` tool is left out
  (`docs/assumptions-bank.md` §5.3).
- **2026-12-26, Exam FM ready again (Phase R, step 3).** `publication_readiness.py --check FM-2`:
  8 / 8. G4 was the last gate, on *Call Premium*: the maintainer accepted glossary sources for its
  definition, since no SOA document or syllabus text found defines the term, so the page is
  verified at medium. FM is in `READY_EXAMS` and `exam_catalog.json`. D55 decided again: Phase R
  goes next, now that Phase B is done.

- **2026-12-22, the beta bar (C23).** The maintainer set what an exam needs to leave development:
  its concepts covered, three questions a concept, its page and bank fact checked, no open critical
  finding, and the app set up for it. `publication_readiness.py --beta` measures it and CI fails a
  promotion that doesn't pass; the exams already in beta keep their status. Content plan Phase B
  orders 40 exams by it. GI-101's three catch-all links fixed as its first test. D53 to D55 settled.

- **2026-12-19, Exam P ready again (Phase R).** `publication_readiness.py --check P-1`: 8 / 8.
  G4: all 72 concept pages re-checked in full by six agents, their findings fixed in the pages and
  re-checked by different agents. G8: the 139 requirements whose quotes the rewrites had moved
  quoted again from the pages as they read now (two on another page the question tags), and
  p-001 to p-003 checked. G6: Discrete Mathematics got its first two questions, `p-an-013` and
  `p-an-014`, fact checked by a different agent. P is in `READY_EXAMS` and `exam_catalog.json`.

- **2026-12-09, quiz history (L35).** Asked for, designed on a canvas and built the same day, Pro:
  the list of finished quizzes and each one's results screen read back. One migration adds what the
  results screen needed and the tables didn't keep (the question order, the kind, the paper, the
  points, the quiz a level change came from).

- **2026-11-30, Leagues Coming soon, and classes (X14).** The maintainer set leagues to
  *Coming soon* and named classes as what a league will be joined for. Built the Coming soon
  screen; reviewed the community strategy in `docs/community-strategy.md`; added D38 to D41.

- **2026-11-29, Projects back on Apply (X12 revised).** The maintainer moved Projects back from
  Practice to Apply, where it is drawn for every exam: a Coming soon card with a preview of the
  projects being built (X13) for an exam with none yet. Practice opens on Quiz and Flashcards.

- **2026-11-29, Workflows as the work product (A14, A15, X12).** The maintainer's direction:
  Study Mode builds the audience and Workflows is the product to build a business on. Proposed
  in §3.4: the direction and its build order (A14), Workflows shown to every reader as *In
  Development* with a sign-up for updates (A15), and Practice and Apply regrouped (X12:
  Projects moves to Practice; Apply holds Workflows, Tools and Data Sources). D1, D2 and D13
  carry what was decided. Nothing is built.

- **2026-11-28, eight learner ideas (L22–L29).** From a brainstorm with the maintainer: how
  often a concept is tested, the examiners' words on the concept page, why a question was
  missed, step-by-step solutions, a command-word trainer, a formula sheet, a syllabus change
  notice and Anki export. Proposed in §3.4, L22 first.

- **2026-11-24, PA and ATPA to beta (C9).** Taken ahead of Phase 2 at the maintainer's choice,
  with the banks' fact check and answerability check left for later: G7 and G8 now fail on both.

- **2026-11-08, the Quiz Battle redesign (X10).** A card-game redesign of Quiz Battle, agreed on
  a canvas with the maintainer: `docs/quiz-battle-redesign.md`. It is proposed in §3.4, with
  decision D36 (saving a battle record) opened in §6.1.

- **2026-11-03, the Dashboard's Analytics section (L2, L19).** The Accuracy card says how much its
  numbers rest on and leads a new Analytics section with where marks are lost, pacing against the
  sitting, and first try vs retry. The section is Pro. Its other ideas are L19 in §3.4.

- **2026-11-02, the daily podcast (G10).** Today's Study Plan as an episode for Pro readers, read
  from the concept pages by Kokoro-82M, recorded nightly into a public bucket, played from the
  plan card and the daily email. Decision D35 opened (ElevenLabs, an RSS feed). `npm run build`
  now gives Vite a 4 GB heap: the build was already at Node's ~2 GB default.

- **2026-11-01, CI green, L9 done, and the learning review.** CI passes on `main` again (the
  runs after #1733 and #1734); E1 is done but for D14. L9 (written parts count for their
  self-grade) was found already built and marked so. `docs/learning-review.md` reviews Study
  Mode against the research on exam preparation and proposes L11–L18 (§3.4), D32–D34 (§6.1),
  an Outcome metric (§7) and principle 8 (§9).

- **2026-10-30, Cowork's corpus from the vault (A3).** Every practice resource page is listed in
  Cowork under its publisher, derived at build time; 28 new entities; 23 of the 24 samples
  replaced with real pages. New resource pages go in the folder their type names (`Papers/`,
  `Reports/`, `Standards/`, `Regulation/`, `Data/`, `Benchmarks/`, `Books/`), and every
  `Resources/` folder is bundled.

- **2026-10-30, the e2e job green again (E1).** Actions run again; `main`'s e2e job had been red
  (10 failures). Exam P's tour marker restored on the chunked Study Guides list, and nine tests
  brought up to the content and UI they test. D14 (required checks) is the maintainer's next step.

- **2026-10-30, cheaper G8.** A review of the readiness workflow found most of Phase 2's remaining
  cost in closing G8's items, not in the checks. Settled: D30 (the exam's own syllabus pages are in
  reach) and D31 (no re-run after a resolve), plus two campaign rules (content plan §1.2, 11 and
  12): sort a bank's items before anyone writes, and edit each page once for every bank that
  reaches it, up the prerequisite chain. `check-answerable` sends the pages first, takes its
  second look on Sonnet, runs the locator on Haiku and no longer lists a solution's own plan as a
  requirement: on 20 Exam P questions, $1.18 and 11 gaps where the old code took $3.35 and found 20.
  Phase 2's step 10 (P, FM, MAS-I, the DISCs, Exam 7) is placed first.

- **2026-10-31, Exam 9 ready (Phase 2 step 2, C2 done).** G4/G5 restated or verified on open texts
  (D22); its 248 G8 items sorted (83 closed), D10 applied to Exam 7's 2012–2015 ERM questions (30
  `off_syllabus`, read off CAS's syllabi of those years), the rest written onto 21 pages (three new)
  and fact checked by different agents. `--check 9` 8 / 8; every ready exam still 8 / 8.

- **2026-10-31, MAS-II ready (Phase 2 step 1, C4 done).** D24 applied to Fall 2018 (17 McElreath
  questions `off_syllabus`, 124 served); its G8 items sorted, then written onto 19 pages from open
  texts by four writers and fact checked by six different checkers; *Correlogram* and *Backward
  Shift Operator* restated off Cowpertwait (G4). `--check MAS-II` 8 / 8. The answerability panel
  now counts a prerequisite exam's pages, as the gate does.

- **2026-10-31, Exam 7 ready again (Phase 2 step 10, done).** Its last 83 questions checked ($9.56)
  and its 87 G8 items closed (content plan §2): passages written onto 13 pages, each fact checked by a
  different agent; D10 re-applied (2017 Q15 off-syllabus) and the Patrik facts the served questions
  use taught from Patrik, labelled (the maintainer's calls). `--check 7` 8 / 8; all seven exams
  moved back on 25 Oct are ready again.

- **2026-10-31, DISC-RM ready again (Phase 2 step 10).** Its last 84 questions checked ($4.59) and
  its 23 G8 items closed (content plan §2); `--check DISC-RM` 8 / 8, in `READY_EXAMS` and
  `exam_catalog.json` again.

- **2026-10-31, DISC-IA ready again (Phase 2 step 10).** Its last 159 questions checked ($5.18) and
  its 23 G8 items closed (content plan §2); `--check DISC-IA` 8 / 8, in `READY_EXAMS` and
  `exam_catalog.json` again.

- **2026-10-31, DISC-DA ready again (Phase 2 step 10).** Its last 11 questions checked ($0.50) and
  its 17 G8 items closed (content plan §2); `--check DISC-DA` 8 / 8, in `READY_EXAMS` and
  `exam_catalog.json` again.

- **2026-10-31, Exam MAS-I ready again (Phase 2 step 10).** `publication_readiness.py --check MAS-I`:
  8 / 8, its 92 G8 items closed (content plan §2). MAS-I is in `READY_EXAMS` and `exam_catalog.json`
  again; `--hold` holds it (3 ready exams, 0 errors, PCPA's G6 warning).

- **2026-10-30, Exam FM ready again (Phase 2 step 10).** `publication_readiness.py --check FM-2`: 8 / 8.
  G8's 300 open items sorted before any writing (rule 11), then closed: 80 by passages the locator
  missed (most on FM's own syllabus pages, D30), 15 by retagging 14 questions with *Deferred
  Annuity*, *Increasing Annuity* or *Geometric Increasing Perpetuity* (re-passed against the same SOA
  files; a fifteenth retag was dropped when its solution turned out not to use the page), 70 by
  passages written onto 13 concept pages from Finan's *A Basic Course in the Theory of Interest* and
  fact checked by different agents (verified medium where a form rests on Finan's algebra rather
  than his print), and 135 `not-required`. FM is in `READY_EXAMS` and `exam_catalog.json` again;
  `--hold` holds it.

- **2026-10-30, Exam P ready again (Phase 2 step 10).** `publication_readiness.py --check P-1`: 8 / 8.
  G8's 683 open items closed: 254 by passages the locator missed (most on the exam's own syllabus
  pages, D30), 19 by retagging 15 questions (re-passed against the same SOA files), 220 by passages
  written onto 43 concept pages from open texts (Grinstead & Snell, Pishro-Nik, Siegrist, the SOA's
  *Risk and Insurance* note, OpenStax) and fact checked by different agents, and 190 `not-required`
  under one ruling (rule 11). Two passages that held a question's answer were cut (rule 10). P is in
  `READY_EXAMS` and `exam_catalog.json` again; `--hold` holds it.

- **2026-10-30, Pro proposal (P1).** `docs/pro-proposal.md` added and listed in §3.4 *Proposed*. Nothing ranked, no price or access changed; decisions D-P1–D-P8 open.

- **2026-10-25, answerability becomes G8.** The maintainer overturned D29's default (report, don't
  gate): answerability is now the eighth publication gate. G8 doesn't gate on the check's noisy
  score. It gates on what was done about each item, re-read in code: a quote on a page in reach,
  or a `not-required` note. `scripts/answerability_lib.py` holds the gate and the `resolve` /
  `not-required` / `status` commands, `check-answerable` writes the committed record, and a
  prerequisite exam's pages (the exam page's own callout) count as in reach. MAS-II's record was
  rebuilt from its report: 74 of 141 answerable under G8 (62 by the report; 26 of its
  "elsewhere" items are on MAS-I pages). Every exam's gate count moved to /8. The ready exams
  fail G8 until their banks are run. Phase 2 gained the runs (step 0) and those exams' items
  (step 10). C20 moved from *Proposed* to §4.3.

- **2026-10-25, the ready exams back to beta.** At the maintainer's request, P, FM, MAS-I, DISC-DA,
  DISC-RM, DISC-IA and Exam 7 are `beta` again (`examStatus.ts`, `exam_catalog.json`): their banks
  have no G8 record. No exam is `ready`, so `--hold` holds none (it errors only for a ready exam)
  until the first is promoted again. Each carries the Beta tag in the app until then.

- **2026-10-25, answerability in the content plan.** C20's check is written into the content
  plan: §1 (what the gates don't measure), rule 10 (a gap is closed from the reading, never
  with the question's numbers), §2.2 (MAS-II's figures), §3.9 (the backlog, led by Fall 2018's
  McElreath questions under D24) and Phase 2's method. D29 opened.

- **2026-10-25, the first simulated-learner run, and answerability.** X5 ✅: MAS-II, where the
  control learner (no pages) outscored the studied one, 90% to 86%. C20 proposed: the
  answerability check that replaces it as the content-gap instrument, first run on MAS-II.

- **2026-10-25, every beta exam to ready.** The maintainer made content plan Phase 2 lane 3's
  first priority. Phase Q's claim was re-checked file by file and holds. The content plan was
  re-measured: 7 ready, 10 beta, 67 in development; 76.9% of files verified. MAS-I is 6 / 7,
  because the CIA commit made ISLR and Dobson stale. C2–C6 moved to Now in Phase 2's new order.
  D27 was added (D22's open-text method for every beta exam; default yes), and D28 re-asked D20,
  which now holds Exam 6C's six study-kit readings as well as Exam 8's. The maintainer settled it
  the same day: they stay unverified until the kit itself is read.

- **2026-10-25, Phase Q closed.** V11 ✅: every served question file verified (3,639 of 3,639),
  291 of 293 off-syllabus. The maintainer's pending content calls made with the recommended
  options: D10 (off-syllabus where a question rests mostly on a dropped reading), the held
  questions (publisher's text kept, a marked editor's note beside the error), sample sets that
  print no points (`points: 0`), 6C's scope calls, Exam 9's open calls. V9 and E10 done. Lane 3
  returns to the content plan's phases.

- **2026-10-23, the question banks first.** V11 added and made lane 3's current focus: content
  plan Phase Q, every question file verified, ahead of the rest of Phases 2–4. 2,826 of 3,643
  served questions are verified, and the 494 the SOA prelims' conversions transcribed from page
  images go first (wave Q1). D6 settled: the off-syllabus questions are verified too, with their
  papers.

- **2026-10-19, Community.** X9 built in Preview (`docs/community.md`): a Community tab for
  one approved account — the r/actuary feed, upcoming meetings and the places actuaries
  gather, by topic. D26 opened.

- **2026-10-19, the CIA pathway.** C19: the CIA's ACIA and FCIA requirements join the
  catalogue as study guides (development), with their own credential tracks and a CIA choice
  on the Study Guides tab.

- **2026-10-18, the Tutor.** L8 proposed and built to Phase 1 in Preview (`docs/tutor.md`):
  Exam 5, one approved account, no model. It carries the first working versions of L2
  (confidence), L3 (successive relearning) and L5 (interleaving), inside its own sessions.
  Planning it found L9 (§3.4): written-only questions count as correct in quizzes.

- **2026-10-18, the Content Plan.** The content subplans are consolidated into
  `docs/content-plan.md` (the CAS publication plan folded in and removed; the verification plan
  reduced to its method), in four phases. **Phase 1, ready means ready, is done:** all 7 ready
  exams pass all 7 gates, `publication_readiness.py --hold` runs in CI, no open critical finding
  remains (V6 ✅), C8 ✅, C18 ✅, V10 🟡. The vault is **54.8% verified (3,035 of 5,542)**, with 0
  disputed files.

- **2026-10-17, the next phase.** The Now lanes, worked through:
  - **Engineering:** lint at 0 (E10); E6 golden vectors ✅; E5's `Landing.tsx` split
    (1,720 → 697); E1's new blocker found: Actions have recorded no run since 2026-10-10.
  - **Operations:** D19 settled, so the sweep runs by hand (V1 ✅); V2 and G1 still need the
    maintainer's secrets.
  - **Learning:** L1 ✅, so every Learning-lane experiment can now be measured.
  - **Content and Fact Check:** V3 ✅ and V4 ✅; C1 from 2 to 5 of 7 gates. The vault is
    **54.6% verified (3,022 of 5,533)**, up from 48.6%. 3 files are stale, down from 21.
  - New decisions D20 and D21; proposed C17, C18 and V10.
- **2026-10-17, later. The first Now items.** E3, C0 and G7 are ✅. E1 is green locally,
  awaiting CI. E4 and E10 are 🟡. Proposed V9 (§3.4): VERIFY can't move or retire a file.
- **2026-10-17. Consolidation.** This file became the one roadmap for every product line,
  absorbing:
  - the 2026-07-24 learning-app roadmap (whose phases are mapped onto tracks E, L and G);
  - the 2026-08-31 assessment (now historical);
  - the status of every subplan.

  It also added the governance rules (§0), the decision register (§6) and the plan index
  (§8). What changed since 2026-07-24:
  - **Shipped:** timed quizzes and the reveal mode (P2.2 is mostly done); the report flow
    (P2.3); VERIFY at scale (49% verified); seven exams ready; banks for 5, 6C, 7, 8, 9,
    MAS-II and the DISCs (3,341 questions); the AI connector; Actuarial Tools; Cowork and
    Workflows; Quiz Battle; Concept Craft; the Store; Actuaria phases 0–3; Projects (PCPA);
    SEO prerendering; the PDF → bank and syllabus pipelines.
  - **Retired:** P1.5 (comprehension checks) and P2.5 (the fading concepts card).
  - **Regressed:** CI red since 08-23; the entry chunk 3.2× larger; production
    vulnerabilities 6 → 15.
  - **Unchanged:** P2.1, P2.6, P2.7, P2.8 (the deck), P1.6, P3.1–P3.4, P4.2–P4.4.
- **2026-07-24.** The daily study-plan email (P1.3, half) and the recent-mistakes card
  (P2.8, first surface).
- **2026-07-11 and earlier.** Phases 0 and 1 shipped: CI, monitoring, analytics, e2e,
  streaks, XP, quests, leagues.
