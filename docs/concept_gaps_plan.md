# Concept gaps plan

> **The plan now lives in `docs/content-plan.md`** (§3.3 holds what is left of this one, and its
> decisions are in §6). This file stays as the record of phases A–D and as the generated gap
> worklist below the `gaps:begin` marker, which `find_concept_gaps.py --update-plan` rewrites.

The concept pages the study guides link to that don't exist yet: found, ranked, and cut into
batches to write. **Status: Phase A (batches 1–7) done — 44 pages written, 7 targets aliased to
existing pages, study guides re-rendered. Phase B reviewed and planned (§8) with one example
page written; plan and example approved 2026-10-09. Phase B done (§9): 80 pages, 147 aliases,
13 noise targets. Phase C plan and example approved 2026-10-09; Phase C done (§11): 69 pages, 160 aliases, 5 namesakes, 12 noise targets, `Total Risk` left. Phase D done 2026-10-10 (§12–13): 170 pages, 310 aliases, 5 namesakes, 22 noise targets; every concept target resolves except `Total Risk`.**

- Rerun the analysis: `python3 scripts/find_concept_gaps.py` (summary) ·
  `--update-plan` (refresh the generated half of this file) · `--json out.json` (everything) ·
  `--check` (exit 1 while any concept in a pinned batch is still missing).
- Batch membership is pinned in `scripts/concept_gaps_batches.json`, so batch numbers stay put
  across reruns. Re-pin (`--pin`) only to re-cut the plan.
- Everything below the `gaps:begin` marker is generated; everything above it is written by hand
  and survives a rerun.

## 1. What I found (read this first)

1. **The ready and beta exams have no concept gaps.** Exam P, FM, MAS-I, MAS-II, 5, 6C, 7, 8, 9
   and PCPA link only pages that exist — CI already gates this
   (`validate_links.py --studiable`). The question banks (P, FM, MAS-I/II, 5, 6C, 7, 8, 9) have no
   unresolved `wiki_link:` entry either (10,299 checked).
2. **Every gap is on an in-development study guide**: the SOA ASA prelims (FAM, SRM, PA, ALTAM,
   ASTAM, ATPA), the 23 FSA modules (CFE, CP, GH, GI, ILA, INV, RET), the CAS DISCs and Exam 6U.
   These pages are *generated* by `scripts/syllabus_write.py`, which by design links every noun
   phrase of an objective to "the page that should exist" — so the gaps are that pipeline's
   worklist (docs/syllabus-pipeline.md, "Pipeline B").
3. **About 40% of the missing links aren't concepts.** The noun-phrase linker cuts terms short
   (`[[Ordinary|ordinary]] least [[Square|squares]]`, `[[Generalized Linear|generalized linear]] models`),
   links verbs and filler (`[[Cannot]]`, `[[Differ Compared]]`, `[[Common|common]] methods`), and
   singularises names it shouldn't (`[[Black-Schole]]`, `[[Joint Live]]`, `[[Cognitive Biase]]`).
   Writing pages for those would be wasted effort, so the script sorts every link into a bucket
   (table below) and only **954 targets** are concepts to write.
4. **No question bank backs these exams**, so "question bank usage" can't rank them: no question
   is tagged with any missing concept. The script counts mentions in question prose as a weak
   signal instead, and leans on inbound links, section weight, exam stage and prerequisites.
5. **Frontmatter `aliases:` don't make links work in the app.** The app fetches
   `Concepts/<exact link target>.md` (`fetchWikiFile`); only Obsidian and the AI connector read
   `aliases:`. A variant spelling resolves in the app only if a file has that exact name, or the
   guide links the real name. See decision D2.
6. Stubs: 21 existing concept pages are stubs (secondary list at the end). Eight have no body at
   all (`Credit`, `Pension`, `Canadian Institute of Actuaries (CIA)`, `Alignment`, …); `Capital`
   (27 words, 6 inbound guide links) is the most-linked.

## 2. How the ranking works

Per concept: **score** = 2·ln(1+guides) + 1·ln(1+links) + 3·ln(1+questions tagged)
+ 1·ln(1+questions mentioning it) + 6·(section weight × exam stage) + 2·(exam stage)
+ 1.5·ln(1+missing concepts built on it). Section weight is the midpoint of the objective
callout's `{lo–hi%}`. Exam stage: ready/beta 1.0, ASA prelim 0.8, FSA module / DISC / 6U 0.45 —
the ASA prelims are the next exams likely to become studiable and are sat by far more candidates.

- **Tier 1 — high-traffic foundations**: tagged by a question, or linked from 4+ guides, or the
  base of 3+ other missing concepts, or linked from 2+ guides at ASA-prelim stage.
- **Tier 2 — frequently linked / exam-relevant**: 2+ guides, 3+ links, a prerequisite of
  something, 3+ question mentions, or on an ASA prelim.
- **Tier 3 — niche or single-link**: everything else (mostly one FSA module, one link).
- A prerequisite is pulled up to the tier of whatever is built on it, and into the batch before
  it. "Prerequisite" means its name sits inside the other's (`Delta` → `Delta Hedging`); bare
  generic words (`Insurance`) don't count.
- Batches are cut within a subject domain (life, short-term, statistics, investments,
  retirement, health, ERM), then by exam and section, ~10 each.

## 3. Decisions I need from you

**D1 — Scope.** 954 pages is a large programme. I recommend approving in phases:

| Phase | Batches | Concepts | What it covers |
|---|---|---|---|
| A | 1–7 (Tier 1) | 51 | The foundations several guides lean on |
| B | The 21 Tier 2 batches that are mostly ASA-prelim: 8–10, 13, 19–26, 28, 29, 33, 44–49 | 211 | FAM, ALTAM, ASTAM, SRM, PA, ATPA — the next exams to make studiable |
| C | The other 21 Tier 2 batches | 203 | FSA modules, DISCs |
| D | Tier 3, batches 50–99 | 491 | Single-link, one-module concepts — or leave them as each exam's worklist |

**D2 — How a variant link reaches the page.** Some targets aren't good titles
(`Black-Schole`, `Delta` meaning *delta method*, `Accrued Liability` meaning *actuarial accrued
liability*). I recommend: write the page under its proper title; put the linked spelling in the
page's frontmatter `aliases:` (Obsidian) **and** in `scripts/concept_aliases.json` (the
generator's alias table); then, once per phase and as its own commit, re-render the affected
development guides with `python3 scripts/syllabus_write.py <ids>` so their links point at the
real title in the app too. The re-render changes only link targets (the pages are in sync with
the generator today — `--check` exits 0), but it does touch study guides, so it needs your
go-ahead. Where the linked name *is* a good title (most of them), the page simply takes that
filename and nothing else is needed.

**D3 — Noise and cut-short links** (240 + 38 targets) are a generator problem, not a content gap.
Out of scope here; the fix is in `syllabus_write.py`'s noun-phrase linker. Listed below for the
record.

**D4 — Ambiguous targets** (76, table in the generated half). My recommendations, from the
guide context:

| Target | Context | Recommendation |
|---|---|---|
| `DB`, `DC` | ALTAM pension objectives | *Defined Benefit Plan*, *Defined Contribution Plan* — new pages (the script's *Disability Benefit* guess is wrong) |
| `ALM` | CFE, CP-351 | *Asset-Liability Management* — new page (not *Aggregate Loss Model*) |
| `VaR`, `TVaR` | CFE-101 | *Value at Risk*, *Tail Value at Risk* — new pages; worth pulling into Phase B |
| `ERM`, `RBC`, `LRT` | | Link the existing *Enterprise Risk Management*, *Risk-Based Capital*, *Likelihood Ratio Test* |
| `FAS`, `CAE`, `CARE`, `PUC`, `TUC`, `SBC`, `IAA`, `ESG`, `ACO`, `PAP`, `CGL`, `DAC`, `IPS`, `CCRC` | | The spelled-out planned page each names (ESG = *Economic Scenario Generator* in CP-312) — fold into that page's batch |
| `WC`, `HO`, `CP` | GI-101 lines of business | *Workers Compensation Insurance* (exists), *Homeowners Insurance*, *Commercial Property Insurance* (planned) |
| `IRR`, `ROE`, `EVA` | ILA-101, CFE | *Internal Rate of Return*, *Return on Equity*, *Economic Value Added* — new pages (none exists) |
| `OTC`, `PDE`, `GMxB`, `SEC`, `US`, `SQL`, `ETL`, `COPE`, `SDOH`, `CPT`, `DRG`, `TRA`, `ICOS`, `PVANYD` | | Low value as pages; leave unwritten (Tier 3) unless you want them |
| One-word targets with one candidate page | | Several of the script's guesses are wrong in context — `Force` is *force of mortality*, not *Force of Interest*; `Class`, `Test`, `Cap`, `Asset`, `Loading`, `Tax` likewise. Right ones: `Confidence` → *Confidence Interval*, `Coefficient`, `Autocorrelation`, `Written` → *Written Premium*, `Maximum` → *Maximum Likelihood Estimation*. I'd fix the right ones through D2's alias table and write none of the rest |

**D5 — Review.** These pages will be AI-drafted. Per the README, nothing ships 100% AI-written
without human review: every page lands with `verification: unverified` (via
`verify_check.py --sync`), and I'll list each batch's pages for your review in its commit.

## 4. The house template (Phase 1 notes — what every writer follows)

From `.claude/skills/actuarial-concept-definitions/SKILL.md` and the best existing pages
(`Poisson Distribution`, `Present Value`, `Chain Ladder Method`, `Credibility`):

- **File**: `Concepts/<Title Case Name>.md` — spaces, not hyphens or underscores; keep hyphens that
  belong to the term (`Put-Call Parity`); singular; `.md` mandatory. The filename *is* the link
  target, character for character.
- **Frontmatter**: none hand-written. `python3 scripts/verify_check.py --sync "Concepts/<page>.md"`
  adds the `verification:` block (status `unverified`). Only add `aliases:` (as a YAML list, above
  where `verification:` will go) when a variant spelling links the page.
- **Body, in this order**: `**Term** ($symbol$) is …` — one or two precise sentences with
  `[[wiki-links]]` to existing pages → the defining formula as `> $$…$$` (one expression per block,
  stacked, phone-narrow) → 2–4 bullets defining symbols, key properties and relationships → 1–3
  `> [!example]- <Actuarial title> {Example}` callouts each with a nested `> > [!answer]-`, multi-step
  work in `align*` with `$$` on their own lines and one `&=` per line → two collapsed callouts,
  `> [!tip]- How it appears on the exam` then `> [!warning]- Exam traps` (the skill's sections 6–7).
  Money inside the math: `$\$1{,}000$`.
- **Length**: median existing page ≈ 680 words (p25 450, p75 820). Qualitative concepts
  (governance, regulation) carry a defining relationship or framework in place of an equation.
- **Notation**: match the guide's reading — AMLCR (Dickson, Hardy & Waters) for ALTAM/FAM long-term
  (`A_x`, `\ddot{a}_x`, `{}_tV`, `{}_tp_x`); Loss Models (Klugman) for ASTAM/FAM short-term;
  ISLR for SRM/PA/ATPA; Hull/McDonald for INV and FAM option pricing; Friedland/Werner–Modlin
  vocabulary for GI.
- **Links**: prefer existing pages; a link to another planned concept is fine. Watch the
  namesake table (`Deductible` vs `Deductible Rating`) in `scripts/concept_aliases.json`.
- **LaTeX**: `\$` for money, no Unicode fractions or smart quotes; worked numbers recomputed in
  Python before commit.
- **Sentences** (from Phase B): a bullet, tip or trap may open with a short bold label ending in a colon
  (`**Sum at risk:**`, `**Annual premiums:**`, or an exam name in the tips), and everything after the label is
  written in full sentences. Don't leave stub sentences that drop the reason or the verb (`Closed forms are rare.` on its own,
  `Start where the value is known.`); say the point and why in one or two plain sentences. Concise, not verbose.

## 5. Link problems noted in the guides (not fixed — guides are out of scope)

- Singularised targets that aren't usable titles: `Black-Schole` (Black-Scholes), `Joint Live`,
  `Single Live`, `Individual Live` (… lives), `Cognitive Biase`, `Porter's Five Force`,
  `Career Average Earning`, `Career Average Revalued Earning` (… earnings). Proposed titles:
  *Black-Scholes Formula*, *Joint Life Status*, *Cognitive Bias*, *Porter's Five Forces*,
  *Career Average Earnings Plan*.
- Variant spellings and cut-short links of existing pages: tables in the generated half
  ("Link fixes", "Cut-short links").
- Source Material shelves list 641 readings with no `Resources/Books/` page — a separate,
  larger job (`docs/resource-pages.md`), not part of this plan.

## 6. Progress log

| Date | Batch | Pages | Commit | Notes |
|---|---|---|---|---|
| 2026-10-07 | — | — | `167f9b9` | Plan written; approved for Phase A |
| 2026-10-07 | skill | — | `7ff95a7` | Template gains the two collapsed exam callouts; alias workflow documented |
| 2026-10-07 | 6 | 5 | `958885e` | Retirement plans |
| 2026-10-07 | 7 | 4 | `1e4cf3c` | Predictive analytics |
| 2026-10-07 | 5 | 5 | `50eccad` | Group health and funding |
| 2026-10-07 | 4 | 7 | `6afcae4` | Options, hedging, mortality, pensions |
| 2026-10-07 | 3 | 6 | `7e89c92` | Life premiums, reserves, valuation |
| 2026-10-07 | 1 | 7 | `12d1ae1` | Short-term insurance, estimation; Insurance Company dropped for Insurer |
| 2026-10-07 | 2 | 10 | `0edaae1` | Life products, pensions, Black-Scholes |
| 2026-10-07 | aliases | — | `b11d7db` | 30 aliases + the `governance` namesake in `scripts/concept_aliases.json` |
| 2026-10-07 | re-render | — | `1c25ccc` | 21 development guides; text identical, 72 link targets moved |
| 2026-10-07 | fix | 6 | `96b96f4` | Money written inside the math; 1,980 formulas render in KaTeX |
| 2026-10-09 | B review | 1 | `3cfec33` | Phase B triaged (§8): 80 pages, 147 aliases, 13 skips; example `Thiele's Differential Equation` |
| 2026-10-09 | B style | — | `f86e3df` | Plan approved; example rewritten in full sentences, rule added to §4 |
| 2026-10-09 | B style | — | `a587f62` | Bold labels restored in the example, full sentences after each; rule in §4 updated |
| 2026-10-09 | B style | — | `b32a6b2` | Labels end in a colon; example approved, writers restarted |
| 2026-10-09 | noise | — | `885f4d9` | 13 reviewed non-concept targets classified as link noise |
| 2026-10-09 | G8 | 7 | `d326cef` | Statistical learning and data exploration |
| 2026-10-09 | G2 | 8 | `88046fc` | Coverage, pricing and estimation |
| 2026-10-09 | G6 | 6 | `1de060d` | Pensions |
| 2026-10-09 | G3 | 9 | `6016203` | Survival models and long-term coverages |
| 2026-10-09 | G5 | 8 | `2d5bc86` | Profit testing and universal life |
| 2026-10-09 | G1 | 10 | `a7bb833` | Severity and aggregate models |
| 2026-10-09 | G4 | 9 | `3d4cd58` | Policy values and multiple state models (with the example, 10) |
| 2026-10-09 | G9 | 12 | `2808411` | Explainability and working with data |
| 2026-10-09 | G7 | 10 | `50b0051` | Options and equity-linked insurance |
| 2026-10-09 | aliases | — | `453c79e` | 147 entries in `scripts/concept_aliases.json` |
| 2026-10-09 | re-render | — | `e367434` | 14 development guides; text identical, 116 link targets moved |
| 2026-10-09 | C review | 1 | `9c62e79` | Phase C triaged (§10): 69 pages, 144 aliases, 12 skips, 1 left; example `Commercial General Liability` |
| 2026-10-09 | C approved | — | — | Plan and example approved; recommendations taken on the four open points |
| 2026-10-09 | noise | — | `6a4417f` | 12 reviewed non-concept targets classified as link noise |
| 2026-10-09 | G2b | 6 | `4aa9a9a` | Insurer operations and strategy |
| 2026-10-09 | G6b | 6 | `c72ca5b` | Health systems and provider economics |
| 2026-10-09 | G2a | 6 | `32e99c5` | Risk management |
| 2026-10-09 | G5 | 7 | `343d3d6` | Investments |
| 2026-10-09 | G1a | 7 | `29fba3a` | Personal lines and policy structure |
| 2026-10-09 | G4 | 8 | `3ffeadb` | Life products, valuation and reinsurance |
| 2026-10-09 | G1b | 7 | `81e59f6` | Commercial coverages (with the example, G1 is 15) |
| 2026-10-09 | G7 | 7 | `83fd59b` | Retirement |
| 2026-10-09 | G6a | 7 | `fcfe2b6` | Group and long-duration health |
| 2026-10-09 | G3 | 7 | `6a35489` | General insurance finance, capital and ERM |
| 2026-10-09 | aliases | — | `fc0ce1e` | 159 entries and 5 namesakes in `scripts/concept_aliases.json` |
| 2026-10-09 | re-render | — | `0104db6` | 23 development guides; text identical, 279 link targets moved; one more alias |
| 2026-10-10 | D triage | — | — | Phase D triaged (§12): 449 targets, 170 pages, 254 aliases, 22 skips, 1 left |
| 2026-10-10 | noise | — | `4765856` | 22 reviewed non-concept targets classified as link noise |
| 2026-10-10 | W01–W25 | 170 | `7fea6bf`…`4e479e2` | 25 groups, one commit each (DISC, ERM, GI, health, investments, life, retirement) |
| 2026-10-10 | aliases | — | `54c20c6` | 305 entries and 5 namesakes in `scripts/concept_aliases.json` |
| 2026-10-10 | re-render | — | `2c83a17` | 26 development guides; words identical, 322 link targets moved, 3 newly linked; re-recorded verified |
| 2026-10-10 | aliases | — | `9284549` | 5 slash-phrase keys; four guides re-rendered and re-recorded |

## 7. Phase A record (2026-10-07)

**Outcome.** All 51 Phase A targets resolve (`--check` exits 0); links resolving on the study
guides rose from 2,466 to 2,713. Every page passed a template check, the full app suite (197 files,
3,377 tests), `npm run build`, `syllabus_lint.py` (0 errors), `validate_links.py --studiable`,
`verify_check.py` and a KaTeX render of every formula. Each writer recomputed its worked numbers in
Python; I recomputed a sample independently (Black-Scholes and GMMB puts, delta-hedge, binomial,
SULT ${}_{10}p_{60}$, completion factors, DB salary projection, Gini splits, convolution) — all
agree. All 44 pages are `unverified` and need human review before they count as checked.

**Title and alias decisions** (filename ← the target the guides link):

| Page | Linked as |
|---|---|
| Black-Scholes Model | `Black-Schole`, `Black-Scholes`, `Black-Scholes-Merton` |
| Delta Method | `Delta` (ASTAM: "use the delta method") |
| Actuarial Accrued Liability | `Accrued Liability` |
| Model Validation | `Validation` |
| Fractional Age Assumption | `Fractional Age` |
| Risk-Neutral Valuation | `Risk Neutral`, `Risk-Neutral` |
| Defined Benefit Plan / Defined Contribution Plan | `Benefit Plan` (cut from "defined benefit plans"), `DB` / `DC` |
| Short-Term Insurance Coverage | `Short-Term Insurance` |
| Liability Insurance | `Liability Coverage` |
| Best Practice | `Applicable Best Practice`, `Appliable Best Practice` (a typo in the CP-321 syllabus text) |
| Model Governance | `Governance` on CP-312 and ATPA only — a namesake; elsewhere it means Corporate Governance |
| *(existing)* Unpaid Claims, Exposure Base, On-Leveling, Overall Rate Level Indication, Regularization, Predictive Analytics, Insurer | `Outstanding Claim`, `Exposure`, `Rate Level`, `Average Rate`, `Regularized Regression`, `Predictive Modeling`, `Insurance Company` — no new page; the existing one is the concept |

Also aliased from D4: `ERM`, `RBC`, `LRT`, `Confidence`, `Autocorrelation`, plus `Delta Hedge` and
`Hedge`. **Two D4 recommendations were wrong and were not applied:** `[[Maximum]]` means *maximum
covered loss* (not Maximum Likelihood Estimation) and `[[Coefficient]]` means *model coefficients*
(not Coefficient of Variation).

**Points for the reviewer** — facts the writers stated from memory and flagged:
- AMLCR conventions: the salary-rate trap ($s_{x-1/2}$, Defined Benefit Plan), mortality-improvement
  notation $q(x,t)=q(x,t-1)(1-\phi(x,t))$ (Mortality), the GMMB-as-put framing (Delta Hedging,
  Black-Scholes Model). No AMLCR `Resources/Books/` page exists to check against.
- Regulatory figures: US RBC action levels (200/150/100/70%), LICAT targets (100%/90% total,
  70%/55% core), VM-20's max-of-three reserve, LDTI's catch-up (Life Insurance Company, Valuation
  Principle); ASOP 5 / 45 section numbers (Best Practice).
- Reinsurance: the modco-adjustment sign convention (Reinsurance Transaction).
- The Institutes' six-step underwriting process and business-auto considerations (Underwriting,
  Liability Insurance); McGill's funding equation attribution (Retirement Plan).
- Model Governance follows OSFI E-23 (2027 revision) — check it is the CP-312 version.

**Guide issues noticed** (not edited — guides are regenerated, not hand-edited): DISC-DA links
`Decision Tree` where its objective says classification trees; the gap script does not catch a
concept an existing page names only in its opening parenthesis (Insurer "(insurance company …)").


## 8. Phase B plan (approved 2026-10-09)

Phase B is the 21 pinned batches 8–10, 13, 19–26, 28, 29, 33 and 44–49: 211 targets, almost all
on FAM, ALTAM, ASTAM, SRM, PA and ATPA. I read each one in its objective sentence and checked it
against the 991 existing concept pages. Only 80 of them need a page of their own:

| Outcome | Targets | Pages |
|---|---|---|
| A new page under the target's own name | 50 | 50 new |
| A new page under a better title; the target becomes its alias (D2) | 76 | 30 new |
| An existing page already covers it; alias only | 71 | — |
| Not a concept; skip (D3) | 13 | — |
| Already done in Phase A (`Delta Hedge`) | 1 | — |
| **Total** | **211** | **80 new** |

**Example page for review:** `Concepts/Thiele's Differential Equation.md` (group G4), written to §4's template.
It has the single-life and multiple state forms, a term-insurance Euler example and a
disability-income example. Its numbers were recomputed in Python, and all 108 formulas render in KaTeX.
It links three G4 pages that don't exist yet (`Policy Value`, `Multiple State Model`, `Transition Intensity`).

### 8.1 Judgment calls

Approved as recommended on 2026-10-09, with one change to the example page: bullets, tips and traps
keep their bold labels, each ending in a colon, and the text after each label is written in full
sentences (§4, "Sentences"). The three pages in item 4 are written short and
flagged for review, and the optional extras in item 7 are left out.

1. **`Policy Value` gets its own page** (FAM/ALTAM: prospective and retrospective values, the recursion, gross
   vs net). It does not alias to `Reserve`, which stays the cross-practice hub (P&C claim reserves, IFRS 17,
   pensions). FAM's "gross premium, net premium and modified net premium policy values" is cut into three links.
   `Gross Premium` and `Net Premium` alias to `Policy Value`, and `Modified Net Premium Policy Value` (FPT) is its own page.
2. **Guarantees: a hub plus four pages.** `Equity-Linked Insurance` takes the topic-level targets (*options
   embedded*, *equity-linked guarantees / cash flows*). GMDB, GMMB (= GMAB), GMIB and GMWB each get a page,
   because ALTAM lists them separately. `Payoff` (Phase A) keeps the payoff algebra.
3. **Folded into pages that already cover them**, to avoid near-duplicates:
   - ridge and lasso → `Regularization`
   - k-fold, LOOCV and resampling → `Cross-Validation`
   - FAS, CAE and CARE → `Defined Benefit Plan`
   - UL account value → `Universal Life Insurance`
   - long-term health insurance → `Health Insurance`
   - joint-life targets → `Joint Life`
   - BIC and SBC → `BIC`
   - imputation → `Missing Data`
4. **Two pages rest on sources I can't read.** `Table Importability` (ATPA) comes from the SOA's paywalled
   e-learning modules. `Data Analytics` and `External Data` (DISC-DA) come from The Institutes' course text.
   I'd write them short and flag them for review, or drop them. Your call.
5. **Skip 13 targets that name no concept** (list below). Each is part of a sentence the noun-phrase linker
   cut out, such as `Effective Manner While` or `Single Non-Dividend Paying Asset`. I'd add them to a short
   hand-reviewed noise set in `scripts/find_concept_gaps.py`, so `--check` can pass for Phase B.
   `Jurisdiction` is on the script's terms-of-art list, but on CP-351 and ILA-101 it only means "various
   jurisdictions".
6. **Re-render 14 generated guides** (D2) after the alias table grows. These are ALTAM, ASTAM, FAM, ATPA, SRM and PA,
   plus one or two links each on CP-312, CP-321, GI-201, GI-302, INV-101, INV-201, RET-101 and RET-301.
   Link targets change; the text does not. The four DISC targets are new pages named exactly as the
   hand-written DISC guides link them, so no DISC guide is edited.
7. **Optional extras:** `Value at Risk` and `Tail Value at Risk` (D4 suggested pulling them into Phase B; today
   `Tail Risk` and `Desirable Property` alias to `Risk Measure`, an Exam 9 page), and `Actual Cash Value`
   (batch 51), which `Replacement Cost` will define anyway.

### 8.2 How it would run

- Nine writing groups, one commit each, grouped by topic rather than by pinned batch so each group shares one notation:
  AMLCR for G3–G6, Loss Models for G1–G2, McDonald/AMLCR for G7, ISLR/Frees for G8.
  Order: G3, G1 and G2 first, since later groups link them; then G4, G6 and G7; then G5, G8 and G9.
- Every page follows §4: worked numbers recomputed in Python, `verify_check.py --sync` (status `unverified`),
  and a frontmatter `aliases:` list where a target is folded in. Existing pages get no frontmatter edit, so no
  verified page goes stale; their aliases go in `scripts/concept_aliases.json` only.
- Then one commit for the alias table and noise set, and one for the guide re-render.
- Each commit is gated by the template check, a KaTeX render of every formula, `validate_links.py --studiable`,
  `syllabus_lint.py`, `verify_check.py`, and `npm test` + `npm run build` in `quiz/`. The finish line is
  `find_concept_gaps.py --check <the 211 targets>` exiting 0.
- Each group's commit lists its pages and any facts stated from memory, for your review (D5).

### 8.3 New pages by writing group (80)

A name in *italics* after a page is a target that becomes its alias.

**G1 — Severity and aggregate models** (ASTAM, FAM) · 10 pages

- `Severity Discretization` ← *Discretized Version*, *Local Moment Matching*, *Discrete Severity Distribution*
- `Panjer Recursion` ← *Recursive Formulas*
- `Frequency Distribution`
- `Creating New Distributions` ← *New Distribution*
- `Spliced Distribution` ← *Splicing*
- `Scale and Shape Parameters` ← *Shape Parameter*
- `Mean Excess Loss` ← *Mean Excess*
- `Generalized Extreme Value Distribution` ← *Generalized Extreme*, *Extreme Value Distribution*
- `Generalized Pareto Distribution`
- `Individual Risk Model` ← *Individual Risk*

**G2 — Coverage, pricing and estimation** (ASTAM, FAM, DISC-IA, DISC-RM) · 8 pages

- `Policy Limit`
- `Stop-Loss Reinsurance` ← *Stop Loss Reinsurance*
- `Balancing Back`
- `Bayesian Estimation`
- `Approximate Confidence Interval` ← *Non-Normal Confidence Interval*
- `Grouped Data` ← *Individual Data*
- `Insurance to Value`
- `Replacement Cost`

**G3 — Survival models and long-term coverages** (FAM) · 9 pages

- `Future Lifetime Random Variable` ← *Future Lifetime*, *Complete Future Lifetime Random Variable*, *Future Lifetime Distribution*, *Mortality Probability*, *Individual Live*, *Single Life*, *Single Live*
- `Parametric Survival Model` ← *Parametric Survival*
- `Extra Risk` ← *Modelling Extra Risk*, *Age Rating*, *Constant Addition*, *Constant Multiple*
- `Long-Term Insurance Coverage` ← *Long-Term Insurance Benefit*
- `Term Life Insurance` ← *Term Life*
- `Pure Endowment` ← *Endowment*
- `Endowment Insurance`
- `Future Loss Random Variable`
- `Portfolio Percentile Principle`

**G4 — Policy values and multiple state models** (FAM, ALTAM) · 10 pages

- `Policy Value` ← *Policy Value Calculation Process*, *Gross Premium*, *Net Premium*
- `Modified Net Premium Policy Value`
- `Thiele's Differential Equation` — ✓ written (the example)
- `Woolhouse's Formula` ← *Three-Term Woolhouse Approximation*
- `Multiple State Model` ← *Markov Multiple*, *Continuous Time Markov*, *Continuous Time Markov Multiple*, *State-Dependent Probability*, *Mortality-morbidity*
- `State-Dependent Insurance` ← *State-Dependent Life Insurance*, *State-Dependent Cash Flow*, *State-Contingent Life*
- `Transition Intensity` ← *Piecewise Constant Transition Intensity*
- `Kolmogorov's Forward Equation`
- `Multiple Decrement Model` ← *Multiple Decrement*, *Deconstruct Multiple Decrement Table*, *Single Decrement*
- `Continuing Care Retirement Community`

**G5 — Profit testing and universal life** (ALTAM, ILA-101) · 8 pages

- `Profit Testing` ← *Deterministic Profit Testing*
- `Profit Vector` ← *Emerging Surplus*
- `Profit Signature`
- `Profit Margin`
- `Internal Rate of Return` ← *Internal Rate*
- `Discounted Payback Period`
- `No-Lapse Guarantee`
- `Lapse`

**G6 — Pensions** (ALTAM) · 6 pages

- `Accrued Benefit` ← *Early Exit*
- `Projected Unit Credit Method` ← *Projected Unit Credit*
- `Traditional Unit Credit Method` ← *Traditional Unit Credit*
- `Replacement Ratio` ← *Target Replacement*
- `Salary Scale`
- `Service Table` ← *Age Retirement*

**G7 — Options and equity-linked insurance** (FAM, ALTAM, INV-101, CP-312, CP-351) · 10 pages

- `European Option` ← *Simple European-style Derivative*, *Simple Option*
- `Binomial Option Pricing Model` ← *Binomial Option Pricing*
- `Replicating Portfolio`
- `Equity-Linked Insurance` ← *Options Embedded*, *Equity-Linked Life Insurance Guarantee*, *Equity-Linked Life Insurance Cash Flow*
- `Guaranteed Minimum Death Benefit`
- `Guaranteed Minimum Maturity Benefit` ← *Guaranteed Minimum Accumulation-maturity Benefit*
- `Guaranteed Minimum Income Benefit`
- `Guaranteed Minimum Withdrawal Benefit`
- `Portfolio Rebalancing` ← *Rebalancing*
- `Market Risk`

**G8 — Statistical learning and data exploration** (SRM, PA) · 7 pages

- `Overfitting`
- `Regression Tree`
- `ARCH Model` ← *Autoregressive Conditionally Heteroskedastic*
- `Train-Test Split` ← *Train-test-validate Set*, *Training Data*
- `Feature Engineering` ← *Existing Data*
- `Data Design` ← *Effective Data*, *Granularity*
- `Bivariate Data Exploration`

**G9 — Explainability and working with data** (ATPA, DISC-DA) · 12 pages

- `Explainability`
- `Interpretability` ← *Decomposability*, *Algorithmic Transparency*, *Post-Hoc Interpretability*
- `Shapley Value`
- `Partial Dependence Plot` ← *Dependence Plot*, *Individual Conditional Expectation Plot*
- `Stacking`
- `Proxy Discrimination`
- `Table Importability`
- `Data Pipeline` ← *Preparing Data*, *Data Set*, *File Structure*
- `Data Warehouse` ← *Data Lake*
- `Relational Database`
- `Data Analytics`
- `External Data`

### 8.4 Targets an existing page already covers (71)

<details><summary>Alias table entries — target → existing page</summary>

| Target | Existing page |
|---|---|
| `Continuous Distribution` | Continuous Random Variable |
| `Claims Distribution` | Aggregate Loss Model |
| `Bayesian Information Criterion` | BIC |
| `Schwarz Bayesian Criterion` | BIC |
| `Loss Reinsurance` | Excess of Loss |
| `Bühlmann` | Bühlmann Credibility |
| `Greatest Accuracy` | Bühlmann Credibility |
| `Empirical Bayesian Estimation` | Empirical Bayes Credibility |
| `Projected Loss` | Loss Trend |
| `Outstanding Claims Reserve` | Unpaid Claims |
| `Overdispersed Poisson` | Over-Dispersed Poisson Model |
| `Risk Classification Differential` | Classification Ratemaking |
| `Tail Risk` | Risk Measure |
| `Desirable Property` | Risk Measure |
| `Censored Data` | Censoring |
| `Adjusting Premium` | On-Leveling |
| `Contingencies Loading` | Profit and Contingency Provision |
| `Ratemaking Data` | Ratemaking |
| `Discrete-Time Rebalancing` | Delta Hedging |
| `Joint-Life Mortality` | Joint Life |
| `Joint Live` | Joint Life |
| `Individual-joint Life Mortality` | Joint Life |
| `Time-To-Status-Failure Random Variable` | Joint Life |
| `Retirement Benefit` | Pension Plan |
| `Pension Plan Valuation` | Pension Plan |
| `DB Plan` | Defined Benefit Plan |
| `Career Average Earning` | Defined Benefit Plan |
| `Career Average Revalued Earning` | Defined Benefit Plan |
| `Final Average Salary` | Defined Benefit Plan |
| `DC Plan Participant` | Defined Contribution Plan |
| `Required Contribution Rate` | Defined Contribution Plan |
| `Plan Participant` | Retirement Plan |
| `Required Contribution` | Funding |
| `Long-Term Health Insurance` | Health Insurance |
| `Long-Term Health Insurance Benefit` | Health Insurance |
| `Long-Term Life` | Life Insurance |
| `Heterogeneity` | Mortality |
| `Mortality Curve` | Mortality |
| `Non-Parametric Mortality` | Life Table |
| `Discrete Time Transition Probability` | Transition Probability Matrix |
| `Asymptotic Property` | Maximum Likelihood Estimation |
| `Account Value` | Universal Life Insurance |
| `Universal Life Contract` | Universal Life Insurance |
| `Universal Life Policy` | Universal Life Insurance |
| `Cashflow` | Cash Flow |
| `Insurance Product` | Insurance Policy |
| `Black-Scholes Formula` | Black-Scholes Model |
| `Option Pricing` | Risk-Neutral Valuation |
| `Investment Portfolio` | Portfolio |
| `Too Many Variable` | Variable Selection |
| `Gain Chart` | Lift |
| `Variable Importance Plot` | Variable Importance |
| `Handle Missing Data` | Missing Data |
| `Imputation` | Missing Data |
| `Internal Consistency` | Data Quality |
| `Data Collection Practice` | Data Quality |
| `Data Structure` | Tidy Data |
| `Common Visualization` | Data Visualization |
| `Exploring Data` | Exploratory Data Analysis |
| `Univariate Data Exploration` | Univariate Plot |
| `Bias-Variance Trade-Off` | Bias-Variance Tradeoff |
| `K-Fold Cross-Validation` | Cross-Validation |
| `Leave-one-out Cross-Validation` | Cross-Validation |
| `Resampling` | Cross-Validation |
| `Predicted Value` | Fitted Values |
| `Diagnostic Test` | Model Diagnostics |
| `Ridge Regression` | Regularization |
| `Lasso` | Regularization |
| `Corresponding Link` | Link Function |
| `Regression-Based Time Series` | Time Series |
| `Stochastic Time Series Process` | Time Series |

</details>

### 8.5 Skipped — not concepts (13)

`Benefits Payable`, `Jurisdiction`, `Single Non-Dividend Paying Asset`, `Analytical Effort`, `Computational Efficiency`, `Common Language`, `Effective Manner While`, `Recommended Analytics`, `Straightforward Manner`, `Final Product`, `Biases Introduced`, `Otherwise Modify Data`, `Vague Question`.


## 9. Phase B record (2026-10-09)

**Outcome.** All 211 Phase B targets resolve (`find_concept_gaps.py --check <the 211>` exits 0): 80 new
pages, 147 alias-table entries and 13 targets reclassified as link noise. Links resolving on the study
guides rose from 2,723 to 2,968, and missing concepts fell from 901 to 690. The 14 re-rendered guides
keep their text word for word (116 link targets moved). Every page passed the template and
full-sentence check, a KaTeX render of every formula, `verify_check.py` and the link check; the full app
suite (197 files, 3,472 tests), `npm run build`, `syllabus_lint.py` (0 errors; warnings 3,038 → 2,868),
`syllabus_write.py --all --check` and `validate_links.py --studiable` all pass. Each writer recomputed its
worked numbers in Python, and shared examples run across a group so its pages agree (one service table
for the pensions, one profit test for G5, one Black-Scholes contract for the guarantees). I recomputed a
sample independently: the Overfitting MSEs, the coinsurance penalty and warehouse loss ratios, the DC
contribution rate (19.77%) and SULT annuity factors, the G5 profit test (NPV 93.00, IRR 23.72%, margin
4.49%, payback 4 years), the Panjer example, the three-term Woolhouse value, the Shapley values and the
GMMB (10,282.79) — all agree. All 80 pages are `unverified` and need human review.

**Style.** The example went through two revisions before approval: every bullet, tip and trap opens with
a short bold label ending in a colon, followed by full sentences (§4, "Sentences"). Pages run about
870–1,390 words counting the LaTeX, the same as the approved example (1,322).

**Points for the reviewer** — facts the writers stated from memory (each group's commit lists its own):
- Textbook conventions and chapter numbers: AMLCR (3rd edition numbering is unconfirmed; no AMLCR
  `Resources/Books/` page exists to check against — the G5 and G7 pages cite no chapter numbers for that
  reason), *Loss Models*, ISLR §2.2.1/5.1.1/8.1.1, Frees's ARCH naming.
- Checked against a source: G1's GEV/GPD material against the SOA ASTAM-22-23 study note (Hardy &
  Saunders, ch. 5) and the (a,b,0)/(a,b,1) facts against the SOA FAM tables.
- Product and practice facts: CCRC contract types A/B/C, GMAB resets, GMIB and guaranteed annuity options,
  GMWB vs GLWB, the ISO coinsurance and business-income details, homeowners replacement cost, the
  no-lapse guarantee valuation approach, lapse practice (not from the ILA-101 readings), INV-101 rebalancing
  corridor factors.
- Sources that could not be read: `Table Importability` (ATPA e-learning modules), `Data Analytics` and
  `External Data` (The Institutes' DISC-DA text) are short and written from general knowledge;
  `Balancing Back` attributes the term to Brown & Lennox for ASTAM, which the writer was not fully sure of.

**Overlaps found** (kept, linked both ways or noted): `Train-Test Split` / `Holdout Sample`; `Multiple State
Model` (continuous time, ALTAM) / the verified `Multi-State Model` (discrete time, MAS-I); `Replicating
Portfolio` / `Delta Hedging`; `Policy Limit` / `Benefit Limit`; `Internal Rate of Return` / FM's `Rate of
Return`; `Extra Risk` / the three methods summarised on `Mortality`.

**Follow-ups the writers suggested** (not done — outside Phase B's targets):
- A `frequency` namesake so ASTAM's and FAM's `[[Frequency]]` reach `Frequency Distribution` rather than
  Exam 5's claims-per-exposure page.
- Aliases for one-word and other-batch targets the new pages cover: `Scale`, `Rounding`, `Mixing`,
  `Collective`, `Net` (present value), `Suitability`, `Blending`, `ETL`, `Table Join`, `Data Mart`,
  `Stop-Loss Insurance` (batch 14); `Database` needs a namesake (data warehouse vs relational database).
- `Health Insurance` links `[[Multi-State Model]]` for ALTAM material; `Multiple State Model` fits better.
- `Valuation` projects a \$100,000 "current salary" with $(1.03)^{10}$; check the salary-scale ages.
- `Actual Cash Value` (batch 51) is defined on `Replacement Cost`, but DISC-IA is hand-written, so it needs a
  page or a guide edit rather than an alias.

## 10. Phase C plan (approved 2026-10-09)

Phase C is the 21 pinned batches left in Tier 2: 11, 12, 14–18, 27, 30–32 and 34–43. That is 203 targets, on the FSA modules (GI, GH, ILA,
INV, RET, CP, CFE), the two CAS DISCs and a few FAM leftovers. I read each one in its objective sentence and
checked it against the 1,071 existing concept pages. Only 69 need a page of their own:

| Outcome | Targets | Pages |
|---|---|---|
| A new page under the target's own name | 46 | 46 new |
| A new page under a better title, or a second spelling of a new page; the target becomes its alias (D2) | 52 | 23 new |
| An existing page already covers it; alias only | 92 | — |
| Not a concept; skip (D3) | 12 | — |
| Can't identify the concept from a source I can read; leave unresolved | 1 | — |
| **Total** | **203** | **69 new** |

**Example page for review:** `Concepts/Commercial General Liability.md` (group G1), written to §4's template.
It is Phase C's most-linked target (14 links, all of DISC-IA §10–11 and DISC-RM §10.5–10.6), and a third of
Phase C is coverage and operations pages like it, so it shows how a qualitative page carries a formula and
worked numbers: the limits recursion (each occurrence, general and products aggregates) with a four-claim
policy year, and a premium-base example with its audit. Its numbers were recomputed in Python, and all 14
formulas render in KaTeX. It is ~1,550 words counting the LaTeX, longer than the Phase B example (1,322),
because the guides spread it over eleven sub-objectives. It links three G1 pages that don't exist yet
(`Endorsement`, `Coverage Analysis`, `Umbrella Liability Insurance`).

### 10.1 Judgment calls

1. **The DISC guides are hand-written, so their 23 targets become pages under the exact names they link.**
   `syllabus_write.py` doesn't generate DISC-IA or DISC-RM, so an alias can't move their links, and the app
   only finds `Concepts/<exact target>.md`. That is why `Policy Provisions` and `Endorsement` are pages rather
   than sections of `Insurance Policy`, and why `Loss Exposure` (GI-302), `Property Loss Exposure` and
   `Liability Loss Exposure` are three pages. No DISC guide is edited.
2. **Most of Phase C rests on sources I can't read in full.** The DISCs come from The Institutes' course
   texts, GH from Skwire's *Group Insurance* and SOA study notes, ILA and RET from paywalled study notes and
   textbooks. The coverage pages (G1) can be written from the ISO specimen forms (PAP, HO-3, BPP, Causes of
   Loss, CGL), which are widely reproduced; the rest from public sources (NAIC model laws and VM-20, CMS for
   Medicare and Medicaid, CAPSA and the federal PBSA, D'Arcy & Dyer and Mango's 1998 paper, which GI-201 and
   GI-301 assign). Every group's commit will list the facts written from memory, as in Phase B.
3. **`Total Risk` (GH-101: "Apply Total Risk Analysis (TRA) strategies to case-specific pricing") is left
   unresolved.** I couldn't find what the reading means by TRA, and D4 already listed `TRA` as one to leave.
   I'd drop it from Phase C's finish line, so `--check` runs over the other 202 targets. Or I write a short
   page and flag it, if you know the source.
4. **Folded into pages that already cover them**, to avoid near-duplicates:
   - YRT, coinsurance, modified coinsurance and funds withheld → `Reinsurance Transaction`
   - ultimate claims and ultimate values → `Ultimate Loss`
   - claims-made policies → `Claims Made Coverage`
   - the retro premium asset → `Retrospective Premium Reserve`
   - long-duration contracts → `Long-Term Insurance Coverage` (and long-duration *health* contracts → `Health Insurance`)
   - U.S. GAAP, U.S. statutory and ORSA → `GAAP`, `Statutory Accounting Principles`, `ORSA`
   - variable annuities → `Equity-Linked Insurance`
   - the claims acceleration approximation → `Fractional Age Assumption`
   - investigative testing → `Data Diagnostic Analysis`
5. **Three aliases land on a P&C-flavoured page for a life or health objective:** `Life Insurance Risk` →
   `Insurance Risk`, `Critical Metrics` → `Actual vs Expected Analysis` and `Economic Value Creation` →
   `Economic Value`. Each page defines the concept, but its examples are P&C. I'd accept that over three more
   near-duplicates.
6. **Five aliases need a namesake** (a different page on one exam), because the same words mean something else
   there: `Indexing` (passive investing, but inflation indexation on RET-101 → `Plan Design`), `Utilization`
   (health care services, but policyholder option use on ILA-101 → `Experience Study`), `Forecasting`
   (`Time Series Forecast`, but `Strategic Budgeting` on CP-311), `Performance Measurement` (investment
   portfolios, but an insurer's results on GI-201 → `Key Financial Measures`) and `Policy Making Process`
   (`Insurance Regulation`, but `State and Federal Insurance Regulation` on GH-201U).
7. **Skip 12 targets that name no concept** (list below). Each is part of a sentence the noun-phrase linker cut
   out, such as `Physicians Play`, `Organization's Ability` or `United State`. They join Phase B's
   hand-reviewed noise set in `scripts/find_concept_gaps.py`.
8. **Re-render 23 generated guides** (D2) after the alias table grows: GI-101, GI-201, GI-301, GI-302, FAM,
   CP-311, CP-321, CP-341, CP-351, ILA-101, ILA-201I, ILA-201U, INV-101, INV-201, GH-101, GH-201C, GH-201U,
   GH-301, CFE-101, CFE-201, RET-101, RET-201 and RET-301, about 260 links. Link targets change; the text does not.
9. **Optional extras** (aliases only, no new pages): Tier 3 targets the new pages will define anyway —
   `ISO Personal Auto Policy`, `ISO Homeowner`, `ISO Commercial Property` and `Excess Liability` (batch 61),
   `Property Catastrophe Risk Load` (59), `Underwriting Profit Margin` (56) — and D4's acronyms `PAP`, `HO`,
   `CGL`, `ALM`, `IPS` and `WC`. I'd include them. `Premises and Operations Liability` and `Products and
   Completed Operations Liability` (batch 52) are linked only from hand-written DISC-RM, so they need pages of
   their own; I'd leave them to Phase D.

### 10.2 How it would run

- Seven writing groups, one commit each, grouped by topic so each group shares one vocabulary: ISO forms and
  The Institutes' terms for G1–G2, the CIA/NAIC/ILA vocabulary for G3–G4, Fabozzi and the CFA Institute's *Portfolio Management in Practice* for G5, Skwire for
  G6 and McGill/Morneau Shepell for G7. Order: G1 and G2 first, since later pages link them; then G3 and G4;
  then G5, G6 and G7.
- Every page follows §4 (as Phase B did): worked numbers recomputed in Python, `verify_check.py --sync`
  (status `unverified`), and a frontmatter `aliases:` list where a target is folded in. Existing pages get no
  frontmatter edit, so no verified page goes stale; their aliases go in `scripts/concept_aliases.json` only.
- Then one commit for the alias table, namesakes and noise set, and one for the guide re-render.
- Each commit is gated by the template and full-sentence check, a KaTeX render of every formula,
  `validate_links.py --studiable`, `syllabus_lint.py`, `verify_check.py`, and `npm test` + `npm run build`
  in `quiz/`. The finish line is `find_concept_gaps.py --check` over the 202 targets other than `Total Risk` exiting 0.
- Each group's commit lists its pages and any facts stated from memory, for your review (D5).

### 10.3 New pages by writing group (69)

A name in *italics* after a page is a target that becomes its alias.

**G1 — Personal and commercial lines coverages (DISC-IA, DISC-RM, GI-302)** · 15 pages

- `Personal Auto Policy` ← *Automobile Insurance*
- `Auto Physical Damage Coverage`
- `Homeowners Policy`
- `Property Insurance` ← *Loss Payment*
- `Causes of Loss`
- `Commercial Property Insurance`
- `Building and Personal Property Coverage Form`
- `Business Income Coverage`
- `Commercial General Liability` — ✓ written (the example)
- `Umbrella Liability Insurance` ← *Umbrella Liability*
- `Professional Liability Insurance` ← *Professional Liability*
- `Terrorism Insurance` ← *Terrorism*
- `Policy Provisions`
- `Endorsement`
- `Coverage Analysis`

**G2 — Risk management and insurer operations (DISC-RM, CP-311)** · 12 pages

- `Loss Exposure`
- `Property Loss Exposure`
- `Liability Loss Exposure`
- `Risk Identification`
- `Risk Assessment`
- `Risk Control`
- `Insurance Operations`
- `Insurance Producer`
- `Claims Handling`
- `Underwriting Cycle`
- `Porter's Five Forces` ← *Porter's Five Force*
- `Strategic Budgeting` ← *Forecasting*

**G3 — General insurance finance, capital and ERM (GI-201, GI-301, ILA-201, CFE-101, CP-321, CP-351, RET-201)** · 7 pages

- `Premium Liability`
- `Catastrophe Risk Load`
- `Financial Economics`
- `Regulatory Capital` ← *Required Capital*, *Capital Requirement*, *Capital Need*, *Financial Capital*
- `Economic Capital`
- `Risk Diversification`
- `Asset-Liability Management` ← *Asset Liability*

**G4 — Life products, valuation and reinsurance (FAM, ILA-101, ILA-201, CP-341)** · 8 pages

- `Standard Actuarial Notation`
- `Experience Study` ← *Past Experience*
- `Embedded Value` ← *New Business*, *Insurance Enterprise*
- `In-Force Management` ← *Inforce*, *Active In-Force*, *Fundamental Strategy*
- `Policyholder Dividend`
- `Longevity Risk` ← *Longevity*
- `Principles-Based Reserving` ← *Principles-Based Reserve*
- `Credit for Reinsurance` ← *Regulatory Framework*

**G5 — Investments (INV-101, INV-201, RET-101)** · 7 pages

- `Real Estate`
- `Private Equity`
- `Asset Allocation`
- `Passive Management` ← *Indexing*
- `Active Management` ← *Active Strategy*
- `Performance Measurement`
- `Embedded Option`

**G6 — Health (GH-101, GH-201C/U, GH-301, CP-321)** · 13 pages

- `Group Health Insurance` ← *Health Insurance Contract*
- `Group Life Insurance` ← *Group Life*
- `Disability Income Insurance` ← *Disability Income*
- `Long-Term Care Insurance` ← *Long Term Care*
- `Manual Rate` ← *Base Rate*, *Rating Manual*
- `Retiree Group Benefits` ← *Retiree Group Benefit*, *Retiree Health*, *Post-Retirement*, *Post-Employment Benefit*, *Employer Liability*
- `Asset Adequacy Analysis` ← *Asset Adequacy*, *Liability Cash Flow*
- `Investment Income`
- `Health Care System` ← *Funds Flow*, *Market Power*
- `Medicare`
- `Medicaid`
- `Utilization`
- `Provider Reimbursement` ← *Reimbursement*

**G7 — Retirement (RET-101, RET-201, RET-301)** · 7 pages

- `Investment Policy Statement` ← *Investment Policy*, *Plan Investment*, *Retirement Plan Investment*
- `Plan Merger and Spin-Off` ← *Plan Merger*, *Spin-Off*
- `Multi-Employer Plan` ← *Multi-Employer*, *Single Employer*
- `Canadian Pension Legislation` ← *Regulatory Policy*, *Tax Legislation*
- `Plan Termination` ← *Wind-Up*, *Termination-wind-up*
- `Asset Valuation Method` ← *Asset Valuation*
- `Going-Concern Valuation` ← *Ongoing Plan*
### 10.4 Targets an existing page already covers (92)

<details><summary>Alias table entries — target → existing page</summary>

| Target | Existing page |
|---|---|
| `Log-Normal` | Lognormal Distribution |
| `Stop-Loss Insurance` | Stop-Loss Reinsurance |
| `Reinsurance Coverage` | Reinsurance |
| `Reinsurer` | Reinsurance |
| `Unpaid Unallocated Loss Adjustment Expense` | Unallocated Loss Adjustment Expenses ULAE |
| `Exposure Data` | Exposure Base |
| `Ultimate Claim` | Ultimate Loss |
| `Ultimate Value` | Ultimate Loss |
| `Large Claim` | Large Loss |
| `Claim Settlement` | Settlement Rate |
| `Investigative Testing` | Data Diagnostic Analysis |
| `Berquist-Sherman Data` | Berquist-Sherman Method |
| `Claim Frequency` | Frequency |
| `Trend Rate` | Trend |
| `Trending` | Trend |
| `Credit Rating Agency` | Rating Agency |
| `Claim Liability` | Unpaid Claims |
| `Insurance Liability` | Insurance Contract Liabilities |
| `Financial Instrument` | Financial Asset Classification |
| `Reporting Standard` | Financial Reporting |
| `Financial Reporting Standard` | Financial Reporting |
| `Insurance-reinsurance` | Reinsurance Accounting |
| `Credit Score` | Credit-Based Insurance Scoring |
| `Regulatory Environment` | Insurance Regulation |
| `Development Pattern` | Loss Development |
| `Excess Limit` | Excess Loss Development Factor |
| `Layer` | Layer of Insurance |
| `Reinsurance Contract` | Reinsurance |
| `Reinstatement Premium` | Reinstatements |
| `Retrospectively Rated Policy` | Retrospective Rating |
| `Claims-Made Policy` | Claims Made Coverage |
| `Deductible Option` | Deductible Rating |
| `Premium Asset` | Retrospective Premium Reserve |
| `Insurer Financial Health` | Financial Health |
| `Annual Statement` | NAIC Annual Statement |
| `US Regulatory` | State and Federal Insurance Regulation |
| `Reinsurance Arrangement` | Reinsurance Transaction |
| `Reinsurance Treaty` | Treaty Reinsurance |
| `Insolvency` | Solvency |
| `Yearly Renewable Term` | Reinsurance Transaction |
| `Funds Withheld Arrangement` | Reinsurance Transaction |
| `Modified Coinsurance` | Reinsurance Transaction |
| `Contribution Pension Plan` | Defined Contribution Plan |
| `Retirement Financial Security` | Retirement Plan |
| `Whole Life Annuity` | Life Annuity |
| `Annuity Payment` | Life Annuity |
| `Claims Acceleration Approximation` | Fractional Age Assumption |
| `Individual Life` | Life Insurance |
| `Economic Value Creation` | Economic Value |
| `Valuation Standard` | Valuation Principle |
| `Life Insurance Risk` | Insurance Risk |
| `Own Risk Solvency Assessment` | ORSA |
| `US GAAP` | GAAP |
| `Annuity Product` | Annuity Contract |
| `Individual Life Insurance` | Life Insurance |
| `US Statutory` | Statutory Accounting Principles |
| `Default Risk` | Credit Risk |
| `Target Return` | Immunization |
| `Asset Portfolio` | Portfolio |
| `Counterparty` | Credit Risk |
| `Variable Annuity` | Equity-Linked Insurance |
| `Asset Pricing` | Risk-Neutral Valuation |
| `Unearned Premium Reserve` | Unearned Premium |
| `Claim Reserves Held` | Claim Reserve |
| `Long Duration Health Contract` | Health Insurance |
| `Long Duration Contract` | Long-Term Insurance Coverage |
| `Data Source` | Data Quality |
| `Critical Metrics` | Actual vs Expected Analysis |
| `Eligibility Requirement` | Underwriting |
| `Funding Mechanism` | Funding |
| `Funding Case-Specific Risk` | Funding |
| `Health Insurer` | Insurer |
| `Disability Benefit` | Social Insurance |
| `Government Programs Providing Health` | Social Insurance |
| `Insurance Company Financial Statement` | Financial Statements |
| `GAAP Statement` | GAAP |
| `Filing` | Rate Regulation |
| `Policy Making Process` | Insurance Regulation |
| `Data Resource` | Data Quality |
| `Traditional Valuation` | Claim Reserve |
| `Decision-Making Process` | Decision-Making |
| `Risk Limit` | Risk Appetite |
| `Legal Risk` | Operational Risk |
| `Financial Performance` | Key Financial Measures |
| `Savings Plan` | Defined Contribution Plan |
| `Plan Feature` | Plan Design |
| `Retirement Income` | Replacement Ratio |
| `Sponsored Plan` | Retirement Plan |
| `Investment Option` | Defined Contribution Plan |
| `Sponsor Risk` | Plan Sponsor |
| `Retirement Income Plan` | Retirement Plan |
| `Investment Risk` | Market Risk |

</details>

### 10.5 Skipped — not concepts (12)

`Claim Amounts Paid`, `Future Cost`, `Continuous Payment Frequency`, `Claim Data`, `Contracts Described`, `Project Financial`, `Physicians Play`, `Provider Systems Compete`, `United State`, `Applicable Law`, `Third Party`, `Organization's Ability`.


## 11. Phase C record (2026-10-09)

**Outcome.** All 202 Phase C targets other than `Total Risk` resolve (`find_concept_gaps.py --check` over them
exits 0): 69 new pages, 160 alias-table entries and 5 namesakes, and 12 targets reclassified as link noise.
`Total Risk` (GH-101's "Total Risk Analysis") is left unresolved, as agreed. Links resolving on the study guides
rose from 2,968 to 3,383, and missing concepts fell from 690 to 472 (Tier 2: 1, `Total Risk`). The 23
re-rendered guides keep their text word for word (279 link targets moved). Every page passed the template and
full-sentence check, a KaTeX render of every formula (1,409 on the 68 group pages), `verify_check.py` and the
link check; the full app suite (197 files, 3,566 tests), `npm run build`, `syllabus_lint.py` (0 errors;
warnings 2,868 → 2,463), `syllabus_write.py --all --check` and `validate_links.py --studiable` all pass. Each
writer recomputed its worked numbers in Python, and I recomputed a sample (the sprinkler cost-benefit NPV and
break-even). All 69 pages are `unverified` and need human review.

**After merging main (2026-10-10).** Main had regenerated and fact-checked the same 23 guides (single words with
no page are no longer linked; the guides were re-recorded as verified). The merge takes main's guides and
re-renders them through the Phase C alias table: the words are byte-identical to the verified versions, 238 links
are retargeted and 39 newly linked, and each guide's pass is re-recorded as verified against its cited syllabus
PDF (run 2026-10-10T00:02Z/6b32). Phase C's 202 targets still resolve. Main's new phrase cutting creates a few new
gaps that are follow-ups, not Phase C: `Defined Benefit` and `Defined Contribution` (Tier 1),
`Defined Contribution Pension Plan`, `Rated Policy` (from "retrospectively rated policies"), `Provider System`,
`Actual Profit` and `Prescriptive Analytics` (Tier 2). Most want an alias to an existing page.

**How it ran.** Seven writing groups, with G1, G2 and G6 split in half, so ten writers worked in parallel. A
usage limit stopped the first run after eight drafts; the second run re-checked those drafts and wrote the rest.
Each half-group was committed as it passed. Pages run about 1,045–1,526 words counting the LaTeX, against the
approved example's 1,549.

**Points for the reviewer** — facts the writers stated from memory (each group's commit lists its own):
- ISO form details on the G1 pages (PAP definitions and other-insurance rules, HO-3's 10% and 50% defaults and
  16 named perils, the causes-of-loss forms, BPP debris removal and vacancy rules, business income's 72-hour
  wait and 120-day maximum period of indemnity) and TRIA's figures (20% deductible, 80% share, \$200M trigger,
  \$100B cap, authorization through 2027). The DISC readings themselves could not be read.
- The Institutes' lists on the G2 pages (elements and types of loss exposure, identification methods, assessment
  tools, risk control goals and services, claims-process steps) and Koller's value driver formula.
- Regulatory figures: U.S. life RBC formula and action levels, LICAT's scalar, VM-20's reserve and exclusion
  tests, the NAIC credit-for-reinsurance categories and covered agreements, OSFI's unregistered-reinsurance rules.
- Health program parameters: Medicare Parts A-D, MA benchmarks and the 5.9% coding adjustment, the FMAP formula
  and expansion and CHIP matches, RBRVS and ACO rules, the LTC 2-of-6 ADL trigger.
- Pension law: IRC 414(l), MPPAA withdrawal liability, PBSA scope, Ontario's PfAD and 85% solvency threshold,
  PA = 9 x BE - 600.
- Sources read: the CIA Educational Note on premium liabilities (2016), Mango (1998) and D'Arcy & Dyer (1997)
  for G3. Not read: INV101-104-25 (the "hidden dangers of passive" bullet is general knowledge) and GI-301's
  Friedland Ch. 25.

**Overlaps and choices worth a look:**
- `Retiree Group Benefits` leads with IAS 19 rather than ASC 715-60, because CP-321's retiree readings are Canadian.
- `Premium Liability` overlaps the 6C pages `Premium Deficiency` and `Deferred Policy Acquisition Expenses` and agrees
  with them; `Asset-Liability Management` links the FM immunization pages; `Standard Actuarial Notation` overlaps the
  FAM life-contingency pages.
- Two links to `Inflation` were removed from G5 pages: that page is about loss inflation, not price inflation.
- `Decision-Making` (120 words, no formula or example) now appears on the stub list, because the alias
  `Decision-Making Process` sends two guides to it.

**Follow-ups noticed** (not done — outside Phase C's targets):
- Hand-written DISC guides link pages that still don't exist and that no alias can reach: `SWOT Analysis`,
  `Insurtech`, `Period of Restoration`, `Directors and Officers Liability Insurance`, `Terrorism Risk Insurance
  Program`, `Premises and Operations Liability`, `Products and Completed Operations Liability`, `Medical Payments
  Coverage`, `Actual Cash Value`, `Loss Settlement Provisions`, `COPE`, `Business Auto Coverage`. Each needs a
  page or a guide edit (Phase D).
- `Canadian Institute of Actuaries (CIA)` is close to empty (25 words); several RET pages link it.
- The existing `Shapley Value` page is written for SHAP; `Catastrophe Risk Load` links it for the game-theory definition.

## 12. Phase D plan (2026-10-10)

Phase D is Tier 3: the 441 single-link targets in pinned batches 50–109, plus the 8 Tier 1 and Tier 2 targets that
main's phrase cutting created after Phase C (`Defined Benefit`, `Defined Contribution`, `Rated Policy`, `Total Risk`,
`Actual Profit`, `Provider System`, `Prescriptive Analytics`, `Defined Contribution Pension Plan`). That is 449
targets. Eight triage agents, one per domain, read each target in its objective sentence and checked it against the
1,140 existing concept pages; I merged their results across domains. Approved by the request to implement Phase D
with D2's alias rule (the linked spelling goes in the page's `aliases:` and in `scripts/concept_aliases.json`, then the
development guides are re-rendered in their own commit).

| Outcome | Targets | Pages |
|---|---|---|
| A new page under the target's own name | 121 | 121 new |
| A new page under a better title; the target becomes its alias (D2) | 51 | 49 new |
| Folded into another Phase D page; alias only | 60 | — |
| An existing page already covers it; alias only | 194 | — |
| Not a concept; skip (D3) | 22 | — |
| Can't identify the concept; leave unresolved (`Total Risk`, as agreed in Phase C) | 1 | — |
| **Total** | **449** | **170 new** |

### 12.1 Judgment calls

1. **The hand-written DISC guides get pages under their exact names** (47 targets: 21 DISC-IA, 15 DISC-RM, 11
   DISC-DA), as in Phase C §10.1. Five of them overlap an existing page: `Actual Cash Value` (`Replacement Cost`),
   `Terrorism Risk Insurance Program` (`Terrorism Insurance`), `Table Join` (`Relational Database`), `Period of
   Restoration` (`Business Income Coverage`) and `SWOT Analysis` (`Porter's Five Forces`). Each was written to keep to
   its own concept and to link the existing page rather than repeat it, since editing a verified hand-written guide
   was out of scope.
2. **Cross-domain merges.** `Indexed Annuity` serves INV-201 and ILA-101 (alias *Index-Linked Credit*). One
   `Life Insurance Company Taxation` page serves ILA-201U, ILA-201I and GH-201C (*Taxable Income*, *Corporate
   Taxation*, *US Company Tax Rule*). Four GI-302 and GI-201 targets point at DISC pages, whose briefs were widened to
   serve them: *Cyber Risk* → `Cyber Insurance`, *Commercial Auto Insurance* and *ISO Commercial Automobile Policy* →
   `Business Auto Coverage`, *International Business* → `International Insurance`.
3. **Five namesakes** keep generic words exam-specific: `funding requirement` (GI-101 → `Self-Insurance Funding`,
   elsewhere `Funding`), `life insurance reserve` (ILA-101 → `Commissioners Reserve Valuation Method`, elsewhere
   `Policy Value`), `government regulation` and `reporting requirement` (RET-301 → `Canadian Pension Legislation`)
   and `cap` (INV-201 → `Payoff`, elsewhere `Cap on Non-Pecuniary Damages`).
4. **A few bare words from the ambiguous table are aliased** where the context is clear: `IAA`, `OTC` → `Derivative
   Instrument`, `Lemma` → `Itō Calculus`, `Put` and `Floor` → `Payoff`, `Collar` → `Option Trading Strategy`. After the
   re-render they land only on INV-201, plus FAM's "puts and calls", which means put options.
5. **Aliases onto a page from another jurisdiction or line**, the trade-off Phases B and C accepted: *Signing
   Actuary* → `Appointed Actuary Responsibilities`, *Premium Deficiency Reserve* → `Premium Deficiency`,
   *Guaranty Association* → `Guaranty Funds`, *Reinsurance Counterparty Credit Risk* → `Reinsurance Credit Risk`,
   *Market Conduct Compliance Activity* → `Market Conduct Regulation`, *Organizational Decision-Making* →
   `Decision-Making` (a stub).
6. **Skip 22 targets that name no concept** (list below); they join the hand-reviewed noise set.
7. **Re-render 26 generated guides** after the alias table grows. Phase B/C precedent: words unchanged, each guide's
   pass re-recorded as verified against its syllabus PDF.

### 12.2 How it ran

- 25 writing groups (W01–W25) of 6–9 pages, each sharing one reading's vocabulary, written by parallel agents to the
  §4 template and the writer brief: worked numbers recomputed in Python, `verify_check.py --sync` (status
  `unverified`), a template check (§4 shape, bold labels with colons, links that resolve) and a KaTeX render of
  every formula through the app's own `normalizeVaultMath` + remark-math pipeline. One commit per group, listing the
  facts its writer stated from memory.
- Then one commit for the noise set, one for the alias table, one for the re-render, and a follow-up for slash
  phrases.

### 12.3 New pages by writing group (170)

A name in *italics* after a page is a target (or a second spelling) that becomes its alias.

**W01 — Specialty liability and commercial coverages** (DISC-IA, GI-201, GI-302) · 8 pages

- `Directors and Officers Liability Insurance`
- `Employment Practices Liability Insurance`
- `Fiduciary Liability Insurance`
- `Environmental Insurance`
- `Aircraft Insurance`
- `Cyber Insurance` ← *Cyber Risk*
- `International Insurance` ← *International Business*
- `Terrorism Risk Insurance Program`

**W02 — Tort law for insurance professionals** (DISC-IA) · 6 pages

- `Negligence`
- `Premises Liability`
- `Intentional Tort`
- `Strict Liability`
- `Products Liability`
- `Compensatory Damages`

**W03 — Policy concepts and personal-lines coverages** (DISC-IA) · 7 pages

- `Insurable Risk`
- `Actual Cash Value`
- `Loss Settlement Provisions`
- `Medical Payments Coverage`
- `Health Insurance Plans`
- `Common Policy Conditions`
- `Blanket Insurance`

**W04 — Commercial underwriting** (DISC-RM, GI-302) · 7 pages

- `Underwriting Authority`
- `Underwriting Policy`
- `Period of Restoration`
- `Premises and Operations Liability`
- `Products and Completed Operations Liability`
- `Commercial Crime Insurance`
- `Business Auto Coverage` ← *Commercial Auto Insurance*, *ISO Commercial Automobile Policy*

**W05 — Insurer operations, distribution and strategy** (DISC-RM) · 7 pages

- `Organizational Resilience`
- `Business Continuity Management`
- `Insurer Goals and Constraints`
- `Types of Insurers`
- `Insurance Marketing`
- `Insurance Distribution Systems`
- `SWOT Analysis`

**W06 — Data management and SQL** (DISC-DA) · 6 pages

- `Table Join`
- `Database Index`
- `User-Defined Function`
- `Data Mart`
- `Structured Data`
- `Data Preparation`

**W07 — Data governance, ethics and digitization** (DISC-DA, DISC-RM) · 6 pages

- `Data Documentation`
- `Statistical Plan`
- `Data Validation`
- `Web Scraping`
- `Data Ethics`
- `Insurtech`

**W08 — ERM risk identification and non-financial risk (CFE-101)** (CFE01) · 6 pages

- `Emerging Risk`
- `Key Risk Indicator` ← *Monitoring Mechanism*
- `Compounding Risk`
- `Contagion Risk` ← *Contagion-Related Risk*
- `Non-Financial Risk`
- `Internal Control` ← *Organizational Process*

**W09 — Strategic management and decision-making (CP-311, CFE-101)** (CFE01, CP-311) · 6 pages

- `External Environment` ← *Business Environment*, *Market Opportunity*
- `Business-Level Strategy`
- `Competitive Dynamics`
- `Corporate-Level Strategy`
- `Cognitive Bias` ← *Cognitive Biase*
- `Decision Analysis` ← *Uncertain Condition*

**W10 — Corporate finance, accounting and operations (CFE-201, CP-311)** (CFE-201, CP-311) · 6 pages

- `Corporate Finance`
- `Capital Budgeting`
- `Mergers and Acquisitions` ← *External-inorganic Growth Strategy*
- `Foreign Currency Translation` ← *Foreign Exchange Rate*
- `Managerial Accounting` ← *Distort Perceived Performance*, *Drive Decision Making*
- `Operational Excellence` ← *Business Process*, *Operational Process*

**W11 — GI actuarial practice, reserving and reinsurance** (GI-201, GI-301, GI01) · 7 pages

- `Generalized Cape Cod Method` ← *Generalized Cape Cod*
- `Self-Insurance Funding` ← *Funding Requirement*
- `Risk Transfer Testing`
- `Catastrophe Model Output` ← *Catastrophe Modeling Output*
- `Professional Judgment`
- `International Actuarial Association` ← *Professionalism Principle*
- `Behavioral Finance`

**W12 — GI legal environment and U.S. coverages** (GI-201, GI-302) · 6 pages

- `Insurance Law`
- `Social Inflation` ← *Tort Trend*
- `International Legal Environment`
- `Transnational Tort Litigation` ← *Tort Law Environment*
- `Employers Liability Insurance` ← *ISO WC*
- `Specialty Insurance Coverage`

**W13 — Health benefits products and pricing (GH-101, CP-321, GH-201C)** (CP-321, GH01) · 8 pages

- `Medical Cost Trend` ← *Medical Cost Trend Experience*
- `Pharmacy Benefit` ← *Prescription Drug*
- `Product Development Process`
- `Employee Benefit Plan` ← *Employee Benefit Strategy*
- `Critical Illness Insurance` ← *Critical Illness*
- `Medicare Supplement Insurance` ← *Medicare Supplement*
- `Social Security Disability Insurance` ← *Social Security Disability Income Benefit*
- `Long-Term Care Rate Increase` ← *Long Term Care Rate Increase*

**W14 — Health analytics (GH-301, GH-201U)** (GH-201U, GH-301, GH01) · 8 pages

- `Health Risk Adjustment` ← *Risk Score*, *Normalize Population Claims Experience*, *Reflects Patient Risk*, *Risk Assessment Mechanism*
- `Care Management Program` ← *Healthcare Intervention*, *Care Management Situation*, *Non-Chronic Trend*
- `Medical Coding` ← *Coding Set*, *Coding Structure*, *Revenue Code*
- `Clinical Policy Bulletin`
- `Healthcare Data` ← *Healthcare Claim*, *Private Data*, *Multiple Data*, *Common Healthcare Data*
- `Accountable Care Organization`
- `Social Determinants of Health` ← *Social Determinant*, *SDOH Derived Statistics*
- `Affordable Care Act` ← *ACA Product*

**W15 — Derivative instruments and strategies** (INV-201) · 7 pages

- `Derivative Instrument`
- `Central Clearing` ← *Derivatives Trading*
- `Daily Settlement` ← *Daily Settle*, *Daily Margin Variation*
- `Option Trading Strategy` ← *Derivatives Strategy*, *Call Spread*, *Put Spread*, *Butterfly Spread*, *Collar*, *Strangle*
- `Exotic Option` ← *Asian Option*
- `Swaption`
- `Option Greeks` ← *Cross Greek*

**W16 — Stochastic calculus and valuation theory** (INV-201) · 6 pages

- `Itō Calculus` ← *Stochastic Calculus Theory*, *Isometry*
- `Stochastic Differential Equation`
- `Martingale`
- `Girsanov's Theorem`
- `Numeraire`
- `Arrow-Debreu Security` ← *Arrow-Debreau Security*, *Incomplete Market*

**W17 — Volatility, numerical methods and index-linked products** (CP-312, INV-201) · 7 pages

- `Euler-Maruyama Discretization` ← *Numerical Discretization*, *Transition Density*
- `Model Calibration` ← *Observed Price*, *Traded Security*
- `Volatility Smile` ← *Modeling Smile*, *Local Volatility*
- `Stochastic Volatility`
- `Indexed Annuity` ← *Index-Linked Credit*
- `Structured Product`
- `Target Volatility Fund` ← *Fund Performance*

**W18 — Fixed income and credit (INV-101)** (INV01) · 7 pages

- `Corporate Bond`
- `Leveraged Loan`
- `Mortgage Loan` ← *Residential Mortgage*
- `Mortgage-Backed Security` ← *Mortgage-backed Security*
- `Private Debt`
- `Fixed Income Portfolio` ← *Fixed Income Investment*, *Enhance Yield*
- `Credit Risk Modeling`

**W19 — Portfolio management and ALM (INV-101, CP-351)** (CP-351, INV01) · 9 pages

- `Asset Class`
- `Public Equity`
- `Hedge Fund`
- `Portfolio Management Process` ← *Investment Governance Structure*
- `Institutional Investor`
- `Interest Rate Derivative`
- `ALM Risk`
- `ALM Failure`
- `Long-Tail Liability` ← *Long-Tail Insurance Liability*

**W20 — Life reinsurance** (CP-341, ILA01) · 7 pages

- `Inforce Reinsurance`
- `Offshore Reinsurance` ← *International Reinsurance Regulatory Framework*
- `Private Equity-Backed Insurer` ← *Private Equity Backed Reinsurer*, *Private Equity Involvement*
- `Captive Reinsurance` ← *Captive Reinsurance Transaction*
- `Pension Risk Transfer` ← *PRTs-longevity Swap*
- `Reinsurance Administration`
- `Life Reinsurance Treaty` ← *Reinsurance Agreement Provision*

**W21 — Life valuation, accounting and taxation** (GH-201C, ILA-201I, ILA-201U, ILA01) · 7 pages

- `Commissioners Reserve Valuation Method` ← *Formulaic Reserve*, *Life Insurance Reserve*
- `Liability for Future Policy Benefits` ← *Term Insurance Reserve*
- `Deferred Acquisition Cost`
- `Nonforfeiture Benefit` ← *Nonforfeiture*
- `Policyholder Taxation` ← *Canadian Tax Regulation*
- `Life Insurance Company Taxation` ← *Corporate Taxation*, *Taxable Income*, *US Company Tax Rule*
- `Investment Income Tax`

**W22 — Life assumptions, products and profit analysis** (ALTAM, CP-312, ILA01) · 7 pages

- `Mortality Table Construction` ← *Modern Mortality Table*
- `Premium Persistency`
- `Term Conversion`
- `Dynamic Policyholder Behavior` ← *Dynamic Policyholder*
- `Economic Scenario Generator`
- `Life Insurance Distribution` ← *Annuity Distribution*
- `Analysis of Surplus` ← *Actual Profit*

**W23 — Retirement plan types and participant risk** (RET-201, RET-301, RET01) · 7 pages

- `Hybrid Plan`
- `Target Benefit Plan` ← *Shared Risk Plan*
- `Executive Retirement Plan` ← *Retirement Funding Alternative*
- `Public Sector Pension Plan` ← *Public Sector Employer*, *Government-sponsored Plan*
- `Retirement Risk`
- `Decumulation` ← *Decumulation Feature*
- `Investment Vehicle`

**W24 — Plan features and member options** (RET01) · 6 pages

- `Vesting` ← *Benefit Eligibility Requirement*
- `Ancillary Benefit`
- `Optional Form of Payment` ← *Payment Option*, *Optional Form*
- `Early Retirement` ← *Benefit Subsidy*
- `Postponed Retirement` ← *Late Retirement Option*
- `Employee Contribution` ← *Optional Employee Contribution*

**W25 — Pension valuation, accounting, funding and Canadian tax** (RET-201, RET-301, RET01) · 6 pages

- `Actuarial Cost Method` ← *Cost Recognition*
- `Plan Curtailment`
- `Funding Policy` ← *Stakeholders' Interest*
- `Commuted Value` ← *Portability Option*
- `Tax Treatment of Retirement Plans` ← *Tax Incentive*, *Taxpayers' Perspective*
- `Registered Retirement Savings Plan` ← *Individual Savings Plan*
### 12.4 Targets an existing page already covers (194)

<details><summary>Alias table entries — target → existing page</summary>

| Target | Existing page |
|---|---|
| `Prescriptive Analytics` | Data Analytics |
| `Capital Assessment` | Economic Capital |
| `Marginal Capital` | Risk Capital |
| `Return Trade-Off` | Business Strategy |
| `Gauge Performance` | Risk-Adjusted Performance |
| `Organization's Risk Profile` | Risk Appetite |
| `Risk Strategy` | Risk Mitigation |
| `Risk-capital Strategy` | Risk Capital |
| `Market Conduct Compliance Activity` | Market Conduct Regulation |
| `Risk Accumulation` | Concentration Risk |
| `Risk Aggregation` | Risk Diversification |
| `Optimal Capital Structure` | Capital Structure |
| `Competitive Environment` | Porter's Five Forces |
| `Financial Metrics` | Key Financial Measures |
| `Organization's Performance` | Key Financial Measures |
| `Reported Financial Statement` | Financial Statements |
| `Organization's Business Strategy` | Business Strategy |
| `Organizational Decision-Making` | Decision-Making |
| `Sustainable Growth` | Strategic Budgeting |
| `Effective Strategic Budgeting` | Strategic Budgeting |
| `Financial Budgeting` | Strategic Budgeting |
| `Forecasting Decision Making Process` | Strategic Budgeting |
| `Organization's Initiative` | Strategic Budgeting |
| `Tracking Progress` | Strategic Budgeting |
| `Conduct Investigative Testing` | Data Diagnostic Analysis |
| `Actuary's Responsibility` | Actuarial Communication |
| `Professionalism Requirement` | Professional Responsibilities of the Actuary |
| `Earnings Pattern` | Earned Premium |
| `Ultimate Premium` | Premium Audit |
| `Claim Transaction Data` | Development Triangle |
| `Influencing Average Premium Level` | Premium Trend |
| `Data Triangle` | Development Triangle |
| `Required Data` | Reserving Data Organization |
| `Case Estimate` | Case Reserves |
| `Development-Based Frequency-Severity` | Frequency-Severity Method |
| `Projected Ultimate Value` | Ultimate Loss |
| `Contingency Margin` | Profit and Contingency Provision |
| `Expense Trending` | Expense Provisions |
| `Fundamental Ratemaking` | Ratemaking |
| `Inflation-Sensitive Exposure` | Exposure Trend |
| `EU Solvency II Capital Requirement` | Solvency II |
| `Claim Handling Process` | Claims Handling |
| `Insurer Risk` | Risk Control |
| `Pricing General Insurance Policy` | Ratemaking |
| `Risk Mitigation Instrument` | Insurance-Linked Securities |
| `Mass Torts-class Action Suit` | Mass Tort |
| `Collective Insurance Industry Organization` | Government and Industry Insurance Programs |
| `Insolvency Regulation` | Solvency Regulation |
| `Insurance Actuarial Opinion` | Statement of Actuarial Opinion |
| `Pricing Property Catastrophe Cover` | Reinsurance Pricing |
| `Claims-Made Contract` | Claims Made Coverage |
| `Increased Limit Option` | Increased Limits |
| `Chain Ladder Estimator` | Mack Chain Ladder Model |
| `Parametric Estimator` | Growth Curve |
| `Reserve Variability` | Unpaid Claim Distribution |
| `Stochastic Loss Development` | Stochastic Reserving |
| `Signing Actuary` | Appointed Actuary Responsibilities |
| `Signing General Insurance Actuary` | Appointed Actuary Responsibilities |
| `NAIC Annual Statement Pages-schedule` | Annual Statement Schedules |
| `NAIC RBC` | Risk-Based Capital |
| `Statutory Financial Statement` | NAIC Annual Statement |
| `Premium Basis` | Workers Compensation Classification |
| `Insurance Department` | Insurance Regulator |
| `Insurance Commissioners' Duty` | Insurance Regulator |
| `Insurance Personnel` | Insurance Producer |
| `Licensing Requirement` | Insurance Regulator |
| `Regulatory Body` | State and Federal Insurance Regulation |
| `Rated Policy` | Retrospective Rating |
| `Legal Cases-issue` | Court Case |
| `Asset Adequacy Standard` | Asset Adequacy Analysis |
| `Asset Matching` | Asset-Liability Management |
| `Cash Flow Projection` | Asset Adequacy Analysis |
| `Mismatched Asset` | Asset-Liability Management |
| `IFRS 17, US GAAP` | Accounting Standards |
| `Data Credibility` | Credibility |
| `Base Rate Development` | Manual Rate |
| `Guaranty Association` | Guaranty Funds |
| `Policy Reserve` | Policy Value |
| `Non-Claim Reserves Held` | Reserve |
| `Premium Deficiency Reserve` | Premium Deficiency |
| `Employers Offer Retiree Group Benefit` | Retiree Group Benefits |
| `Life Plan Design` | Retiree Group Benefits |
| `Post-Employment Benefit Plan` | Retiree Group Benefits |
| `Retiree Health Valuation` | Retiree Group Benefits |
| `Service Cost` | Retiree Group Benefits |
| `Plan Provision` | Group Health Insurance |
| `Short Duration Contract` | Short-Term Insurance Coverage |
| `Case-Specific Pricing` | Experience Rating |
| `Claim Credibility` | Credibility |
| `Underwriting Situation` | Underwriting |
| `Health Insurance Company` | Life Insurance Company |
| `Insurer Financial Statement` | Financial Statements |
| `International Financial Reporting Standard` | IFRS |
| `Canadian Health Care System` | Health Care Insurance |
| `Private Group Insurance Plan` | Group Health Insurance |
| `Capital Strain` | Regulatory Capital |
| `Canadian Healthcare System` | Health Care Insurance |
| `Filing Requirement` | Rate Regulation |
| `Medicaid Program Structure` | Medicaid |
| `Medicare Benefit` | Medicare |
| `Short Duration Group` | Short-Term Insurance Coverage |
| `Utilization Rate` | Utilization |
| `Provider Payment` | Provider Reimbursement |
| `Standard Contracting` | Provider Reimbursement |
| `Health Care Cost` | Health Care System |
| `Provider System` | Health Care System |
| `Health Benefit` | Health Care System |
| `Operational Failure` | Operational Risk |
| `Dynamic Hedging` | Hedging |
| `Guarantee Cost` | Equity-Linked Insurance |
| `Hedge Strategy` | Hedging |
| `Implied Volatility` | Volatility |
| `Variable Annuity Guarantee Rider` | Equity-Linked Insurance |
| `Floor` | Payoff |
| `Pricing Derivative` | Risk-Neutral Valuation |
| `Regulatory Capital Adequacy` | Regulatory Capital |
| `Risk Identification Tool` | Risk Identification |
| `Insurance Contracts Generate Embedded Option` | Embedded Option |
| `ALM Context` | Asset-Liability Management |
| `Asset Allocation Strategy` | Asset Allocation |
| `Extreme ALM Event` | Stress Testing |
| `Liability Profile` | Asset-Liability Management |
| `Transferring Risk` | Risk Transfer |
| `Structured Credit Product` | Structured Finance |
| `Passive Strategy` | Passive Management |
| `Asset Benchmark` | Performance Measurement |
| `Optimal Portfolio Allocation` | Asset Allocation |
| `Performance Attribution Metrics` | Performance Measurement |
| `Equity-Linked Guarantee` | Equity-Linked Insurance |
| `Long-Term Insurance Business` | Long-Term Insurance Coverage |
| `Governance Best Practice` | Model Governance |
| `Governance Documentation` | Model Governance |
| `Organizational Structure` | Model Governance |
| `OSFI Requirement` | Credit for Reinsurance |
| `Reinsurance Requirement` | Credit for Reinsurance |
| `US Stat Requirement` | Statutory Accounting Principles |
| `Reinsurance Counterparty Credit Risk` | Reinsurance Credit Risk |
| `Advanced Reinsurance Transaction` | Reinsurance Transaction |
| `Annuity Coinsurance` | Reinsurance Transaction |
| `Life Insurance Yearly Renewable Term` | Reinsurance Transaction |
| `Non-Proportional Reinsurance Transaction` | Types of Reinsurance |
| `Annuity Product Design` | Annuity Contract |
| `Common Profit Metrics` | Profit Testing |
| `Pricing Insurance Product` | Profit Testing |
| `Pricing Practice` | Profit Testing |
| `Annuity Context` | Annuity Contract |
| `Annuity Liability` | Annuity Contract |
| `Common Insurance Guarantees Generate Embedded Option` | Embedded Option |
| `Duration-convexity Matching` | Redington Immunization |
| `Integrating ALM` | Asset-Liability Management |
| `Life Insurance Reinsurance Arrangement` | Reinsurance Transaction |
| `International Regulatory Framework` | Regulatory Capital |
| `Rising Interest Rate Environment` | Interest Rate Risk |
| `Annuity Insurance Product` | Annuity Contract |
| `Common Life` | Life Insurance |
| `Common Valuation` | Valuation Principle |
| `International Capital Requirement` | Regulatory Capital |
| `International Framework` | Regulatory Capital |
| `International Life Insurance Company` | Life Insurance Company |
| `Crediting Rating Agency Framework` | Rating Agency |
| `Defined Benefit` | Defined Benefit Plan |
| `Defined Contribution Pension Plan` | Defined Contribution Plan |
| `Plan Design Feature` | Plan Design |
| `Sponsor's Plan` | Plan Design |
| `Retirement Plan Design` | Plan Design |
| `Retirement Fund Asset` | Investment Policy Statement |
| `Contribution Formula` | Plan Design |
| `Participant Investment Option` | Defined Contribution Plan |
| `Plan Eligibility Requirement` | Plan Design |
| `Retirement Plan Asset` | Investment Policy Statement |
| `Benefit Adequacy` | Replacement Ratio |
| `Replacement Income` | Replacement Ratio |
| `Single Employer Sponsored Retirement Plan` | Multi-Employer Plan |
| `Social Insurance Plan` | Social Insurance |
| `Pension Valuation` | Pension Plan |
| `Cost Stability` | Asset Valuation Method |
| `Pension Benefit` | Pension Plan |
| `Periodic Valuation` | Going-Concern Valuation |
| `Cash Flow Requirement` | Investment Policy Statement |
| `Plan Sponsor Risk` | Plan Sponsor |
| `Plan Asset Composition` | Asset Allocation |
| `Single-employer Plan` | Multi-Employer Plan |
| `Asset Transfer` | Plan Merger and Spin-Off |
| `Government Regulation` | Canadian Pension Legislation |
| `Members' Right` | Canadian Pension Legislation |
| `Plan Amendment` | Canadian Pension Legislation |
| `Plan Establishment` | Canadian Pension Legislation |
| `Registered Retirement Plan` | Canadian Pension Legislation |
| `Reporting Requirement` | Canadian Pension Legislation |
| `Tax Regulation Pertaining` | Canadian Pension Legislation |
| `Pension Plan Funding` | Funding |
| `Defined Contribution` | Defined Contribution Plan |
| `Traditional Defined Benefit Plan` | Defined Benefit Plan |
| `Funding Restriction` | Canadian Pension Legislation |

</details>

### 12.5 Skipped — not concepts (22)

`Organization Optimiz`, `Evolving Quantitative`, `Making Suboptimal Individual`, `Organizational Behavior Plays`, `Real-Life Scenario`, `Syllabus Resource`, `Quality Perspective`, `Quality Viewpoint`, `Traditional Actuarial Practice`, `Portfolio's Exposure`, `Individual Security`, `Portfolio Level`, `Complex Component`, `Financial Business`, `Global Jurisdiction`, `Global Reinsurance Market`, `Common Asset`, `Challenges Insurer`, `Employee Perspective`, `Introducing Option`, `Labor Force Demographics`, `Promote Employee Behavior Consistent`.

## 13. Phase D record (2026-10-10)

**Outcome.** All 448 Phase D targets other than `Total Risk` resolve (`find_concept_gaps.py --check` over them exits
0): 170 new pages, 310 alias-table entries and 5 namesakes, and 22 targets reclassified as link noise. Links resolving
on the study guides rose from 3,390 to 3,858, and missing concepts fell from 449 to 1 (`Total Risk`). The 26
re-rendered guides keep their words exactly (327 link targets moved, 3 phrases newly linked: `IAA`, `vesting`,
`puts`), and each guide's pass is re-recorded as verified against its cited syllabus PDF (runs
2026-10-10T08:57Z/4697 and a second for the four guides the slash-phrase fix touched). Every page passed the template
check and a KaTeX render (3,910 formulas on the 170 pages, 0 problems); `verify_check.py` (0 errors, 0 warnings), the
full app suite (202 files, 3,811 tests), `npm run build`, the scripts' unit tests, `syllabus_lint.py` (0 errors;
warnings 1,402 → 946), `syllabus_write.py --all --check` and `validate_links.py --studiable` all pass. Each writer
recomputed its worked numbers in Python, and I recomputed a sample (the control-test upper bound of 12.4% for 3
exceptions in 60, and 4.9% for none). All 170 pages are `unverified` and need human review. Pages run 1,036–1,757
words counting the LaTeX (median 1,306).

**How it ran.** Eight triage agents, then 25 writers in waves of about ten. A usage limit stopped the last five groups
(W21–W25) partway; after the reset a second writer for each reviewed every draft the first had left, recomputed its
numbers and finished the group. That review found and fixed real errors on four W24 drafts (two worked values, an
inverted inequality in a trap, an interest-only factor), so the drafts were not trusted as they stood.

**Checked against a source** (the rest is AI-drafted from general knowledge; each group's commit lists what its
writer stated from memory):
- Ruhm & Brehm (2007, *Variance*) for `Risk Transfer Testing`; the IAA's "Professional Standards" Risk Book (2023)
  for `International Actuarial Association`; Ritter's behavioral finance paper (sections 1–3) for `Behavioral Finance`.
- The NAIC Medicare supplement refund calculation form for `Medicare Supplement Insurance`.
- IRC sections 807(d) and 848, Canada's Budget 2022 measures and Income Tax Act sections 211–211.1 for `Life Insurance
  Company Taxation` and `Investment Income Tax` (which falls in effect on exempt policies; the writing brief had it the
  other way round).
- General American's 1999 put-option run (`ALM Failure`), from a web search.

**Points for the reviewer** — the facts most worth checking, by area:
- *DISC courses:* nothing could be checked against The Institutes' texts. The ISO form details (IL 00 17 conditions,
  the 2018 PAP Part B, business auto symbols, crime insuring agreements, the period of restoration), D&O/EPLI/
  fiduciary provisions, TRIP's recoupment and extension dates, the tort-law cases and Restatement sections, and the
  claim-valuation factors (a reconstruction of DISC-IA 3.7).
- *Investments:* Hull 11e chapter attributions, the change-of-numeraire drift, NAIC designations, leveraged-loan and
  mortgage conventions, Heston's and CIR's Feller conditions.
- *Health:* the CMS-HCC and HHS-HCC details, ACO and ACA program parameters, SSDI's 2026 bend points (from a web
  search), the NAIC LTC rate framework and its 2025 revision.
- *Life:* Bermuda's BSCR regime, AG48, LDTI's details, the standard nonforfeiture law's allowance, Canada's 8-pay
  exemption test.
- *Retirement:* ASC 715 and IAS 19 curtailment and settlement rules, CIA section 3500's commuted-value basis, the
  RRSP and RCA rules, New Brunswick's shared risk tests.

**Overlaps worth a look:** the five DISC pages next to existing pages (§12.1); `Social Inflation` and `Nuclear Verdicts`;
`Long-Tail Liability` (life and pension sense) and `Long Tail Lines` (P&C); `Non-Financial Risk` and IFRS 17's `Risk
Adjustment for Non-Financial Risk`; `Cognitive Bias` and `Behavioral Finance` (same prospect-theory parameters);
`Employers Liability Insurance` notes that the standard form is NCCI's, though GI-302 links it as *ISO WC*.

**Follow-ups noticed** (not done — outside Phase D's targets):
- Variant links that still go through a link fix rather than the page they mean, most of them older than Phase D:
  `Decision Making`, `Financial Statement`, `Financial Report`, `Maximum Likelihood Estimate(-or)`, `Hypothesis Test`,
  `Long Term Insurance Coverage`, `Individual-joint Life Mortality`, `Insurance-reinsurance`, `Plan Sponsor'`, `Plan
  Termination-wind-Up`. Each wants an alias keyed the way the generator looks phrases up (slash and possessive forms
  kept, as the slash-phrase commit does).
- The ambiguous table still lists `SQL` and `COPE` (hand-written DISC guides, so each needs a page), `PDE`, `Forward`,
  and single words (`Accuracy`, `Test`, `Organization`, `Stakeholder`, `Provider`, `Performance`, `Coefficient`).
- `Workers Compensation Insurance` is Canadian only, but the `wc` alias sends GI-302 (U.S.) there; it may want a
  namesake or a U.S. section.
- `Risk Transfer` has nothing on pension risk transfer; the new `Pension Risk Transfer` page could be linked from it.
- `Decision-Making` is still a stub, and now more guides lean on it.

<!-- gaps:begin -->

_Generated by `python3 scripts/find_concept_gaps.py --update-plan`. Do not edit between the markers._

### Summary — where every link on the study guides goes

| Bucket | Distinct targets | Links |
|---|---|---|
| Resolve exactly (Obsidian and the app) | | 6,820 |
| Resolve only case-insensitively (Obsidian yes, app no) | | 0 |
| Resolve through a frontmatter `aliases:` | | 17 |
| **Concepts to write** (tiered and batched below) | **930** | 1,948 |
| Variant spelling of an existing page — link fix | 0 | 0 |
| Cut short — the link plus its next words names an existing page | 6 | 11 |
| Link noise — names no concept (`Cannot`, `Differ Compared`) | 6 | 14 |
| One-word target, not a term of art — triage | 39 | 78 |
| Ambiguous — needs your decision | 11 | 45 |
| Missing reading — `Resources/Books/`, Source Material only | 0 | 0 |
| **Total** | | **8,933** |

Within the concepts to write: 3 duplicate spellings merged (+0 acronyms, +0 fragments). Tier 1 / 2 / 3: **87 / 291 / 552**, in **196 batches** (86 done). Existing concept pages that are stubs: **24**.

### Missing concepts by exam

A concept linked from several exams counts once under each.

| Exam | Stage | Tier 1 | Tier 2 | Tier 3 | Total |
|---|---|---|---|---|---|
| ACIA-CAPSTONE (CIA) | development | 2 | 60 | 46 | 108 |
| PC-M1 (CIA) | development | 35 | 9 | 37 | 81 |
| FIE-M1 (CIA) | development | 43 | 20 | 11 | 74 |
| F1RET (CIA) | development | 5 | 23 | 46 | 74 |
| F2FIE (CIA) | development | 8 | 10 | 50 | 68 |
| F3BNK (CIA) | development | 7 | 19 | 39 | 65 |
| ILA-M1 (CIA) | development | 44 | 9 | 10 | 63 |
| F1FIE (CIA) | development | 5 | 19 | 34 | 58 |
| F2RET (CIA) | development | 8 | 13 | 31 | 52 |
| RET-M1 (CIA) | development | 30 | 10 | 5 | 45 |
| FIE-M2 (CIA) | development | 18 | 15 | 11 | 44 |
| GB-M1 (CIA) | development | 40 | 3 | 1 | 44 |
| GB-M2 (CIA) | development | 19 | 17 | 6 | 42 |
| F3ILA (CIA) | development | 20 | 19 | 1 | 40 |
| RET-M2 (CIA) | development | 10 | 23 | 4 | 37 |
| F1GB (CIA) | development | 3 | 14 | 19 | 36 |
| PC-M2 (CIA) | development | 4 | 8 | 22 | 34 |
| ACIA-M1 (CIA) | development | 4 | 16 | 13 | 33 |
| F3FIE (CIA) | development | 16 | 10 | 5 | 31 |
| F3PC (CIA) | development | 18 | 12 | 0 | 30 |
| F3RET (CIA) | development | 15 | 14 | 1 | 30 |
| ILA-M2 (CIA) | development | 17 | 9 | 4 | 30 |
| INV-201 (SOA) | development | 3 | 14 | 11 | 28 |
| F3GB (CIA) | development | 4 | 7 | 15 | 26 |
| F2ILA (CIA) | development | 4 | 10 | 9 | 23 |
| ACIA-M2 (CIA) | development | 2 | 6 | 14 | 22 |
| F2GB (CIA) | development | 2 | 11 | 9 | 22 |
| FAP (SOA) | development | 3 | 10 | 8 | 21 |
| DMAC (SOA) | development | 1 | 10 | 9 | 20 |
| VEE-ECON (SOA) | development | 0 | 17 | 3 | 20 |
| F1PC (CIA) | development | 1 | 11 | 6 | 18 |
| 6I (CAS) | development | 1 | 5 | 11 | 17 |
| CFE-101 (SOA) | development | 6 | 5 | 3 | 14 |
| CP-311 (SOA) | development | 1 | 7 | 5 | 13 |
| F1ILA (CIA) | development | 3 | 5 | 4 | 12 |
| RET-101 (SOA) | development | 1 | 6 | 5 | 12 |
| PAF (SOA) | development | 3 | 4 | 3 | 10 |
| RET-301 (SOA) | development | 1 | 6 | 3 | 10 |
| F2PC (CIA) | development | 2 | 5 | 0 | 7 |
| CP-321 (SOA) | development | 1 | 3 | 3 | 7 |
| CFE-201 (SOA) | development | 1 | 3 | 3 | 7 |
| VEE-AF (SOA) | development | 0 | 6 | 1 | 7 |
| RET-201 (SOA) | development | 2 | 4 | 0 | 6 |
| ASF (SOA) | development | 2 | 3 | 1 | 6 |
| FAC (SOA) | development | 1 | 3 | 2 | 6 |
| GH-301 (SOA) | development | 0 | 1 | 5 | 6 |
| CP-341 (SOA) | development | 0 | 1 | 5 | 6 |
| ILA-201U (SOA) | development | 3 | 2 | 0 | 5 |
| GH-101 (SOA) | development | 1 | 1 | 3 | 5 |
| INV-101 (SOA) | development | 2 | 2 | 1 | 5 |
| GH-201C (SOA) | development | 0 | 3 | 2 | 5 |
| GI-302 (SOA) | development | 0 | 0 | 5 | 5 |
| ILA-101 (SOA) | development | 2 | 1 | 1 | 4 |
| GI-201 (SOA) | development | 2 | 1 | 1 | 4 |
| ILA-201I (SOA) | development | 2 | 1 | 0 | 3 |
| APC (SOA) | development | 1 | 2 | 0 | 3 |
| VEE-MS (SOA) | development | 0 | 1 | 2 | 3 |
| COP (CAS) | development | 1 | 1 | 0 | 2 |
| GH-201U (SOA) | development | 0 | 2 | 0 | 2 |
| CP-312 (SOA) | development | 0 | 1 | 1 | 2 |
| 6T (CAS) | development | 0 | 0 | 2 | 2 |
| CP-351 (SOA) | development | 1 | 0 | 0 | 1 |
| GI-101 (SOA) | development | 1 | 0 | 0 | 1 |
| GI-301 (SOA) | development | 0 | 1 | 0 | 1 |

### Batches

In order. Each batch is one topic (the exam and syllabus section it is most heavily linked from); a prerequisite from another topic is pulled forward into the batch that needs it.

- **Batch 1** (Tier 1, done) · Short-term insurance (P&C, general) (ASTAM (SOA) › Reserving and Pricing for Short-Term Insurance Coverages; ASTAM (SOA) › Construction and Selection of Parametric Models) · 13 concepts: `Convolution`, `Estimator`, `Delta`, `Average Rate`, `Outstanding Claim`, `Insurance Coverage`, `Short-Term Insurance`, `Short-Term Insurance Coverage`, `Liability Insurance`, `Rate Level`, `Exposure`, `Insurance Company`, `Insurable Interest`
- **Batch 2** (Tier 1, done) · Long-term insurance (life, annuities) (ALTAM (SOA) › Embedded Options in Life Insurance and Annuity Products; ALTAM (SOA) › Pension Plans and Retirement Benefits) · 10 concepts: `Black-Schole`, `Payoff`, `Accrued Liability`, `Normal Cost`, `Health Insurance`, `Life Insurance`, `Universal Life Insurance`, `Validation`, `Reinsurance Transaction`, `Annuity Contract`
- **Batch 3** (Tier 1, done) · Long-term insurance (life, annuities) (ILA-201U (SOA) › U.S. Financial Reporting Requirements; FAM (SOA) › Premium and Policy Value Calculation for Long-Term Insurance Coverages) · 6 concepts: `Equivalence Principle`, `Fractional Age`, `Reserve`, `Valuation`, `Life Insurance Company`, `Valuation Principle`
- **Batch 4** (Tier 1, done) · Financial economics and investments (INV-201 (SOA) › Applications and Risks of Derivatives; INV-201 (SOA) › Valuation of Derivatives) · 7 concepts: `Pension Plan`, `Mortality`, `Volatility`, `Hedging`, `Delta Hedging`, `Risk Neutral`, `Put-Call Parity`
- **Batch 5** (Tier 1, done) · Health (GH-101 (SOA) › Underwriting and Funding; GH-201U (SOA) › Reserving) · 5 concepts: `Retiree`, `Underwriting`, `Funding`, `Best Practice`, `Claim Reserve`
- **Batch 6** (Tier 1, done) · Retirement (RET-101 (SOA) › Benefit Plan Structure, Features and Investments; RET-201 (SOA) › Accounting Standards) · 4 concepts: `Retirement Plan`, `Benefit Plan`, `Plan Sponsor`, `Plan Design`
- **Batch 7** (Tier 1, done) · Statistics and predictive analytics (ATPA (SOA) › Model Explainability and Communication; ATPA (SOA) › Working with Data) · 6 concepts: `Governance`, `Predictive Modeling`, `Unstructured Data`, `Hyperparameter`, `Classification Tree`, `Regularized Regression`
- **Batch 8** (Tier 2, done) · Short-term insurance (P&C, general) (ASTAM (SOA) › Aggregate Models; ASTAM (SOA) › Construction and Selection of Parametric Models) · 10 concepts: `Continuous Distribution`, `Claims Distribution`, `Discrete Severity Distribution`, `Discretized Version`, `Local Moment Matching`, `Recursive Formulas`, `Bayesian Estimation`, `Bayesian Information Criterion`, `Non-Normal Confidence Interval`, `Schwarz Bayesian Criterion`
- **Batch 9** (Tier 2, done) · Short-term insurance (P&C, general) (ASTAM (SOA) › Reserving and Pricing for Short-Term Insurance Coverages; ASTAM (SOA) › Credibility) · 10 concepts: `Policy Limit`, `Loss Reinsurance`, `Stop Loss Reinsurance`, `Bühlmann`, `Empirical Bayesian Estimation`, `Greatest Accuracy`, `Projected Loss`, `Balancing Back`, `Outstanding Claims Reserve`, `Overdispersed Poisson`
- **Batch 10** (Tier 2, to do) · Short-term insurance (P&C, general) (ASTAM (SOA) › Severity Models; DISC-IA (CAS) › 3. Common Policy Concepts) · 10 concepts: `Risk Classification Differential` ✓, `Tail Risk`, `Mean Excess` ✓, `New Distribution` ✓, `Generalized Extreme` ✓, `Generalized Pareto Distribution` ✓, `Extreme Value Distribution` ✓, `Splicing` ✓, `Insurance to Value` ✓, `Replacement Cost` ✓
- **Batch 11** (Tier 2, done) · Short-term insurance (P&C, general) (DISC-IA (CAS) › 4. Personal Auto Policy; DISC-IA (CAS) › 5. Homeowners Property Coverage) · 10 concepts: `Personal Auto Policy`, `Auto Physical Damage Coverage`, `Endorsement`, `Homeowners Policy`, `Causes of Loss`, `Building and Personal Property Coverage Form`, `Coverage Analysis`, `Commercial General Liability`, `Business Income Coverage`, `Umbrella Liability`
- **Batch 12** (Tier 2, done) · Short-term insurance (P&C, general) (DISC-RM (CAS) › 5. Insurance as a Risk Management Technique; DISC-RM (CAS) › 11. Underwriting Other Types of Coverage) · 10 concepts: `Umbrella Liability Insurance`, `Risk Control`, `Claims Handling`, `Underwriting Cycle`, `Risk Identification`, `Loss Exposure`, `Liability Loss Exposure`, `Property Loss Exposure`, `Insurance Operations`, `Insurance Producer`
- **Batch 13** (Tier 2, done) · Short-term insurance (P&C, general) (FAM (SOA) › Parametric Estimation; FAM (SOA) › Pricing and Reserving for Short-Term Insurance Coverages) · 10 concepts: `Censored Data`, `Frequency Distribution`, `Individual Data`, `Grouped Data`, `Adjusting Premium`, `Contingencies Loading`, `Ratemaking Data`, `Individual Risk`, `Shape Parameter`, `Desirable Property`
- **Batch 14** (Tier 2, to do) · Short-term insurance (P&C, general) (FAM (SOA) › Short-Term Insurance and Reinsurance Coverages; FAM (SOA) › Severity, Frequency, and Aggregate Models) · 10 concepts: `Log-Normal` ✓, `Stop-Loss Insurance`, `Reinsurance Coverage` ✓, `Reinsurer` ✓, `Claim Amounts Paid` ✓, `Unpaid Unallocated Loss Adjustment Expense` ✓, `Future Cost` ✓, `Exposure Data` ✓, `Ultimate Claim` ✓, `Ultimate Value` ✓
- **Batch 15** (Tier 2, done) · Short-term insurance (P&C, general) (GI-101 (SOA) › Projecting Ultimate Claims; GI-101 (SOA) › Trending) · 10 concepts: `Large Claim`, `Claim Settlement`, `Investigative Testing`, `Berquist-Sherman Data`, `Claim Frequency`, `Trend Rate`, `Trending`, `Credit Rating Agency`, `Claim Liability`, `Insurance Liability`
- **Batch 16** (Tier 2, done) · Short-term insurance (P&C, general) (GI-201 (SOA) › Financial Reporting; GI-201 (SOA) › Regulatory Environment) · 10 concepts: `Financial Instrument`, `Reporting Standard`, `Financial Reporting Standard`, `Insurance-reinsurance`, `Automobile Insurance`, `Credit Score`, `Regulatory Environment`, `Catastrophe Risk Load`, `Development Pattern`, `Excess Limit`
- **Batch 17** (Tier 2, done) · Short-term insurance (P&C, general) (GI-301 (SOA) › Specialized Ratemaking Topics; GI-301 (SOA) › Reinsurance) · 10 concepts: `Layer`, `Premium Liability`, `Reinsurance Contract`, `Reinstatement Premium`, `Retrospectively Rated Policy`, `Claims-Made Policy`, `Deductible Option`, `Premium Asset`, `Insurer Financial Health`, `Annual Statement`
- **Batch 18** (Tier 2, done) · Short-term insurance (P&C, general) (GI-302 (SOA) › U.S. General Insurance Products and Coverages) · 6 concepts: `Property Insurance`, `Loss Payment`, `Professional Liability`, `Commercial Property Insurance`, `Policy Provisions`, `Terrorism`
- **Batch 19** (Tier 2, done) · Long-term insurance (life, annuities) (ALTAM (SOA) › Embedded Options in Life Insurance and Annuity Products; INV-101 (SOA) › Portfolio Construction, Management, and Assessment) · 10 concepts: `Guaranteed Minimum Death Benefit`, `Options Embedded`, `Rebalancing`, `Discrete-Time Rebalancing`, `Equity-Linked Life Insurance Cash Flow`, `Equity-Linked Life Insurance Guarantee`, `Guaranteed Minimum Accumulation-maturity Benefit`, `Guaranteed Minimum Income Benefit`, `Guaranteed Minimum Maturity Benefit`, `Guaranteed Minimum Withdrawal Benefit`
- **Batch 20** (Tier 2, done) · Long-term insurance (life, annuities) (ALTAM (SOA) › Pension Plans and Retirement Benefits; ALTAM (SOA) › Joint Life Insurance and Annuities) · 10 concepts: `Replicating Portfolio`, `Future Lifetime`, `Joint-Life Mortality`, `Joint Live`, `Time-To-Status-Failure Random Variable`, `Retirement Benefit`, `Benefits Payable`, `DB Plan`, `Early Exit`, `Accrued Benefit`
- **Batch 21** (Tier 2, done) · Long-term insurance (life, annuities) (ALTAM (SOA) › Pension Plans and Retirement Benefits; CP-321 (SOA) › Retiree Group Benefits) · 10 concepts: `Age Retirement`, `Career Average Earning`, `Career Average Revalued Earning`, `Plan Participant`, `DC Plan Participant`, `Final Average Salary`, `Pension Plan Valuation`, `Projected Unit Credit`, `Required Contribution`, `Required Contribution Rate`
- **Batch 22** (Tier 2, done) · Long-term insurance (life, annuities) (ALTAM (SOA) › Premium and Policy Valuation for Long-Term State-Dependent Coverages; ALTAM (SOA) › Pension Plans and Retirement Benefits) · 10 concepts: `Salary Scale`, `Service Table`, `Target Replacement`, `Traditional Unit Credit`, `Policy Value`, `Long-Term Health Insurance`, `Single Life`, `State-Dependent Insurance`, `State-Dependent Life Insurance`, `State-Dependent Cash Flow`
- **Batch 23** (Tier 2, done) · Long-term insurance (life, annuities) (ALTAM (SOA) › Profit Analysis; ALTAM (SOA) › Premium and Policy Valuation for Long-Term State-Dependent Coverages) · 10 concepts: `Thiele's Differential Equation`, `Three-Term Woolhouse Approximation`, `Profit Margin`, `Internal Rate`, `Profit Testing`, `Discounted Payback Period`, `Emerging Surplus`, `Term Life`, `Long-Term Life`, `Profit Signature`
- **Batch 24** (Tier 2, done) · Long-term insurance (life, annuities) (ALTAM (SOA) › Survival Models for Contingent Cash Flows; ALTAM (SOA) › Profit Analysis) · 10 concepts: `Profit Vector`, `Markov Multiple`, `Continuous Time Markov`, `Multiple Decrement`, `Transition Intensity`, `Approximate Confidence Interval`, `Asymptotic Property`, `Continuing Care Retirement Community`, `Continuous Time Markov Multiple`, `Deconstruct Multiple Decrement Table`
- **Batch 25** (Tier 2, done) · Long-term insurance (life, annuities) (ALTAM (SOA) › Survival Models for Contingent Cash Flows) · 10 concepts: `Discrete Time Transition Probability`, `Heterogeneity`, `Individual-joint Life Mortality`, `Kolmogorov's Forward Equation`, `Long-Term Health Insurance Benefit`, `Long-Term Insurance Benefit`, `Mortality Curve`, `Mortality-morbidity`, `Piecewise Constant Transition Intensity`, `Single Decrement`
- **Batch 26** (Tier 2, done) · Long-term insurance (life, annuities) (ALTAM (SOA) › Universal Life Insurance; ALTAM (SOA) › Survival Models for Contingent Cash Flows) · 10 concepts: `State-Contingent Life`, `State-Dependent Probability`, `Account Value`, `Deterministic Profit Testing`, `Cashflow`, `Lapse`, `No-Lapse Guarantee`, `Universal Life Contract`, `Universal Life Policy`, `Insurance Product`
- **Batch 27** (Tier 2, done) · Long-term insurance (life, annuities) (CP-341 (SOA) › Types of Reinsurance Arrangements and Methods; CP-341 (SOA) › Key Accounting and Regulatory Considerations) · 10 concepts: `Regulatory Framework`, `US Regulatory`, `Reinsurance Arrangement`, `Reinsurance Treaty`, `Insolvency`, `Yearly Renewable Term`, `Funds Withheld Arrangement`, `Modified Coinsurance`, `Contribution Pension Plan`, `Retirement Financial Security`
- **Batch 28** (Tier 2, done) · Long-term insurance (life, annuities) (FAM (SOA) › Mortality Models; FAM (SOA) › Premium and Policy Value Calculation for Long-Term Insurance Coverages) · 10 concepts: `Individual Live`, `Complete Future Lifetime Random Variable`, `Mortality Probability`, `Parametric Survival`, `Future Lifetime Distribution`, `Non-Parametric Mortality`, `Net Premium`, `Gross Premium`, `Age Rating`, `Constant Multiple`
- **Batch 29** (Tier 2, done) · Long-term insurance (life, annuities) (FAM (SOA) › Premium and Policy Value Calculation for Long-Term Insurance Coverages; FAM (SOA) › Present Value Random Variables for Long-Term Insurance Coverages) · 10 concepts: `Long-Term Insurance Coverage`, `Single Live`, `Constant Addition`, `Endowment`, `Endowment Insurance`, `Future Loss Random Variable`, `Modelling Extra Risk`, `Modified Net Premium Policy Value`, `Policy Value Calculation Process`, `Portfolio Percentile Principle`
- **Batch 30** (Tier 2, done) · Long-term insurance (life, annuities) (FAM (SOA) › Present Value Random Variables for Long-Term Insurance Coverages; ILA-201I (SOA) › Advanced Product Management) · 10 concepts: `Whole Life Annuity`, `Annuity Payment`, `Standard Actuarial Notation`, `Claims Acceleration Approximation`, `Continuous Payment Frequency`, `Past Experience`, `New Business`, `Individual Life`, `Inforce`, `Active In-Force`
- **Batch 31** (Tier 2, done) · Long-term insurance (life, annuities) (ILA-201I (SOA) › Advanced Product Management; ILA-201I (SOA) › Capital Management) · 10 concepts: `Economic Value Creation`, `Fundamental Strategy`, `Insurance Enterprise`, `Policyholder Dividend`, `Regulatory Capital`, `Financial Capital`, `Valuation Standard`, `Life Insurance Risk`, `Longevity`, `Longevity Risk`
- **Batch 32** (Tier 2, done) · Long-term insurance (life, annuities) (ILA-201U (SOA) › U.S. Financial Reporting Requirements; ILA-201I (SOA) › Management and Evaluation of Life Insurance Risks) · 6 concepts: `Own Risk Solvency Assessment`, `US GAAP`, `Annuity Product`, `Individual Life Insurance`, `Principles-Based Reserve`, `US Statutory`
- **Batch 33** (Tier 2, done) · Financial economics and investments (FAM (SOA) › Option Pricing Fundamentals; CP-351 (SOA) › Measuring Risks from Assets and Liabilities) · 10 concepts: `Jurisdiction`, `Market Risk`, `Simple European-style Derivative`, `Single Non-Dividend Paying Asset`, `Option Pricing`, `Binomial Option Pricing`, `Black-Scholes Formula`, `Delta Hedge`, `Simple Option`, `Investment Portfolio`
- **Batch 34** (Tier 2, done) · Financial economics and investments (INV-101 (SOA) › Portfolio Construction, Management, and Assessment; INV-201 (SOA) › Applications and Risks of Derivatives) · 13 concepts: `Real Estate`, `Private Equity`, `Default Risk`, `Target Return`, `Asset Portfolio`, `Performance Measurement`, `Active Strategy`, `Indexing`, `Asset Allocation`, `Embedded Option`, `Counterparty`, `Variable Annuity`, `Asset Pricing`
- **Batch 35** (Tier 2, done) · Health (CP-321 (SOA) › Reserving; CP-321 (SOA) › Asset Adequacy) · 10 concepts: `Liability Cash Flow`, `Asset Adequacy`, `Investment Income`, `Required Capital`, `Disability Income`, `Long Term Care`, `Unearned Premium Reserve`, `Claim Reserves Held`, `Long Duration Health Contract`, `Post-Employment Benefit`
- **Batch 36** (Tier 2, done) · Health (GH-101 (SOA) › Manual Rates; CP-321 (SOA) › Retiree Group Benefits) · 10 concepts: `Retiree Health`, `Employer Liability`, `Retiree Group Benefit`, `Post-Retirement`, `Base Rate`, `Manual Rate`, `Data Source`, `Rating Manual`, `Claim Data`, `Contracts Described`
- **Batch 37** (Tier 2, done) · Health (GH-101 (SOA) › Underwriting and Funding; GH-201C (SOA) › Financial Statements) · 10 concepts: `Critical Metrics`, `Group Life`, `Risk Assessment`, `Eligibility Requirement`, `Total Risk`, `Funding Mechanism`, `Funding Case-Specific Risk`, `Long Duration Contract`, `Health Insurer`, `Disability Benefit`
- **Batch 38** (Tier 2, done) · Health (GH-201U (SOA) › Flow of Funds; GH-201U (SOA) › Financial Statements) · 10 concepts: `Government Programs Providing Health`, `Project Financial`, `Capital Need`, `Insurance Company Financial Statement`, `GAAP Statement`, `Health Care System`, `Funds Flow`, `Market Power`, `Physicians Play`, `Provider Systems Compete`
- **Batch 39** (Tier 2, done) · Health (GH-201U (SOA) › Regulation; GH-201U (SOA) › Reserving) · 11 concepts: `Filing`, `United State`, `Applicable Law`, `Policy Making Process`, `Data Resource`, `Traditional Valuation`, `Health Insurance Contract`, `Medicare`, `Medicaid`, `Utilization`, `Reimbursement`
- **Batch 40** (Tier 2, to do) · ERM and corporate finance (CFE-101 (SOA) › Embedding ERM into Decision-Making; CP-311 (SOA) › Strategic Budgeting, Forecasting, and Value Measures) · 12 concepts: `Capital Requirement` ✓, `Economic Capital` ✓, `Third Party` ✓, `Decision-Making Process` ✓, `Risk Limit`, `Legal Risk`, `Risk Diversification` ✓, `Financial Performance` ✓, `Porter's Five Force` ✓, `Forecasting` ✓, `Strategic Budgeting` ✓, `Organization's Ability` ✓
- **Batch 41** (Tier 2, to do) · Retirement (RET-101 (SOA) › Benefit Plan Structure, Features and Investments; RET-101 (SOA) › Participant Risks) · 10 concepts: `Investment Policy` ✓, `Savings Plan`, `Plan Investment` ✓, `Retirement Plan Investment` ✓, `Plan Feature` ✓, `Retirement Income` ✓, `Sponsored Plan` ✓, `Investment Option` ✓, `Sponsor Risk` ✓, `Plan Merger` ✓
- **Batch 42** (Tier 2, done) · Retirement (RET-201 (SOA) › Actuarial Assumptions; RET-301 (SOA) › Assumptions) · 10 concepts: `Spin-Off`, `Retirement Income Plan`, `Single Employer`, `Financial Economics`, `Multi-Employer`, `Asset Liability`, `Investment Risk`, `Canadian Pension Legislation`, `Regulatory Policy`, `Tax Legislation`
- **Batch 43** (Tier 2, done) · Retirement (RET-301 (SOA) › Methods) · 5 concepts: `Wind-Up`, `Asset Valuation`, `Ongoing Plan`, `Plan Termination`, `Termination-wind-up`
- **Batch 44** (Tier 2, done) · Statistics and predictive analytics (ATPA (SOA) › Advanced Predictive Analytics Models; ATPA (SOA) › Model Explainability and Communication) · 10 concepts: `Explainability`, `Analytical Effort`, `Computational Efficiency`, `Proxy Discrimination`, `Stacking`, `Table Importability`, `Too Many Variable`, `Train-test-validate Set`, `Interpretability`, `Shapley Value`
- **Batch 45** (Tier 2, done) · Statistics and predictive analytics (ATPA (SOA) › Model Explainability and Communication) · 10 concepts: `Algorithmic Transparency`, `Common Language`, `Decomposability`, `Dependence Plot`, `Effective Manner While`, `Gain Chart`, `Individual Conditional Expectation Plot`, `Post-Hoc Interpretability`, `Recommended Analytics`, `Straightforward Manner`
- **Batch 46** (Tier 2, done) · Statistics and predictive analytics (ATPA (SOA) › Working with Data; ATPA (SOA) › Model Explainability and Communication) · 10 concepts: `Variable Importance Plot`, `Data Set`, `Final Product`, `Biases Introduced`, `Data Collection Practice`, `Data Lake`, `Data Pipeline`, `Data Structure`, `Data Warehouse`, `File Structure`
- **Batch 47** (Tier 2, done) · Statistics and predictive analytics (ATPA (SOA) › Working with Data; PA (SOA) › Data Exploration and Visualization) · 10 concepts: `Handle Missing Data`, `Imputation`, `Internal Consistency`, `Otherwise Modify Data`, `Preparing Data`, `Relational Database`, `Data Analytics`, `External Data`, `Bivariate Data Exploration`, `Common Visualization`
- **Batch 48** (Tier 2, done) · Statistics and predictive analytics (PA (SOA) › Data Exploration and Visualization; SRM (SOA) › Basics of Statistical Learning) · 10 concepts: `Effective Data`, `Exploring Data`, `Granularity`, `Univariate Data Exploration`, `Existing Data`, `Bias-Variance Trade-Off`, `Vague Question`, `K-Fold Cross-Validation`, `Leave-one-out Cross-Validation`, `Resampling`
- **Batch 49** (Tier 2, done) · Statistics and predictive analytics (SRM (SOA) › Linear Models; SRM (SOA) › Decision Trees) · 11 concepts: `Training Data`, `Overfitting`, `Regression Tree`, `Predicted Value`, `Diagnostic Test`, `Ridge Regression`, `Corresponding Link`, `Lasso`, `Autoregressive Conditionally Heteroskedastic`, `Regression-Based Time Series`, `Stochastic Time Series Process`
- **Batch 50** (Tier 3, done) · Short-term insurance (P&C, general) (DISC-IA (CAS) › 12. Specialty Coverages Part 1; DISC-IA (CAS) › 13. Specialty Coverages Part 2) · 10 concepts: `Professional Liability Insurance`, `Directors and Officers Liability Insurance`, `Employment Practices Liability Insurance`, `Environmental Insurance`, `Fiduciary Liability Insurance`, `International Insurance`, `Aircraft Insurance`, `Cyber Insurance`, `Terrorism Risk Insurance Program`, `Intentional Tort`
- **Batch 51** (Tier 3, done) · Short-term insurance (P&C, general) (DISC-IA (CAS) › 3. Common Policy Concepts; DISC-IA (CAS) › 14. Insurance Law Part 1) · 10 concepts: `Negligence`, `Premises Liability`, `Products Liability`, `Strict Liability`, `Insurable Risk`, `Compensatory Damages`, `Loss Settlement Provisions`, `Actual Cash Value`, `Medical Payments Coverage`, `Health Insurance Plans`
- **Batch 52** (Tier 3, done) · Short-term insurance (P&C, general) (DISC-RM (CAS) › 10. Underwriting Business Income and Commercial Liability Coverage; DISC-IA (CAS) › 9. Commercial Property Insurance Part 2) · 10 concepts: `Term Life Insurance`, `Blanket Insurance`, `Common Policy Conditions`, `Period of Restoration`, `Commercial Crime Insurance`, `Premises and Operations Liability`, `Products and Completed Operations Liability`, `Business Auto Coverage`, `SWOT Analysis`, `Business Continuity Management`
- **Batch 53** (Tier 3, done) · Short-term insurance (P&C, general) (DISC-RM (CAS) › 6. Overview of Insurance Operations; DISC-RM (CAS) › 7. Insurance Marketing and Distribution) · 10 concepts: `Organizational Resilience`, `Insurer Goals and Constraints`, `Insurtech`, `Types of Insurers`, `Insurance Distribution Systems`, `Insurance Marketing`, `Underwriting Policy`, `Underwriting Authority`, `Conduct Investigative Testing`, `Funding Requirement`
- **Batch 54** (Tier 3, done) · Short-term insurance (P&C, general) (GI-101 (SOA) › Introduction and Key Considerations; GI-101 (SOA) › Preparing Claims and Exposure Data for Actuarial Work) · 10 concepts: `Real-Life Scenario`, `Self-Insurer`, `Professional Judgment`, `Actuary's Responsibility`, `Professionalism Requirement`, `Qualitative Information Required`, `Earnings Pattern`, `Ultimate Premium`, `Claim Transaction Data`, `Influencing Average Premium Level`
- **Batch 55** (Tier 3, done) · Short-term insurance (P&C, general) (GI-101 (SOA) › Projecting Ultimate Claims; GI-101 (SOA) › Ratemaking) · 10 concepts: `Data Triangle`, `Required Data`, `Case Estimate`, `Development-Based Frequency-Severity`, `Generalized Cape Cod`, `Projected Ultimate Value`, `Varying Circumstance`, `Contingency Margin`, `Expenses Required`, `Expense Trending`
- **Batch 56** (Tier 3, to do) · Short-term insurance (P&C, general) (GI-201 (SOA) › General Insurance Company Operations; GI-201 (SOA) › Financial Economics) · 10 concepts: `Fundamental Ratemaking` ✓, `Inflation-Sensitive Exposure` ✓, `Behavioral Finance` ✓, `Asset Liability Management Strategy` ✓, `Underwriting Profit Margin` ✓, `EU Solvency II Capital Requirement` ✓, `Claim Handling Process` ✓, `Insurer Risk` ✓, `International Business` ✓, `Peril`
- **Batch 57** (Tier 3, done) · Short-term insurance (P&C, general) (GI-201 (SOA) › Legal Environment; GI-201 (SOA) › General Insurance Company Operations) · 10 concepts: `Pricing General Insurance Policy`, `Risk Mitigation Instrument`, `Insurance Law`, `Social Inflation`, `International Legal Environment`, `Legal Cases-issues Included`, `Mass Torts-class Action Suit`, `Syllabus Resource`, `Tort Law Environment`, `Tort Trend`
- **Batch 58** (Tier 3, to do) · Short-term insurance (P&C, general) (GI-201 (SOA) › Regulatory Environment; GI-201 (SOA) › Responsibilities of the Actuary) · 10 concepts: `Transnational Tort Litigation` ✓, `Collective Insurance Industry Organization` ✓, `Insolvency Regulation` ✓, `Insurance Programs Controlled` ✓, `Telematics`, `Insurance Actuarial Opinion` ✓, `International Actuarial Association` ✓, `Professionalism Principle` ✓, `Professionalism Required` ✓, `Catastrophe Modeling Output` ✓
- **Batch 59** (Tier 3, done) · Short-term insurance (P&C, general) (GI-301 (SOA) › Stochastic Reserving; GI-301 (SOA) › Reinsurance) · 10 concepts: `Property Catastrophe Risk Load`, `Insurance Premium Liability`, `Pricing Property Catastrophe Cover`, `Risk Transfer Testing`, `Claims-Made Contract`, `Increased Limit Option`, `Chain Ladder Estimator`, `Parametric Estimator`, `Reserve Variability`, `Stochastic Loss Development`
- **Batch 60** (Tier 3, done) · Short-term insurance (P&C, general) (GI-302 (SOA) › U.S. General Insurance Products and Coverages; GI-302 (SOA) › Responsibilities of a U.S. Signing General Insurance Actuary) · 10 concepts: `Applicable Standard`, `Signing Actuary`, `Signing General Insurance Actuary`, `NAIC Annual Statement Pages-schedule`, `NAIC RBC`, `Statutory Financial Statement`, `Cyber Risk`, `Premium Basis`, `Commercial Auto Insurance`, `Employers Liability Insurance`
- **Batch 61** (Tier 3, done) · Short-term insurance (P&C, general) (GI-302 (SOA) › U.S. General Insurance Products and Coverages; GI-302 (SOA) › U.S. General Insurance Regulation) · 13 concepts: `Excess Liability`, `ISO Commercial Automobile Policy`, `ISO Commercial Property`, `ISO Homeowner`, `ISO Personal Auto Policy`, `ISO WC`, `Specialty Insurance Coverage`, `Surety`, `Insurance Department`, `Insurance Commissioners' Duty`, `Insurance Personnel`, `Licensing Requirement`, `Regulatory Body`
- **Batch 62** (Tier 3, done) · Financial economics and investments (CP-351 (SOA) › Measuring Risks from Assets and Liabilities; CP-351 (SOA) › Objectives of Asset Liability Management) · 10 concepts: `Long-Tail Liability`, `Portfolio's Exposure`, `Regulatory Capital Adequacy`, `Risk Identification Tool`, `ALM Failure`, `Insurance Contracts Generate Embedded Option`, `Lessons Learned`, `ALM Risk`, `ALM Context`, `Asset Allocation Strategy`
- **Batch 63** (Tier 3, done) · Financial economics and investments (CP-351 (SOA) › Tools and Strategies to Manage ALM Risks; INV-101 (SOA) › Asset Classes) · 10 concepts: `Extreme ALM Event`, `Interest Rate Derivative`, `Liability Profile`, `Long-Tail Insurance Liability`, `Transferring Risk`, `Asset Class`, `Corporate Bond`, `Hedge Fund`, `Mortgage-backed Security`, `Distinguishing Investment`
- **Batch 64** (Tier 3, done) · Financial economics and investments (INV-101 (SOA) › Asset Classes; INV-101 (SOA) › Credit Risk Management) · 10 concepts: `Leveraged Loan`, `Private Debt`, `Public Equity`, `Residential Mortgage`, `Structured Credit Product`, `Individual Security`, `Credit Risk Modeling`, `Portfolio Level`, `Passive Strategy`, `Institutional Investor`
- **Batch 65** (Tier 3, done) · Financial economics and investments (INV-101 (SOA) › Portfolio Construction, Management, and Assessment) · 10 concepts: `Fixed Income Investment`, `Asset Benchmark`, `Enhance Yield`, `Fixed Income Portfolio`, `Investment Governance Structure`, `Investment Policy Statement`, `Liquidity`, `Optimal Portfolio Allocation`, `Performance Attribution Metrics`, `Portfolio Management Process`
- **Batch 66** (Tier 3, to do) · Financial economics and investments (INV-201 (SOA) › Applications and Risks of Derivatives) · 10 concepts: `Operational Failure` ✓, `Cross Greek` ✓, `Dynamic Hedging`, `Fund Performance` ✓, `Guarantee Cost` ✓, `Hedge Strategy` ✓, `Implied Volatility`, `Indexed Annuity` ✓, `Partially Hedged` ✓, `Structured Product` ✓
- **Batch 67** (Tier 3, done) · Financial economics and investments (INV-201 (SOA) › Key Types of Derivatives; INV-201 (SOA) › Applications and Risks of Derivatives) · 10 concepts: `Target Volatility Fund`, `Variable Annuity Guarantee Rider`, `Asian Option`, `Butterfly Spread`, `Call Spread`, `Central Clearing`, `Collar`, `Daily Margin Variation`, `Daily Settle`, `Derivative Instrument`
- **Batch 68** (Tier 3, to do) · Financial economics and investments (INV-201 (SOA) › Key Types of Derivatives; INV-201 (SOA) › Valuation of Derivatives) · 10 concepts: `Derivatives Strategy` ✓, `Derivatives Trading` ✓, `Exchange Traded` ✓, `Exotic Option` ✓, `Floor` ✓, `Put Spread` ✓, `Straddle`, `Strangle` ✓, `Swaption` ✓, `Arrow-Debreau Security` ✓
- **Batch 69** (Tier 3, done) · Financial economics and investments (INV-201 (SOA) › Valuation of Derivatives) · 10 concepts: `Black-Scholes-Merton`, `Euler-Maruyama Discretization`, `Girsanov's Theorem`, `Incomplete Market`, `Isometry`, `Jump-Diffusion`, `Local- Volatility`, `Martingale`, `Modeling Smile`, `No-Arbitrage`
- **Batch 70** (Tier 3, done) · Financial economics and investments (INV-201 (SOA) › Valuation of Derivatives) · 10 concepts: `Numeraire`, `Numerical Discretization`, `Observed Price`, `Pricing Derivative`, `Stochastic Calculus Theory`, `Stochastic Differential Equation`, `Stochastic Volatility`, `Traded Security`, `Transition Density`, `Volatility Smile`
- **Batch 71** (Tier 3, done) · ERM and corporate finance (CFE-101 (SOA) › Embedding ERM into Decision-Making) · 10 concepts: `Capital Assessment`, `Marginal Capital`, `Non-Financial Risk`, `Return Trade-Off`, `Gauge Performance`, `Organization's Risk Profile`, `Organizational Process`, `Risk Capital Once Aggregated`, `Risk Once Aggregated`, `Risk Strategy`
- **Batch 72** (Tier 3, done) · ERM and corporate finance (CFE-101 (SOA) › Risk Analysis and Evaluation; CFE-101 (SOA) › Enterprise Risk Management Foundations) · 10 concepts: `Risk-capital Strategy`, `External Environment`, `Market Conduct Compliance Activity`, `Emerging Risk`, `Risk Accumulation`, `Compounding Risk`, `Contagion-Related Risk`, `Easily Quantifiable`, `Monitoring Mechanism`, `Risk Aggregation`
- **Batch 73** (Tier 3, done) · ERM and corporate finance (CFE-201 (SOA) › Corporate Finance; CFE-201 (SOA) › Financial Statement Analysis) · 10 concepts: `Optimal Capital Structure`, `Capital Budgeting`, `Competitive Environment`, `Corporate Finance`, `Divestiture`, `Organization Optimiz`, `Evolving Quantitative`, `Foreign Exchange Rate`, `Financial Metrics`, `Organization's Performance`
- **Batch 74** (Tier 3, done) · ERM and corporate finance (CFE-201 (SOA) › Managerial Accounting and Operational Excellence; CP-311 (SOA) › Introduction to Strategic Management) · 10 concepts: `Reported Financial Statement`, `Business Process`, `Distort Perceived Performance`, `Drive Decision Making`, `Operational Excellence`, `Operational Process`, `Uncertain Condition`, `Business Environment`, `Business-Level Strategy`, `Competitive Dynamics`
- **Batch 75** (Tier 3, done) · ERM and corporate finance (CP-311 (SOA) › Introduction to Strategic Management; CP-311 (SOA) › Organizational Behavior) · 10 concepts: `Corporate-Level Strategy`, `External-inorganic Growth Strategy`, `Market Opportunity`, `Organization's Business Strategy`, `Cognitive Biase`, `Making Suboptimal Individual`, `Organizational Behavior Plays`, `Organizational Decision-Making`, `Sustainable Growth`, `Effective Strategic Budgeting`
- **Batch 76** (Tier 3, done) · ERM and corporate finance (CP-311 (SOA) › Strategic Budgeting, Forecasting, and Value Measures) · 5 concepts: `Financial Budgeting`, `Forecasting Decision Making Process`, `Organization's Initiative`, `Organization's Strategic`, `Tracking Progress`
- **Batch 77** (Tier 3, to do) · Health (CP-321 (SOA) › Manual Rates; CP-321 (SOA) › Asset Adequacy) · 10 concepts: `Asset Adequacy Standard` ✓, `Asset Matching` ✓, `Cash Flow Projection`, `Mismatched Asset` ✓, `IFRS 17, US GAAP` ✓, `Data Credibility` ✓, `Base Rate Development` ✓, `Commission` ✓, `Guaranty Association` ✓, `Long Term Care Rate Increase` ✓
- **Batch 78** (Tier 3, done) · Health (CP-321 (SOA) › Reserving; CP-321 (SOA) › Plan and Product Provisions) · 10 concepts: `Properly Modelling`, `Critical Illness`, `Medicare Supplement`, `Social Security Disability Income Benefit`, `Policy Reserve`, `Appliable Best Practice`, `Non-Claim Reserves Held`, `Premium Deficiency Reserve`, `Employers Offer Retiree Group Benefit`, `Life Plan Design`
- **Batch 79** (Tier 3, done) · Health (GH-101 (SOA) › Plan and Product Provisions; CP-321 (SOA) › Retiree Group Benefits) · 10 concepts: `Post-Employment Benefit Plan`, `Retiree Health Valuation`, `Service Cost`, `Employee Benefit Plan`, `Employee Benefit Strategy`, `Medical Cost Trend Experience`, `Plan Provision`, `Prescription Drug`, `Product Development Process`, `Short Duration Contract`
- **Batch 80** (Tier 3, done) · Health (GH-101 (SOA) › Underwriting and Funding; GH-201C (SOA) › Financial Statements) · 10 concepts: `Case-Specific Pricing`, `Claim Credibility`, `Pooling`, `Risk Assessment Mechanism`, `Underwriting Situation`, `Health Insurance Company`, `Taxable Income`, `Insurer Financial Statement`, `International Financial Reporting Standard`, `Canadian Health Care System`
- **Batch 81** (Tier 3, done) · Health (GH-201U (SOA) › Government Programs; GH-201C (SOA) › Government Programs) · 10 concepts: `Private Group Insurance Plan`, `Capital Strain`, `Canadian Healthcare System`, `Affordable Care Act`, `Filing Requirement`, `Government Programs Providing Health Benefit`, `Medicaid Program Structure`, `Medicare Benefit`, `Short Duration Group`, `Actuarially Adjusted`
- **Batch 82** (Tier 3, done) · Health (GH-301 (SOA) › Disease Management; GH-301 (SOA) › Healthcare Risk Adjustment1) · 10 concepts: `Healthcare Intervention`, `Non-Chronic Trend`, `Reflects Patient Risk`, `Utilization Rate`, `ACA Product`, `Care Management Situation`, `Normalize Population Claims Experience`, `Multiple Data`, `Coding Set`, `Clinical Policy Bulletin`
- **Batch 83** (Tier 3, done) · Health (GH-301 (SOA) › Medical Data; GH-301 (SOA) › Predictive Analytics) · 10 concepts: `Coding Structure`, `Medical Coding`, `Private Data`, `Revenue Code`, `Healthcare Data`, `Healthcare Claim`, `Risk Score`, `Provider Reimbursement`, `Accountable Care Organization`, `Provider Payment`
- **Batch 84** (Tier 3, done) · Health (GH-301 (SOA) › Social Determinants of Health; GH-301 (SOA) › Provider Contracting and Reimbursement) · 7 concepts: `Quality Perspective`, `Quality Viewpoint`, `Standard Contracting`, `Health Care Cost`, `Social Determinant`, `SDOH Derived Statistics`, `Traditional Actuarial Practice`
- **Batch 85** (Tier 3, done) · Retirement (RET-101 (SOA) › Benefit Plan Design Recommendation) · 10 concepts: `Plan Design Feature`, `Retirement Risk`, `Sponsor's Plan`, `Employee Perspective`, `Introducing Option`, `Investment Risk Applicable`, `Labor Force Demographics`, `Plan Sponsor's Particular`, `Promote Employee Behavior Consistent`, `Retirement Plan Design`
- **Batch 86** (Tier 3, done) · Retirement (RET-101 (SOA) › Benefit Plan Structure, Features and Investments; RET-101 (SOA) › Benefit Plan Design Recommendation) · 10 concepts: `Tax Incentive`, `Taxpayers' Perspective`, `Investment Vehicle`, `Payment Option`, `Providing Retirement Benefit`, `Retirement Fund Asset`, `Ancillary Benefit`, `Benefit Eligibility Requirement`, `Benefit Subsidy`, `Contribution Formula`
- **Batch 87** (Tier 3, to do) · Retirement (RET-101 (SOA) › Benefit Plan Structure, Features and Investments) · 10 concepts: `Executive Retirement Plan` ✓, `Hybrid Plan` ✓, `Late Retirement Option` ✓, `Optional Employee Contribution` ✓, `Participant Investment Option`, `Plan Eligibility Requirement` ✓, `Retirement Plan Asset` ✓, `Shared Risk Plan` ✓, `Target Benefit Plan` ✓, `Vesting` ✓
- **Batch 88** (Tier 3, to do) · Retirement (RET-101 (SOA) › Participant Risks; RET-101 (SOA) › Sponsor Risks) · 10 concepts: `Benefit Adequacy`, `Public Sector Employer` ✓, `Replacement Income` ✓, `Retirement Plans Sponsored` ✓, `Single Employer Sponsored Retirement Plan` ✓, `Social Insurance Plan` ✓, `Early Retirement` ✓, `Decumulation Feature` ✓, `Optional Form` ✓, `Portability Option` ✓
- **Batch 89** (Tier 3, to do) · Retirement (RET-201 (SOA) › Methods; RET-201 (SOA) › Accounting Standards) · 10 concepts: `Postponed Retirement` ✓, `Termination-windup` ✓, `Plan Curtailment` ✓, `Pension Valuation` ✓, `Cost Recognition` ✓, `Cost Stability` ✓, `Pension Benefit` ✓, `Periodic Valuation` ✓, `Cash Flow Requirement` ✓, `Plan Sponsor Risk`
- **Batch 90** (Tier 3, done) · Retirement (RET-201 (SOA) › Valuations for the Purpose of Funding; RET-301 (SOA) › Methods) · 10 concepts: `Funding Policy`, `Government-sponsored Plan`, `Multi-employer Plan`, `Plan Asset Composition`, `Principles Applicable`, `Single-employer Plan`, `Stakeholders' Interest`, `Asset Transfer`, `Going Concern Funding`, `Government Regulation`
- **Batch 91** (Tier 3, to do) · Retirement (RET-301 (SOA) › Regulations: Evaluation and Application; RET-301 (SOA) › Regulations: Plan Funding) · 11 concepts: `Individual Savings Plan` ✓, `Members' Right` ✓, `Plan Amendment`, `Plan Establishment` ✓, `Plan Termination-wind-Up` ✓, `Registered Retirement Plan` ✓, `Reporting Requirement` ✓, `Tax Regulation Pertaining` ✓, `Funding Restrictions Imposed` ✓, `Pension Plan Funding` ✓, `Retirement Funding Alternative` ✓
- **Batch 92** (Tier 3, done) · Long-term insurance (life, annuities) (CP-312 (SOA) › Cash Flow Models for Long-Term Insurance Business; CP-312 (SOA) › Model Governance) · 10 concepts: `Complex Component`, `Dynamic Policyholder`, `Equity-Linked Guarantee`, `Index-Linked Credit`, `Long-Term Insurance Business`, `Governance Best Practice`, `Governance Documentation`, `Organizational Structure`, `Economic Scenario Generator`, `Financial Business`
- **Batch 93** (Tier 3, done) · Long-term insurance (life, annuities) (CP-341 (SOA) › Key Accounting and Regulatory Considerations; CP-341 (SOA) › Reinsurance Administration and Management) · 10 concepts: `OSFI Requirement`, `Reinsurance Requirement`, `Canadian Regulatory`, `Global Jurisdiction`, `International Reinsurance Regulatory Framework`, `Private Equity Backed Reinsurer`, `US Stat Requirement`, `Reinsurance Administration`, `Reinsurance Counterparty Credit Risk`, `Captive Reinsurance Transaction`
- **Batch 94** (Tier 3, done) · Long-term insurance (life, annuities) (CP-341 (SOA) › Types of Reinsurance Arrangements and Methods; CP-341 (SOA) › Transferring Risk) · 10 concepts: `Reinsurance Agreement Provision`, `Inforce Reinsurance`, `Offshore Reinsurance`, `Advanced Reinsurance Transaction`, `Annuity Coinsurance`, `Global Reinsurance Market`, `Life Insurance Yearly Renewable Term`, `Non-Proportional Reinsurance Transaction`, `PRTs-longevity Swap`, `Private Equity Involvement`
- **Batch 95** (Tier 3, done) · Long-term insurance (life, annuities) (ILA-101 (SOA) › Individual Life and Annuity Product Design and Pricing; ILA-101 (SOA) › Assumption Development and Experience Studies) · 10 concepts: `Experience Study`, `Modern Mortality Table`, `Premium Persistency`, `Term Conversion`, `Annuity Product Design`, `Common Profit Metrics`, `Nonforfeiture`, `Pricing Insurance Product`, `Pricing Practice`, `Annuity Context`
- **Batch 96** (Tier 3, done) · Long-term insurance (life, annuities) (ILA-101 (SOA) › Introduction to Assets and Risk Management; ILA-101 (SOA) › Introduction to Life and Annuity Valuation Concepts) · 10 concepts: `Annuity Liability`, `Common Insurance Guarantees Generate Embedded Option`, `Duration-convexity Matching`, `Integrating ALM`, `Life Insurance Reinsurance Arrangement`, `Segmentation`, `Deferred Acquisition Cost`, `International Regulatory Framework`, `Life Insurance Reserve`, `Term Insurance Reserve`
- **Batch 97** (Tier 3, done) · Long-term insurance (life, annuities) (ILA-101 (SOA) › Product Management; ILA-201I (SOA) › Advanced Product Management) · 10 concepts: `Rising Interest Rate Environment`, `Annuity Distribution`, `Annuity Insurance Product`, `Canadian Tax Regulation`, `Challenges Insurers Face`, `Corporate Taxation`, `Investment Income Tax`, `Policyholder Taxation`, `International Capital Requirement`, `International Framework`
- **Batch 98** (Tier 3, done) · Long-term insurance (life, annuities) (ILA-201I (SOA) › International Financial Reporting Requirements; ILA-201U (SOA) › Advanced Product Management) · 4 concepts: `International Life Insurance Company`, `US Company Tax Rule`, `Crediting Rating Agency Framework`, `Formulaic Reserve`
- **Batch 99** (Tier 3, done) · Statistics and predictive analytics (DISC-DA (CAS) › 3. Preparing Data for Analysis; DISC-DA (CAS) › 1. Planning an Insurer Data Modeling Project) · 11 concepts: `Data Documentation`, `Data Ethics`, `Statistical Plan`, `Data Mart`, `Data Validation`, `Database Index`, `Table Join`, `User-Defined Function`, `Web Scraping`, `Structured Data`, `Data Preparation`
- **Batch 100** (Tier 1, to do) · Other (F1GB (CIA) › Public and other benefit programs; 6I (CAS) › A. Regulation of Insurance) · 10 concepts: `Consumer Protection`, `Actuarial Practice Areas`, `Property and Casualty Insurance`, `Code of Professional Conduct`, `Privacy Law`, `Group Insurance`, `Canada-Québec Pension Plan`, `Variable Fee Approach`, `Marriage Breakdown`, `Product Design`
- **Batch 101** (Tier 1, to do) · Other (F2RET (CIA) › Professionalism and standards of practice relative to plan accounting; F3FIE (CIA) › Risk measurement and assessment) · 10 concepts: `Insurance Contract`, `Family Law`, `CIA Rules of Professional Conduct`, `Qualification Standard`, `Actuarial Control Cycle`, `Liquidity Risk`, `Regulatory Risk`, `Income Tax`, `Stochastic Model`, `Enterprise-Wide Risk Aggregation`
- **Batch 102** (Tier 1, to do) · Other (F3RET (CIA) › ERM concept, framework, and process; F3PC (CIA) › Risk measurement and assessment) · 10 concepts: `Risk Tolerance`, `Responsible Investment`, `ESG Market`, `Risk Capacity`, `Strategic Planning`, `Risk Monitoring`, `Risk Reporting`, `Investment Strategy`, `Foreign Exchange Risk`, `Systemic Risk`
- **Batch 103** (Tier 1, to do) · Other (FIE-M1 (CIA) › Insurance categories and functions; F3RET (CIA) › Risk categories and risk identification) · 10 concepts: `Strategic Risk`, `Loss Prevention`, `Mutual Insurance Company`, `Risk Pooling`, `Government Insurer`, `Stock Company`, `Functions of Insurance`, `Insured Person`, `Risk Management Plan`, `Provincial Insurance Act`
- **Batch 104** (Tier 1, to do) · Other (GB-M1 (CIA) › Principles of actuarial evidence; FIE-M1 (CIA) › Regulatory framework) · 10 concepts: `Personal Information Protection and Electronic Documents Act`, `Expert Witness`, `Personal Injury`, `Actuarial Evidence`, `Civil Litigation`, `Criminal Code`, `Criminal Rate of Interest`, `Fact Witness`, `Litigation Advice`, `Wrongful Termination`
- **Batch 105** (Tier 1, to do) · Other (PC-M1 (CIA) › Insurance documents and processes; GB-M1 (CIA) › Principles of actuarial evidence) · 9 concepts: `Life-Care Planner`, `Rules of Civil Procedure`, `Policy Condition`, `Insuring Agreement`, `Certificate of Insurance`, `Coverage Summary`, `Signature Clause`, `Classes of Insurance`, `Statutory Condition`
- **Batch 106** (Tier 1, to do) · ERM and corporate finance (CFE-101 (SOA) › Embedding ERM into Decision-Making; CFE-201 (SOA) › Evolving Quantitative Methods and Technologies) · 5 concepts: `Value at Risk`, `Capital Allocation`, `Tail Value at Risk`, `Machine Learning`, `Organizational Behavior`
- **Batch 107** (Tier 1, to do) · Long-term insurance (life, annuities) (ILA-101 (SOA) › Product Management; ILA-201I (SOA) › Capital Management) · 3 concepts: `Non-Guaranteed Element`, `Capital Management`, `Communication Barrier`
- **Batch 108** (Tier 1, to do) · Financial economics and investments (INV-201 (SOA) › Applications and Risks of Derivatives; CP-351 (SOA) › Tools and Strategies to Manage ALM Risks) · 6 concepts: `Scenario Analysis`, `Alternative Investment`, `Portfolio Construction`, `Mortality Risk`, `Counterparty Risk`, `Futures Contract`
- **Batch 109** (Tier 1, to do) · Retirement (RET-M2 (CIA) › Communication and organizational behaviour; RET-M1 (CIA) › Insurance company operations) · 9 concepts: `Shared-Risk Pension Plan`, `Risk Selection`, `Insurance Administration`, `Screening Test`, `Effective Communication`, `Ineffective Communication`, `Organizational Communication`, `Fact-Based Message`, `Structuring Ideas`
- **Batch 110** (Tier 1, to do) · Short-term insurance (P&C, general) (GI-201 (SOA) › Regulatory Environment) · 1 concepts: `Captive Insurance Company`
- **Batch 111** (Tier 2, to do) · ERM and corporate finance (CFE-101 (SOA) › Embedding ERM into Decision-Making; CP-311 (SOA) › Decision Modeling and Optimization) · 10 concepts: `Risk Profile`, `Economic Capital Model`, `Risk-Return Trade-Off`, `Agency Theory`, `Environmental Risk`, `Business Valuation`, `Cost Allocation`, `Linear Optimization`, `Management Science`, `Simulation Modeling`
- **Batch 112** (Tier 2, to do) · ERM and corporate finance (CP-311 (SOA) › Strategic Budgeting, Forecasting, and Value Measures; CP-311 (SOA) › Introduction to Strategic Management) · 4 concepts: `Value Chain Analysis`, `Financial Forecasting`, `Performance Evaluation`, `Value Creation`
- **Batch 113** (Tier 2, to do) · Long-term insurance (life, annuities) (ILA-M1 (CIA) › Life insurance product development process; ILA-M2 (CIA) › Asset and portfolio management) · 9 concepts: `Model Efficiency`, `Non-proportional Reinsurance`, `Capital Adequacy`, `Tax Reserve`, `Dental Insurance`, `Participating Insurance`, `Long-Term Disability`, `Forward Rate Agreement`, `Investment Actuary`
- **Batch 114** (Tier 2, to do) · Other (ACIA-CAPSTONE (CIA) › A2. Financial mathematics; 6I (CAS) › E. Professional Responsibilities of the Actuary in Financial Reporting) · 10 concepts: `Solvency Assessment`, `Actuarial Function`, `Actuarial Professional Standards`, `Principles of Professionalism`, `Moment Generating Function`, `Probability Generating Function`, `Total Return`, `Dividend Discount Model`, `Liquidity Premium`, `Liquidity Preference Theory`
- **Batch 115** (Tier 2, to do) · Other (ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance) · 10 concepts: `Risk Premium`, `Expected Return`, `Capital Asset Pricing Model`, `Required Return`, `Strike Price`, `Efficient Market Hypothesis`, `Financial Distress`, `Transaction Cost`, `Sharpe Ratio`, `Efficient Frontier`
- **Batch 116** (Tier 2, to do) · Other (ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics; ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance) · 10 concepts: `Competitive Market`, `Optimal Portfolio`, `Long and Short Positions`, `Forward Contract`, `Prepaid Forward Contract`, `Net Premium Policy Value`, `Gross Premium Policy Value`, `Uniform Distribution of Deaths`, `Constant Force of Mortality`, `Euler's Method`
- **Batch 117** (Tier 2, to do) · Other (ACIA-M1 (CIA) › A. Introduction and actuarial communications; ACIA-M1 (CIA) › B. The actuarial environment) · 10 concepts: `Expense Policy Value`, `Recursive Binary Splitting`, `Actuarial Profession`, `History of the Actuarial Profession`, `Cultural Diversity`, `Technical Writing`, `Business Communication`, `Written Business Communication`, `Financial System`, `Wage Inflation`
- **Batch 118** (Tier 2, to do) · Other (APC (SOA) › E-Learning Module; ASF (SOA) › Actuarial Solutions) · 10 concepts: `Model Documentation`, `Professional Ethics`, `Legal Liability`, `Solution Design`, `Actuarial Model`, `External Force`, `Communication Skills`, `Project Management`, `Integrated Decision-Making Process`, `SOA Competency Framework`
- **Batch 119** (Tier 2, to do) · Other (DMAC (SOA) › Investigate Options; F1FIE (CIA) › Fixed-income securities) · 10 concepts: `Working Preferences`, `Diversity, Equity and Inclusion`, `Unconscious Bias`, `Team Dynamics`, `Interest Rate Swap`, `Event Risk`, `Interest Rate Cap`, `Interest Rate Floor`, `Financial Intermediary`, `Liquidity Metric`
- **Batch 120** (Tier 2, to do) · Other (F1GB (CIA) › Benefit law and regulation; F1FIE (CIA) › Introduction to option pricing theory) · 10 concepts: `GARCH Model`, `Financial Time Series`, `Case Law`, `Human Rights Legislation`, `Coordination of Benefits`, `Civil Code of Québec`, `Beneficiary Designation`, `Québec Public Prescription Drug Insurance Plan`, `CLHIA Guidelines`, `Mandated Benefit`
- **Batch 121** (Tier 2, to do) · Other (F1GB (CIA) › Product design; F1GB (CIA) › Benefit law and regulation) · 10 concepts: `Plan Administrator`, `Takeover Rule`, `Dental Benefit`, `Underwriting Risk Classification`, `Preferred Provider Network`, `Latent Claim`, `High-Frequency Low-Severity Risk`, `Large Account Pricing`, `Retention Ratio`, `Aggregate Deductible`
- **Batch 122** (Tier 2, to do) · Other (F1RET (CIA) › Income tax legislation and regulation; F1RET (CIA) › Pension legislation) · 10 concepts: `Cost of Reinsurance`, `Loss Curve`, `Off-Balance Factor`, `Automobile Insurance Regulation`, `Income Tax Act`, `Pension Adjustment`, `Tax-Free Savings Account`, `Death Benefit`, `Pension Regulator`, `Registered Pension Plan`
- **Batch 123** (Tier 2, to do) · Other (F1RET (CIA) › Pension legislation; F1RET (CIA) › Professionalism and standards of practice relative to plan funding) · 10 concepts: `Solvency Valuation`, `Pension Benefits Guarantee Fund`, `Letter of Credit`, `Agreement Respecting Multi-Jurisdictional Pension Plans`, `Pension Investment Rules`, `Pension Minimum Standards`, `Pension Regulatory Filings`, `Surplus Ownership`, `Termination Benefit`, `Sensitivity Analysis`
- **Batch 124** (Tier 2, to do) · Other (F1RET (CIA) › Retirement benefits and pension mathematics; F2FIE (CIA) › Advanced option pricing) · 10 concepts: `Actuarial Equivalence`, `Actuarial Gain and Loss`, `Term Structure`, `Hull-White Model`, `Venture Capital`, `Big Data`, `Smart Contract`, `Financial Arrangement`, `Large Amount Pooling`, `Flexible Benefit Plan`
- **Batch 125** (Tier 2, to do) · Other (F2ILA (CIA) › Relationship between the product features, risks, assumptions, and modelling; F2ILA (CIA) › Actuarial requirements of product implementation and monitoring) · 10 concepts: `Sources of Earnings`, `Investment Return`, `Policy Illustration`, `Idea Generation`, `Distribution Channel`, `Return on Equity`, `Premium Tax`, `Return on Assets`, `Return of Premium`, `Guaranteed Minimum Accumulation Benefit`
- **Batch 126** (Tier 2, to do) · Other (F2RET (CIA) › Pension governance and fiduciary duties; F2PC (CIA) › Estimating unpaid claims – basic topics) · 10 concepts: `Best-Estimate Reserve`, `Insurer's Internal Environment`, `Catastrophe Reinsurance`, `Annuity Purchase`, `IAS 19`, `Benefit Right`, `Fiduciary Duty`, `Pension Case Law`, `Proxy Circular`, `Group Benefit`
- **Batch 127** (Tier 2, to do) · Other (F3BNK (CIA) › Bank capital management framework; F3BNK (CIA) › Operations of a banking institution) · 10 concepts: `Credit Rating`, `Leverage Ratio`, `Capital Ratio`, `Bank Balance Sheet`, `Expected Credit Loss`, `Unexpected Loss`, `Risk-Weighted Asset`, `Business Plan`, `Retained Earnings`, `Banking Book`
- **Batch 128** (Tier 2, to do) · Other (F3BNK (CIA) › Risk management in a banking operation; F3BNK (CIA) › The banking regulatory framework) · 10 concepts: `Probability of Default`, `Monte Carlo Simulation`, `Risk Management Framework`, `Financial Institution Failure`, `Board of Directors`, `Central Bank`, `Board Oversight`, `Senior Management Responsibility`, `Pricing Risk`, `Waiver of Premium`
- **Batch 129** (Tier 2, to do) · Other (F3ILA (CIA) › Stress and scenario testing; F3ILA (CIA) › Risk categories and risk identification) · 10 concepts: `Refund Accounting`, `Liability-Driven Investing`, `Scenario Testing`, `Expense Risk`, `Economic Risk`, `Liability Risk`, `Physical Risk`, `Transition Risk`, `Tail Correlation`, `Extreme-Value Theory`
- **Batch 130** (Tier 2, to do) · Other (F3RET (CIA) › Pension plan de-risking; F3PC (CIA) › Economic capital modelling and aggregation of risks) · 10 concepts: `Low-Frequency High-Severity Risk`, `Reputational Risk`, `Probability of Ruin`, `Desired Risk Profile`, `Plausible Adverse Scenario`, `Annuity Buy-In`, `Annuity Buyout`, `Glide Path`, `Liability Replicating Portfolio`, `Statutory Discharge`
- **Batch 131** (Tier 2, to do) · Other (F3RET (CIA) › Risk categories and risk identification; F3RET (CIA) › Pension plan de-risking) · 10 concepts: `Survivor Benefit`, `Transfer in Kind`, `Political Risk`, `Asset-Liability Mismatch Risk`, `Demographic Risk`, `Presentation Skills`, `Fundamental Actuarial Formula`, `Primary and Secondary Models`, `Problem Definition`, `Data Collection`
- **Batch 132** (Tier 2, to do) · Other (FIE-M2 (CIA) › Overview of the regulatory framework in Canada; PAF (SOA) › Building Your Emotional Intelligence Skills) · 10 concepts: `Preferred Risk Underwriting`, `Factor Model`, `Securities Regulator`, `Banking Regulator`, `Compliance Function`, `Complex System`, `US Qualification Standards`, `Catastrophic Claim`, `Emotional Intelligence`, `Problem Solving`
- **Batch 133** (Tier 2, to do) · Other (PC-M1 (CIA) › Claims; PC-M1 (CIA) › Introduction to automobile insurance) · 10 concepts: `Financial Security System`, `Coinsurance Clause`, `Direct Loss`, `Financial Responsibility`, `Canadian Automobile Insurance`, `Proximate Cause`, `Loss or Damage Coverage`, `Economic Loss`, `Property Insurance Exclusions`, `Policy Form`
- **Batch 134** (Tier 2, to do) · Other (VEE-AF (SOA) › Accounting; VEE-AF (SOA) › Corporate Finance) · 10 concepts: `Commercial Property Broad Form`, `Absolute Liability`, `Duty of Care`, `Named Peril`, `Financial Ratio`, `Annual Report`, `Taxation of Investments`, `Equity Capital`, `Long-Term Debt`, `Short-Term Financing`
- **Batch 135** (Tier 2, to do) · Other (VEE-ECON (SOA) › Macroeconomics) · 10 concepts: `Financial Market`, `Exchange Rate`, `Gross Domestic Product`, `Balance of Payments`, `Fiscal Policy`, `International Trade`, `Macroeconomic Policy`, `Monetary Policy`, `Price Inflation`, `Public Finance`
- **Batch 136** (Tier 2, to do) · Other (VEE-ECON (SOA) › Microeconomics; VEE-ECON (SOA) › Macroeconomics) · 8 concepts: `Savings and Consumption`, `Supply and Demand`, `Pricing Strategy`, `Imperfect Competition`, `Market Equilibrium`, `Production Choice`, `Utility Maximization`, `Statistical Inference`
- **Batch 137** (Tier 2, to do) · Health (CP-321 (SOA) › Retiree Group Benefits; GH-201C (SOA) › Financial Statements) · 5 concepts: `Retiree Health Care`, `Fair Value`, `Rate Filing`, `Completion Factor Method`, `Return on Investment`
- **Batch 138** (Tier 2, to do) · Financial economics and investments (INV-201 (SOA) › Valuation of Derivatives; INV-201 (SOA) › Applications and Risks of Derivatives) · 12 concepts: `Government Bond`, `Performance Attribution`, `Equity Risk`, `Basis Risk`, `Static Hedging`, `Put Option`, `Call Option`, `American Option`, `Market Price of Risk`, `Black-Scholes-Merton PDE`, `Jump Diffusion`, `No-Arbitrage Condition`
- **Batch 139** (Tier 2, to do) · Retirement (RET-101 (SOA) › Benefit Plan Structure, Features and Investments; RET-101 (SOA) › Participant Risks) · 10 concepts: `Pension Fund Investment`, `Plan Eligibility`, `Retirement Benefit Formula`, `Subsidized Benefit`, `Single-Employer Plan`, `Pension Accounting`, `Pension Regulatory Policy`, `Hypothetical Wind-Up Valuation`, `Global Compensation`, `Consulting Firm`
- **Batch 140** (Tier 2, to do) · Retirement (RET-M2 (CIA) › Pension plan projections; RET-M1 (CIA) › Consulting firm operations) · 7 concepts: `Third-party Administration`, `Financial Stability`, `Public Pension Plan`, `Cross-Cultural Communication`, `Climate Scenario Analysis`, `Climate Science`, `Accounting Valuation`
- **Batch 141** (Tier 2, to do) · Short-term insurance (P&C, general) (GI-301 (SOA) › Monitoring Results) · 1 concepts: `Monitoring Results`
- **Batch 142** (Tier 3, to do) · ERM and corporate finance (CP-311 (SOA) › Strategic Budgeting, Forecasting, and Value Measures; CFE-101 (SOA) › Embedding ERM into Decision-Making) · 11 concepts: `Economic Value Added`, `Risk Response`, `Risk Management Function`, `Decentralized Finance`, `Earnings Quality`, `Income Tax Accounting`, `Change Management`, `Organic Growth`, `Value Measure`, `Sustainable Growth Rate`, `Incentive Compensation`
- **Batch 143** (Tier 3, to do) · Other (6I (CAS) › A. Regulation of Insurance; 6I (CAS) › B. Solvency) · 10 concepts: `Insurance Industry Code of Conduct`, `Insurance Supervision`, `Market Discipline`, `Capital Measures`, `Solvency Standard`, `Financial Statement Presentation`, `10-10 Rule`, `Expected Reinsurer Deficit`, `Actuary's Professional Conduct`, `International Standards of Actuarial Practice`
- **Batch 144** (Tier 3, to do) · Other (ACIA-CAPSTONE (CIA) › A2. Financial mathematics; 6I (CAS) › E. Professional Responsibilities of the Actuary in Financial Reporting) · 10 concepts: `Three Lines of Defense`, `Taiwan Actuarial Standards of Practice`, `Insurance Discipline`, `Sinking Fund`, `Expectations Theory`, `Deferred Swap`, `Dollar-Weighted Rate of Return`, `Notional Amount`, `Swap Rate`, `Swap Tenor`
- **Batch 145** (Tier 3, to do) · Other (ACIA-CAPSTONE (CIA) › A2. Financial mathematics; ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance) · 10 concepts: `Time-Weighted Rate of Return`, `Accreting Swap`, `Amortizing Swap`, `Default Risk Premium`, `Market Segmentation Theory`, `Maturity Risk Premium`, `Preferred Habitat Theory`, `Conditional Expectation`, `Market Anomaly`, `Short Selling`
- **Batch 146** (Tier 3, to do) · Other (ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance) · 10 concepts: `Weighted Average Cost of Capital`, `Asymmetric Information`, `Capital Market Line`, `Initial Public Offering`, `Real Option`, `Corporate Income Tax`, `Accounting Regulation`, `Agency Cost`, `Bid-Ask Spread`, `Break-Even Analysis`
- **Batch 147** (Tier 3, to do) · Other (ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance) · 10 concepts: `Business Entity`, `Consolidated Financial Statements`, `Gamma Hedging`, `Long-Run Investment`, `Mean-Variance Portfolio Theory`, `Modigliani-Miller Theorem`, `Option Elasticity`, `Pecking Order Theory`, `Private Placement`, `Sustainability Reporting`
- **Batch 148** (Tier 3, to do) · Other (ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics; ACIA-CAPSTONE (CIA) › A5. Predictive analytics) · 10 concepts: `Career Average Earnings Plan`, `Expectation of Life`, `Cox Proportional Hazards Model`, `Final Salary Plan`, `Kaplan-Meier Estimator`, `Mortality Improvement`, `Nelson-Aalen Estimator`, `Zero-Modified Distribution`, `MCMC Diagnostics`, `Business Letter`
- **Batch 149** (Tier 3, to do) · Other (ACIA-M1 (CIA) › A. Introduction and actuarial communications; ACIA-M1 (CIA) › B. The actuarial environment) · 10 concepts: `Business Report`, `Executive Summary`, `Non-Technical Writing`, `Business Email`, `Concise Writing`, `Oral Communication`, `Public Speaking`, `Visual Aid`, `Blockchain Technology`, `Canadian Financial Institution`
- **Batch 150** (Tier 3, to do) · Other (ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications; ACIA-M1 (CIA) › C. Actuarial work) · 10 concepts: `Experience Monitoring`, `Relationship Management`, `Contingent Payment`, `Personal Data`, `Sensitivity Testing`, `Model Monitoring`, `Algorithmic Decision-Making`, `Correlation and Causation`, `Data Bias`, `Data Cleaning`
- **Batch 151** (Tier 3, to do) · Other (ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications; DMAC (SOA) › Build Team) · 10 concepts: `Data Governance`, `Descriptive Statistics`, `Deterministic Model`, `Proxy Model`, `Reproducible Research`, `Scenario-Based Model`, `Data Reconciliation`, `Active Listening`, `Team Building`, `Interpersonal Skills`
- **Batch 152** (Tier 3, to do) · Other (F1FIE (CIA) › Derivatives and hedging; DMAC (SOA) › Build Team) · 10 concepts: `Probing Question`, `Stakeholder Engagement`, `Communication Strategy`, `Conflict Management`, `Nonverbal Communication`, `Consensus Decision-Making`, `Variance Swap`, `Volatility Forecasting`, `Volatility Swap`, `Collateralized Mortgage Obligation`
- **Batch 153** (Tier 3, to do) · Other (F1FIE (CIA) › Fixed-income securities; F1FIE (CIA) › Introduction to credit and liquidity risk) · 10 concepts: `Capital Market Expectations`, `Agency Security`, `Bond Option`, `Duration Times Spread`, `Municipal Bond`, `Par Yield Curve`, `Variable Annuity Guarantee`, `Investment Grade`, `Merton Model`, `Credit-Default Swap`
- **Batch 154** (Tier 3, to do) · Other (F1FIE (CIA) › Introduction to credit and liquidity risk; F1FIE (CIA) › Introduction to option pricing theory) · 10 concepts: `Book-Value Surrender`, `Credit Spread`, `Exposure at Default`, `Global Financial Crisis`, `High-Yield Bond`, `Liability-Termination Provision`, `Liquidity Risk Management`, `Loss Given Default`, `Interest Rate Model`, `Foreign Exchange Market`
- **Batch 155** (Tier 3, to do) · Other (F1FIE (CIA) › Introduction to option pricing theory; F1FIE (CIA) › Mathematics, statistics and stochastic calculus) · 10 concepts: `Heath-Jarrow-Morton Model`, `Law of One Price`, `Purchasing Power Parity`, `Risk-Neutral Measure`, `Jensen's Inequality`, `Diffusion Process`, `Feynman-Kac Theorem`, `Mathematical Finance`, `Financial Product`, `Security (Finance)`
- **Batch 156** (Tier 3, to do) · Other (F1GB (CIA) › Product design; F1GB (CIA) › Insurance company law and regulation) · 10 concepts: `Group Creditor Insurance`, `Uniform Health Insurance Act`, `Uniform Life Insurance Act`, `Accidental Death and Dismemberment`, `Dental Fee Guide`, `Drug Formulary`, `Drug Substitution`, `Health Care Spending Account`, `Individual Health Insurance`, `Canada Health Act`
- **Batch 157** (Tier 3, to do) · Other (F1GB (CIA) › Public and other benefit programs; F1GB (CIA) › The U.S. healthcare model) · 10 concepts: `Health Care Policy`, `National Pharmacare`, `Provincial Automobile Plan`, `Provincial Drug Plan`, `Québec Parental Insurance Plan`, `Health Maintenance Organization`, `Preferred Provider Organization`, `Association of Workers' Compensation Boards of Canada`, `Disability Management`, `Canadian Regulatory Return`
- **Batch 158** (Tier 3, to do) · Other (F1ILA (CIA) › Principles of valuation – advanced topics; F1PC (CIA) › Portfolio analytics) · 10 concepts: `Investment Component`, `Reserve Range`, `Interim Valuation`, `Close Ratio`, `Portfolio Analytics`, `Experience Investigation`, `Technical Premium`, `Data Mining`, `Product Hierarchy`, `Past Service Pension Adjustment`
- **Batch 159** (Tier 3, to do) · Other (F1RET (CIA) › Income tax legislation and regulation) · 10 concepts: `Pension Adjustment Reversal`, `Registered Plan Limits`, `Allowable Surplus`, `Canada Revenue Agency`, `Deferred Profit-Sharing Plan`, `Designated Plan`, `Employee Profit-Sharing Plan`, `Flexible Pension Plan`, `Group RRSP`, `Individual Pension Plan`
- **Batch 160** (Tier 3, to do) · Other (F1RET (CIA) › Income tax legislation and regulation) · 10 concepts: `Maximum Funding Valuation`, `Permissible Benefit`, `Permissible Distribution`, `Permissible Funding Arrangement`, `Phased Retirement`, `Plan Registration Rule`, `Retirement Compensation Arrangement`, `Retiring Allowance`, `Specified Individual`, `Specified Multi-Employer Plan`
- **Batch 161** (Tier 3, to do) · Other (F1RET (CIA) › Pension legislation) · 10 concepts: `Retirement Age`, `Annual Benefit Statement`, `Annual Information Return`, `Funding Relief`, `Plan Conversion`, `Solvency Reserve Account`, `Actuarial Information Summary`, `Actuarial Valuation Report`, `Contribution Holiday`, `Fifty Percent Rule`
- **Batch 162** (Tier 3, to do) · Other (F1RET (CIA) › Pension legislation; F1RET (CIA) › Professionalism and standards of practice relative to plan funding) · 10 concepts: `Grow-In Benefit`, `Integration with Government Benefits`, `Life Income Fund`, `Pension Disclosure Requirements`, `Registered Retirement Income Fund`, `Spousal Protection`, `Stabilization Provision`, `Uniform Accrual`, `Capitalized Value`, `Incremental Cost`
- **Batch 163** (Tier 3, to do) · Other (F1RET (CIA) › Retirement benefits and pension mathematics; F2FIE (CIA) › Advanced option pricing) · 10 concepts: `Jointly Sponsored Pension Plan`, `Aggregate Cost Method`, `Attained Age Normal Cost Method`, `Entry Age Normal Cost Method`, `Individual Level Premium Cost Method`, `Vasicek Model`, `Short-Rate Model`, `Affine Term Structure Model`, `Black's Model`, `Black-Karasinski Model`
- **Batch 164** (Tier 3, to do) · Other (F2FIE (CIA) › Advanced option pricing) · 10 concepts: `CIR++ Model`, `Caplet Volatility`, `Cox-Ingersoll-Ross Model`, `Deterministic-Shift Extension`, `G2++ Model`, `Hedge Ratio`, `Negative Interest Rate`, `Risk-Neutral Density`, `Shifted Lognormal Model`, `Two-Factor Hull-White Model`
- **Batch 165** (Tier 3, to do) · Other (F2FIE (CIA) › Alternative assets; F2FIE (CIA) › Advanced option pricing) · 10 concepts: `Variance Gamma Model`, `Volatility Surface`, `Hedge-Fund Strategy`, `Performance Benchmark`, `Contingent Convertible`, `Due Diligence`, `Green Asset`, `Infrastructure Investment`, `Longevity Bond`, `Financial Leverage`
- **Batch 166** (Tier 3, to do) · Other (F2FIE (CIA) › Equities; F2FIE (CIA) › Asset allocation) · 10 concepts: `Mean-Variance Optimization`, `Equity Investment`, `Investment Style`, `Active Risk`, `Active Share`, `Alpha and Beta Separation`, `Completeness Fund`, `Core-Satellite Approach`, `Enhanced Indexing`, `Equity Index`
- **Batch 167** (Tier 3, to do) · Other (F2FIE (CIA) › Investment policy and governance; F2FIE (CIA) › Equities) · 10 concepts: `Factor Investing`, `Investment Manager Selection`, `Portable Alpha`, `C3 Phase II`, `Conceptual Framework for Financial Reporting`, `Business Ethics`, `Investment Belief`, `Organizational Culture`, `Strategic Asset Allocation`, `Tactical Asset Allocation`
- **Batch 168** (Tier 3, to do) · Other (F2FIE (CIA) › Machine learning, neural networks, application of blockchain on insurance; F2GB (CIA) › Experience studies and predictive modelling) · 10 concepts: `Data Science`, `Deep Learning`, `Feature Scaling`, `Reinforcement Learning`, `Claims Fluctuation Reserve`, `Hold-Harmless Agreement`, `Disability Incidence`, `Régie de l'assurance maladie du Québec`, `Drug Trend`, `Group Long-Term Disability Termination Study`
- **Batch 169** (Tier 3, to do) · Other (F2ILA (CIA) › Design and purpose of various product types, benefits, and features; F2ILA (CIA) › Drivers of product design) · 10 concepts: `Pharmacy Benefit Manager`, `Health Insurance Pricing`, `Pre-Existing Condition Exclusion`, `Macro Pricing`, `Product Risk Profile`, `Unit-Based Pricing`, `Fluid-Tested Underwriting`, `Insurance Market Stakeholder`, `Premium Payment Pattern`, `Crediting Methodology`
- **Batch 170** (Tier 3, to do) · Other (F2RET (CIA) › Accounting standards; F2ILA (CIA) › Relationship between the product features, risks, assumptions, and modelling) · 10 concepts: `Market-consistent Pricing`, `Payout Annuity`, `Defined Benefit Obligation`, `IFRIC 14`, `ASC 715`, `Asset Ceiling`, `Benefit Attribution`, `CIA-CICA Joint Policy Statement`, `Employment Termination Benefit`, `Past Service Cost`
- **Batch 171** (Tier 3, to do) · Other (F2RET (CIA) › Pension governance and fiduciary duties; F2RET (CIA) › Accounting standards) · 10 concepts: `Pension Expense`, `Plan Settlement`, `Purchase Price Adjustment`, `Investment Process`, `Board of Trustees`, `Employment Standards Legislation`, `Insolvency Legislation`, `Pension Advisory Authority`, `Pension Committee`, `Trust Law`
- **Batch 172** (Tier 3, to do) · Other (F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes) · 10 concepts: `Executive Compensation`, `Stock Option`, `Audited Financial Statement`, `Accrual Accounting`, `Audited Financial Report`, `CPA Canada Handbook`, `Change-in-Control Agreement`, `Deferred Compensation Plan`, `Long-Term Incentive Plan`, `Performance Share Unit`
- **Batch 173** (Tier 3, to do) · Other (F3BNK (CIA) › Bank capital management framework; F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes) · 10 concepts: `Severance Pay`, `Share Purchase Plan`, `Stock Appreciation Right`, `Capital Management Policy`, `Dividend Policy`, `IFRS 9`, `Liquidity Management Policy`, `OSFI Liquidity Adequacy Requirements`, `Recovery Plan`, `Remuneration Policy`
- **Batch 174** (Tier 3, to do) · Other (F3BNK (CIA) › Operations of a banking institution; F3BNK (CIA) › Banking strategies and problem solving) · 10 concepts: `Business Model`, `Bank Deposit`, `Commercial Bank`, `Investment Bank`, `Trading Book`, `Wholesale Funding`, `Book Capital`, `Business Cycle`, `Central Bank Funding`, `Community Bank`
- **Batch 175** (Tier 3, to do) · Other (F3BNK (CIA) › Operations of a banking institution; F3BNK (CIA) › Risk management in a banking operation) · 10 concepts: `Corporate Banking`, `Development Bank`, `Maturity Transformation`, `Net Interest Income`, `Non-Interest Income`, `Retail Banking`, `Universal Bank`, `Banking Industry`, `Settlement Risk`, `Survival Curve`
- **Batch 176** (Tier 3, to do) · Other (F3BNK (CIA) › Risk management in a banking operation; F3BNK (CIA) › The banking regulatory framework) · 10 concepts: `Central Counterparty Clearing House`, `Credit Hedging`, `Credit Valuation Adjustment`, `Internal Ratings-Based Approach`, `Standardized Approach for Credit Risk`, `Basel II`, `Basel III`, `BCBS 239`, `Basel Accords`, `Basel Committee on Banking Supervision`
- **Batch 177** (Tier 3, to do) · Other (F3FIE (CIA) › Risk categories and risk identification; F3BNK (CIA) › The banking regulatory framework) · 10 concepts: `Basel I`, `Canadian Bank Act`, `Market-Consistent Embedded Value`, `Inflation Risk`, `ESG Risk`, `Sovereign Credit Risk`, `Spread Risk`, `Interest-Crediting Rate`, `Interest Rate Guarantee`, `Cost Sharing`
- **Batch 178** (Tier 3, to do) · Other (F3GB (CIA) › Benefit taxation; F3GB (CIA) › Insurance company financial reporting) · 10 concepts: `Administrative Services Only`, `Cross-Experience Rating`, `Employee Life and Health Trust`, `Premium Sales Tax`, `Taxation of Group Benefits`, `Employee Future Benefit`, `Earnings Management`, `Canadian Annual Statement`, `Fair Value Accounting`, `Canadian Asset Liability Method`
- **Batch 179** (Tier 3, to do) · Other (F3GB (CIA) › Reserving and claim liabilities; FAP (SOA) › Monitoring Results) · 10 concepts: `Disabled Life Reserve`, `Seriatim Valuation`, `Agency Risk`, `Pension Plan Risk`, `Legal Duty`, `Business Case`, `Prescribed Basis`, `Written Communication`, `Actuarial Documentation`, `Adverse Experience`
- **Batch 180** (Tier 3, to do) · Other (FIE-M1 (CIA) › Actuarial models; FAP (SOA) › Monitoring Results) · 10 concepts: `Data Analysis Method`, `Source of Error`, `Group Supervision`, `Supervisory Review Process`, `Stratified Sampling`, `Variance Reduction`, `Antithetic Variate`, `Control Variate`, `Importance Sampling`, `Liquidity Stress Testing`
- **Batch 181** (Tier 3, to do) · Other (FIE-M1 (CIA) › Quantitative techniques; FIE-M2 (CIA) › Considerations in Canadian practice) · 10 concepts: `ERM Regulation`, `Factor Analysis`, `Multivariate Time Series`, `Yield Curve Bootstrapping`, `Non-Hedgeable Risk`, `Illiquidity Premium`, `IFRS 17 Financial Statements`, `Alternative Reference Rate`, `Distributed Consensus`, `ESG Investing`
- **Batch 182** (Tier 3, to do) · Other (FIE-M2 (CIA) › Strategic decision-making; GB-M2 (CIA) › Risk management and mitigation) · 10 concepts: `LIBOR Transition`, `System Dynamics`, `Business Sustainability`, `Causal Loop Diagram`, `Stock and Flow Diagram`, `Strategic Thinking`, `Total Compensation`, `Public Health`, `Legislative Risk`, `Government Plan Cost Shifting`
- **Batch 183** (Tier 3, to do) · Other (PC-M1 (CIA) › Accident benefits; GB-M2 (CIA) › Risk management and reinsurance) · 10 concepts: `Canadian Drug Insurance Pooling Corporation`, `Group Insurance Underwriting`, `Non-evidence Maximum`, `Emotional Trigger`, `Reflect-Adapt-Relate Model`, `Social Awareness`, `Attendant Care Benefit`, `Automobile Insurance Fraud`, `Caregiver Benefit`, `Death and Funeral Benefits`
- **Batch 184** (Tier 3, to do) · Other (PC-M1 (CIA) › Accident benefits; PC-M1 (CIA) › Claims) · 10 concepts: `Income Replacement Benefit`, `Medical and Rehabilitation Benefits`, `Non-Earner Benefit`, `Optional Accident Benefit`, `Société de l'assurance automobile du Québec`, `Motor Vehicle Act`, `Traffic Safety Act`, `First-Party Claim`, `Third-Party Claim`, `Indirect Loss`
- **Batch 185** (Tier 3, to do) · Other (PC-M1 (CIA) › Industry organizations: The customer; PC-M1 (CIA) › Endorsements for use with the owner’s policy, the driver’s policy) · 10 concepts: `Automobile Insurance Endorsement`, `Driver's Auto Policy`, `Centre for Study of Insurance Operations`, `Canadian Independent Adjusters' Association`, `Canadian Insurance Claims Managers Association`, `Institute for Catastrophic Loss Reduction`, `Insurance Brokers Association of Canada`, `Insurance Institute of Canada`, `Underwriters Laboratories of Canada`, `Principle of Indemnity`
- **Batch 186** (Tier 3, to do) · Other (PC-M1 (CIA) › Insurance as a contract: The insurance policy; PC-M1 (CIA) › Introduction to automobile insurance) · 10 concepts: `Contribution Between Insurers`, `Contract Law`, `Lloyd's of London`, `Motor Vehicle Liability Insurance Card`, `Standard Automobile Policy`, `Deductible Clause`, `Impaired Driving`, `Highway Traffic Act`, `Québec General Condition`, `Non-Economic Loss`
- **Batch 187** (Tier 3, to do) · Other (PC-M2 (CIA) › Anatomy of a property policy: The homeowners form; PC-M1 (CIA) › Uninsured automobile coverage) · 10 concepts: `Third-Party Liability Coverage`, `Motor Vehicle Accident Claims Fund`, `Family Protection Endorsement`, `Water-Damage Exclusion`, `Personal Lines Property Policy`, `Additional Living Expense`, `Personal Property Coverage`, `Basis of Claim Payment`, `Detached Private Structures Coverage`, `Dwelling Coverage`
- **Batch 188** (Tier 3, to do) · Other (PC-M2 (CIA) › Emerging trends in liability insurance; PC-M2 (CIA) › Other property coverages) · 10 concepts: `Declarations Page`, `Burden of Proof`, `Autonomous Vehicle`, `Sharing Economy`, `Municipal Liability`, `Canadian Legal System`, `Neighbour Principle`, `Condominium Insurance`, `Tenants Insurance`, `Fortuitous Event`
- **Batch 189** (Tier 3, to do) · Other (PC-M2 (CIA) › Perils and hazards; VEE-ECON (SOA) › Microeconomics) · 11 concepts: `IBC Habitational Forms`, `Non-Standard Peril`, `Contributory Negligence`, `Extra-Contractual Liability`, `CGL Exclusions`, `Accounting Principles`, `Economic Growth`, `Perfect Competition`, `Short Run and Long Run`, `Information Criteria`, `Contingency Table`
- **Batch 190** (Tier 3, to do) · Short-term insurance (P&C, general) (GI-302 (SOA) › U.S. General Insurance Products and Coverages; GI-302 (SOA) › U.S. General Insurance Regulation) · 5 concepts: `Commercial Insurance Premium`, `Surety Bond`, `Workers Compensation and Employers Liability Insurance Policy`, `National Association of Insurance Commissioners`, `Securities and Exchange Commission`
- **Batch 191** (Tier 3, to do) · Health (GH-301 (SOA) › Medical Data; CP-321 (SOA) › Reserving) · 13 concepts: `Cash Flow Testing`, `In Course of Settlement Reserve`, `Present Value of Amounts Not Yet Due`, `Vision Benefit`, `Claim Pooling`, `Total Risk Analysis`, `Canada Pension Plan`, `Provincial Health Plan`, `Actuarially Adjusted Historical Control Methodology`, `Current Procedural Terminology`, `Diagnosis-Related Group`, `Study Design`, `Provider Contracting`
- **Batch 192** (Tier 3, to do) · Long-term insurance (life, annuities) (CP-341 (SOA) › Types of Reinsurance Arrangements and Methods; ILA-M1 (CIA) › Actuarial models) · 10 concepts: `Nested Stochastic Model`, `Coinsurance Reinsurance`, `Yearly Renewable Term Reinsurance`, `Automatic Reinsurance`, `Funds Withheld Reinsurance`, `Longevity Swap`, `Asset Segmentation`, `Expert Judgment`, `Assumption Governance`, `Catastrophic Mortality`
- **Batch 193** (Tier 3, to do) · Long-term insurance (life, annuities) (ILA-M1 (CIA) › Actuarial models; ILA-M1 (CIA) › Life insurance product development process) · 11 concepts: `Model Risk Management`, `Open and Closed Coding`, `Representative Scenario`, `Spreadsheet Model Management`, `Contractual Provision`, `Key Performance Indicator`, `Risk Metrics`, `Risk-Adjusted Performance Appraisal`, `IFRS 17 Measurement Model`, `Organizational Decision-Making Process`, `Provincial Taxation`
- **Batch 194** (Tier 3, to do) · Financial economics and investments (INV-201 (SOA) › Valuation of Derivatives; INV-201 (SOA) › Key Types of Derivatives) · 11 concepts: `Investment Benchmark`, `Correlation Risk`, `Covered Call`, `Currency Derivative`, `Exchange-Traded Derivative`, `Over-the-Counter Derivative`, `Forward Measure`, `Itō Integral`, `Itō Isometry`, `Itō's Lemma`, `Option Price Bounds`
- **Batch 195** (Tier 3, to do) · Retirement (RET-101 (SOA) › Benefit Plan Structure, Features and Investments; RET-301 (SOA) › Regulations: Evaluation and Application) · 10 concepts: `Integration with Social Insurance`, `Pension Indexation`, `Pension Plan Reporting`, `Plan Member Rights`, `Funding Rule`, `Underwriting Regime`, `Canadian Retirement System`, `Personal Saving`, `U.S. Retirement System`, `U.S. Pension Legislation`
- **Batch 196** (Tier 3, to do) · Retirement (RET-M2 (CIA) › Pension plan projections) · 4 concepts: `Asset Forecasting`, `Dynamic Rebalancing`, `Liability Forecasting`, `Pension Plan Projection`

### Tier 1 — high-traffic foundations (87)

| # | Concept (canonical filename) | Aliases | Links (guides) | Qs tagged / mentioned | Weight | Exam(s) | Linked from | Depends on | Score |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `Concepts/Liquidity Risk.md` | — | 14 (10) | 0 / 15 | 11% | F1FIE (CIA), F2FIE (CIA), F3BNK (CIA), F3FIE (CIA), F3ILA (CIA), F3PC (CIA), F3RET (CIA), FIE-M2 (CIA), GB-M2 (CIA), ILA-M2 (CIA) | F1FIE (CIA) › Introduction to credit and liquidity risk; F2FIE (CIA) › Investment policy and governance; F3BNK (CIA) › Risk management in a banking operation; +9 | — | 12.89 |
| 2 | `Concepts/Property and Casualty Insurance.md` | — | 6 (5) | 0 / 128 | — | ACIA-M2 (CIA), FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), RET-M1 (CIA) | ACIA-M2 (CIA) › D. Traditional actuarial solutions; FIE-M1 (CIA) › The insurance marketplace; GB-M1 (CIA) › The insurance marketplace; +3 | — | 11.29 |
| 3 | `Concepts/Insurance Contract.md` | — | 7 (6) | 0 / 32 | 14% | F1ILA (CIA), F2PC (CIA), FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA) | F1ILA (CIA) › IFRS 17 financial reporting; F2PC (CIA) › IFRS17 financial reporting; FIE-M1 (CIA) › Insurance documents and processes; +4 | — | 11.18 |
| 4 | `Concepts/Investment Strategy.md` | — | 7 (7) | 0 / 25 | 11% | F2ILA (CIA), F2RET (CIA), F3RET (CIA), FIE-M2 (CIA), ILA-M2 (CIA), RET-201 (SOA), RET-M2 (CIA) | F2ILA (CIA) › Relationship between the product features, risks, assumptions, and modelling; F2RET (CIA) › Investments and asset allocation; F3RET (CIA) › Investment risk management; +4 | — | 11.07 |
| 5 | `Concepts/Value at Risk.md` | — | 6 (4) | 0 / 16 | 17% | CFE-101 (SOA), F3FIE (CIA), F3ILA (CIA), F3PC (CIA) | CFE-101 (SOA) › Embedding ERM into Decision-Making; CFE-101 (SOA) › Risk Analysis and Evaluation; F3FIE (CIA) › Risk measurement and assessment; +2 | — | 10.94 |
| 6 | `Concepts/Group Insurance.md` | — | 13 (8) | 0 / 2 | 7% | F1GB (CIA), F2GB (CIA), F3GB (CIA), FIE-M1 (CIA), GB-M1 (CIA), GB-M2 (CIA), ILA-M1 (CIA), RET-M1 (CIA) | F1GB (CIA) › Principal terms; F1GB (CIA) › Public and other benefit programs; F1GB (CIA) › Workers’ compensation; +9 | — | 10.48 |
| 7 | `Concepts/Capital Management.md` | — | 7 (5) | 0 / 8 | 11% | F1ILA (CIA), F3GB (CIA), ILA-101 (SOA), ILA-201I (SOA), ILA-201U (SOA) | F1ILA (CIA) › Financial management; F3GB (CIA) › Financial and capital management; ILA-101 (SOA) › Introduction to Life and Annuity Valuation Concepts; +2 | — | 10.47 |
| 8 | `Concepts/Stochastic Model.md` | — | 6 (6) | 0 / 6 | 11% | ACIA-M2 (CIA), F2ILA (CIA), F3FIE (CIA), F3ILA (CIA), F3PC (CIA), F3RET (CIA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications; F2ILA (CIA) › Relationship between the product features, risks, assumptions, and modelling; F3FIE (CIA) › Economic capital modelling and aggregation of risks; +3 | — | 10.4 |
| 9 | `Concepts/Capital Allocation.md` | — | 5 (5) | 0 / 14 | 17% | CFE-101 (SOA), F3BNK (CIA), F3FIE (CIA), F3ILA (CIA), F3PC (CIA) | CFE-101 (SOA) › Embedding ERM into Decision-Making; F3BNK (CIA) › Risk management in a banking operation; F3FIE (CIA) › Economic capital and ORSA; +2 | — | 9.98 |
| 10 | `Concepts/Consumer Protection.md` | — | 10 (7) | 0 / 6 | 8% | 6I (CAS), FIE-M1 (CIA), FIE-M2 (CIA), GB-M1 (CIA), ILA-M1 (CIA), ILA-M2 (CIA), PC-M1 (CIA) | 6I (CAS) › A. Regulation of Insurance; FIE-M1 (CIA) › Regulatory framework; FIE-M2 (CIA) › Overview of the regulatory framework in Canada; +4 | — | 9.88 |
| 11 | `Concepts/Risk Limit.md` | — | 7 (7) | 0 / 4 | 17% | CFE-101 (SOA), F3BNK (CIA), F3FIE (CIA), F3ILA (CIA), F3PC (CIA), F3RET (CIA), GB-M2 (CIA) | CFE-101 (SOA) › Embedding ERM into Decision-Making; F3BNK (CIA) › Risk management in a banking operation; F3FIE (CIA) › ERM concept, framework, and process; +4 | — | 9.75 |
| 12 | `Concepts/Income Tax.md` | — | 3 (2) | 0 / 13 | 7% | F2GB (CIA), F3GB (CIA) | F2GB (CIA) › Insurance company taxation; F3GB (CIA) › Benefit taxation | — | 9.61 |
| 13 | `Concepts/Scenario Analysis.md` | — | 8 (6) | 0 / 0 | 22% | ACIA-CAPSTONE (CIA), CFE-101 (SOA), CP-351 (SOA), F1FIE (CIA), F3FIE (CIA), FIE-M1 (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; CFE-101 (SOA) › Risk Analysis and Evaluation; CP-351 (SOA) › Tools and Strategies to Manage ALM Risks; +5 | — | 9.38 |
| 14 | `Concepts/Actuarial Control Cycle.md` | — | 22 (9) | 0 / 0 | 11% | ACIA-M1 (CIA), ASF (SOA), DMAC (SOA), F2FIE (CIA), F3BNK (CIA), FAP (SOA), GI-101 (SOA), ILA-M1 (CIA), PAF (SOA) | ACIA-M1 (CIA) › C. Actuarial work; ASF (SOA) › External Forces; ASF (SOA) › How We Do Our Work; +9 | — | 9.32 |
| 15 | `Concepts/Risk Tolerance.md` | — | 8 (6) | 0 / 3 | 14% | F3BNK (CIA), F3FIE (CIA), F3ILA (CIA), F3PC (CIA), F3RET (CIA), GB-M2 (CIA) | F3BNK (CIA) › Risk management in a banking operation; F3FIE (CIA) › ERM concept, framework, and process; F3FIE (CIA) › Risk measurement and assessment; +5 | — | 9.19 |
| 16 | `Concepts/Foreign Exchange Risk.md` | — | 6 (5) | 0 / 9 | 7% | F2FIE (CIA), F3FIE (CIA), F3ILA (CIA), F3PC (CIA), F3RET (CIA) | F2FIE (CIA) › Investment policy and governance; F3FIE (CIA) › Risk categories and risk identification; F3ILA (CIA) › Risk categories and risk identification; +2 | — | 9.14 |
| 17 | `Concepts/Peril.md` | — | 7 (7) | 0 / 0 | 3% | FIE-M1 (CIA), GB-M1 (CIA), GI-201 (SOA), ILA-M1 (CIA), PC-M1 (CIA), PC-M2 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Introduction to risk and insurance; GB-M1 (CIA) › Introduction to risk and insurance; GI-201 (SOA) › General Insurance Company Operations; +4 | — | 8.99 |
| 18 | `Concepts/CIA Rules of Professional Conduct.md` | — | 16 (11) | 0 / 0 | 5% | F1RET (CIA), F2RET (CIA), FIE-M1 (CIA), FIE-M2 (CIA), GB-M1 (CIA), GB-M2 (CIA), ILA-M1 (CIA), ILA-M2 (CIA), PC-M1 (CIA), RET-M1 (CIA), RET-M2 (CIA) | F1RET (CIA) › Professionalism and standards of practice relative to plan funding; F2RET (CIA) › Professionalism and standards of practice relative to plan accounting; FIE-M1 (CIA) › Principles of actuarial evidence; +9 | — | 8.97 |
| 19 | `Concepts/Privacy Law.md` | — | 7 (7) | 0 / 2 | 9% | F1GB (CIA), FIE-M1 (CIA), GB-M1 (CIA), GB-M2 (CIA), ILA-M1 (CIA), PC-M1 (CIA), PC-M2 (CIA) | F1GB (CIA) › Benefit law and regulation; FIE-M1 (CIA) › Regulatory framework; GB-M1 (CIA) › Regulatory framework; +4 | — | 8.78 |
| 20 | `Concepts/Systemic Risk.md` | — | 4 (4) | 0 / 12 | 7% | F3FIE (CIA), F3ILA (CIA), F3PC (CIA), F3RET (CIA) | F3FIE (CIA) › Risk categories and risk identification; F3ILA (CIA) › Risk categories and risk identification; F3PC (CIA) › Risk categories and risk identification; +1 | — | 8.7 |
| 21 | `Concepts/Tail Value at Risk.md` | — | 5 (4) | 0 / 5 | 17% | CFE-101 (SOA), F3FIE (CIA), F3ILA (CIA), F3PC (CIA) | CFE-101 (SOA) › Embedding ERM into Decision-Making; CFE-101 (SOA) › Risk Analysis and Evaluation; F3FIE (CIA) › Risk measurement and assessment; +2 | Value at Risk | 8.7 |
| 22 | `Concepts/Strategic Risk.md` | — | 4 (4) | 0 / 8 | 7% | F3ILA (CIA), F3PC (CIA), F3RET (CIA), GB-M2 (CIA) | F3ILA (CIA) › Risk categories and risk identification; F3PC (CIA) › Risk categories and risk identification; F3RET (CIA) › Risk categories and risk identification; +1 | — | 8.33 |
| 23 | `Concepts/Legal Risk.md` | — | 4 (4) | 0 / 4 | 14% | CFE-101 (SOA), CP-321 (SOA), F3ILA (CIA), GH-101 (SOA) | CFE-101 (SOA) › Enterprise Risk Management Foundations; CP-321 (SOA) › Plan and Product Provisions; F3ILA (CIA) › Risk categories and risk identification; +1 | — | 8.2 |
| 24 | `Concepts/Mortality Risk.md` | — | 4 (4) | 0 / 3 | 18% | F3RET (CIA), ILA-201I (SOA), ILA-201U (SOA), INV-201 (SOA) | F3RET (CIA) › Risk categories and risk identification; ILA-201I (SOA) › Management and Evaluation of Life Insurance Risks; ILA-201U (SOA) › Management and Evaluation of Life Insurance Risks; +1 | — | 8.19 |
| 25 | `Concepts/Loss Prevention.md` | — | 5 (5) | 0 / 5 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Insurance categories and functions; GB-M1 (CIA) › Insurance categories and functions; ILA-M1 (CIA) › Insurance categories and functions; +2 | — | 8.07 |
| 26 | `Concepts/Marriage Breakdown.md` | — | 8 (7) | 0 / 0 | 14% | F1RET (CIA), F2RET (CIA), FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | F1RET (CIA) › Pension legislation; F1RET (CIA) › Professionalism and standards of practice relative to plan funding; F2RET (CIA) › Pension governance and fiduciary duties; +5 | — | 8.07 |
| 27 | `Concepts/Policy Condition.md` | — | 4 (4) | 0 / 9 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA) | FIE-M1 (CIA) › Insurance documents and processes; GB-M1 (CIA) › Insurance documents and processes; ILA-M1 (CIA) › Insurance documents and processes; +1 | — | 8.03 |
| 28 | `Concepts/Mutual Insurance Company.md` | — | 10 (5) | 0 / 2 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Insurance categories and functions; GB-M1 (CIA) › Insurance categories and functions; ILA-M1 (CIA) › Insurance categories and functions; +2 | — | 7.98 |
| 29 | `Concepts/Responsible Investment.md` | — | 7 (7) | 0 / 0 | 14% | F2FIE (CIA), F2RET (CIA), F3ILA (CIA), F3PC (CIA), FIE-M2 (CIA), GB-M2 (CIA), ILA-M2 (CIA) | F2FIE (CIA) › Investment policy and governance; F2RET (CIA) › Pension governance and fiduciary duties; F3ILA (CIA) › Risk measurement and assessment; +4 | — | 7.95 |
| 30 | `Concepts/Portfolio Construction.md` | — | 6 (4) | 0 / 1 | 19% | F1FIE (CIA), FIE-M2 (CIA), ILA-M2 (CIA), INV-101 (SOA) | F1FIE (CIA) › Introduction to credit and liquidity risk; FIE-M2 (CIA) › Asset and portfolio management; ILA-M2 (CIA) › Asset and portfolio management; +2 | — | 7.91 |
| 31 | `Concepts/Insuring Agreement.md` | — | 5 (5) | 0 / 4 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), PC-M2 (CIA) | FIE-M1 (CIA) › Insurance documents and processes; GB-M1 (CIA) › Insurance documents and processes; ILA-M1 (CIA) › Insurance documents and processes; +2 | — | 7.88 |
| 32 | `Concepts/Risk Pooling.md` | — | 5 (5) | 0 / 4 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Insurance categories and functions; GB-M1 (CIA) › Insurance categories and functions; ILA-M1 (CIA) › Insurance categories and functions; +2 | — | 7.88 |
| 33 | `Concepts/Counterparty Risk.md` | — | 5 (4) | 0 / 1 | 18% | F1FIE (CIA), F3BNK (CIA), F3ILA (CIA), INV-201 (SOA) | F1FIE (CIA) › Guaranteed investment products and annuities; F1FIE (CIA) › Introduction to credit and liquidity risk; F3BNK (CIA) › Risk management in a banking operation; +2 | — | 7.68 |
| 34 | `Concepts/Shared-Risk Pension Plan.md` | — | 6 (5) | 0 / 0 | 18% | F1RET (CIA), F2RET (CIA), F3RET (CIA), RET-101 (SOA), RET-M2 (CIA) | F1RET (CIA) › Income tax legislation and regulation; F1RET (CIA) › Retirement benefits and pension mathematics; F2RET (CIA) › Accounting standards; +3 | — | 7.51 |
| 35 | `Concepts/Product Design.md` | — | 4 (4) | 0 / 2 | 11% | ACIA-M1 (CIA), F2ILA (CIA), FAP (SOA), ILA-M1 (CIA) | ACIA-M1 (CIA) › C. Actuarial work; F2ILA (CIA) › Drivers of product design; FAP (SOA) › Selection of Initial Assumptions; +1 | — | 7.5 |
| 36 | `Concepts/Captive Insurance Company.md` | — | 6 (6) | 0 / 0 | 12% | FIE-M1 (CIA), GB-M1 (CIA), GI-201 (SOA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Insurance categories and functions; GB-M1 (CIA) › Insurance categories and functions; GI-201 (SOA) › Regulatory Environment; +3 | — | 7.44 |
| 37 | `Concepts/Machine Learning.md` | — | 6 (5) | 0 / 0 | 16% | CFE-201 (SOA), F1PC (CIA), F2FIE (CIA), F2PC (CIA), FIE-M1 (CIA) | CFE-201 (SOA) › Evolving Quantitative Methods and Technologies; F1PC (CIA) › Pricing – segmentation; F2FIE (CIA) › Machine learning, neural networks, application of blockchain on insurance; +2 | — | 7.37 |
| 38 | `Concepts/Risk Capacity.md` | — | 5 (5) | 0 / 1 | 7% | F3FIE (CIA), F3ILA (CIA), F3PC (CIA), F3RET (CIA), GB-M2 (CIA) | F3FIE (CIA) › ERM concept, framework, and process; F3ILA (CIA) › ERM concept, framework, and process; F3PC (CIA) › ERM concept, framework, and process; +2 | — | 7.37 |
| 39 | `Concepts/Statutory Condition.md` | — | 7 (5) | 0 / 1 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), PC-M2 (CIA) | FIE-M1 (CIA) › Insurance documents and processes; GB-M1 (CIA) › Insurance documents and processes; ILA-M1 (CIA) › Insurance documents and processes; +4 | — | 7.26 |
| 40 | `Concepts/Family Law.md` | — | 6 (6) | 0 / 0 | 7% | F2RET (CIA), FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | F2RET (CIA) › Pension governance and fiduciary duties; FIE-M1 (CIA) › Principles of actuarial evidence; GB-M1 (CIA) › Principles of actuarial evidence; +3 | — | 7.14 |
| 41 | `Concepts/ESG Market.md` | — | 5 (5) | 0 / 0 | 14% | F2FIE (CIA), F3ILA (CIA), F3PC (CIA), FIE-M2 (CIA), ILA-M2 (CIA) | F2FIE (CIA) › Investment policy and governance; F3ILA (CIA) › Risk measurement and assessment; F3PC (CIA) › Risk measurement and assessment; +2 | — | 7.09 |
| 42 | `Concepts/Qualification Standard.md` | — | 4 (4) | 0 / 0 | 5% | ACIA-M1 (CIA), F1RET (CIA), F2RET (CIA), RET-M1 (CIA) | ACIA-M1 (CIA) › C. Actuarial work; F1RET (CIA) › Professionalism and standards of practice relative to plan funding; F2RET (CIA) › Professionalism and standards of practice relative to plan accounting; +1 | — | 7.04 |
| 43 | `Concepts/Plan Amendment.md` | — | 5 (4) | 0 / 0 | 18% | F1RET (CIA), F2RET (CIA), RET-201 (SOA), RET-301 (SOA) | F1RET (CIA) › Pension legislation; F2RET (CIA) › Accounting standards; RET-201 (SOA) › Accounting Standards; +1 | — | 6.99 |
| 44 | `Concepts/Expert Witness.md` | — | 5 (5) | 0 / 1 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Principles of actuarial evidence; GB-M1 (CIA) › Principles of actuarial evidence; ILA-M1 (CIA) › Principles of actuarial evidence; +2 | — | 6.97 |
| 45 | `Concepts/Government Insurer.md` | — | 5 (5) | 0 / 1 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Insurance categories and functions; GB-M1 (CIA) › Insurance categories and functions; ILA-M1 (CIA) › Insurance categories and functions; +2 | — | 6.97 |
| 46 | `Concepts/Personal Injury.md` | — | 5 (5) | 0 / 1 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Principles of actuarial evidence; GB-M1 (CIA) › Principles of actuarial evidence; ILA-M1 (CIA) › Principles of actuarial evidence; +2 | — | 6.97 |
| 47 | `Concepts/Alternative Investment.md` | — | 6 (4) | 0 / 0 | 15% | F2FIE (CIA), FIE-M2 (CIA), ILA-M2 (CIA), INV-101 (SOA) | F2FIE (CIA) › Alternative assets; F2FIE (CIA) › Investment policy and governance; FIE-M2 (CIA) › Asset and portfolio management; +2 | — | 6.94 |
| 48 | `Concepts/Stock Company.md` | — | 10 (5) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Insurance categories and functions; GB-M1 (CIA) › Insurance categories and functions; ILA-M1 (CIA) › Insurance categories and functions; +2 | — | 6.88 |
| 49 | `Concepts/Futures Contract.md` | — | 7 (5) | 0 / 0 | 5% | ACIA-CAPSTONE (CIA), F1FIE (CIA), FIE-M2 (CIA), ILA-M2 (CIA), INV-201 (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; F1FIE (CIA) › Derivatives and hedging; FIE-M2 (CIA) › Asset and portfolio management; +2 | — | 6.83 |
| 50 | `Concepts/Risk Selection.md` | — | 4 (4) | 0 / 2 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Insurance company operations; GB-M1 (CIA) › Insurance company operations; ILA-M1 (CIA) › Insurance company operations; +1 | — | 6.83 |
| 51 | `Concepts/Strategic Planning.md` | — | 6 (5) | 0 / 0 | 7% | F3FIE (CIA), F3ILA (CIA), F3PC (CIA), F3RET (CIA), FIE-M2 (CIA) | F3FIE (CIA) › ERM concept, framework, and process; F3ILA (CIA) › ERM concept, framework, and process; F3PC (CIA) › ERM concept, framework, and process; +2 | — | 6.83 |
| 52 | `Concepts/Non-Guaranteed Element.md` | — | 5 (5) | 0 / 0 | 9% | F2ILA (CIA), GB-M2 (CIA), ILA-101 (SOA), ILA-201U (SOA), ILA-M2 (CIA) | F2ILA (CIA) › Actuarial requirements of product implementation and monitoring; GB-M2 (CIA) › Professional considerations; ILA-101 (SOA) › Product Management; +2 | — | 6.82 |
| 53 | `Concepts/Variable Fee Approach.md` | — | 6 (4) | 0 / 0 | 11% | F1ILA (CIA), F2FIE (CIA), F3GB (CIA), FIE-M2 (CIA) | F1ILA (CIA) › IFRS 17 financial reporting; F2FIE (CIA) › Financial reporting; F3GB (CIA) › Insurance company financial reporting; +1 | — | 6.74 |
| 54 | `Concepts/Actuarial Evidence.md` | — | 8 (5) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Principles of actuarial evidence; GB-M1 (CIA) › Principles of actuarial evidence; ILA-M1 (CIA) › Principles of actuarial evidence; +2 | — | 6.68 |
| 55 | `Concepts/Risk Monitoring.md` | — | 5 (5) | 0 / 0 | 7% | F3FIE (CIA), F3ILA (CIA), F3PC (CIA), F3RET (CIA), GB-M2 (CIA) | F3FIE (CIA) › ERM concept, framework, and process; F3ILA (CIA) › ERM concept, framework, and process; F3PC (CIA) › ERM concept, framework, and process; +2 | — | 6.68 |
| 56 | `Concepts/Risk Reporting.md` | — | 5 (5) | 0 / 0 | 7% | F3FIE (CIA), F3ILA (CIA), F3PC (CIA), F3RET (CIA), GB-M2 (CIA) | F3FIE (CIA) › ERM concept, framework, and process; F3ILA (CIA) › ERM concept, framework, and process; F3PC (CIA) › ERM concept, framework, and process; +2 | — | 6.68 |
| 57 | `Concepts/Code of Professional Conduct.md` | — | 7 (5) | 0 / 0 | — | APC (SOA), COP (CAS), FAC (SOA), PAF (SOA), RET-M1 (CIA) | APC (SOA) › Case Discussion; APC (SOA) › E-Learning Module; COP (CAS) › The Course; +3 | — | 6.56 |
| 58 | `Concepts/Organizational Behavior.md` | — | 5 (5) | 0 / 0 | 5% | CP-311 (SOA), FIE-M2 (CIA), GB-M2 (CIA), ILA-M2 (CIA), RET-M2 (CIA) | CP-311 (SOA) › Organizational Behavior; FIE-M2 (CIA) › Communication and organizational behaviour; GB-M2 (CIA) › Communication and organizational behaviour; +2 | — | 6.56 |
| 59 | `Concepts/Actuarial Practice Areas.md` | — | 10 (4) | 0 / 0 | — | ACIA-M1 (CIA), ASF (SOA), FAP (SOA), PAF (SOA) | ACIA-M1 (CIA) › A. Introduction and actuarial communications; ASF (SOA) › External Forces; FAP (SOA) › Designing and Pricing an Actuarial Solution; +4 | — | 6.52 |
| 60 | `Concepts/Enterprise-Wide Risk Aggregation.md` | — | 4 (4) | 0 / 0 | 11% | F3BNK (CIA), F3FIE (CIA), F3ILA (CIA), F3PC (CIA) | F3BNK (CIA) › Risk management in a banking operation; F3FIE (CIA) › Economic capital modelling and aggregation of risks; F3ILA (CIA) › Economic capital modelling and aggregation of risks; +1 | — | 6.4 |
| 61 | `Concepts/Regulatory Risk.md` | — | 4 (4) | 0 / 0 | 11% | F3FIE (CIA), F3ILA (CIA), F3PC (CIA), F3RET (CIA) | F3FIE (CIA) › Risk measurement and assessment; F3ILA (CIA) › Risk categories and risk identification; F3PC (CIA) › Risk categories and risk identification; +1 | — | 6.4 |
| 62 | `Concepts/Canada-Québec Pension Plan.md` | — | 5 (4) | 0 / 0 | 7% | F1GB (CIA), FIE-M1 (CIA), ILA-M1 (CIA), RET-M1 (CIA) | F1GB (CIA) › Public and other benefit programs; FIE-M1 (CIA) › The insurance marketplace; ILA-M1 (CIA) › The insurance marketplace; +2 | — | 6.32 |
| 63 | `Concepts/Effective Communication.md` | — | 8 (4) | 0 / 0 | — | FIE-M2 (CIA), GB-M2 (CIA), ILA-M2 (CIA), RET-M2 (CIA) | FIE-M2 (CIA) › Communication and organizational behaviour; GB-M2 (CIA) › Communication and organizational behaviour; ILA-M2 (CIA) › Communication and organizational behaviour; +1 | — | 6.32 |
| 64 | `Concepts/Ineffective Communication.md` | — | 8 (4) | 0 / 0 | — | FIE-M2 (CIA), GB-M2 (CIA), ILA-M2 (CIA), RET-M2 (CIA) | FIE-M2 (CIA) › Communication and organizational behaviour; GB-M2 (CIA) › Communication and organizational behaviour; ILA-M2 (CIA) › Communication and organizational behaviour; +1 | — | 6.32 |
| 65 | `Concepts/Organizational Communication.md` | — | 8 (4) | 0 / 0 | — | FIE-M2 (CIA), GB-M2 (CIA), ILA-M2 (CIA), RET-M2 (CIA) | FIE-M2 (CIA) › Communication and organizational behaviour; GB-M2 (CIA) › Communication and organizational behaviour; ILA-M2 (CIA) › Communication and organizational behaviour; +1 | — | 6.32 |
| 66 | `Concepts/Civil Litigation.md` | — | 5 (5) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Principles of actuarial evidence; GB-M1 (CIA) › Principles of actuarial evidence; ILA-M1 (CIA) › Principles of actuarial evidence; +2 | — | 6.28 |
| 67 | `Concepts/Criminal Code.md` | — | 5 (5) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Principles of actuarial evidence; GB-M1 (CIA) › Principles of actuarial evidence; ILA-M1 (CIA) › Principles of actuarial evidence; +2 | — | 6.28 |
| 68 | `Concepts/Criminal Rate of Interest.md` | — | 5 (5) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Principles of actuarial evidence; GB-M1 (CIA) › Principles of actuarial evidence; ILA-M1 (CIA) › Principles of actuarial evidence; +2 | — | 6.28 |
| 69 | `Concepts/Fact Witness.md` | — | 5 (5) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Principles of actuarial evidence; GB-M1 (CIA) › Principles of actuarial evidence; ILA-M1 (CIA) › Principles of actuarial evidence; +2 | — | 6.28 |
| 70 | `Concepts/Litigation Advice.md` | — | 5 (5) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Principles of actuarial evidence; GB-M1 (CIA) › Principles of actuarial evidence; ILA-M1 (CIA) › Principles of actuarial evidence; +2 | — | 6.28 |
| 71 | `Concepts/Wrongful Termination.md` | — | 5 (5) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Principles of actuarial evidence; GB-M1 (CIA) › Principles of actuarial evidence; ILA-M1 (CIA) › Principles of actuarial evidence; +2 | — | 6.28 |
| 72 | `Concepts/Communication Barrier.md` | — | 6 (4) | 0 / 0 | — | FIE-M2 (CIA), GB-M2 (CIA), ILA-M2 (CIA), RET-M2 (CIA) | FIE-M2 (CIA) › Communication and organizational behaviour; GB-M2 (CIA) › Communication and organizational behaviour; ILA-M2 (CIA) › Communication and organizational behaviour; +1 | — | 6.06 |
| 73 | `Concepts/Classes of Insurance.md` | — | 5 (4) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA) | FIE-M1 (CIA) › Insurance categories and functions; GB-M1 (CIA) › Insurance categories and functions; ILA-M1 (CIA) › Insurance categories and functions; +2 | — | 5.91 |
| 74 | `Concepts/Insured Person.md` | — | 5 (4) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA) | FIE-M1 (CIA) › Insurance documents and processes; GB-M1 (CIA) › Insurance documents and processes; ILA-M1 (CIA) › Insurance documents and processes; +2 | — | 5.91 |
| 75 | `Concepts/Provincial Insurance Act.md` | — | 5 (4) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA) | FIE-M1 (CIA) › Regulatory framework; GB-M1 (CIA) › Regulatory framework; ILA-M1 (CIA) › Regulatory framework; +2 | — | 5.91 |
| 76 | `Concepts/Certificate of Insurance.md` | — | 4 (4) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA) | FIE-M1 (CIA) › Insurance documents and processes; GB-M1 (CIA) › Insurance documents and processes; ILA-M1 (CIA) › Insurance documents and processes; +1 | — | 5.73 |
| 77 | `Concepts/Coverage Summary.md` | — | 4 (4) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA) | FIE-M1 (CIA) › Insurance documents and processes; GB-M1 (CIA) › Insurance documents and processes; ILA-M1 (CIA) › Insurance documents and processes; +1 | — | 5.73 |
| 78 | `Concepts/Fact-Based Message.md` | — | 4 (4) | 0 / 0 | — | FIE-M2 (CIA), GB-M2 (CIA), ILA-M2 (CIA), RET-M2 (CIA) | FIE-M2 (CIA) › Communication and organizational behaviour; GB-M2 (CIA) › Communication and organizational behaviour; ILA-M2 (CIA) › Communication and organizational behaviour; +1 | — | 5.73 |
| 79 | `Concepts/Functions of Insurance.md` | — | 4 (4) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Insurance categories and functions; GB-M1 (CIA) › Insurance categories and functions; ILA-M1 (CIA) › Insurance categories and functions; +1 | — | 5.73 |
| 80 | `Concepts/Insurance Administration.md` | — | 4 (4) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Insurance company operations; GB-M1 (CIA) › Insurance company operations; ILA-M1 (CIA) › Insurance company operations; +1 | — | 5.73 |
| 81 | `Concepts/Life-Care Planner.md` | — | 4 (4) | 0 / 0 | — | GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | GB-M1 (CIA) › Principles of actuarial evidence; ILA-M1 (CIA) › Principles of actuarial evidence; PC-M1 (CIA) › Principles of actuarial evidence; +1 | — | 5.73 |
| 82 | `Concepts/Personal Information Protection and Electronic Documents Act.md` | — | 4 (4) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA) | FIE-M1 (CIA) › Regulatory framework; GB-M1 (CIA) › Regulatory framework; ILA-M1 (CIA) › Regulatory framework; +1 | — | 5.73 |
| 83 | `Concepts/Risk Management Plan.md` | — | 4 (4) | 0 / 0 | — | FIE-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Introduction to risk and insurance; ILA-M1 (CIA) › Introduction to risk and insurance; PC-M1 (CIA) › Introduction to risk and insurance; +1 | — | 5.73 |
| 84 | `Concepts/Rules of Civil Procedure.md` | — | 4 (4) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA) | FIE-M1 (CIA) › Principles of actuarial evidence; GB-M1 (CIA) › Principles of actuarial evidence; ILA-M1 (CIA) › Principles of actuarial evidence; +1 | — | 5.73 |
| 85 | `Concepts/Screening Test.md` | — | 4 (4) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), RET-M1 (CIA) | FIE-M1 (CIA) › Insurance company operations; GB-M1 (CIA) › Insurance company operations; ILA-M1 (CIA) › Insurance company operations; +1 | — | 5.73 |
| 86 | `Concepts/Signature Clause.md` | — | 4 (4) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA) | FIE-M1 (CIA) › Insurance documents and processes; GB-M1 (CIA) › Insurance documents and processes; ILA-M1 (CIA) › Insurance documents and processes; +1 | — | 5.73 |
| 87 | `Concepts/Structuring Ideas.md` | — | 4 (4) | 0 / 0 | — | FIE-M2 (CIA), GB-M2 (CIA), ILA-M2 (CIA), RET-M2 (CIA) | FIE-M2 (CIA) › Communication and organizational behaviour; GB-M2 (CIA) › Communication and organizational behaviour; ILA-M2 (CIA) › Communication and organizational behaviour; +1 | — | 5.73 |

### Tier 2 — frequently linked, exam-relevant (291)

| # | Concept (canonical filename) | Aliases | Links (guides) | Qs tagged / mentioned | Weight | Exam(s) | Linked from | Depends on | Score |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `Concepts/Risk Profile.md` | — | 3 (3) | 0 / 22 | 17% | CFE-101 (SOA), F3FIE (CIA), F3ILA (CIA) | CFE-101 (SOA) › Embedding ERM into Decision-Making; F3FIE (CIA) › ERM concept, framework, and process; F3ILA (CIA) › ERM concept, framework, and process | — | 10.84 |
| 2 | `Concepts/Capital Adequacy.md` | — | 3 (3) | 0 / 32 | 11% | 6I (CAS), ILA-201I (SOA), ILA-201U (SOA) | 6I (CAS) › B. Solvency; ILA-201I (SOA) › Capital Management; ILA-201U (SOA) › Capital Management | — | 9.23 |
| 3 | `Concepts/Return on Equity.md` | — | 3 (3) | 0 / 30 | 11% | F2GB (CIA), F2ILA (CIA), ILA-101 (SOA) | F2GB (CIA) › Profitability measures; F2ILA (CIA) › Relationship between the product features, risks, assumptions, and modelling; ILA-101 (SOA) › Individual Life and Annuity Product Design and Pricing | — | 9.17 |
| 4 | `Concepts/Fair Value.md` | — | 2 (2) | 0 / 16 | 12% | F2FIE (CIA), GH-201C (SOA) | F2FIE (CIA) › Financial reporting; GH-201C (SOA) › Financial Statements | — | 8.81 |
| 5 | `Concepts/Equity Risk.md` | — | 3 (3) | 0 / 12 | 18% | F1FIE (CIA), F3FIE (CIA), INV-201 (SOA) | F1FIE (CIA) › Derivatives and hedging; F3FIE (CIA) › Risk categories and risk identification; INV-201 (SOA) › Applications and Risks of Derivatives | — | 8.7 |
| 6 | `Concepts/Death Benefit.md` | — | 1 (1) | 0 / 86 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 8.26 |
| 7 | `Concepts/Put Option.md` | — | 5 (2) | 0 / 19 | 5% | ACIA-CAPSTONE (CIA), INV-201 (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; INV-201 (SOA) › Key Types of Derivatives | — | 8.15 |
| 8 | `Concepts/Scenario Testing.md` | — | 5 (3) | 0 / 5 | 11% | ACIA-M2 (CIA), F1ILA (CIA), F3ILA (CIA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications; F1ILA (CIA) › Principles of valuation – advanced topics; F3ILA (CIA) › Economic capital modelling and aggregation of risks; +2 | — | 7.93 |
| 9 | `Concepts/Risk Premium.md` | — | 1 (1) | 0 / 25 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 7.89 |
| 10 | `Concepts/Premium Tax.md` | — | 3 (3) | 0 / 7 | 11% | F2GB (CIA), F2ILA (CIA), F3GB (CIA) | F2GB (CIA) › Insurance company taxation; F2ILA (CIA) › Relationship between the product features, risks, assumptions, and modelling; F3GB (CIA) › Benefit taxation | — | 7.81 |
| 11 | `Concepts/Basis Risk.md` | — | 3 (3) | 0 / 4 | 18% | F1FIE (CIA), F3ILA (CIA), INV-201 (SOA) | F1FIE (CIA) › Guaranteed investment products and annuities; F3ILA (CIA) › Risk categories and risk identification; INV-201 (SOA) › Applications and Risks of Derivatives | — | 7.75 |
| 12 | `Concepts/Probability of Ruin.md` | — | 3 (3) | 0 / 5 | 14% | F3FIE (CIA), F3ILA (CIA), F3PC (CIA) | F3FIE (CIA) › Risk measurement and assessment; F3ILA (CIA) › Risk measurement and assessment; F3PC (CIA) › Risk measurement and assessment | — | 7.66 |
| 13 | `Concepts/Expected Return.md` | — | 4 (1) | 0 / 41 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 7.63 |
| 14 | `Concepts/Waiver of Premium.md` | — | 4 (3) | 0 / 3 | 16% | F1GB (CIA), F2GB (CIA), F3GB (CIA) | F1GB (CIA) › Product design; F2GB (CIA) › Experience studies and predictive modelling; F3GB (CIA) › Reserving and claim liabilities | — | 7.61 |
| 15 | `Concepts/Probability of Default.md` | — | 2 (2) | 0 / 12 | 11% | F1FIE (CIA), F3BNK (CIA) | F1FIE (CIA) › Introduction to credit and liquidity risk; F3BNK (CIA) › Risk management in a banking operation | — | 7.44 |
| 16 | `Concepts/Investment Return.md` | — | 1 (1) | 0 / 54 | 7% | F2ILA (CIA) | F2ILA (CIA) › Actuarial requirements of product implementation and monitoring | — | 7.39 |
| 17 | `Concepts/Consulting Firm.md` | — | 5 (3) | 0 / 5 | — | GB-M1 (CIA), ILA-M1 (CIA), RET-M1 (CIA) | GB-M1 (CIA) › Consulting firm operations; ILA-M1 (CIA) › Consulting firm operations; RET-M1 (CIA) › Consulting firm operations | — | 7.26 |
| 18 | `Concepts/Economic Capital Model.md` | — | 11 (3) | 0 / 0 | 17% | CFE-101 (SOA), F3FIE (CIA), F3PC (CIA) | CFE-101 (SOA) › Embedding ERM into Decision-Making; F3FIE (CIA) › Economic capital and ORSA; F3FIE (CIA) › Economic capital modelling and aggregation of risks; +5 | — | 7.16 |
| 19 | `Concepts/Tail Correlation.md` | — | 3 (3) | 0 / 3 | 11% | F3FIE (CIA), F3ILA (CIA), F3PC (CIA) | F3FIE (CIA) › Economic capital modelling and aggregation of risks; F3ILA (CIA) › Economic capital modelling and aggregation of risks; F3PC (CIA) › Economic capital modelling and aggregation of risks | — | 7.12 |
| 20 | `Concepts/Forward Contract.md` | — | 7 (3) | 0 / 0 | 5% | ACIA-CAPSTONE (CIA), F1FIE (CIA), INV-201 (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; F1FIE (CIA) › Derivatives and hedging; INV-201 (SOA) › Key Types of Derivatives | — | 7.06 |
| 21 | `Concepts/Term Structure.md` | — | 1 (1) | 0 / 10 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 6.96 |
| 22 | `Concepts/Call Option.md` | — | 5 (2) | 0 / 5 | 5% | ACIA-CAPSTONE (CIA), INV-201 (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; INV-201 (SOA) › Key Types of Derivatives | — | 6.95 |
| 23 | `Concepts/Catastrophe Reinsurance.md` | — | 2 (2) | 0 / 7 | 9% | F1PC (CIA), F2PC (CIA) | F1PC (CIA) › Pricing – reinsurance; F2PC (CIA) › Estimation of unpaid claims – advanced topics | — | 6.82 |
| 24 | `Concepts/Business Plan.md` | — | 3 (1) | 0 / 13 | 7% | F3BNK (CIA) | F3BNK (CIA) › Banking strategies and problem solving | — | 6.72 |
| 25 | `Concepts/Solvency Assessment.md` | — | 2 (1) | 0 / 9 | 17% | 6I (CAS) | 6I (CAS) › B. Solvency; 6I (CAS) › C. Financial Reporting | — | 6.7 |
| 26 | `Concepts/Government Bond.md` | — | 2 (2) | 0 / 4 | 15% | F1FIE (CIA), INV-101 (SOA) | F1FIE (CIA) › Fixed-income securities; INV-101 (SOA) › Asset Classes | — | 6.68 |
| 27 | `Concepts/Plausible Adverse Scenario.md` | — | 2 (2) | 0 / 8 | 5% | F1RET (CIA), F3RET (CIA) | F1RET (CIA) › Professionalism and standards of practice relative to plan funding; F3RET (CIA) › Mathematics of financial risks | — | 6.66 |
| 28 | `Concepts/Financial Forecasting.md` | — | 6 (3) | 0 / 0 | 17% | CP-311 (SOA), F3BNK (CIA), RET-M1 (CIA) | CP-311 (SOA) › Strategic Budgeting, Forecasting, and Value Measures; F3BNK (CIA) › Banking strategies and problem solving; RET-M1 (CIA) › Actuaries in corporations | — | 6.63 |
| 29 | `Concepts/Rate Filing.md` | — | 3 (1) | 0 / 11 | 7% | GH-201U (SOA) | GH-201U (SOA) › Government Programs | — | 6.56 |
| 30 | `Concepts/Stop-Loss Insurance.md` | — | 3 (2) | 0 / 2 | 16% | F2GB (CIA), F3GB (CIA) | F2GB (CIA) › Capital requirements; F2GB (CIA) › Experience studies and predictive modelling; F3GB (CIA) › Reserving and claim liabilities | — | 6.53 |
| 31 | `Concepts/Agency Theory.md` | — | 2 (2) | 0 / 3 | 14% | CFE-101 (SOA), F2FIE (CIA) | CFE-101 (SOA) › Enterprise Risk Management Foundations; F2FIE (CIA) › Investment policy and governance | — | 6.45 |
| 32 | `Concepts/Financial Market.md` | — | 3 (3) | 0 / 3 | — | ACIA-CAPSTONE (CIA), ACIA-M1 (CIA), VEE-ECON (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; ACIA-M1 (CIA) › B. The actuarial environment; VEE-ECON (SOA) › Macroeconomics | — | 6.45 |
| 33 | `Concepts/Return on Assets.md` | — | 1 (1) | 0 / 14 | 11% | F2ILA (CIA) | F2ILA (CIA) › Relationship between the product features, risks, assumptions, and modelling | — | 6.36 |
| 34 | `Concepts/Net Premium Policy Value.md` | — | 1 (1) | 0 / 28 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics | — | 6.35 |
| 35 | `Concepts/Exchange Rate.md` | — | 4 (2) | 0 / 4 | — | ACIA-CAPSTONE (CIA), VEE-ECON (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-ECON (SOA) › Macroeconomics | — | 6.32 |
| 36 | `Concepts/Factor Model.md` | — | 4 (2) | 0 / 4 | — | ACIA-CAPSTONE (CIA), FIE-M1 (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; FIE-M1 (CIA) › Quantitative techniques | — | 6.32 |
| 37 | `Concepts/Credit Rating.md` | — | 1 (1) | 0 / 13 | 11% | F3BNK (CIA) | F3BNK (CIA) › Bank capital management framework | — | 6.29 |
| 38 | `Concepts/Distribution Channel.md` | — | 3 (1) | 0 / 6 | 11% | F2ILA (CIA) | F2ILA (CIA) › Drivers of product design; F2ILA (CIA) › Relationship between the product features, risks, assumptions, and modelling | — | 6.29 |
| 39 | `Concepts/Financial Intermediary.md` | — | 3 (3) | 0 / 1 | 9% | F1FIE (CIA), F3BNK (CIA), FIE-M1 (CIA) | F1FIE (CIA) › Introduction to credit and liquidity risk; F3BNK (CIA) › Operations of a banking institution; FIE-M1 (CIA) › Introduction to enterprise risk management (ERM) | — | 6.29 |
| 40 | `Concepts/Leverage Ratio.md` | — | 1 (1) | 0 / 13 | 11% | F3BNK (CIA) | F3BNK (CIA) › Bank capital management framework | — | 6.29 |
| 41 | `Concepts/Total Return.md` | — | 8 (1) | 0 / 5 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | — | 6.28 |
| 42 | `Concepts/Annuity Purchase.md` | — | 5 (3) | 0 / 0 | 14% | F2RET (CIA), F3RET (CIA), RET-M2 (CIA) | F2RET (CIA) › Accounting standards; F3RET (CIA) › Pension plan de-risking; RET-M2 (CIA) › Pension plan de-risking | — | 6.27 |
| 43 | `Concepts/Pension Regulator.md` | — | 5 (3) | 0 / 0 | 14% | F1RET (CIA), FIE-M2 (CIA), RET-M2 (CIA) | F1RET (CIA) › Pension legislation; FIE-M2 (CIA) › Overview of the regulatory framework in Canada; RET-M2 (CIA) › Canadian pension legislation | — | 6.27 |
| 44 | `Concepts/Return on Investment.md` | — | 2 (2) | 0 / 3 | 11% | F2ILA (CIA), GH-301 (SOA) | F2ILA (CIA) › Relationship between the product features, risks, assumptions, and modelling; GH-301 (SOA) › Disease Management | — | 6.26 |
| 45 | `Concepts/Performance Attribution.md` | — | 3 (3) | 0 / 0 | 19% | FIE-M2 (CIA), ILA-M2 (CIA), INV-101 (SOA) | FIE-M2 (CIA) › Asset and portfolio management; ILA-M2 (CIA) › Asset and portfolio management; INV-101 (SOA) › Portfolio Construction, Management, and Assessment | — | 6.21 |
| 46 | `Concepts/Risk-Return Trade-Off.md` | — | 3 (2) | 0 / 1 | 17% | CFE-101 (SOA), F2FIE (CIA) | CFE-101 (SOA) › Embedding ERM into Decision-Making; F2FIE (CIA) › Equities | — | 6.18 |
| 47 | `Concepts/Political Risk.md` | — | 3 (3) | 0 / 1 | 7% | F3ILA (CIA), F3PC (CIA), F3RET (CIA) | F3ILA (CIA) › Risk categories and risk identification; F3PC (CIA) › Risk categories and risk identification; F3RET (CIA) › Risk categories and risk identification | — | 6.16 |
| 48 | `Concepts/Financial Ratio.md` | — | 2 (2) | 0 / 6 | — | ACIA-CAPSTONE (CIA), VEE-AF (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-AF (SOA) › Accounting | — | 6.14 |
| 49 | `Concepts/Off-Balance Factor.md` | — | 1 (1) | 0 / 11 | 11% | F1PC (CIA) | F1PC (CIA) › Pricing – segmentation | — | 6.14 |
| 50 | `Concepts/Business Communication.md` | — | 3 (3) | 0 / 0 | — | FIE-M2 (CIA), ILA-M2 (CIA), RET-M2 (CIA) | FIE-M2 (CIA) › Communication and organizational behaviour; ILA-M2 (CIA) › Communication and organizational behaviour; RET-M2 (CIA) › Communication and organizational behaviour | — | 6.1 |
| 51 | `Concepts/Registered Pension Plan.md` | — | 4 (3) | 0 / 0 | 14% | F1RET (CIA), RET-301 (SOA), RET-M2 (CIA) | F1RET (CIA) › Pension legislation; RET-301 (SOA) › Regulations: Evaluation and Application; RET-M2 (CIA) › Canadian pension legislation | — | 6.09 |
| 52 | `Concepts/Solvency Valuation.md` | — | 4 (3) | 0 / 0 | 14% | F1RET (CIA), RET-301 (SOA), RET-M2 (CIA) | F1RET (CIA) › Pension legislation; F1RET (CIA) › Professionalism and standards of practice relative to plan funding; RET-301 (SOA) › Methods; +1 | — | 6.09 |
| 53 | `Concepts/Supply and Demand.md` | — | 3 (2) | 0 / 4 | — | ACIA-CAPSTONE (CIA), VEE-ECON (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-ECON (SOA) › Microeconomics | — | 6.09 |
| 54 | `Concepts/Case Law.md` | — | 3 (2) | 0 / 0 | 9% | F1GB (CIA), GB-M2 (CIA) | F1GB (CIA) › Benefit law and regulation; F1GB (CIA) › Insurance company law and regulation; GB-M2 (CIA) › Benefit law and regulation | — | 6.06 |
| 55 | `Concepts/Return of Premium.md` | — | 1 (1) | 0 / 10 | 11% | F2ILA (CIA) | F2ILA (CIA) › Relationship between the product features, risks, assumptions, and modelling | — | 6.05 |
| 56 | `Concepts/Gross Premium Policy Value.md` | — | 1 (1) | 0 / 20 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics | — | 6.02 |
| 57 | `Concepts/Uniform Distribution of Deaths.md` | — | 5 (1) | 0 / 6 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics | — | 6.02 |
| 58 | `Concepts/Completion Factor Method.md` | — | 3 (3) | 0 / 0 | 16% | CP-321 (SOA), GH-201C (SOA), GH-201U (SOA) | CP-321 (SOA) › Reserving; GH-201C (SOA) › Reserving; GH-201U (SOA) › Reserving | — | 6.0 |
| 59 | `Concepts/Human Rights Legislation.md` | — | 5 (3) | 0 / 0 | 9% | F1GB (CIA), F2RET (CIA), GB-M2 (CIA) | F1GB (CIA) › Benefit law and regulation; F2RET (CIA) › Pension governance and fiduciary duties; GB-M2 (CIA) › Benefit law and regulation | — | 6.0 |
| 60 | `Concepts/Monitoring Results.md` | — | 8 (3) | 0 / 0 | 2% | DMAC (SOA), FAP (SOA), GI-301 (SOA) | DMAC (SOA) › Implement Decision; FAP (SOA) › Monitoring Results; GI-301 (SOA) › Monitoring Results | — | 6.0 |
| 61 | `Concepts/Annual Report.md` | — | 2 (2) | 0 / 5 | — | ACIA-CAPSTONE (CIA), VEE-AF (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-AF (SOA) › Accounting | — | 5.99 |
| 62 | `Concepts/Forward Rate Agreement.md` | — | 2 (2) | 0 / 5 | — | FIE-M2 (CIA), ILA-M2 (CIA) | FIE-M2 (CIA) › Asset and portfolio management; ILA-M2 (CIA) › Asset and portfolio management | — | 5.99 |
| 63 | `Concepts/Liability Risk.md` | — | 2 (2) | 0 / 3 | 7% | F3ILA (CIA), F3PC (CIA) | F3ILA (CIA) › Stress and scenario testing; F3PC (CIA) › Stress and scenario testing | — | 5.99 |
| 64 | `Concepts/Pricing Strategy.md` | — | 2 (2) | 0 / 5 | — | ACIA-CAPSTONE (CIA), VEE-ECON (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-ECON (SOA) › Microeconomics | — | 5.99 |
| 65 | `Concepts/Cash Flow Projection.md` | — | 4 (3) | 0 / 0 | 11% | ACIA-M2 (CIA), F3BNK (CIA), FIE-M1 (CIA) | ACIA-M2 (CIA) › D. Traditional actuarial solutions; F3BNK (CIA) › Risk management in a banking operation; FIE-M1 (CIA) › Actuarial models | — | 5.96 |
| 66 | `Concepts/Financial Security System.md` | — | 16 (2) | 0 / 0 | — | FAP (SOA), PAF (SOA) | FAP (SOA) › Designing and Pricing an Actuarial Solution; FAP (SOA) › FAP Risk in Actuarial Problems; FAP (SOA) › Selection of Initial Assumptions; +1 | — | 5.93 |
| 67 | `Concepts/Board of Directors.md` | — | 1 (1) | 0 / 10 | 9% | F3BNK (CIA) | F3BNK (CIA) › The banking regulatory framework | — | 5.92 |
| 68 | `Concepts/Environmental Risk.md` | — | 3 (3) | 0 / 0 | 14% | CFE-101 (SOA), F3ILA (CIA), F3PC (CIA) | CFE-101 (SOA) › Risk Analysis and Evaluation; F3ILA (CIA) › Stress and scenario testing; F3PC (CIA) › Stress and scenario testing | — | 5.9 |
| 69 | `Concepts/Constant Force of Mortality.md` | — | 5 (1) | 0 / 5 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics | — | 5.87 |
| 70 | `Concepts/Pension Benefits Guarantee Fund.md` | — | 3 (3) | 0 / 0 | 14% | F1RET (CIA), RET-M1 (CIA), RET-M2 (CIA) | F1RET (CIA) › Pension legislation; RET-M1 (CIA) › The Canadian retirement environment and professionalism; RET-M2 (CIA) › Pension plan de-risking | — | 5.87 |
| 71 | `Concepts/Problem Definition.md` | — | 8 (3) | 0 / 0 | — | ACIA-CAPSTONE (CIA), ACIA-M2 (CIA), FAP (SOA) | ACIA-CAPSTONE (CIA) › A5. Predictive analytics; ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications; FAP (SOA) › FAP Risk in Actuarial Problems; +2 | — | 5.87 |
| 72 | `Concepts/Capital Ratio.md` | — | 1 (1) | 0 / 8 | 11% | F3BNK (CIA) | F3BNK (CIA) › Bank capital management framework | — | 5.85 |
| 73 | `Concepts/Income Tax Act.md` | — | 6 (2) | 0 / 0 | 14% | F1RET (CIA), RET-301 (SOA) | F1RET (CIA) › Income tax legislation and regulation; RET-301 (SOA) › Assumptions; RET-301 (SOA) › Methods; +2 | Income Tax | 5.85 |
| 74 | `Concepts/Reputational Risk.md` | — | 2 (2) | 0 / 3 | 5% | F3ILA (CIA), F3PC (CIA) | F3ILA (CIA) › Risk categories and risk identification; F3PC (CIA) › Risk categories and risk identification | — | 5.85 |
| 75 | `Concepts/Pension Adjustment.md` | — | 2 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 5.84 |
| 76 | `Concepts/Financial Stability.md` | — | 2 (2) | 0 / 4 | — | ACIA-M1 (CIA), RET-M1 (CIA) | ACIA-M1 (CIA) › B. The actuarial environment; RET-M1 (CIA) › Insurance categories and functions | — | 5.81 |
| 77 | `Concepts/Pension Accounting.md` | — | 4 (2) | 0 / 0 | 18% | F2RET (CIA), RET-201 (SOA) | F2RET (CIA) › Principal terms; RET-201 (SOA) › Accounting Standards | — | 5.79 |
| 78 | `Concepts/Pension Fund Investment.md` | — | 4 (2) | 0 / 0 | 18% | RET-101 (SOA), RET-201 (SOA) | RET-101 (SOA) › Benefit Plan Structure, Features and Investments; RET-201 (SOA) › Retirement Plan Investment and Risk Management | — | 5.79 |
| 79 | `Concepts/Capital Asset Pricing Model.md` | — | 2 (1) | 0 / 10 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 5.78 |
| 80 | `Concepts/Required Return.md` | — | 2 (1) | 0 / 10 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 5.78 |
| 81 | `Concepts/Communication Skills.md` | — | 7 (3) | 0 / 0 | — | COP (CAS), DMAC (SOA), FAC (SOA) | COP (CAS) › Communication Skills; DMAC (SOA) › Build Team; DMAC (SOA) › Implement Decision; +4 | — | 5.75 |
| 82 | `Concepts/Professional Ethics.md` | — | 7 (3) | 0 / 0 | — | ACIA-M1 (CIA), APC (SOA), FAC (SOA) | ACIA-M1 (CIA) › C. Actuarial work; APC (SOA) › Case Discussion; APC (SOA) › E-Learning Module; +2 | — | 5.75 |
| 83 | `Concepts/Dental Benefit.md` | — | 3 (3) | 0 / 0 | 11% | F1GB (CIA), F2GB (CIA), GH-101 (SOA) | F1GB (CIA) › Product design; F2GB (CIA) › Experience studies and predictive modelling; GH-101 (SOA) › Plan and Product Provisions | — | 5.73 |
| 84 | `Concepts/Extreme-Value Theory.md` | — | 3 (3) | 0 / 0 | 11% | F3FIE (CIA), F3ILA (CIA), F3PC (CIA) | F3FIE (CIA) › Economic capital modelling and aggregation of risks; F3ILA (CIA) › Economic capital modelling and aggregation of risks; F3PC (CIA) › Economic capital modelling and aggregation of risks | — | 5.73 |
| 85 | `Concepts/Guaranteed Minimum Accumulation Benefit.md` | — | 3 (3) | 0 / 0 | 11% | F1FIE (CIA), F1ILA (CIA), F2ILA (CIA) | F1FIE (CIA) › Guaranteed investment products and annuities; F1ILA (CIA) › Data; F2ILA (CIA) › Relationship between the product features, risks, assumptions, and modelling | — | 5.73 |
| 86 | `Concepts/Hypothetical Wind-Up Valuation.md` | — | 3 (3) | 0 / 0 | 11% | F1RET (CIA), RET-301 (SOA), RET-M2 (CIA) | F1RET (CIA) › Professionalism and standards of practice relative to plan funding; RET-301 (SOA) › Methods; RET-M2 (CIA) › Reporting, valuation, and management of benefit arrangements | — | 5.73 |
| 87 | `Concepts/Latent Claim.md` | — | 1 (1) | 0 / 7 | 11% | F1ILA (CIA) | F1ILA (CIA) › Principles of valuation – advanced topics | — | 5.73 |
| 88 | `Concepts/Low-Frequency High-Severity Risk.md` | — | 3 (3) | 0 / 0 | 11% | F1PC (CIA), F2PC (CIA), F3PC (CIA) | F1PC (CIA) › Data; F2PC (CIA) › Data; F3PC (CIA) › Economic capital modelling and aggregation of risks | — | 5.73 |
| 89 | `Concepts/Monte Carlo Simulation.md` | — | 3 (3) | 0 / 0 | 11% | ACIA-CAPSTONE (CIA), F3BNK (CIA), FIE-M1 (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; F3BNK (CIA) › Risk management in a banking operation; FIE-M1 (CIA) › Actuarial models | — | 5.73 |
| 90 | `Concepts/Risk Management Framework.md` | — | 3 (3) | 0 / 0 | 11% | F3BNK (CIA), F3FIE (CIA), F3ILA (CIA) | F3BNK (CIA) › Risk management in a banking operation; F3FIE (CIA) › ERM concept, framework, and process; F3ILA (CIA) › ERM concept, framework, and process | — | 5.73 |
| 91 | `Concepts/Market Price of Risk.md` | — | 1 (1) | 0 / 3 | 22% | INV-201 (SOA) | INV-201 (SOA) › Valuation of Derivatives | — | 5.72 |
| 92 | `Concepts/Actuarial Equivalence.md` | — | 2 (2) | 0 / 1 | 14% | F1RET (CIA), RET-301 (SOA) | F1RET (CIA) › Retirement benefits and pension mathematics; RET-301 (SOA) › Methods | — | 5.7 |
| 93 | `Concepts/Automobile Insurance Regulation.md` | — | 2 (2) | 0 / 2 | 7% | F1PC (CIA), PC-M1 (CIA) | F1PC (CIA) › Regulations and applicable standards; PC-M1 (CIA) › Automobile insurance consumer protection | — | 5.7 |
| 94 | `Concepts/Aggregate Deductible.md` | — | 1 (1) | 0 / 12 | 2% | F1PC (CIA) | F1PC (CIA) › Pricing – large account pricing | — | 5.68 |
| 95 | `Concepts/Business Valuation.md` | — | 3 (3) | 0 / 0 | 10% | CFE-201 (SOA), F1ILA (CIA), FIE-M1 (CIA) | CFE-201 (SOA) › Corporate Finance; F1ILA (CIA) › Financial management; FIE-M1 (CIA) › Topics in corporate finance | — | 5.65 |
| 96 | `Concepts/Model Efficiency.md` | — | 3 (2) | 0 / 0 | 19% | CP-312 (SOA), ILA-M1 (CIA) | CP-312 (SOA) › Cash Flow Models for Long-Term Insurance Business; CP-312 (SOA) › Other types of Models for Financial Business; ILA-M1 (CIA) › Actuarial models | — | 5.63 |
| 97 | `Concepts/Coordination of Benefits.md` | — | 3 (3) | 0 / 0 | 9% | F1GB (CIA), GB-M2 (CIA), GH-201C (SOA) | F1GB (CIA) › Benefit law and regulation; GB-M2 (CIA) › Benefit law and regulation; GH-201C (SOA) › Regulation & Taxation | — | 5.6 |
| 98 | `Concepts/Letter of Credit.md` | — | 2 (1) | 0 / 3 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 5.58 |
| 99 | `Concepts/Retained Earnings.md` | — | 1 (1) | 0 / 8 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | — | 5.58 |
| 100 | `Concepts/Strike Price.md` | — | 2 (1) | 0 / 8 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 5.58 |
| 101 | `Concepts/Dynamic Hedging.md` | — | 3 (2) | 0 / 0 | 18% | F1FIE (CIA), INV-201 (SOA) | F1FIE (CIA) › Guaranteed investment products and annuities; INV-201 (SOA) › Applications and Risks of Derivatives | — | 5.56 |
| 102 | `Concepts/Sensitivity Analysis.md` | — | 2 (2) | 0 / 2 | 5% | ACIA-CAPSTONE (CIA), F1RET (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; F1RET (CIA) › Professionalism and standards of practice relative to plan funding | — | 5.56 |
| 103 | `Concepts/Black-Scholes-Merton PDE.md` | — | 2 (2) | 0 / 0 | 22% | F1FIE (CIA), INV-201 (SOA) | F1FIE (CIA) › Introduction to option pricing theory; INV-201 (SOA) › Valuation of Derivatives | — | 5.55 |
| 104 | `Concepts/Jump Diffusion.md` | — | 2 (2) | 0 / 0 | 22% | F2FIE (CIA), INV-201 (SOA) | F2FIE (CIA) › Advanced option pricing; INV-201 (SOA) › Valuation of Derivatives | — | 5.55 |
| 105 | `Concepts/No-Arbitrage Condition.md` | — | 2 (2) | 0 / 0 | 22% | F1FIE (CIA), INV-201 (SOA) | F1FIE (CIA) › Mathematics, statistics and stochastic calculus; INV-201 (SOA) › Valuation of Derivatives | — | 5.55 |
| 106 | `Concepts/Efficient Market Hypothesis.md` | — | 4 (1) | 0 / 4 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 5.51 |
| 107 | `Concepts/Performance Evaluation.md` | — | 3 (2) | 0 / 0 | 17% | CFE-201 (SOA), CP-311 (SOA) | CFE-201 (SOA) › Managerial Accounting and Operational Excellence; CP-311 (SOA) › Strategic Budgeting, Forecasting, and Value Measures | — | 5.5 |
| 108 | `Concepts/Desired Risk Profile.md` | — | 3 (3) | 0 / 0 | 7% | F3PC (CIA), F3RET (CIA), GB-M2 (CIA) | F3PC (CIA) › ERM concept, framework, and process; F3RET (CIA) › ERM concept, framework, and process; GB-M2 (CIA) › Risk management and reinsurance | Risk Profile | 5.46 |
| 109 | `Concepts/Financial Time Series.md` | — | 3 (3) | 0 / 0 | 7% | F1FIE (CIA), F3RET (CIA), FIE-M1 (CIA) | F1FIE (CIA) › Mathematics, statistics and stochastic calculus; F3RET (CIA) › Mathematics of financial risks; FIE-M1 (CIA) › Quantitative techniques | — | 5.46 |
| 110 | `Concepts/Moment Generating Function.md` | — | 3 (1) | 0 / 5 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A1. Probability; ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics | — | 5.46 |
| 111 | `Concepts/Policy Illustration.md` | — | 3 (3) | 0 / 0 | 7% | F2ILA (CIA), GB-M2 (CIA), ILA-M2 (CIA) | F2ILA (CIA) › Actuarial requirements of product implementation and monitoring; GB-M2 (CIA) › Professional considerations; ILA-M2 (CIA) › Professional considerations | — | 5.46 |
| 112 | `Concepts/Tail Risk.md` | — | 1 (1) | 0 / 11 | — | FIE-M1 (CIA) | FIE-M1 (CIA) › Introduction to enterprise risk management (ERM) | — | 5.46 |
| 113 | `Concepts/Cost of Reinsurance.md` | — | 1 (1) | 0 / 5 | 11% | F1PC (CIA) | F1PC (CIA) › Pricing – overall rate level indication | — | 5.45 |
| 114 | `Concepts/Interest Rate Swap.md` | — | 3 (2) | 0 / 1 | 5% | ACIA-CAPSTONE (CIA), F1FIE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics; F1FIE (CIA) › Derivatives and hedging | — | 5.45 |
| 115 | `Concepts/Loss Curve.md` | — | 1 (1) | 0 / 5 | 11% | F1PC (CIA) | F1PC (CIA) › Pricing – overall rate level indication | — | 5.45 |
| 116 | `Concepts/Civil Code of Québec.md` | — | 5 (2) | 0 / 0 | 9% | F1GB (CIA), GB-M2 (CIA) | F1GB (CIA) › Benefit law and regulation; F1GB (CIA) › Insurance company law and regulation; GB-M2 (CIA) › Benefit law and regulation | — | 5.43 |
| 117 | `Concepts/Refund Accounting.md` | — | 3 (2) | 0 / 0 | 16% | F2GB (CIA), F3GB (CIA) | F2GB (CIA) › Capital requirements; F3GB (CIA) › Asset and liability management; F3GB (CIA) › Reserving and claim liabilities | — | 5.43 |
| 118 | `Concepts/External Force.md` | — | 9 (2) | 0 / 0 | — | ACIA-M1 (CIA), ASF (SOA) | ACIA-M1 (CIA) › B. The actuarial environment; ASF (SOA) › External Forces | — | 5.4 |
| 119 | `Concepts/Annuity Buy-In.md` | — | 4 (2) | 0 / 0 | 11% | F3RET (CIA), RET-M2 (CIA) | F3RET (CIA) › Pension plan de-risking; RET-M2 (CIA) › Pension plan de-risking | — | 5.38 |
| 120 | `Concepts/Financial Distress.md` | — | 1 (1) | 0 / 10 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 5.38 |
| 121 | `Concepts/Transaction Cost.md` | — | 1 (1) | 0 / 10 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 5.38 |
| 122 | `Concepts/Value Creation.md` | — | 1 (1) | 0 / 3 | 17% | CP-311 (SOA) | CP-311 (SOA) › Strategic Budgeting, Forecasting, and Value Measures | — | 5.38 |
| 123 | `Concepts/Big Data.md` | — | 3 (3) | 0 / 0 | 5% | ACIA-M2 (CIA), F2FIE (CIA), FIE-M1 (CIA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications; F2FIE (CIA) › Machine learning, neural networks, application of blockchain on insurance; FIE-M1 (CIA) › Quantitative techniques | — | 5.33 |
| 124 | `Concepts/Dividend Discount Model.md` | — | 2 (1) | 0 / 6 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | — | 5.33 |
| 125 | `Concepts/Event Risk.md` | — | 1 (1) | 0 / 5 | 9% | F1FIE (CIA) | F1FIE (CIA) › Fixed-income securities | — | 5.31 |
| 126 | `Concepts/Non-proportional Reinsurance.md` | — | 1 (1) | 0 / 3 | 16% | CP-341 (SOA) | CP-341 (SOA) › Types of Reinsurance Arrangements and Methods | — | 5.31 |
| 127 | `Concepts/Board Oversight.md` | — | 2 (2) | 0 / 1 | 7% | F3FIE (CIA), F3ILA (CIA) | F3FIE (CIA) › Economic capital and ORSA; F3ILA (CIA) › Capital management | — | 5.29 |
| 128 | `Concepts/Emotional Intelligence.md` | — | 8 (2) | 0 / 0 | — | DMAC (SOA), PAF (SOA) | DMAC (SOA) › Build Team; DMAC (SOA) › Investigate Options; PAF (SOA) › Building Your Emotional Intelligence Skills | — | 5.29 |
| 129 | `Concepts/Financial Arrangement.md` | — | 5 (2) | 0 / 0 | 7% | F2GB (CIA), F3GB (CIA) | F2GB (CIA) › Capital requirements; F2GB (CIA) › Financial arrangements in a group insurance plan; F3GB (CIA) › Benefit taxation | — | 5.29 |
| 130 | `Concepts/IAS 19.md` | — | 3 (2) | 0 / 0 | 14% | F2RET (CIA), F3GB (CIA) | F2RET (CIA) › Accounting standards; F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes; F3GB (CIA) › Employee benefits accounting | — | 5.29 |
| 131 | `Concepts/Physical Risk.md` | — | 2 (2) | 0 / 1 | 7% | F3ILA (CIA), F3PC (CIA) | F3ILA (CIA) › Stress and scenario testing; F3PC (CIA) › Stress and scenario testing | — | 5.29 |
| 132 | `Concepts/Transition Risk.md` | — | 2 (2) | 0 / 1 | 7% | F3ILA (CIA), F3PC (CIA) | F3ILA (CIA) › Stress and scenario testing; F3PC (CIA) › Stress and scenario testing | — | 5.29 |
| 133 | `Concepts/Cost Allocation.md` | — | 2 (2) | 0 / 1 | 7% | CFE-201 (SOA), FIE-M1 (CIA) | CFE-201 (SOA) › Managerial Accounting and Operational Excellence; FIE-M1 (CIA) › Topics in corporate finance | — | 5.28 |
| 134 | `Concepts/Dental Insurance.md` | — | 1 (1) | 0 / 9 | — | ILA-M1 (CIA) | ILA-M1 (CIA) › Life insurance product development process | — | 5.28 |
| 135 | `Concepts/Plan Eligibility.md` | — | 2 (2) | 0 / 0 | 18% | F1RET (CIA), RET-101 (SOA) | F1RET (CIA) › Pension legislation; RET-101 (SOA) › Benefit Plan Structure, Features and Investments | — | 5.28 |
| 136 | `Concepts/Retirement Benefit Formula.md` | — | 2 (2) | 0 / 0 | 18% | F1RET (CIA), RET-101 (SOA) | F1RET (CIA) › Pension legislation; RET-101 (SOA) › Benefit Plan Structure, Features and Investments | — | 5.28 |
| 137 | `Concepts/Static Hedging.md` | — | 2 (2) | 0 / 0 | 18% | F1FIE (CIA), INV-201 (SOA) | F1FIE (CIA) › Guaranteed investment products and annuities; INV-201 (SOA) › Applications and Risks of Derivatives | — | 5.28 |
| 138 | `Concepts/Subsidized Benefit.md` | — | 2 (2) | 0 / 0 | 18% | F1RET (CIA), RET-101 (SOA) | F1RET (CIA) › Retirement benefits and pension mathematics; RET-101 (SOA) › Benefit Plan Structure, Features and Investments | — | 5.28 |
| 139 | `Concepts/Central Bank.md` | — | 3 (1) | 0 / 0 | 9% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution; F3BNK (CIA) › The banking regulatory framework | — | 5.25 |
| 140 | `Concepts/Integrated Decision-Making Process.md` | — | 17 (1) | 0 / 0 | — | DMAC (SOA) | DMAC (SOA) › Build Team; DMAC (SOA) › Implement Decision; DMAC (SOA) › Integrated Decision-Making Process; +2 | — | 5.18 |
| 141 | `Concepts/Legal Liability.md` | — | 3 (2) | 0 / 1 | — | APC (SOA), PC-M2 (CIA) | APC (SOA) › Case Discussion; APC (SOA) › E-Learning Module; PC-M2 (CIA) › Introduction to liability insurance | — | 5.18 |
| 142 | `Concepts/Liquidity Premium.md` | — | 1 (1) | 0 / 8 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | — | 5.18 |
| 143 | `Concepts/Named Peril.md` | — | 2 (1) | 0 / 5 | — | PC-M2 (CIA) | PC-M2 (CIA) › Commercial property insurance; PC-M2 (CIA) › Perils and hazards | Peril | 5.18 |
| 144 | `Concepts/Proximate Cause.md` | — | 3 (2) | 0 / 1 | — | PC-M1 (CIA), PC-M2 (CIA) | PC-M1 (CIA) › Introduction to risk and insurance; PC-M2 (CIA) › Negligence: The ABC rule (common Law); PC-M2 (CIA) › Québec: Extra-contractual liability | — | 5.18 |
| 145 | `Concepts/Bank Balance Sheet.md` | — | 3 (2) | 0 / 0 | 11% | F3BNK (CIA), FIE-M1 (CIA) | F3BNK (CIA) › Bank capital management framework; F3BNK (CIA) › Operations of a banking institution; FIE-M1 (CIA) › Actuarial models | — | 5.16 |
| 146 | `Concepts/Best-Estimate Reserve.md` | — | 3 (2) | 0 / 0 | 11% | F1ILA (CIA), F2PC (CIA) | F1ILA (CIA) › Principles of valuation – advanced topics; F2PC (CIA) › Estimating unpaid claims – basic topics; F2PC (CIA) › Estimation of unpaid claims – advanced topics | — | 5.16 |
| 147 | `Concepts/Expected Credit Loss.md` | — | 3 (2) | 0 / 0 | 11% | F1FIE (CIA), F3BNK (CIA) | F1FIE (CIA) › Introduction to credit and liquidity risk; F3BNK (CIA) › Bank capital management framework; F3BNK (CIA) › Operations of a banking institution | — | 5.16 |
| 148 | `Concepts/Expense Risk.md` | — | 2 (2) | 0 / 1 | 5% | F3ILA (CIA), GB-M2 (CIA) | F3ILA (CIA) › Risk categories and risk identification; GB-M2 (CIA) › Risk management and mitigation | — | 5.16 |
| 149 | `Concepts/Insurer's Internal Environment.md` | — | 3 (2) | 0 / 0 | 11% | F1PC (CIA), F2PC (CIA) | F1PC (CIA) › Data; F2PC (CIA) › Data; F2PC (CIA) › Estimating unpaid claims – basic topics | — | 5.16 |
| 150 | `Concepts/Value Chain Analysis.md` | — | 2 (2) | 0 / 0 | 16% | CP-311 (SOA), FIE-M2 (CIA) | CP-311 (SOA) › Introduction to Strategic Management; FIE-M2 (CIA) › Strategic decision-making | — | 5.13 |
| 151 | `Concepts/Actuarial Profession.md` | — | 2 (1) | 0 / 1 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › A. Introduction and actuarial communications | — | 5.12 |
| 152 | `Concepts/Economic Loss.md` | — | 1 (1) | 0 / 2 | — | PC-M1 (CIA) | PC-M1 (CIA) › Third-party liability coverage; direct compensation-property damage coverage | — | 5.12 |
| 153 | `Concepts/Climate Scenario Analysis.md` | — | 3 (3) | 0 / 0 | — | FIE-M2 (CIA), GB-M2 (CIA), RET-M2 (CIA) | FIE-M2 (CIA) › Considerations in Canadian practice; GB-M2 (CIA) › Risk management and mitigation; RET-M2 (CIA) › Pension plan projections | Scenario Analysis | 5.06 |
| 154 | `Concepts/Gross Domestic Product.md` | — | 3 (3) | 0 / 0 | — | ACIA-CAPSTONE (CIA), ACIA-M1 (CIA), VEE-ECON (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; ACIA-M1 (CIA) › B. The actuarial environment; VEE-ECON (SOA) › Macroeconomics | — | 5.06 |
| 155 | `Concepts/Preferred Risk Underwriting.md` | — | 3 (3) | 0 / 0 | — | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA) | FIE-M1 (CIA) › Insurance company operations; GB-M1 (CIA) › Insurance company operations; ILA-M1 (CIA) › Insurance company operations | — | 5.06 |
| 156 | `Concepts/Sharpe Ratio.md` | — | 1 (1) | 0 / 7 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 5.06 |
| 157 | `Concepts/Third-party Administration.md` | — | 3 (3) | 0 / 0 | — | GB-M1 (CIA), ILA-M1 (CIA), RET-M1 (CIA) | GB-M1 (CIA) › Consulting firm operations; ILA-M1 (CIA) › Consulting firm operations; RET-M1 (CIA) › Consulting firm operations | — | 5.06 |
| 158 | `Concepts/Pricing Risk.md` | — | 1 (1) | 0 / 5 | 5% | F3FIE (CIA) | F3FIE (CIA) › Risk categories and risk identification | — | 5.04 |
| 159 | `Concepts/Securities Regulator.md` | Securities Regulation | 6 (2) | 0 / 0 | — | FIE-M2 (CIA), ILA-M2 (CIA) | FIE-M2 (CIA) › Overview of the regulatory framework in Canada; ILA-M2 (CIA) › Overview of the regulatory framework in Canada | — | 5.04 |
| 160 | `Concepts/Unexpected Loss.md` | — | 1 (1) | 0 / 3 | 11% | F3BNK (CIA) | F3BNK (CIA) › Bank capital management framework | — | 5.04 |
| 161 | `Concepts/Beneficiary Designation.md` | — | 3 (2) | 0 / 0 | 9% | F1GB (CIA), GB-M2 (CIA) | F1GB (CIA) › Benefit law and regulation; F1GB (CIA) › Insurance company law and regulation; GB-M2 (CIA) › Benefit law and regulation | — | 5.02 |
| 162 | `Concepts/Plan Sponsor Risk.md` | — | 3 (2) | 0 / 0 | 9% | RET-101 (SOA), RET-201 (SOA) | RET-101 (SOA) › Benefit Plan Design Recommendation; RET-101 (SOA) › Sponsor Risks; RET-201 (SOA) › Retirement Plan Investment and Risk Management | — | 5.02 |
| 163 | `Concepts/Québec Public Prescription Drug Insurance Plan.md` | — | 3 (2) | 0 / 0 | 9% | F1GB (CIA), GB-M2 (CIA) | F1GB (CIA) › Benefit law and regulation; F1GB (CIA) › Public and other benefit programs; GB-M2 (CIA) › Benefit law and regulation | — | 5.02 |
| 164 | `Concepts/Actuarial Gain and Loss.md` | — | 2 (2) | 0 / 0 | 14% | F1RET (CIA), F2RET (CIA) | F1RET (CIA) › Retirement benefits and pension mathematics; F2RET (CIA) › Accounting standards | — | 5.01 |
| 165 | `Concepts/Agreement Respecting Multi-Jurisdictional Pension Plans.md` | — | 2 (2) | 0 / 0 | 14% | F1RET (CIA), RET-M2 (CIA) | F1RET (CIA) › Pension legislation; RET-M2 (CIA) › Canadian pension legislation | — | 5.01 |
| 166 | `Concepts/Pension Investment Rules.md` | — | 2 (2) | 0 / 0 | 14% | F1RET (CIA), F2RET (CIA) | F1RET (CIA) › Pension legislation; F2RET (CIA) › Investments and asset allocation | — | 5.01 |
| 167 | `Concepts/Pension Minimum Standards.md` | — | 2 (2) | 0 / 0 | 14% | F1RET (CIA), RET-M2 (CIA) | F1RET (CIA) › Pension legislation; RET-M2 (CIA) › Canadian pension legislation | — | 5.01 |
| 168 | `Concepts/Pension Regulatory Filings.md` | — | 2 (2) | 0 / 0 | 14% | F1RET (CIA), RET-M2 (CIA) | F1RET (CIA) › Pension legislation; RET-M2 (CIA) › Canadian pension legislation | — | 5.01 |
| 169 | `Concepts/Surplus Ownership.md` | — | 2 (2) | 0 / 0 | 14% | F1RET (CIA), F2RET (CIA) | F1RET (CIA) › Pension legislation; F2RET (CIA) › Pension governance and fiduciary duties | — | 5.01 |
| 170 | `Concepts/Tax-Free Savings Account.md` | — | 2 (2) | 0 / 0 | 14% | F1RET (CIA), RET-M1 (CIA) | F1RET (CIA) › Income tax legislation and regulation; RET-M1 (CIA) › The Canadian retirement environment and professionalism | — | 5.01 |
| 171 | `Concepts/Data Collection.md` | — | 2 (1) | 0 / 4 | — | FAP (SOA) | FAP (SOA) › Monitoring Results | — | 4.99 |
| 172 | `Concepts/American Option.md` | — | 4 (2) | 0 / 0 | 5% | ACIA-CAPSTONE (CIA), INV-201 (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; INV-201 (SOA) › Key Types of Derivatives | — | 4.98 |
| 173 | `Concepts/Efficient Frontier.md` | — | 1 (1) | 0 / 6 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 4.93 |
| 174 | `Concepts/Policy Form.md` | — | 1 (1) | 0 / 6 | — | PC-M2 (CIA) | PC-M2 (CIA) › Anatomy of a property policy: Overview | — | 4.93 |
| 175 | `Concepts/Absolute Liability.md` | — | 2 (2) | 0 / 1 | — | PC-M1 (CIA), PC-M2 (CIA) | PC-M1 (CIA) › Third-party liability coverage; direct compensation-property damage coverage; PC-M2 (CIA) › Defenses against negligence in common law | — | 4.89 |
| 176 | `Concepts/Investment Actuary.md` | — | 2 (2) | 0 / 1 | — | FIE-M2 (CIA), ILA-M2 (CIA) | FIE-M2 (CIA) › Asset and portfolio management; ILA-M2 (CIA) › Asset and portfolio management | — | 4.89 |
| 177 | `Concepts/Large Amount Pooling.md` | — | 3 (2) | 0 / 0 | 7% | F2GB (CIA), GB-M2 (CIA) | F2GB (CIA) › Capital requirements; F2GB (CIA) › Financial arrangements in a group insurance plan; GB-M2 (CIA) › Risk management and reinsurance | — | 4.89 |
| 178 | `Concepts/Annuity Buyout.md` | — | 2 (2) | 0 / 0 | 11% | F3RET (CIA), RET-M2 (CIA) | F3RET (CIA) › Pension plan de-risking; RET-M2 (CIA) › Pension plan de-risking | — | 4.87 |
| 179 | `Concepts/Financial Institution Failure.md` | — | 2 (2) | 0 / 0 | 11% | F3BNK (CIA), FIE-M1 (CIA) | F3BNK (CIA) › Risk management in a banking operation; FIE-M1 (CIA) › Introduction to enterprise risk management (ERM) | — | 4.87 |
| 180 | `Concepts/Flexible Benefit Plan.md` | — | 2 (2) | 0 / 0 | 11% | F2GB (CIA), F3GB (CIA) | F2GB (CIA) › Product pricing; F3GB (CIA) › Benefit taxation | — | 4.87 |
| 181 | `Concepts/Glide Path.md` | — | 2 (2) | 0 / 0 | 11% | F3RET (CIA), RET-M2 (CIA) | F3RET (CIA) › Pension plan de-risking; RET-M2 (CIA) › Pension plan de-risking | — | 4.87 |
| 182 | `Concepts/Idea Generation.md` | — | 2 (2) | 0 / 0 | 11% | F2ILA (CIA), ILA-M1 (CIA) | F2ILA (CIA) › Design and purpose of various product types, benefits, and features; ILA-M1 (CIA) › Life insurance product development process | — | 4.87 |
| 183 | `Concepts/Liability Replicating Portfolio.md` | — | 2 (2) | 0 / 0 | 11% | F3RET (CIA), RET-M2 (CIA) | F3RET (CIA) › Pension plan de-risking; RET-M2 (CIA) › Pension plan projections | — | 4.87 |
| 184 | `Concepts/Proxy Circular.md` | — | 2 (2) | 0 / 0 | 11% | F2RET (CIA), RET-M1 (CIA) | F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes; RET-M1 (CIA) › Actuaries in corporations | — | 4.87 |
| 185 | `Concepts/Statutory Discharge.md` | — | 2 (2) | 0 / 0 | 11% | F3RET (CIA), RET-M2 (CIA) | F3RET (CIA) › Pension plan de-risking; RET-M2 (CIA) › Pension plan de-risking | — | 4.87 |
| 186 | `Concepts/Survivor Benefit.md` | — | 2 (2) | 0 / 0 | 11% | F3RET (CIA), RET-M2 (CIA) | F3RET (CIA) › Pension plan de-risking; RET-M2 (CIA) › Pension plan de-risking | — | 4.87 |
| 187 | `Concepts/Transfer in Kind.md` | — | 2 (2) | 0 / 0 | 11% | F3RET (CIA), RET-M2 (CIA) | F3RET (CIA) › Pension plan de-risking; RET-M2 (CIA) › Pension plan de-risking | — | 4.87 |
| 188 | `Concepts/Underwriting Risk Classification.md` | — | 2 (2) | 0 / 0 | 11% | F1GB (CIA), FAP (SOA) | F1GB (CIA) › Product design; FAP (SOA) › FAP Risk in Actuarial Problems | — | 4.87 |
| 189 | `Concepts/Termination Benefit.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 4.83 |
| 190 | `Concepts/Actuarial Function.md` | — | 1 (1) | 0 / 3 | 7% | 6I (CAS) | 6I (CAS) › E. Professional Responsibilities of the Actuary in Financial Reporting | — | 4.77 |
| 191 | `Concepts/Coinsurance Clause.md` | — | 1 (1) | 0 / 5 | — | PC-M1 (CIA) | PC-M1 (CIA) › Claims | — | 4.77 |
| 192 | `Concepts/Financial System.md` | — | 5 (1) | 0 / 1 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › B. The actuarial environment | — | 4.77 |
| 193 | `Concepts/Probability Generating Function.md` | — | 2 (1) | 0 / 3 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A1. Probability; ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics | — | 4.77 |
| 194 | `Concepts/Pension Regulatory Policy.md` | — | 5 (1) | 0 / 0 | 11% | RET-301 (SOA) | RET-301 (SOA) › Assumptions; RET-301 (SOA) › Methods; RET-301 (SOA) › Regulations: Evaluation and Application; +1 | — | 4.75 |
| 195 | `Concepts/CLHIA Guidelines.md` | — | 2 (2) | 0 / 0 | 9% | F1GB (CIA), GB-M2 (CIA) | F1GB (CIA) › Benefit law and regulation; GB-M2 (CIA) › Benefit law and regulation | — | 4.74 |
| 196 | `Concepts/GARCH Model.md` | — | 2 (2) | 0 / 0 | 9% | F1FIE (CIA), FIE-M1 (CIA) | F1FIE (CIA) › Introduction to option pricing theory; FIE-M1 (CIA) › Quantitative techniques | — | 4.74 |
| 197 | `Concepts/Interest Rate Cap.md` | — | 2 (2) | 0 / 0 | 9% | F1FIE (CIA), INV-201 (SOA) | F1FIE (CIA) › Fixed-income securities; INV-201 (SOA) › Key Types of Derivatives | — | 4.74 |
| 198 | `Concepts/Interest Rate Floor.md` | — | 2 (2) | 0 / 0 | 9% | F1FIE (CIA), INV-201 (SOA) | F1FIE (CIA) › Fixed-income securities; INV-201 (SOA) › Key Types of Derivatives | — | 4.74 |
| 199 | `Concepts/Liquidity Metric.md` | — | 2 (2) | 0 / 0 | 9% | F1FIE (CIA), FIE-M1 (CIA) | F1FIE (CIA) › Introduction to credit and liquidity risk; FIE-M1 (CIA) › Actuarial models | — | 4.74 |
| 200 | `Concepts/Mandated Benefit.md` | — | 2 (2) | 0 / 0 | 9% | F1GB (CIA), GB-M2 (CIA) | F1GB (CIA) › Benefit law and regulation; GB-M2 (CIA) › Benefit law and regulation | — | 4.74 |
| 201 | `Concepts/Plan Administrator.md` | Plan Administration | 2 (2) | 0 / 0 | 9% | F1GB (CIA), F2RET (CIA) | F1GB (CIA) › Benefit law and regulation; F2RET (CIA) › Pension governance and fiduciary duties | — | 4.74 |
| 202 | `Concepts/Single-Employer Plan.md` | — | 2 (2) | 0 / 0 | 9% | RET-101 (SOA), RET-201 (SOA) | RET-101 (SOA) › Participant Risks; RET-201 (SOA) › Valuations for the Purpose of Funding | — | 4.74 |
| 203 | `Concepts/Takeover Rule.md` | — | 2 (2) | 0 / 0 | 9% | F1GB (CIA), GB-M2 (CIA) | F1GB (CIA) › Benefit law and regulation; GB-M2 (CIA) › Benefit law and regulation | — | 4.74 |
| 204 | `Concepts/Tax Reserve.md` | — | 2 (2) | 0 / 0 | 9% | F2GB (CIA), ILA-201U (SOA) | F2GB (CIA) › Insurance company taxation; ILA-201U (SOA) › Advanced Product Management | — | 4.74 |
| 205 | `Concepts/Retention Ratio.md` | — | 1 (1) | 0 / 4 | 2% | F1PC (CIA) | F1PC (CIA) › Portfolio analytics | — | 4.72 |
| 206 | `Concepts/History of the Actuarial Profession.md` | — | 4 (2) | 0 / 0 | — | ACIA-M1 (CIA), PAF (SOA) | ACIA-M1 (CIA) › A. Introduction and actuarial communications; PAF (SOA) › Role of the Professional Actuary | Actuarial Profession | 4.71 |
| 207 | `Concepts/Solution Design.md` | — | 4 (2) | 0 / 0 | — | ASF (SOA), FAP (SOA) | ASF (SOA) › Actuarial Solutions; FAP (SOA) › Model Selection and Solution Design; FAP (SOA) › Monitoring Results | — | 4.71 |
| 208 | `Concepts/Group Benefit.md` | — | 1 (1) | 0 / 0 | 11% | F2RET (CIA) | F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes | — | 4.69 |
| 209 | `Concepts/Linear Optimization.md` | — | 2 (2) | 0 / 0 | 8% | CP-311 (SOA), FIE-M1 (CIA) | CP-311 (SOA) › Decision Modeling and Optimization; FIE-M1 (CIA) › Topics in corporate finance | — | 4.67 |
| 210 | `Concepts/Management Science.md` | — | 2 (2) | 0 / 0 | 8% | CP-311 (SOA), FIE-M1 (CIA) | CP-311 (SOA) › Decision Modeling and Optimization; FIE-M1 (CIA) › Topics in corporate finance | — | 4.67 |
| 211 | `Concepts/Simulation Modeling.md` | — | 2 (2) | 0 / 0 | 8% | CP-311 (SOA), FIE-M1 (CIA) | CP-311 (SOA) › Decision Modeling and Optimization; FIE-M1 (CIA) › Topics in corporate finance | — | 4.67 |
| 212 | `Concepts/Economic Risk.md` | — | 1 (1) | 0 / 3 | 5% | F3ILA (CIA) | F3ILA (CIA) › Risk categories and risk identification | — | 4.64 |
| 213 | `Concepts/Actuarial Professional Standards.md` | — | 2 (2) | 0 / 0 | 7% | 6I (CAS), ACIA-M1 (CIA) | 6I (CAS) › E. Professional Responsibilities of the Actuary in Financial Reporting; ACIA-M1 (CIA) › C. Actuarial work | — | 4.6 |
| 214 | `Concepts/Asset-Liability Mismatch Risk.md` | — | 2 (2) | 0 / 0 | 7% | CP-321 (SOA), F3RET (CIA) | CP-321 (SOA) › Asset Adequacy; F3RET (CIA) › Risk categories and risk identification | — | 4.6 |
| 215 | `Concepts/Benefit Right.md` | — | 2 (2) | 0 / 0 | 7% | F2RET (CIA), RET-M2 (CIA) | F2RET (CIA) › Pension governance and fiduciary duties; RET-M2 (CIA) › Reporting, valuation, and management of benefit arrangements | — | 4.6 |
| 216 | `Concepts/Demographic Risk.md` | — | 2 (2) | 0 / 0 | 7% | F3ILA (CIA), F3RET (CIA) | F3ILA (CIA) › Risk categories and risk identification; F3RET (CIA) › Risk categories and risk identification | — | 4.6 |
| 217 | `Concepts/Fiduciary Duty.md` | — | 2 (2) | 0 / 0 | 7% | F2FIE (CIA), F2RET (CIA) | F2FIE (CIA) › Investment policy and governance; F2RET (CIA) › Pension governance and fiduciary duties | — | 4.6 |
| 218 | `Concepts/Pension Case Law.md` | — | 2 (2) | 0 / 0 | 7% | F2RET (CIA), RET-M2 (CIA) | F2RET (CIA) › Pension governance and fiduciary duties; RET-M2 (CIA) › Pension plan de-risking | Case Law | 4.6 |
| 219 | `Concepts/Principles of Professionalism.md` | — | 2 (2) | 0 / 0 | 7% | 6I (CAS), GI-201 (SOA) | 6I (CAS) › E. Professional Responsibilities of the Actuary in Financial Reporting; GI-201 (SOA) › Responsibilities of the Actuary | — | 4.6 |
| 220 | `Concepts/Senior Management Responsibility.md` | — | 2 (2) | 0 / 0 | 7% | F3FIE (CIA), F3ILA (CIA) | F3FIE (CIA) › Economic capital and ORSA; F3ILA (CIA) › Capital management | — | 4.6 |
| 221 | `Concepts/Competitive Market.md` | — | 1 (1) | 0 / 4 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 4.59 |
| 222 | `Concepts/Direct Loss.md` | — | 1 (1) | 0 / 4 | — | PC-M1 (CIA) | PC-M1 (CIA) › Claims | — | 4.59 |
| 223 | `Concepts/Euler's Method.md` | — | 4 (1) | 0 / 1 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics | — | 4.59 |
| 224 | `Concepts/Expense Policy Value.md` | — | 1 (1) | 0 / 4 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics | — | 4.59 |
| 225 | `Concepts/Optimal Portfolio.md` | — | 1 (1) | 0 / 4 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 4.59 |
| 226 | `Concepts/Recursive Binary Splitting.md` | — | 1 (1) | 0 / 4 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A5. Predictive analytics | — | 4.59 |
| 227 | `Concepts/Hull-White Model.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 4.56 |
| 228 | `Concepts/Cultural Diversity.md` | — | 3 (2) | 0 / 0 | — | ACIA-M1 (CIA), GB-M2 (CIA) | ACIA-M1 (CIA) › A. Introduction and actuarial communications; GB-M2 (CIA) › Communication and organizational behaviour | — | 4.48 |
| 229 | `Concepts/Diversity, Equity and Inclusion.md` | — | 3 (2) | 0 / 0 | — | ACIA-M1 (CIA), DMAC (SOA) | ACIA-M1 (CIA) › C. Actuarial work; DMAC (SOA) › Implement Decision; DMAC (SOA) › Investigate Options | — | 4.48 |
| 230 | `Concepts/Equity Capital.md` | — | 3 (2) | 0 / 0 | — | ACIA-CAPSTONE (CIA), VEE-AF (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-AF (SOA) › Corporate Finance | — | 4.48 |
| 231 | `Concepts/Long-Term Debt.md` | — | 3 (2) | 0 / 0 | — | ACIA-CAPSTONE (CIA), VEE-AF (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-AF (SOA) › Corporate Finance | — | 4.48 |
| 232 | `Concepts/Presentation Skills.md` | — | 3 (2) | 0 / 0 | — | FAC (SOA), FAP (SOA) | FAC (SOA) › E-Learning Module; FAC (SOA) › Synchronous Meeting; FAP (SOA) › FAP Risk in Actuarial Problems | — | 4.48 |
| 233 | `Concepts/Problem Solving.md` | — | 3 (2) | 0 / 0 | — | ACIA-M1 (CIA), PAF (SOA) | ACIA-M1 (CIA) › C. Actuarial work; PAF (SOA) › Building Your Emotional Intelligence Skills | — | 4.48 |
| 234 | `Concepts/High-Frequency Low-Severity Risk.md` | — | 2 (2) | 0 / 0 | 5% | F1PC (CIA), F2PC (CIA) | F1PC (CIA) › Data; F2PC (CIA) › Data | — | 4.47 |
| 235 | `Concepts/Liability-Driven Investing.md` | — | 2 (2) | 0 / 0 | 5% | F3ILA (CIA), FIE-M1 (CIA) | F3ILA (CIA) › Asset/liability management; FIE-M1 (CIA) › Actuarial models | — | 4.47 |
| 236 | `Concepts/Smart Contract.md` | — | 2 (2) | 0 / 0 | 5% | F2FIE (CIA), FIE-M2 (CIA) | F2FIE (CIA) › Machine learning, neural networks, application of blockchain on insurance; FIE-M2 (CIA) › Considerations in Canadian practice | — | 4.47 |
| 237 | `Concepts/Sources of Earnings.md` | — | 2 (2) | 0 / 0 | 5% | F2GB (CIA), FIE-M2 (CIA) | F2GB (CIA) › Profitability measures; FIE-M2 (CIA) › Asset and portfolio management | — | 4.47 |
| 238 | `Concepts/Venture Capital.md` | — | 2 (2) | 0 / 0 | 5% | ACIA-CAPSTONE (CIA), F2FIE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; F2FIE (CIA) › Alternative assets | — | 4.47 |
| 239 | `Concepts/Technical Writing.md` | — | 2 (1) | 0 / 0 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › A. Introduction and actuarial communications | — | 4.42 |
| 240 | `Concepts/Catastrophic Claim.md` | — | 1 (1) | 0 / 3 | — | GB-M2 (CIA) | GB-M2 (CIA) › Risk management and reinsurance | — | 4.37 |
| 241 | `Concepts/Duty of Care.md` | — | 1 (1) | 0 / 3 | — | PC-M2 (CIA) | PC-M2 (CIA) › Negligence: The ABC rule (common Law) | — | 4.37 |
| 242 | `Concepts/Financial Responsibility.md` | — | 1 (1) | 0 / 3 | — | PC-M1 (CIA) | PC-M1 (CIA) › Introduction to automobile insurance | — | 4.37 |
| 243 | `Concepts/Liquidity Preference Theory.md` | — | 1 (1) | 0 / 3 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | — | 4.37 |
| 244 | `Concepts/Wage Inflation.md` | — | 1 (1) | 0 / 3 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › B. The actuarial environment | — | 4.37 |
| 245 | `Concepts/Preferred Provider Network.md` | — | 3 (1) | 0 / 0 | 11% | F1GB (CIA) | F1GB (CIA) › Other healthcare models; F1GB (CIA) › Product design; F1GB (CIA) › The U.S. healthcare model | — | 4.35 |
| 246 | `Concepts/Retiree Health Care.md` | — | 3 (1) | 0 / 0 | 11% | CP-321 (SOA) | CP-321 (SOA) › Retiree Group Benefits | — | 4.35 |
| 247 | `Concepts/Risk-Weighted Asset.md` | — | 3 (1) | 0 / 0 | 11% | F3BNK (CIA) | F3BNK (CIA) › Bank capital management framework; F3BNK (CIA) › Operations of a banking institution | — | 4.35 |
| 248 | `Concepts/SOA Competency Framework.md` | — | 6 (1) | 0 / 0 | — | DMAC (SOA) | DMAC (SOA) › Build Team; DMAC (SOA) › Implement Decision; DMAC (SOA) › Integrated Decision-Making Process; +2 | — | 4.23 |
| 249 | `Concepts/Accounting Valuation.md` | — | 2 (2) | 0 / 0 | — | RET-M1 (CIA), RET-M2 (CIA) | RET-M1 (CIA) › Actuaries in corporations; RET-M2 (CIA) › Reporting, valuation, and management of benefit arrangements | — | 4.2 |
| 250 | `Concepts/Actuarial Model.md` | — | 2 (2) | 0 / 0 | — | ASF (SOA), FAP (SOA) | ASF (SOA) › Actuarial Solutions; FAP (SOA) › Model Selection and Solution Design | — | 4.2 |
| 251 | `Concepts/Balance of Payments.md` | — | 2 (2) | 0 / 0 | — | ACIA-CAPSTONE (CIA), VEE-ECON (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-ECON (SOA) › Macroeconomics | — | 4.2 |
| 252 | `Concepts/Banking Regulator.md` | Banking Regulation | 2 (2) | 0 / 0 | — | FIE-M1 (CIA), FIE-M2 (CIA) | FIE-M1 (CIA) › Introduction to enterprise risk management (ERM); FIE-M2 (CIA) › Overview of the regulatory framework in Canada | — | 4.2 |
| 253 | `Concepts/Climate Science.md` | — | 2 (2) | 0 / 0 | — | FIE-M2 (CIA), RET-M2 (CIA) | FIE-M2 (CIA) › Considerations in Canadian practice; RET-M2 (CIA) › Pension plan projections | — | 4.2 |
| 254 | `Concepts/Complex System.md` | — | 2 (2) | 0 / 0 | — | FIE-M1 (CIA), FIE-M2 (CIA) | FIE-M1 (CIA) › Topics in corporate finance; FIE-M2 (CIA) › Strategic decision-making | — | 4.2 |
| 255 | `Concepts/Compliance Function.md` | — | 2 (2) | 0 / 0 | — | FIE-M2 (CIA), ILA-M2 (CIA) | FIE-M2 (CIA) › Overview of the regulatory framework in Canada; ILA-M2 (CIA) › Overview of the regulatory framework in Canada | — | 4.2 |
| 256 | `Concepts/Cross-Cultural Communication.md` | — | 2 (2) | 0 / 0 | — | FIE-M2 (CIA), RET-M2 (CIA) | FIE-M2 (CIA) › Communication and organizational behaviour; RET-M2 (CIA) › Communication and organizational behaviour | — | 4.2 |
| 257 | `Concepts/Fiscal Policy.md` | — | 2 (2) | 0 / 0 | — | ACIA-CAPSTONE (CIA), VEE-ECON (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-ECON (SOA) › Macroeconomics | — | 4.2 |
| 258 | `Concepts/Imperfect Competition.md` | — | 2 (2) | 0 / 0 | — | ACIA-CAPSTONE (CIA), VEE-ECON (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-ECON (SOA) › Microeconomics | — | 4.2 |
| 259 | `Concepts/International Trade.md` | — | 2 (2) | 0 / 0 | — | ACIA-CAPSTONE (CIA), VEE-ECON (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-ECON (SOA) › Macroeconomics | — | 4.2 |
| 260 | `Concepts/Macroeconomic Policy.md` | — | 2 (2) | 0 / 0 | — | ACIA-CAPSTONE (CIA), VEE-ECON (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-ECON (SOA) › Macroeconomics | — | 4.2 |
| 261 | `Concepts/Market Equilibrium.md` | — | 2 (2) | 0 / 0 | — | ACIA-CAPSTONE (CIA), VEE-ECON (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-ECON (SOA) › Microeconomics | — | 4.2 |
| 262 | `Concepts/Model Documentation.md` | — | 2 (2) | 0 / 0 | — | ACIA-M2 (CIA), ILA-M1 (CIA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications; ILA-M1 (CIA) › Actuarial models | — | 4.2 |
| 263 | `Concepts/Monetary Policy.md` | — | 2 (2) | 0 / 0 | — | ACIA-CAPSTONE (CIA), VEE-ECON (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-ECON (SOA) › Macroeconomics | — | 4.2 |
| 264 | `Concepts/Participating Insurance.md` | — | 2 (2) | 0 / 0 | — | ACIA-CAPSTONE (CIA), ILA-M1 (CIA) | ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics; ILA-M1 (CIA) › Life insurance product development process | — | 4.2 |
| 265 | `Concepts/Price Inflation.md` | — | 2 (2) | 0 / 0 | — | ACIA-M1 (CIA), VEE-ECON (SOA) | ACIA-M1 (CIA) › B. The actuarial environment; VEE-ECON (SOA) › Macroeconomics | — | 4.2 |
| 266 | `Concepts/Production Choice.md` | — | 2 (2) | 0 / 0 | — | ACIA-CAPSTONE (CIA), VEE-ECON (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-ECON (SOA) › Microeconomics | — | 4.2 |
| 267 | `Concepts/Public Finance.md` | — | 2 (2) | 0 / 0 | — | ACIA-CAPSTONE (CIA), VEE-ECON (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-ECON (SOA) › Macroeconomics | — | 4.2 |
| 268 | `Concepts/Savings and Consumption.md` | — | 2 (2) | 0 / 0 | — | ACIA-CAPSTONE (CIA), VEE-ECON (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-ECON (SOA) › Macroeconomics | — | 4.2 |
| 269 | `Concepts/Short-Term Financing.md` | — | 2 (2) | 0 / 0 | — | ACIA-CAPSTONE (CIA), VEE-AF (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-AF (SOA) › Corporate Finance | — | 4.2 |
| 270 | `Concepts/Statistical Inference.md` | — | 2 (2) | 0 / 0 | — | ACIA-M2 (CIA), VEE-MS (SOA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications; VEE-MS (SOA) › Mathematical Statistics | — | 4.2 |
| 271 | `Concepts/Taxation of Investments.md` | — | 2 (2) | 0 / 0 | — | ACIA-CAPSTONE (CIA), VEE-AF (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-AF (SOA) › Accounting | — | 4.2 |
| 272 | `Concepts/US Qualification Standards.md` | — | 2 (2) | 0 / 0 | — | GB-M2 (CIA), ILA-M2 (CIA) | GB-M2 (CIA) › Professional considerations; ILA-M2 (CIA) › Professional considerations | Qualification Standard | 4.2 |
| 273 | `Concepts/Unconscious Bias.md` | — | 2 (2) | 0 / 0 | — | DMAC (SOA), ILA-M2 (CIA) | DMAC (SOA) › Investigate Options; ILA-M2 (CIA) › Communication and organizational behaviour | — | 4.2 |
| 274 | `Concepts/Utility Maximization.md` | — | 2 (2) | 0 / 0 | — | ACIA-CAPSTONE (CIA), VEE-ECON (SOA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance; VEE-ECON (SOA) › Microeconomics | — | 4.2 |
| 275 | `Concepts/Large Account Pricing.md` | — | 4 (1) | 0 / 0 | 5% | F1PC (CIA) | F1PC (CIA) › Data; F1PC (CIA) › Pricing – large account pricing | — | 4.17 |
| 276 | `Concepts/Banking Book.md` | — | 3 (1) | 0 / 0 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | — | 4.08 |
| 277 | `Concepts/Public Pension Plan.md` | — | 5 (1) | 0 / 0 | — | RET-M1 (CIA) | RET-M1 (CIA) › The Canadian retirement environment and professionalism | — | 4.08 |
| 278 | `Concepts/Working Preferences.md` | — | 5 (1) | 0 / 0 | — | DMAC (SOA) | DMAC (SOA) › Build Team; DMAC (SOA) › Implement Decision; DMAC (SOA) › Integrated Decision-Making Process; +2 | — | 4.08 |
| 279 | `Concepts/Long-Term Disability.md` | — | 1 (1) | 0 / 0 | — | ILA-M1 (CIA) | ILA-M1 (CIA) › Life insurance product development process | — | 4.02 |
| 280 | `Concepts/Canadian Automobile Insurance.md` | — | 4 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › General provisions, definitions, and exclusions; PC-M1 (CIA) › Introduction to automobile insurance | — | 3.9 |
| 281 | `Concepts/Fundamental Actuarial Formula.md` | — | 4 (1) | 0 / 0 | — | FAP (SOA) | FAP (SOA) › Designing and Pricing an Actuarial Solution; FAP (SOA) › Model Selection and Solution Design | — | 3.9 |
| 282 | `Concepts/Loss or Damage Coverage.md` | — | 4 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Loss or damage coverages | — | 3.9 |
| 283 | `Concepts/Primary and Secondary Models.md` | — | 4 (1) | 0 / 0 | — | FAP (SOA) | FAP (SOA) › Designing and Pricing an Actuarial Solution; FAP (SOA) › Model Selection and Solution Design | — | 3.9 |
| 284 | `Concepts/Commercial Property Broad Form.md` | — | 3 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Commercial property insurance | — | 3.67 |
| 285 | `Concepts/Global Compensation.md` | — | 3 (1) | 0 / 0 | — | RET-M1 (CIA) | RET-M1 (CIA) › Actuaries in corporations | — | 3.67 |
| 286 | `Concepts/Long and Short Positions.md` | — | 3 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 3.67 |
| 287 | `Concepts/Prepaid Forward Contract.md` | — | 3 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | Forward Contract | 3.67 |
| 288 | `Concepts/Project Management.md` | — | 3 (1) | 0 / 0 | — | DMAC (SOA) | DMAC (SOA) › Implement Decision | — | 3.67 |
| 289 | `Concepts/Property Insurance Exclusions.md` | — | 3 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Anatomy of a property policy: Exclusions | — | 3.67 |
| 290 | `Concepts/Team Dynamics.md` | — | 3 (1) | 0 / 0 | — | DMAC (SOA) | DMAC (SOA) › Implement Decision; DMAC (SOA) › Investigate Options | — | 3.67 |
| 291 | `Concepts/Written Business Communication.md` | — | 3 (1) | 0 / 0 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › A. Introduction and actuarial communications | Business Communication | 3.67 |

### Tier 3 — niche or single-link (552)

<details><summary>Show the table</summary>

| # | Concept (canonical filename) | Aliases | Links (guides) | Qs tagged / mentioned | Weight | Exam(s) | Linked from | Depends on | Score |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `Concepts/Value Measure.md` | — | 1 (1) | 0 / 2 | 17% | CP-311 (SOA) | CP-311 (SOA) › Strategic Budgeting, Forecasting, and Value Measures | — | 5.09 |
| 2 | `Concepts/Executive Compensation.md` | — | 2 (1) | 0 / 1 | 11% | F2RET (CIA) | F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes | — | 4.75 |
| 3 | `Concepts/Savings Plan.md` | — | 1 (1) | 0 / 1 | 18% | RET-101 (SOA) | RET-101 (SOA) › Benefit Plan Structure, Features and Investments | — | 4.75 |
| 4 | `Concepts/Stock Option.md` | — | 1 (1) | 0 / 2 | 11% | F2RET (CIA) | F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes | — | 4.75 |
| 5 | `Concepts/Capital Measures.md` | — | 1 (1) | 0 / 2 | 9% | 6I (CAS) | 6I (CAS) › B. Solvency | — | 4.62 |
| 6 | `Concepts/Collateralized Mortgage Obligation.md` | — | 1 (1) | 0 / 2 | 9% | F1FIE (CIA) | F1FIE (CIA) › Fixed-income securities | — | 4.62 |
| 7 | `Concepts/Investment Grade.md` | — | 1 (1) | 0 / 2 | 9% | F1FIE (CIA) | F1FIE (CIA) › Introduction to credit and liquidity risk | — | 4.62 |
| 8 | `Concepts/Vasicek Model.md` | — | 2 (1) | 0 / 1 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 4.62 |
| 9 | `Concepts/Jensen's Inequality.md` | — | 1 (1) | 0 / 2 | 7% | F1FIE (CIA) | F1FIE (CIA) › Mathematics, statistics and stochastic calculus | — | 4.48 |
| 10 | `Concepts/Retirement Age.md` | — | 1 (1) | 0 / 1 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 4.48 |
| 11 | `Concepts/Sinking Fund.md` | — | 2 (1) | 0 / 2 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | — | 4.48 |
| 12 | `Concepts/Participant Investment Option.md` | — | 2 (1) | 0 / 0 | 18% | RET-101 (SOA) | RET-101 (SOA) › Benefit Plan Structure, Features and Investments; RET-101 (SOA) › Sponsor Risks | — | 4.46 |
| 13 | `Concepts/National Association of Insurance Commissioners.md` | — | 1 (1) | 0 / 2 | 6% | GI-302 (SOA) | GI-302 (SOA) › U.S. General Insurance Regulation | — | 4.42 |
| 14 | `Concepts/Sustainable Growth Rate.md` | — | 2 (1) | 0 / 0 | 17% | CP-311 (SOA) | CP-311 (SOA) › Strategic Budgeting, Forecasting, and Value Measures | — | 4.4 |
| 15 | `Concepts/Canada Pension Plan.md` | — | 1 (1) | 0 / 1 | 11% | GH-201C (SOA) | GH-201C (SOA) › Government Programs | — | 4.35 |
| 16 | `Concepts/Data Mining.md` | — | 1 (1) | 0 / 1 | 11% | F1PC (CIA) | F1PC (CIA) › Pricing – segmentation | — | 4.35 |
| 17 | `Concepts/Inflation Risk.md` | — | 1 (1) | 0 / 2 | 5% | F3FIE (CIA) | F3FIE (CIA) › Risk categories and risk identification | — | 4.35 |
| 18 | `Concepts/Pre-Existing Condition Exclusion.md` | — | 1 (1) | 0 / 1 | 11% | F2GB (CIA) | F2GB (CIA) › Product pricing | — | 4.35 |
| 19 | `Concepts/Premium Payment Pattern.md` | — | 1 (1) | 0 / 1 | 11% | F2ILA (CIA) | F2ILA (CIA) › Relationship between the product features, risks, assumptions, and modelling | — | 4.35 |
| 20 | `Concepts/Settlement Risk.md` | — | 1 (1) | 0 / 1 | 11% | F3BNK (CIA) | F3BNK (CIA) › Risk management in a banking operation | — | 4.35 |
| 21 | `Concepts/Coinsurance Reinsurance.md` | — | 2 (1) | 0 / 0 | 16% | CP-341 (SOA) | CP-341 (SOA) › Types of Reinsurance Arrangements and Methods | — | 4.33 |
| 22 | `Concepts/Forward Measure.md` | — | 1 (1) | 0 / 0 | 22% | INV-201 (SOA) | INV-201 (SOA) › Valuation of Derivatives | — | 4.33 |
| 23 | `Concepts/Itō Integral.md` | — | 1 (1) | 0 / 0 | 22% | INV-201 (SOA) | INV-201 (SOA) › Valuation of Derivatives | — | 4.33 |
| 24 | `Concepts/Itō Isometry.md` | — | 1 (1) | 0 / 0 | 22% | INV-201 (SOA) | INV-201 (SOA) › Valuation of Derivatives | — | 4.33 |
| 25 | `Concepts/Itō's Lemma.md` | — | 1 (1) | 0 / 0 | 22% | INV-201 (SOA) | INV-201 (SOA) › Valuation of Derivatives | — | 4.33 |
| 26 | `Concepts/Option Price Bounds.md` | — | 1 (1) | 0 / 0 | 22% | INV-201 (SOA) | INV-201 (SOA) › Valuation of Derivatives | — | 4.33 |
| 27 | `Concepts/Yearly Renewable Term Reinsurance.md` | — | 2 (1) | 0 / 0 | 16% | CP-341 (SOA) | CP-341 (SOA) › Types of Reinsurance Arrangements and Methods | — | 4.33 |
| 28 | `Concepts/Equity Investment.md` | — | 1 (1) | 0 / 1 | 9% | F2FIE (CIA) | F2FIE (CIA) › Equities | — | 4.21 |
| 29 | `Concepts/Interest Rate Model.md` | — | 1 (1) | 0 / 1 | 9% | F1FIE (CIA) | F1FIE (CIA) › Introduction to option pricing theory | — | 4.21 |
| 30 | `Concepts/Merton Model.md` | — | 1 (1) | 0 / 1 | 9% | F1FIE (CIA) | F1FIE (CIA) › Introduction to credit and liquidity risk | — | 4.21 |
| 31 | `Concepts/Solvency Standard.md` | — | 1 (1) | 0 / 1 | 9% | 6I (CAS) | 6I (CAS) › B. Solvency | — | 4.21 |
| 32 | `Concepts/Annual Benefit Statement.md` | — | 2 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 4.19 |
| 33 | `Concepts/Annual Information Return.md` | — | 2 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation; F1RET (CIA) › Pension legislation | — | 4.19 |
| 34 | `Concepts/Defined Benefit Obligation.md` | — | 2 (1) | 0 / 0 | 14% | F2RET (CIA) | F2RET (CIA) › Accounting standards; F2RET (CIA) › Professionalism and standards of practice relative to plan accounting | — | 4.19 |
| 35 | `Concepts/Funding Relief.md` | — | 2 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 4.19 |
| 36 | `Concepts/IFRIC 14.md` | — | 2 (1) | 0 / 0 | 14% | F2RET (CIA) | F2RET (CIA) › Accounting standards; F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes | — | 4.19 |
| 37 | `Concepts/Jointly Sponsored Pension Plan.md` | — | 2 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation; F1RET (CIA) › Retirement benefits and pension mathematics | — | 4.19 |
| 38 | `Concepts/Past Service Pension Adjustment.md` | — | 2 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | Pension Adjustment | 4.19 |
| 39 | `Concepts/Pension Adjustment Reversal.md` | — | 2 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | Pension Adjustment | 4.19 |
| 40 | `Concepts/Plan Conversion.md` | — | 2 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 4.19 |
| 41 | `Concepts/Registered Plan Limits.md` | — | 2 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 4.19 |
| 42 | `Concepts/Solvency Reserve Account.md` | — | 2 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 4.19 |
| 43 | `Concepts/Investment Benchmark.md` | — | 1 (1) | 0 / 0 | 19% | INV-101 (SOA) | INV-101 (SOA) › Portfolio Construction, Management, and Assessment | — | 4.13 |
| 44 | `Concepts/Nested Stochastic Model.md` | — | 1 (1) | 0 / 0 | 19% | CP-312 (SOA) | CP-312 (SOA) › Cash Flow Models for Long-Term Insurance Business | Stochastic Model | 4.13 |
| 45 | `Concepts/Accounting Principles.md` | — | 1 (1) | 0 / 2 | — | VEE-AF (SOA) | VEE-AF (SOA) › Accounting | — | 4.08 |
| 46 | `Concepts/Additional Living Expense.md` | — | 1 (1) | 0 / 2 | — | PC-M2 (CIA) | PC-M2 (CIA) › Anatomy of a property policy: The homeowners form | — | 4.08 |
| 47 | `Concepts/Business Model.md` | — | 1 (1) | 0 / 1 | 7% | F3BNK (CIA) | F3BNK (CIA) › Banking strategies and problem solving | — | 4.08 |
| 48 | `Concepts/Conditional Expectation.md` | — | 1 (1) | 0 / 2 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 4.08 |
| 49 | `Concepts/Contributory Negligence.md` | — | 1 (1) | 0 / 2 | — | PC-M2 (CIA) | PC-M2 (CIA) › Products liability and its effects | — | 4.08 |
| 50 | `Concepts/Cost Sharing.md` | — | 1 (1) | 0 / 1 | 7% | F3GB (CIA) | F3GB (CIA) › Benefit taxation | — | 4.08 |
| 51 | `Concepts/Financial Leverage.md` | — | 1 (1) | 0 / 1 | 7% | F2FIE (CIA) | F2FIE (CIA) › Asset allocation | — | 4.08 |
| 52 | `Concepts/Information Criteria.md` | — | 1 (1) | 0 / 2 | — | VEE-MS (SOA) | VEE-MS (SOA) › Mathematical Statistics | — | 4.08 |
| 53 | `Concepts/Market Anomaly.md` | — | 1 (1) | 0 / 2 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 4.08 |
| 54 | `Concepts/Non-Economic Loss.md` | — | 1 (1) | 0 / 2 | — | PC-M1 (CIA) | PC-M1 (CIA) › Third-party liability coverage; direct compensation-property damage coverage | Economic Loss | 4.08 |
| 55 | `Concepts/Personal Data.md` | — | 1 (1) | 0 / 2 | — | ACIA-M2 (CIA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications | — | 4.08 |
| 56 | `Concepts/Sensitivity Testing.md` | — | 1 (1) | 0 / 2 | — | ACIA-M2 (CIA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications | — | 4.08 |
| 57 | `Concepts/Short Selling.md` | — | 1 (1) | 0 / 2 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 4.08 |
| 58 | `Concepts/Stratified Sampling.md` | — | 1 (1) | 0 / 2 | — | FIE-M1 (CIA) | FIE-M1 (CIA) › Actuarial models | — | 4.08 |
| 59 | `Concepts/Total Compensation.md` | — | 2 (1) | 0 / 1 | — | GB-M1 (CIA) | GB-M1 (CIA) › Introduction to employee benefits | — | 4.08 |
| 60 | `Concepts/Variance Reduction.md` | — | 1 (1) | 0 / 2 | — | FIE-M1 (CIA) | FIE-M1 (CIA) › Actuarial models | — | 4.08 |
| 61 | `Concepts/Weighted Average Cost of Capital.md` | — | 2 (1) | 0 / 1 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 4.08 |
| 62 | `Concepts/Audited Financial Statement.md` | — | 2 (1) | 0 / 0 | 11% | F2RET (CIA) | F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes | — | 4.06 |
| 63 | `Concepts/Correlation Risk.md` | — | 1 (1) | 0 / 0 | 18% | INV-201 (SOA) | INV-201 (SOA) › Applications and Risks of Derivatives | — | 4.06 |
| 64 | `Concepts/Integration with Social Insurance.md` | — | 1 (1) | 0 / 0 | 18% | RET-101 (SOA) | RET-101 (SOA) › Benefit Plan Structure, Features and Investments | — | 4.06 |
| 65 | `Concepts/Pension Indexation.md` | — | 1 (1) | 0 / 0 | 18% | RET-101 (SOA) | RET-101 (SOA) › Benefit Plan Structure, Features and Investments | — | 4.06 |
| 66 | `Concepts/Pension Plan Risk.md` | — | 2 (1) | 0 / 0 | 11% | F3RET (CIA) | F3RET (CIA) › Investment risk management; F3RET (CIA) › Risk management and financial economics | — | 4.06 |
| 67 | `Concepts/Provider Contracting.md` | — | 2 (1) | 0 / 0 | 11% | GH-301 (SOA) | GH-301 (SOA) › Provider Contracting and Reimbursement | — | 4.06 |
| 68 | `Concepts/Reserve Range.md` | — | 2 (1) | 0 / 0 | 11% | F1ILA (CIA) | F1ILA (CIA) › Principles of valuation – advanced topics | — | 4.06 |
| 69 | `Concepts/Survival Curve.md` | — | 2 (1) | 0 / 0 | 11% | F3BNK (CIA) | F3BNK (CIA) › Risk management in a banking operation | — | 4.06 |
| 70 | `Concepts/Financial Statement Presentation.md` | — | 1 (1) | 0 / 0 | 17% | 6I (CAS) | 6I (CAS) › C. Financial Reporting | — | 3.99 |
| 71 | `Concepts/Incentive Compensation.md` | — | 1 (1) | 0 / 0 | 17% | CP-311 (SOA) | CP-311 (SOA) › Strategic Budgeting, Forecasting, and Value Measures | — | 3.99 |
| 72 | `Concepts/Economic Value Added.md` | — | 1 (1) | 0 / 0 | 17% | CFE-101 (SOA) | CFE-101 (SOA) › Embedding ERM into Decision-Making | — | 3.98 |
| 73 | `Concepts/Risk Response.md` | — | 1 (1) | 0 / 0 | 17% | CFE-101 (SOA) | CFE-101 (SOA) › Embedding ERM into Decision-Making | — | 3.98 |
| 74 | `Concepts/10-10 Rule.md` | — | 1 (1) | 0 / 1 | 5% | 6I (CAS) | 6I (CAS) › D. International Reinsurance | — | 3.94 |
| 75 | `Concepts/Data Science.md` | — | 1 (1) | 0 / 1 | 5% | F2FIE (CIA) | F2FIE (CIA) › Machine learning, neural networks, application of blockchain on insurance | — | 3.94 |
| 76 | `Concepts/Expected Reinsurer Deficit.md` | — | 1 (1) | 0 / 1 | 5% | 6I (CAS) | 6I (CAS) › D. International Reinsurance | — | 3.94 |
| 77 | `Concepts/Automatic Reinsurance.md` | — | 1 (1) | 0 / 0 | 16% | CP-341 (SOA) | CP-341 (SOA) › Types of Reinsurance Arrangements and Methods | — | 3.92 |
| 78 | `Concepts/Basel II.md` | — | 2 (1) | 0 / 0 | 9% | F3BNK (CIA) | F3BNK (CIA) › The banking regulatory framework | — | 3.92 |
| 79 | `Concepts/Basel III.md` | — | 2 (1) | 0 / 0 | 9% | F3BNK (CIA) | F3BNK (CIA) › The banking regulatory framework | — | 3.92 |
| 80 | `Concepts/Canadian Asset Liability Method.md` | — | 1 (1) | 0 / 0 | 16% | F3GB (CIA) | F3GB (CIA) › Reserving and claim liabilities | — | 3.92 |
| 81 | `Concepts/Capital Market Expectations.md` | — | 2 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Fixed-income securities | — | 3.92 |
| 82 | `Concepts/Credit-Default Swap.md` | — | 2 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Introduction to credit and liquidity risk | — | 3.92 |
| 83 | `Concepts/Decentralized Finance.md` | — | 1 (1) | 0 / 0 | 16% | CFE-201 (SOA) | CFE-201 (SOA) › Evolving Quantitative Methods and Technologies | — | 3.92 |
| 84 | `Concepts/Disability Incidence.md` | — | 2 (1) | 0 / 0 | 9% | F2GB (CIA) | F2GB (CIA) › Experience studies and predictive modelling | — | 3.92 |
| 85 | `Concepts/Disabled Life Reserve.md` | — | 1 (1) | 0 / 0 | 16% | F3GB (CIA) | F3GB (CIA) › Reserving and claim liabilities | — | 3.92 |
| 86 | `Concepts/Funds Withheld Reinsurance.md` | — | 1 (1) | 0 / 0 | 16% | CP-341 (SOA) | CP-341 (SOA) › Types of Reinsurance Arrangements and Methods | — | 3.92 |
| 87 | `Concepts/Investment Process.md` | — | 2 (1) | 0 / 0 | 9% | F2RET (CIA) | F2RET (CIA) › Investments and asset allocation; F2RET (CIA) › Pension governance and fiduciary duties | — | 3.92 |
| 88 | `Concepts/Investment Style.md` | — | 2 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Equities | — | 3.92 |
| 89 | `Concepts/Longevity Swap.md` | — | 1 (1) | 0 / 0 | 16% | CP-341 (SOA) | CP-341 (SOA) › Types of Reinsurance Arrangements and Methods | — | 3.92 |
| 90 | `Concepts/Régie de l'assurance maladie du Québec.md` | — | 2 (1) | 0 / 0 | 9% | F2GB (CIA) | F2GB (CIA) › Experience studies and predictive modelling | — | 3.92 |
| 91 | `Concepts/Seriatim Valuation.md` | — | 1 (1) | 0 / 0 | 16% | F3GB (CIA) | F3GB (CIA) › Reserving and claim liabilities | — | 3.92 |
| 92 | `Concepts/Short-Rate Model.md` | — | 2 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 3.92 |
| 93 | `Concepts/Change Management.md` | — | 1 (1) | 0 / 0 | 16% | CP-311 (SOA) | CP-311 (SOA) › Introduction to Strategic Management | — | 3.91 |
| 94 | `Concepts/Organic Growth.md` | — | 1 (1) | 0 / 0 | 16% | CP-311 (SOA) | CP-311 (SOA) › Introduction to Strategic Management | — | 3.91 |
| 95 | `Concepts/Claim Pooling.md` | — | 1 (1) | 0 / 0 | 15% | GH-101 (SOA) | GH-101 (SOA) › Underwriting and Funding | — | 3.86 |
| 96 | `Concepts/Total Risk Analysis.md` | — | 1 (1) | 0 / 0 | 15% | GH-101 (SOA) | GH-101 (SOA) › Underwriting and Funding | — | 3.86 |
| 97 | `Concepts/Risk Management Function.md` | — | 1 (1) | 0 / 0 | 14% | CFE-101 (SOA) | CFE-101 (SOA) › Enterprise Risk Management Foundations | — | 3.84 |
| 98 | `Concepts/ASC 715.md` | — | 1 (1) | 0 / 0 | 14% | F2RET (CIA) | F2RET (CIA) › Accounting standards | — | 3.79 |
| 99 | `Concepts/Actuarial Information Summary.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 3.79 |
| 100 | `Concepts/Actuarial Valuation Report.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 3.79 |
| 101 | `Concepts/Aggregate Cost Method.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Retirement benefits and pension mathematics | — | 3.79 |
| 102 | `Concepts/Allowable Surplus.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 103 | `Concepts/Asset Ceiling.md` | — | 1 (1) | 0 / 0 | 14% | F2RET (CIA) | F2RET (CIA) › Accounting standards | — | 3.79 |
| 104 | `Concepts/Attained Age Normal Cost Method.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Retirement benefits and pension mathematics | — | 3.79 |
| 105 | `Concepts/Bank Deposit.md` | — | 2 (1) | 0 / 0 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | — | 3.79 |
| 106 | `Concepts/Benefit Attribution.md` | — | 1 (1) | 0 / 0 | 14% | F2RET (CIA) | F2RET (CIA) › Accounting standards | — | 3.79 |
| 107 | `Concepts/CIA-CICA Joint Policy Statement.md` | — | 1 (1) | 0 / 0 | 14% | F2RET (CIA) | F2RET (CIA) › Accounting standards | — | 3.79 |
| 108 | `Concepts/Canada Revenue Agency.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 109 | `Concepts/Claims Fluctuation Reserve.md` | — | 2 (1) | 0 / 0 | 7% | F2GB (CIA) | F2GB (CIA) › Capital requirements; F2GB (CIA) › Insurance company taxation | — | 3.79 |
| 110 | `Concepts/Commercial Bank.md` | — | 2 (1) | 0 / 0 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | — | 3.79 |
| 111 | `Concepts/Contribution Holiday.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 3.79 |
| 112 | `Concepts/Deferred Profit-Sharing Plan.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 113 | `Concepts/Designated Plan.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 114 | `Concepts/Employee Future Benefit.md` | — | 2 (1) | 0 / 0 | 7% | F3GB (CIA) | F3GB (CIA) › Employee benefits accounting | — | 3.79 |
| 115 | `Concepts/Employee Profit-Sharing Plan.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 116 | `Concepts/Employment Termination Benefit.md` | — | 1 (1) | 0 / 0 | 14% | F2RET (CIA) | F2RET (CIA) › Accounting standards | Termination Benefit | 3.79 |
| 117 | `Concepts/Entry Age Normal Cost Method.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Retirement benefits and pension mathematics | — | 3.79 |
| 118 | `Concepts/Fifty Percent Rule.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 3.79 |
| 119 | `Concepts/Flexible Pension Plan.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 120 | `Concepts/Group RRSP.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 121 | `Concepts/Grow-In Benefit.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 3.79 |
| 122 | `Concepts/Hold-Harmless Agreement.md` | — | 2 (1) | 0 / 0 | 7% | F2GB (CIA) | F2GB (CIA) › Capital requirements; F2GB (CIA) › Financial arrangements in a group insurance plan | — | 3.79 |
| 123 | `Concepts/Individual Level Premium Cost Method.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Retirement benefits and pension mathematics | — | 3.79 |
| 124 | `Concepts/Individual Pension Plan.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 125 | `Concepts/Integration with Government Benefits.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 3.79 |
| 126 | `Concepts/Interest-Crediting Rate.md` | — | 2 (1) | 0 / 0 | 7% | F3GB (CIA) | F3GB (CIA) › Asset and liability management | — | 3.79 |
| 127 | `Concepts/Investment Bank.md` | — | 2 (1) | 0 / 0 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | — | 3.79 |
| 128 | `Concepts/Life Income Fund.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 3.79 |
| 129 | `Concepts/Maximum Funding Valuation.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 130 | `Concepts/Past Service Cost.md` | — | 1 (1) | 0 / 0 | 14% | F2RET (CIA) | F2RET (CIA) › Accounting standards | — | 3.79 |
| 131 | `Concepts/Pension Disclosure Requirements.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 3.79 |
| 132 | `Concepts/Pension Expense.md` | — | 1 (1) | 0 / 0 | 14% | F2RET (CIA) | F2RET (CIA) › Accounting standards | — | 3.79 |
| 133 | `Concepts/Permissible Benefit.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 134 | `Concepts/Permissible Distribution.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 135 | `Concepts/Permissible Funding Arrangement.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 136 | `Concepts/Phased Retirement.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 137 | `Concepts/Plan Registration Rule.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 138 | `Concepts/Plan Settlement.md` | — | 1 (1) | 0 / 0 | 14% | F2RET (CIA) | F2RET (CIA) › Accounting standards | — | 3.79 |
| 139 | `Concepts/Purchase Price Adjustment.md` | — | 1 (1) | 0 / 0 | 14% | F2RET (CIA) | F2RET (CIA) › Accounting standards | — | 3.79 |
| 140 | `Concepts/Registered Retirement Income Fund.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 3.79 |
| 141 | `Concepts/Retirement Compensation Arrangement.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 142 | `Concepts/Retiring Allowance.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 143 | `Concepts/Specified Individual.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 144 | `Concepts/Specified Multi-Employer Plan.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Income tax legislation and regulation | — | 3.79 |
| 145 | `Concepts/Spousal Protection.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 3.79 |
| 146 | `Concepts/Stabilization Provision.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 3.79 |
| 147 | `Concepts/Trading Book.md` | — | 2 (1) | 0 / 0 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | — | 3.79 |
| 148 | `Concepts/Uniform Accrual.md` | — | 1 (1) | 0 / 0 | 14% | F1RET (CIA) | F1RET (CIA) › Pension legislation | — | 3.79 |
| 149 | `Concepts/Variable Annuity Guarantee.md` | — | 2 (1) | 0 / 0 | 7% | F1FIE (CIA) | F1FIE (CIA) › Guaranteed investment products and annuities | — | 3.79 |
| 150 | `Concepts/Wholesale Funding.md` | — | 2 (1) | 0 / 0 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | — | 3.79 |
| 151 | `Concepts/Earnings Quality.md` | — | 1 (1) | 0 / 0 | 13% | CFE-201 (SOA) | CFE-201 (SOA) › Financial Statement Analysis | — | 3.74 |
| 152 | `Concepts/Income Tax Accounting.md` | — | 1 (1) | 0 / 0 | 13% | CFE-201 (SOA) | CFE-201 (SOA) › Financial Statement Analysis | Income Tax | 3.74 |
| 153 | `Concepts/Telematics.md` | — | 1 (1) | 0 / 0 | 12% | GI-201 (SOA) | GI-201 (SOA) › Regulatory Environment | — | 3.68 |
| 154 | `Concepts/Asymmetric Information.md` | — | 1 (1) | 0 / 1 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 3.67 |
| 155 | `Concepts/Attendant Care Benefit.md` | — | 1 (1) | 0 / 1 | — | PC-M1 (CIA) | PC-M1 (CIA) › Accident benefits | — | 3.67 |
| 156 | `Concepts/Canadian Legal System.md` | — | 1 (1) | 0 / 1 | — | PC-M2 (CIA) | PC-M2 (CIA) › Introduction to liability insurance | — | 3.67 |
| 157 | `Concepts/Capital Market Line.md` | — | 1 (1) | 0 / 1 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 3.67 |
| 158 | `Concepts/Career Average Earnings Plan.md` | — | 1 (1) | 0 / 1 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics | — | 3.67 |
| 159 | `Concepts/Centre for Study of Insurance Operations.md` | — | 1 (1) | 0 / 1 | — | PC-M1 (CIA) | PC-M1 (CIA) › Industry organizations: The customer | — | 3.67 |
| 160 | `Concepts/Contingency Table.md` | — | 1 (1) | 0 / 1 | — | VEE-MS (SOA) | VEE-MS (SOA) › Mathematical Statistics | — | 3.67 |
| 161 | `Concepts/Deductible Clause.md` | — | 1 (1) | 0 / 1 | — | PC-M1 (CIA) | PC-M1 (CIA) › Loss or damage coverages | — | 3.67 |
| 162 | `Concepts/Expectation of Life.md` | — | 1 (1) | 0 / 1 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics | — | 3.67 |
| 163 | `Concepts/Expectations Theory.md` | — | 1 (1) | 0 / 1 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | — | 3.67 |
| 164 | `Concepts/Expert Judgment.md` | — | 1 (1) | 0 / 1 | — | ILA-M1 (CIA) | ILA-M1 (CIA) › Actuarial models | — | 3.67 |
| 165 | `Concepts/First-Party Claim.md` | — | 1 (1) | 0 / 1 | — | PC-M1 (CIA) | PC-M1 (CIA) › Claims | — | 3.67 |
| 166 | `Concepts/Illiquidity Premium.md` | — | 1 (1) | 0 / 1 | — | FIE-M2 (CIA) | FIE-M2 (CIA) › Canadian financial reporting | — | 3.67 |
| 167 | `Concepts/Initial Public Offering.md` | — | 1 (1) | 0 / 1 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 3.67 |
| 168 | `Concepts/Legislative Risk.md` | — | 1 (1) | 0 / 1 | — | GB-M2 (CIA) | GB-M2 (CIA) › Risk management and mitigation | — | 3.67 |
| 169 | `Concepts/Motor Vehicle Accident Claims Fund.md` | — | 1 (1) | 0 / 1 | — | PC-M1 (CIA) | PC-M1 (CIA) › Uninsured automobile coverage | — | 3.67 |
| 170 | `Concepts/Personal Property Coverage.md` | — | 1 (1) | 0 / 1 | — | PC-M2 (CIA) | PC-M2 (CIA) › Anatomy of a property policy: The homeowners form | — | 3.67 |
| 171 | `Concepts/Principle of Indemnity.md` | — | 1 (1) | 0 / 1 | — | PC-M1 (CIA) | PC-M1 (CIA) › Insurance as a contract: The insurance policy | — | 3.67 |
| 172 | `Concepts/Public Health.md` | — | 1 (1) | 0 / 1 | — | GB-M2 (CIA) | GB-M2 (CIA) › Benefit law and regulation | — | 3.67 |
| 173 | `Concepts/Real Option.md` | — | 1 (1) | 0 / 1 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 3.67 |
| 174 | `Concepts/Société de l'assurance automobile du Québec.md` | — | 1 (1) | 0 / 1 | — | PC-M1 (CIA) | PC-M1 (CIA) › Automobile insurance across Canada | — | 3.67 |
| 175 | `Concepts/Third-Party Claim.md` | — | 1 (1) | 0 / 1 | — | PC-M1 (CIA) | PC-M1 (CIA) › Claims | — | 3.67 |
| 176 | `Concepts/Accidental Death and Dismemberment.md` | — | 1 (1) | 0 / 0 | 11% | F1GB (CIA) | F1GB (CIA) › Product design | — | 3.65 |
| 177 | `Concepts/Accrual Accounting.md` | — | 1 (1) | 0 / 0 | 11% | F2RET (CIA) | F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes | — | 3.65 |
| 178 | `Concepts/Actuarially Adjusted Historical Control Methodology.md` | — | 1 (1) | 0 / 0 | 11% | GH-301 (SOA) | GH-301 (SOA) › Disease Management | — | 3.65 |
| 179 | `Concepts/Audited Financial Report.md` | — | 1 (1) | 0 / 0 | 11% | F2RET (CIA) | F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes | — | 3.65 |
| 180 | `Concepts/CPA Canada Handbook.md` | — | 1 (1) | 0 / 0 | 11% | F2RET (CIA) | F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes | — | 3.65 |
| 181 | `Concepts/Canadian Regulatory Return.md` | — | 1 (1) | 0 / 0 | 11% | F1ILA (CIA) | F1ILA (CIA) › IFRS 17 financial reporting | — | 3.65 |
| 182 | `Concepts/Capital Management Policy.md` | — | 1 (1) | 0 / 0 | 11% | F3BNK (CIA) | F3BNK (CIA) › Bank capital management framework | Capital Management | 3.65 |
| 183 | `Concepts/Central Counterparty Clearing House.md` | — | 1 (1) | 0 / 0 | 11% | F3BNK (CIA) | F3BNK (CIA) › Risk management in a banking operation | — | 3.65 |
| 184 | `Concepts/Change-in-Control Agreement.md` | — | 1 (1) | 0 / 0 | 11% | F2RET (CIA) | F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes | — | 3.65 |
| 185 | `Concepts/Credit Hedging.md` | — | 1 (1) | 0 / 0 | 11% | F3BNK (CIA) | F3BNK (CIA) › Risk management in a banking operation | — | 3.65 |
| 186 | `Concepts/Credit Valuation Adjustment.md` | — | 1 (1) | 0 / 0 | 11% | F3BNK (CIA) | F3BNK (CIA) › Risk management in a banking operation | — | 3.65 |
| 187 | `Concepts/Crediting Methodology.md` | — | 1 (1) | 0 / 0 | 11% | F2ILA (CIA) | F2ILA (CIA) › Relationship between the product features, risks, assumptions, and modelling | — | 3.65 |
| 188 | `Concepts/Deferred Compensation Plan.md` | — | 1 (1) | 0 / 0 | 11% | F2RET (CIA) | F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes | — | 3.65 |
| 189 | `Concepts/Dental Fee Guide.md` | — | 1 (1) | 0 / 0 | 11% | F1GB (CIA) | F1GB (CIA) › Product design | — | 3.65 |
| 190 | `Concepts/Dividend Policy.md` | — | 1 (1) | 0 / 0 | 11% | F3BNK (CIA) | F3BNK (CIA) › Bank capital management framework | — | 3.65 |
| 191 | `Concepts/Drug Formulary.md` | — | 1 (1) | 0 / 0 | 11% | F1GB (CIA) | F1GB (CIA) › Product design | — | 3.65 |
| 192 | `Concepts/Drug Substitution.md` | — | 1 (1) | 0 / 0 | 11% | F1GB (CIA) | F1GB (CIA) › Product design | — | 3.65 |
| 193 | `Concepts/Experience Investigation.md` | — | 1 (1) | 0 / 0 | 11% | F1PC (CIA) | F1PC (CIA) › Pricing – overall rate level indication | — | 3.65 |
| 194 | `Concepts/Fluid-Tested Underwriting.md` | — | 1 (1) | 0 / 0 | 11% | F2ILA (CIA) | F2ILA (CIA) › Drivers of product design | — | 3.65 |
| 195 | `Concepts/Funding Rule.md` | — | 1 (1) | 0 / 0 | 11% | RET-301 (SOA) | RET-301 (SOA) › Regulations: Plan Funding | — | 3.65 |
| 196 | `Concepts/Health Care Spending Account.md` | — | 1 (1) | 0 / 0 | 11% | F1GB (CIA) | F1GB (CIA) › Product design | — | 3.65 |
| 197 | `Concepts/Hedge-Fund Strategy.md` | — | 2 (1) | 0 / 0 | 5% | F2FIE (CIA) | F2FIE (CIA) › Alternative assets | — | 3.65 |
| 198 | `Concepts/IFRS 9.md` | — | 1 (1) | 0 / 0 | 11% | F3BNK (CIA) | F3BNK (CIA) › Bank capital management framework | — | 3.65 |
| 199 | `Concepts/Individual Health Insurance.md` | — | 1 (1) | 0 / 0 | 11% | F1GB (CIA) | F1GB (CIA) › Product design | — | 3.65 |
| 200 | `Concepts/Insurance Market Stakeholder.md` | — | 1 (1) | 0 / 0 | 11% | F2ILA (CIA) | F2ILA (CIA) › Drivers of product design | — | 3.65 |
| 201 | `Concepts/Interim Valuation.md` | — | 1 (1) | 0 / 0 | 11% | F1ILA (CIA) | F1ILA (CIA) › Principles of valuation – advanced topics | — | 3.65 |
| 202 | `Concepts/Internal Ratings-Based Approach.md` | — | 1 (1) | 0 / 0 | 11% | F3BNK (CIA) | F3BNK (CIA) › Risk management in a banking operation | — | 3.65 |
| 203 | `Concepts/Investment Component.md` | — | 1 (1) | 0 / 0 | 11% | F1ILA (CIA) | F1ILA (CIA) › IFRS 17 financial reporting | — | 3.65 |
| 204 | `Concepts/Liquidity Management Policy.md` | — | 1 (1) | 0 / 0 | 11% | F3BNK (CIA) | F3BNK (CIA) › Bank capital management framework | — | 3.65 |
| 205 | `Concepts/Long-Term Incentive Plan.md` | — | 1 (1) | 0 / 0 | 11% | F2RET (CIA) | F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes | — | 3.65 |
| 206 | `Concepts/Macro Pricing.md` | — | 1 (1) | 0 / 0 | 11% | F2ILA (CIA) | F2ILA (CIA) › Design and purpose of various product types, benefits, and features | — | 3.65 |
| 207 | `Concepts/Market-consistent Pricing.md` | — | 1 (1) | 0 / 0 | 11% | F2ILA (CIA) | F2ILA (CIA) › Relationship between the product features, risks, assumptions, and modelling | — | 3.65 |
| 208 | `Concepts/OSFI Liquidity Adequacy Requirements.md` | — | 1 (1) | 0 / 0 | 11% | F3BNK (CIA) | F3BNK (CIA) › Bank capital management framework | — | 3.65 |
| 209 | `Concepts/Payout Annuity.md` | — | 1 (1) | 0 / 0 | 11% | F2ILA (CIA) | F2ILA (CIA) › Relationship between the product features, risks, assumptions, and modelling | — | 3.65 |
| 210 | `Concepts/Pension Plan Reporting.md` | — | 1 (1) | 0 / 0 | 11% | RET-301 (SOA) | RET-301 (SOA) › Regulations: Evaluation and Application | — | 3.65 |
| 211 | `Concepts/Performance Benchmark.md` | — | 2 (1) | 0 / 0 | 5% | F2FIE (CIA) | F2FIE (CIA) › Alternative assets | — | 3.65 |
| 212 | `Concepts/Performance Share Unit.md` | — | 1 (1) | 0 / 0 | 11% | F2RET (CIA) | F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes | — | 3.65 |
| 213 | `Concepts/Plan Member Rights.md` | — | 1 (1) | 0 / 0 | 11% | RET-301 (SOA) | RET-301 (SOA) › Regulations: Evaluation and Application | — | 3.65 |
| 214 | `Concepts/Product Hierarchy.md` | — | 1 (1) | 0 / 0 | 11% | F1PC (CIA) | F1PC (CIA) › Pricing – segmentation | — | 3.65 |
| 215 | `Concepts/Product Risk Profile.md` | — | 1 (1) | 0 / 0 | 11% | F2ILA (CIA) | F2ILA (CIA) › Design and purpose of various product types, benefits, and features | Risk Profile | 3.65 |
| 216 | `Concepts/Provincial Health Plan.md` | — | 1 (1) | 0 / 0 | 11% | GH-201C (SOA) | GH-201C (SOA) › Government Programs | — | 3.65 |
| 217 | `Concepts/Recovery Plan.md` | — | 1 (1) | 0 / 0 | 11% | F3BNK (CIA) | F3BNK (CIA) › Bank capital management framework | — | 3.65 |
| 218 | `Concepts/Remuneration Policy.md` | — | 1 (1) | 0 / 0 | 11% | F3BNK (CIA) | F3BNK (CIA) › Bank capital management framework | — | 3.65 |
| 219 | `Concepts/Severance Pay.md` | — | 1 (1) | 0 / 0 | 11% | F2RET (CIA) | F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes | — | 3.65 |
| 220 | `Concepts/Share Purchase Plan.md` | — | 1 (1) | 0 / 0 | 11% | F2RET (CIA) | F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes | — | 3.65 |
| 221 | `Concepts/Standardized Approach for Credit Risk.md` | — | 1 (1) | 0 / 0 | 11% | F3BNK (CIA) | F3BNK (CIA) › Risk management in a banking operation | — | 3.65 |
| 222 | `Concepts/Stock Appreciation Right.md` | — | 1 (1) | 0 / 0 | 11% | F2RET (CIA) | F2RET (CIA) › Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes | — | 3.65 |
| 223 | `Concepts/Technical Premium.md` | — | 1 (1) | 0 / 0 | 11% | F1PC (CIA) | F1PC (CIA) › Pricing – overall rate level indication | — | 3.65 |
| 224 | `Concepts/Unit-Based Pricing.md` | — | 1 (1) | 0 / 0 | 11% | F2ILA (CIA) | F2ILA (CIA) › Design and purpose of various product types, benefits, and features | — | 3.65 |
| 225 | `Concepts/Active Risk.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Equities | — | 3.52 |
| 226 | `Concepts/Active Share.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Equities | — | 3.52 |
| 227 | `Concepts/Affine Term Structure Model.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | Term Structure | 3.52 |
| 228 | `Concepts/Agency Security.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Fixed-income securities | — | 3.52 |
| 229 | `Concepts/Alpha and Beta Separation.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Equities | — | 3.52 |
| 230 | `Concepts/Asset Segmentation.md` | — | 1 (1) | 0 / 0 | 9% | ILA-101 (SOA) | ILA-101 (SOA) › Introduction to Assets and Risk Management | — | 3.52 |
| 231 | `Concepts/BCBS 239.md` | — | 1 (1) | 0 / 0 | 9% | F3BNK (CIA) | F3BNK (CIA) › The banking regulatory framework | — | 3.52 |
| 232 | `Concepts/Basel Accords.md` | — | 1 (1) | 0 / 0 | 9% | F3BNK (CIA) | F3BNK (CIA) › The banking regulatory framework | — | 3.52 |
| 233 | `Concepts/Basel Committee on Banking Supervision.md` | — | 1 (1) | 0 / 0 | 9% | F3BNK (CIA) | F3BNK (CIA) › The banking regulatory framework | — | 3.52 |
| 234 | `Concepts/Basel I.md` | — | 1 (1) | 0 / 0 | 9% | F3BNK (CIA) | F3BNK (CIA) › The banking regulatory framework | — | 3.52 |
| 235 | `Concepts/Benefit Adequacy.md` | — | 1 (1) | 0 / 0 | 9% | RET-101 (SOA) | RET-101 (SOA) › Participant Risks | — | 3.52 |
| 236 | `Concepts/Black's Model.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 3.52 |
| 237 | `Concepts/Black-Karasinski Model.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 3.52 |
| 238 | `Concepts/Bond Option.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Fixed-income securities | — | 3.52 |
| 239 | `Concepts/Book-Value Surrender.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Introduction to credit and liquidity risk | — | 3.52 |
| 240 | `Concepts/CIR++ Model.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 3.52 |
| 241 | `Concepts/Canadian Bank Act.md` | — | 1 (1) | 0 / 0 | 9% | F3BNK (CIA) | F3BNK (CIA) › The banking regulatory framework | — | 3.52 |
| 242 | `Concepts/Caplet Volatility.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 3.52 |
| 243 | `Concepts/Completeness Fund.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Equities | — | 3.52 |
| 244 | `Concepts/Core-Satellite Approach.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Equities | — | 3.52 |
| 245 | `Concepts/Cox-Ingersoll-Ross Model.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 3.52 |
| 246 | `Concepts/Credit Spread.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Introduction to credit and liquidity risk | — | 3.52 |
| 247 | `Concepts/Deterministic-Shift Extension.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 3.52 |
| 248 | `Concepts/Drug Trend.md` | — | 1 (1) | 0 / 0 | 9% | F2GB (CIA) | F2GB (CIA) › Experience studies and predictive modelling | — | 3.52 |
| 249 | `Concepts/Duration Times Spread.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Fixed-income securities | — | 3.52 |
| 250 | `Concepts/Enhanced Indexing.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Equities | — | 3.52 |
| 251 | `Concepts/Equity Index.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Equities | — | 3.52 |
| 252 | `Concepts/Exposure at Default.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Introduction to credit and liquidity risk | — | 3.52 |
| 253 | `Concepts/Factor Investing.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Equities | — | 3.52 |
| 254 | `Concepts/Foreign Exchange Market.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Introduction to option pricing theory | — | 3.52 |
| 255 | `Concepts/G2++ Model.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 3.52 |
| 256 | `Concepts/Global Financial Crisis.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Introduction to credit and liquidity risk | — | 3.52 |
| 257 | `Concepts/Group Long-Term Disability Termination Study.md` | — | 1 (1) | 0 / 0 | 9% | F2GB (CIA) | F2GB (CIA) › Experience studies and predictive modelling | Long-Term Disability | 3.52 |
| 258 | `Concepts/Heath-Jarrow-Morton Model.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Introduction to option pricing theory | — | 3.52 |
| 259 | `Concepts/Hedge Ratio.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 3.52 |
| 260 | `Concepts/High-Yield Bond.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Introduction to credit and liquidity risk | — | 3.52 |
| 261 | `Concepts/Implied Volatility.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 3.52 |
| 262 | `Concepts/In Course of Settlement Reserve.md` | — | 1 (1) | 0 / 0 | 9% | CP-321 (SOA) | CP-321 (SOA) › Reserving | — | 3.52 |
| 263 | `Concepts/Investment Manager Selection.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Equities | — | 3.52 |
| 264 | `Concepts/Law of One Price.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Introduction to option pricing theory | — | 3.52 |
| 265 | `Concepts/Liability-Termination Provision.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Introduction to credit and liquidity risk | — | 3.52 |
| 266 | `Concepts/Liquidity Risk Management.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Introduction to credit and liquidity risk | Liquidity Risk | 3.52 |
| 267 | `Concepts/Loss Given Default.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Introduction to credit and liquidity risk | — | 3.52 |
| 268 | `Concepts/Municipal Bond.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Fixed-income securities | — | 3.52 |
| 269 | `Concepts/Negative Interest Rate.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 3.52 |
| 270 | `Concepts/Par Yield Curve.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Fixed-income securities | — | 3.52 |
| 271 | `Concepts/Pharmacy Benefit Manager.md` | — | 1 (1) | 0 / 0 | 9% | F2GB (CIA) | F2GB (CIA) › Experience studies and predictive modelling | — | 3.52 |
| 272 | `Concepts/Portable Alpha.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Equities | — | 3.52 |
| 273 | `Concepts/Present Value of Amounts Not Yet Due.md` | — | 1 (1) | 0 / 0 | 9% | CP-321 (SOA) | CP-321 (SOA) › Reserving | — | 3.52 |
| 274 | `Concepts/Purchasing Power Parity.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Introduction to option pricing theory | — | 3.52 |
| 275 | `Concepts/Risk-Neutral Density.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 3.52 |
| 276 | `Concepts/Risk-Neutral Measure.md` | — | 1 (1) | 0 / 0 | 9% | F1FIE (CIA) | F1FIE (CIA) › Introduction to option pricing theory | — | 3.52 |
| 277 | `Concepts/Shifted Lognormal Model.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 3.52 |
| 278 | `Concepts/Two-Factor Hull-White Model.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | Hull-White Model | 3.52 |
| 279 | `Concepts/Variance Gamma Model.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 3.52 |
| 280 | `Concepts/Volatility Surface.md` | — | 1 (1) | 0 / 0 | 9% | F2FIE (CIA) | F2FIE (CIA) › Advanced option pricing | — | 3.52 |
| 281 | `Concepts/Insurance Industry Code of Conduct.md` | — | 1 (1) | 0 / 0 | 8% | 6I (CAS) | 6I (CAS) › A. Regulation of Insurance | — | 3.45 |
| 282 | `Concepts/Insurance Supervision.md` | — | 1 (1) | 0 / 0 | 8% | 6I (CAS) | 6I (CAS) › A. Regulation of Insurance | — | 3.45 |
| 283 | `Concepts/Market Discipline.md` | — | 1 (1) | 0 / 0 | 8% | 6I (CAS) | 6I (CAS) › A. Regulation of Insurance | — | 3.45 |
| 284 | `Concepts/Active Listening.md` | — | 2 (1) | 0 / 0 | — | DMAC (SOA) | DMAC (SOA) › Build Team | — | 3.38 |
| 285 | `Concepts/Actuarial Documentation.md` | — | 2 (1) | 0 / 0 | — | FAP (SOA) | FAP (SOA) › Monitoring Results | — | 3.38 |
| 286 | `Concepts/Actuary's Professional Conduct.md` | — | 1 (1) | 0 / 0 | 7% | 6I (CAS) | 6I (CAS) › E. Professional Responsibilities of the Actuary in Financial Reporting | — | 3.38 |
| 287 | `Concepts/Administrative Services Only.md` | — | 1 (1) | 0 / 0 | 7% | F3GB (CIA) | F3GB (CIA) › Benefit taxation | — | 3.38 |
| 288 | `Concepts/Automobile Insurance Endorsement.md` | — | 2 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Endorsements for use with the owner’s policy, the driver’s policy | — | 3.38 |
| 289 | `Concepts/Automobile Insurance Fraud.md` | — | 2 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Accident benefits; PC-M1 (CIA) › Loss or damage coverages | — | 3.38 |
| 290 | `Concepts/Board of Trustees.md` | — | 1 (1) | 0 / 0 | 7% | F2RET (CIA) | F2RET (CIA) › Pension governance and fiduciary duties | — | 3.38 |
| 291 | `Concepts/Book Capital.md` | — | 1 (1) | 0 / 0 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | — | 3.38 |
| 292 | `Concepts/Burden of Proof.md` | — | 2 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Defenses against negligence in common law; PC-M2 (CIA) › Products liability and its effects | — | 3.38 |
| 293 | `Concepts/Business Cycle.md` | — | 1 (1) | 0 / 0 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | — | 3.38 |
| 294 | `Concepts/Business Letter.md` | — | 2 (1) | 0 / 0 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › A. Introduction and actuarial communications | — | 3.38 |
| 295 | `Concepts/Business Report.md` | — | 2 (1) | 0 / 0 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › A. Introduction and actuarial communications | — | 3.38 |
| 296 | `Concepts/C3 Phase II.md` | — | 1 (1) | 0 / 0 | 7% | F2FIE (CIA) | F2FIE (CIA) › Financial reporting | — | 3.38 |
| 297 | `Concepts/Canada Health Act.md` | — | 1 (1) | 0 / 0 | 7% | F1GB (CIA) | F1GB (CIA) › Public and other benefit programs | — | 3.38 |
| 298 | `Concepts/Canadian Retirement System.md` | — | 2 (1) | 0 / 0 | — | RET-M1 (CIA) | RET-M1 (CIA) › The Canadian retirement environment and professionalism | — | 3.38 |
| 299 | `Concepts/Central Bank Funding.md` | — | 1 (1) | 0 / 0 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | Central Bank | 3.38 |
| 300 | `Concepts/Community Bank.md` | — | 1 (1) | 0 / 0 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | — | 3.38 |
| 301 | `Concepts/Conceptual Framework for Financial Reporting.md` | — | 1 (1) | 0 / 0 | 7% | F2FIE (CIA) | F2FIE (CIA) › Financial reporting | — | 3.38 |
| 302 | `Concepts/Conflict Management.md` | — | 2 (1) | 0 / 0 | — | DMAC (SOA) | DMAC (SOA) › Investigate Options | — | 3.38 |
| 303 | `Concepts/Contingent Payment.md` | — | 2 (1) | 0 / 0 | — | ACIA-M2 (CIA) | ACIA-M2 (CIA) › D. Traditional actuarial solutions | — | 3.38 |
| 304 | `Concepts/Contribution Between Insurers.md` | — | 2 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Claims; PC-M1 (CIA) › Insurance as a contract: The insurance policy | — | 3.38 |
| 305 | `Concepts/Corporate Banking.md` | — | 1 (1) | 0 / 0 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | — | 3.38 |
| 306 | `Concepts/Corporate Income Tax.md` | — | 2 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | Income Tax | 3.38 |
| 307 | `Concepts/Cross-Experience Rating.md` | — | 1 (1) | 0 / 0 | 7% | F3GB (CIA) | F3GB (CIA) › Benefit taxation | — | 3.38 |
| 308 | `Concepts/Current Procedural Terminology.md` | — | 1 (1) | 0 / 0 | 7% | GH-301 (SOA) | GH-301 (SOA) › Medical Data | — | 3.38 |
| 309 | `Concepts/Deferred Swap.md` | — | 2 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | — | 3.38 |
| 310 | `Concepts/Development Bank.md` | — | 1 (1) | 0 / 0 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | — | 3.38 |
| 311 | `Concepts/Diagnosis-Related Group.md` | — | 1 (1) | 0 / 0 | 7% | GH-301 (SOA) | GH-301 (SOA) › Medical Data | — | 3.38 |
| 312 | `Concepts/Diffusion Process.md` | — | 1 (1) | 0 / 0 | 7% | F1FIE (CIA) | F1FIE (CIA) › Mathematics, statistics and stochastic calculus | — | 3.38 |
| 313 | `Concepts/Dollar-Weighted Rate of Return.md` | — | 2 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | — | 3.38 |
| 314 | `Concepts/Employee Life and Health Trust.md` | — | 1 (1) | 0 / 0 | 7% | F3GB (CIA) | F3GB (CIA) › Benefit taxation | — | 3.38 |
| 315 | `Concepts/Employment Standards Legislation.md` | — | 1 (1) | 0 / 0 | 7% | F2RET (CIA) | F2RET (CIA) › Pension governance and fiduciary duties | — | 3.38 |
| 316 | `Concepts/Executive Summary.md` | — | 2 (1) | 0 / 0 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › A. Introduction and actuarial communications | — | 3.38 |
| 317 | `Concepts/Extra-Contractual Liability.md` | — | 2 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Québec: Defenses against extra-contractual liability; PC-M2 (CIA) › Québec: Extra-contractual liability | — | 3.38 |
| 318 | `Concepts/Feynman-Kac Theorem.md` | — | 1 (1) | 0 / 0 | 7% | F1FIE (CIA) | F1FIE (CIA) › Mathematics, statistics and stochastic calculus | — | 3.38 |
| 319 | `Concepts/Group Creditor Insurance.md` | — | 1 (1) | 0 / 0 | 7% | F1GB (CIA) | F1GB (CIA) › Insurance company law and regulation | — | 3.38 |
| 320 | `Concepts/Health Care Policy.md` | — | 1 (1) | 0 / 0 | 7% | F1GB (CIA) | F1GB (CIA) › Public and other benefit programs | — | 3.38 |
| 321 | `Concepts/Highway Traffic Act.md` | — | 2 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Automobile insurance consumer protection; PC-M1 (CIA) › Regulatory framework | — | 3.38 |
| 322 | `Concepts/Insolvency Legislation.md` | — | 1 (1) | 0 / 0 | 7% | F2RET (CIA) | F2RET (CIA) › Pension governance and fiduciary duties | — | 3.38 |
| 323 | `Concepts/Interest Rate Guarantee.md` | — | 1 (1) | 0 / 0 | 7% | F3GB (CIA) | F3GB (CIA) › Asset and liability management | — | 3.38 |
| 324 | `Concepts/International Standards of Actuarial Practice.md` | — | 1 (1) | 0 / 0 | 7% | 6I (CAS) | 6I (CAS) › E. Professional Responsibilities of the Actuary in Financial Reporting | — | 3.38 |
| 325 | `Concepts/Market-Consistent Embedded Value.md` | — | 1 (1) | 0 / 0 | 7% | F3FIE (CIA) | F3FIE (CIA) › Economic capital and ORSA | — | 3.38 |
| 326 | `Concepts/Mathematical Finance.md` | — | 1 (1) | 0 / 0 | 7% | F1FIE (CIA) | F1FIE (CIA) › Mathematics, statistics and stochastic calculus | — | 3.38 |
| 327 | `Concepts/Maturity Transformation.md` | — | 1 (1) | 0 / 0 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | — | 3.38 |
| 328 | `Concepts/Mean-Variance Optimization.md` | — | 1 (1) | 0 / 0 | 7% | F2FIE (CIA) | F2FIE (CIA) › Asset allocation | — | 3.38 |
| 329 | `Concepts/Model Monitoring.md` | — | 2 (1) | 0 / 0 | — | ACIA-M2 (CIA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications | — | 3.38 |
| 330 | `Concepts/National Pharmacare.md` | — | 1 (1) | 0 / 0 | 7% | F1GB (CIA) | F1GB (CIA) › Public and other benefit programs | — | 3.38 |
| 331 | `Concepts/Net Interest Income.md` | — | 1 (1) | 0 / 0 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | — | 3.38 |
| 332 | `Concepts/Non-Interest Income.md` | — | 1 (1) | 0 / 0 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | — | 3.38 |
| 333 | `Concepts/Non-Technical Writing.md` | — | 2 (1) | 0 / 0 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › A. Introduction and actuarial communications | Technical Writing | 3.38 |
| 334 | `Concepts/Notional Amount.md` | — | 2 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | — | 3.38 |
| 335 | `Concepts/Pension Advisory Authority.md` | — | 1 (1) | 0 / 0 | 7% | F2RET (CIA) | F2RET (CIA) › Pension governance and fiduciary duties | — | 3.38 |
| 336 | `Concepts/Pension Committee.md` | — | 1 (1) | 0 / 0 | 7% | F2RET (CIA) | F2RET (CIA) › Pension governance and fiduciary duties | — | 3.38 |
| 337 | `Concepts/Personal Saving.md` | — | 2 (1) | 0 / 0 | — | RET-M1 (CIA) | RET-M1 (CIA) › The Canadian retirement environment and professionalism | — | 3.38 |
| 338 | `Concepts/Premium Sales Tax.md` | — | 1 (1) | 0 / 0 | 7% | F3GB (CIA) | F3GB (CIA) › Benefit taxation | — | 3.38 |
| 339 | `Concepts/Provincial Automobile Plan.md` | — | 1 (1) | 0 / 0 | 7% | F1GB (CIA) | F1GB (CIA) › Public and other benefit programs | — | 3.38 |
| 340 | `Concepts/Provincial Drug Plan.md` | — | 1 (1) | 0 / 0 | 7% | F1GB (CIA) | F1GB (CIA) › Public and other benefit programs | — | 3.38 |
| 341 | `Concepts/Québec General Condition.md` | — | 2 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Insurance documents and processes; PC-M1 (CIA) › Regulatory framework | — | 3.38 |
| 342 | `Concepts/Québec Parental Insurance Plan.md` | — | 1 (1) | 0 / 0 | 7% | F1GB (CIA) | F1GB (CIA) › Public and other benefit programs | — | 3.38 |
| 343 | `Concepts/Retail Banking.md` | — | 1 (1) | 0 / 0 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | — | 3.38 |
| 344 | `Concepts/Study Design.md` | — | 1 (1) | 0 / 0 | 7% | GH-301 (SOA) | GH-301 (SOA) › Medical Data | — | 3.38 |
| 345 | `Concepts/Swap Rate.md` | — | 2 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | — | 3.38 |
| 346 | `Concepts/Swap Tenor.md` | — | 2 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | — | 3.38 |
| 347 | `Concepts/System Dynamics.md` | — | 2 (1) | 0 / 0 | — | FIE-M2 (CIA) | FIE-M2 (CIA) › Strategic decision-making | — | 3.38 |
| 348 | `Concepts/Taxation of Group Benefits.md` | — | 1 (1) | 0 / 0 | 7% | F3GB (CIA) | F3GB (CIA) › Benefit taxation | Group Benefit | 3.38 |
| 349 | `Concepts/Team Building.md` | — | 2 (1) | 0 / 0 | — | DMAC (SOA) | DMAC (SOA) › Build Team; DMAC (SOA) › Implement Decision | — | 3.38 |
| 350 | `Concepts/Three Lines of Defense.md` | — | 1 (1) | 0 / 0 | 7% | 6I (CAS) | 6I (CAS) › E. Professional Responsibilities of the Actuary in Financial Reporting | — | 3.38 |
| 351 | `Concepts/Time-Weighted Rate of Return.md` | — | 2 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | — | 3.38 |
| 352 | `Concepts/Trust Law.md` | — | 1 (1) | 0 / 0 | 7% | F2RET (CIA) | F2RET (CIA) › Pension governance and fiduciary duties | — | 3.38 |
| 353 | `Concepts/U.S. Retirement System.md` | — | 2 (1) | 0 / 0 | — | RET-M1 (CIA) | RET-M1 (CIA) › The U.S. retirement environment and professionalism | — | 3.38 |
| 354 | `Concepts/Uniform Health Insurance Act.md` | — | 1 (1) | 0 / 0 | 7% | F1GB (CIA) | F1GB (CIA) › Insurance company law and regulation | — | 3.38 |
| 355 | `Concepts/Uniform Life Insurance Act.md` | — | 1 (1) | 0 / 0 | 7% | F1GB (CIA) | F1GB (CIA) › Insurance company law and regulation | — | 3.38 |
| 356 | `Concepts/Universal Bank.md` | — | 1 (1) | 0 / 0 | 7% | F3BNK (CIA) | F3BNK (CIA) › Operations of a banking institution | — | 3.38 |
| 357 | `Concepts/Vision Benefit.md` | — | 1 (1) | 0 / 0 | 7% | GH-101 (SOA) | GH-101 (SOA) › Plan and Product Provisions | — | 3.38 |
| 358 | `Concepts/Securities and Exchange Commission.md` | — | 1 (1) | 0 / 0 | 6% | GI-302 (SOA) | GI-302 (SOA) › U.S. General Insurance Regulation | — | 3.32 |
| 359 | `Concepts/Agency Risk.md` | — | 1 (1) | 0 / 0 | 5% | F3ILA (CIA) | F3ILA (CIA) › Risk categories and risk identification | — | 3.25 |
| 360 | `Concepts/Business Ethics.md` | — | 1 (1) | 0 / 0 | 5% | F2FIE (CIA) | F2FIE (CIA) › Investment policy and governance | — | 3.25 |
| 361 | `Concepts/Canadian Annual Statement.md` | — | 1 (1) | 0 / 0 | 5% | F3GB (CIA) | F3GB (CIA) › Insurance company financial reporting | — | 3.25 |
| 362 | `Concepts/Capitalized Value.md` | — | 1 (1) | 0 / 0 | 5% | F1RET (CIA) | F1RET (CIA) › Professionalism and standards of practice relative to plan funding | — | 3.25 |
| 363 | `Concepts/Contingent Convertible.md` | — | 1 (1) | 0 / 0 | 5% | F2FIE (CIA) | F2FIE (CIA) › Alternative assets | — | 3.25 |
| 364 | `Concepts/Covered Call.md` | — | 1 (1) | 0 / 0 | 5% | INV-201 (SOA) | INV-201 (SOA) › Key Types of Derivatives | — | 3.25 |
| 365 | `Concepts/Currency Derivative.md` | — | 1 (1) | 0 / 0 | 5% | INV-201 (SOA) | INV-201 (SOA) › Key Types of Derivatives | — | 3.25 |
| 366 | `Concepts/Deep Learning.md` | — | 1 (1) | 0 / 0 | 5% | F2FIE (CIA) | F2FIE (CIA) › Machine learning, neural networks, application of blockchain on insurance | — | 3.25 |
| 367 | `Concepts/Due Diligence.md` | — | 1 (1) | 0 / 0 | 5% | F2FIE (CIA) | F2FIE (CIA) › Alternative assets | — | 3.25 |
| 368 | `Concepts/ESG Risk.md` | — | 1 (1) | 0 / 0 | 5% | F3FIE (CIA) | F3FIE (CIA) › Risk categories and risk identification | — | 3.25 |
| 369 | `Concepts/Earnings Management.md` | — | 1 (1) | 0 / 0 | 5% | F3GB (CIA) | F3GB (CIA) › Financial and capital management | — | 3.25 |
| 370 | `Concepts/Exchange-Traded Derivative.md` | — | 1 (1) | 0 / 0 | 5% | INV-201 (SOA) | INV-201 (SOA) › Key Types of Derivatives | — | 3.25 |
| 371 | `Concepts/Fair Value Accounting.md` | — | 1 (1) | 0 / 0 | 5% | F3GB (CIA) | F3GB (CIA) › Insurance company financial reporting | Fair Value | 3.25 |
| 372 | `Concepts/Feature Scaling.md` | — | 1 (1) | 0 / 0 | 5% | F2FIE (CIA) | F2FIE (CIA) › Machine learning, neural networks, application of blockchain on insurance | — | 3.25 |
| 373 | `Concepts/Green Asset.md` | — | 1 (1) | 0 / 0 | 5% | F2FIE (CIA) | F2FIE (CIA) › Alternative assets | — | 3.25 |
| 374 | `Concepts/Health Maintenance Organization.md` | — | 1 (1) | 0 / 0 | 5% | F1GB (CIA) | F1GB (CIA) › The U.S. healthcare model | — | 3.25 |
| 375 | `Concepts/Incremental Cost.md` | — | 1 (1) | 0 / 0 | 5% | F1RET (CIA) | F1RET (CIA) › Professionalism and standards of practice relative to plan funding | — | 3.25 |
| 376 | `Concepts/Infrastructure Investment.md` | — | 1 (1) | 0 / 0 | 5% | F2FIE (CIA) | F2FIE (CIA) › Alternative assets | — | 3.25 |
| 377 | `Concepts/Investment Belief.md` | — | 1 (1) | 0 / 0 | 5% | F2FIE (CIA) | F2FIE (CIA) › Investment policy and governance | — | 3.25 |
| 378 | `Concepts/Longevity Bond.md` | — | 1 (1) | 0 / 0 | 5% | F2FIE (CIA) | F2FIE (CIA) › Alternative assets | — | 3.25 |
| 379 | `Concepts/Organizational Culture.md` | — | 1 (1) | 0 / 0 | 5% | F2FIE (CIA) | F2FIE (CIA) › Investment policy and governance | — | 3.25 |
| 380 | `Concepts/Over-the-Counter Derivative.md` | — | 1 (1) | 0 / 0 | 5% | INV-201 (SOA) | INV-201 (SOA) › Key Types of Derivatives | — | 3.25 |
| 381 | `Concepts/Preferred Provider Organization.md` | — | 1 (1) | 0 / 0 | 5% | F1GB (CIA) | F1GB (CIA) › The U.S. healthcare model | — | 3.25 |
| 382 | `Concepts/Reinforcement Learning.md` | — | 1 (1) | 0 / 0 | 5% | F2FIE (CIA) | F2FIE (CIA) › Machine learning, neural networks, application of blockchain on insurance | — | 3.25 |
| 383 | `Concepts/Sovereign Credit Risk.md` | — | 1 (1) | 0 / 0 | 5% | F3FIE (CIA) | F3FIE (CIA) › Risk categories and risk identification | — | 3.25 |
| 384 | `Concepts/Spread Risk.md` | — | 1 (1) | 0 / 0 | 5% | F3FIE (CIA) | F3FIE (CIA) › Risk categories and risk identification | — | 3.25 |
| 385 | `Concepts/Straddle.md` | — | 1 (1) | 0 / 0 | 5% | INV-201 (SOA) | INV-201 (SOA) › Key Types of Derivatives | — | 3.25 |
| 386 | `Concepts/Strategic Asset Allocation.md` | — | 1 (1) | 0 / 0 | 5% | F2FIE (CIA) | F2FIE (CIA) › Investment policy and governance | — | 3.25 |
| 387 | `Concepts/Tactical Asset Allocation.md` | — | 1 (1) | 0 / 0 | 5% | F2FIE (CIA) | F2FIE (CIA) › Investment policy and governance | — | 3.25 |
| 388 | `Concepts/Variance Swap.md` | — | 1 (1) | 0 / 0 | 5% | F1FIE (CIA) | F1FIE (CIA) › Derivatives and hedging | — | 3.25 |
| 389 | `Concepts/Volatility Forecasting.md` | — | 1 (1) | 0 / 0 | 5% | F1FIE (CIA) | F1FIE (CIA) › Derivatives and hedging | — | 3.25 |
| 390 | `Concepts/Volatility Swap.md` | — | 1 (1) | 0 / 0 | 5% | F1FIE (CIA) | F1FIE (CIA) › Derivatives and hedging | — | 3.25 |
| 391 | `Concepts/Commercial Insurance Premium.md` | — | 1 (1) | 0 / 0 | 3% | GI-302 (SOA) | GI-302 (SOA) › U.S. General Insurance Products and Coverages | — | 3.18 |
| 392 | `Concepts/Surety Bond.md` | — | 1 (1) | 0 / 0 | 3% | GI-302 (SOA) | GI-302 (SOA) › U.S. General Insurance Products and Coverages | — | 3.18 |
| 393 | `Concepts/Workers Compensation and Employers Liability Insurance Policy.md` | — | 1 (1) | 0 / 0 | 3% | GI-302 (SOA) | GI-302 (SOA) › U.S. General Insurance Products and Coverages | — | 3.18 |
| 394 | `Concepts/Association of Workers' Compensation Boards of Canada.md` | — | 1 (1) | 0 / 0 | 2% | F1GB (CIA) | F1GB (CIA) › Workers’ compensation | — | 3.11 |
| 395 | `Concepts/Cash Flow Testing.md` | — | 1 (1) | 0 / 0 | 2% | CP-321 (SOA) | CP-321 (SOA) › Asset Adequacy | — | 3.11 |
| 396 | `Concepts/Close Ratio.md` | — | 1 (1) | 0 / 0 | 2% | F1PC (CIA) | F1PC (CIA) › Portfolio analytics | — | 3.11 |
| 397 | `Concepts/Disability Management.md` | — | 1 (1) | 0 / 0 | 2% | F1GB (CIA) | F1GB (CIA) › Workers’ compensation | — | 3.11 |
| 398 | `Concepts/Portfolio Analytics.md` | — | 1 (1) | 0 / 0 | 2% | F1PC (CIA) | F1PC (CIA) › Portfolio analytics | — | 3.11 |
| 399 | `Concepts/Accounting Regulation.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 2.98 |
| 400 | `Concepts/Accreting Swap.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | — | 2.98 |
| 401 | `Concepts/Adverse Experience.md` | — | 1 (1) | 0 / 0 | — | FAP (SOA) | FAP (SOA) › Monitoring Results | — | 2.98 |
| 402 | `Concepts/Agency Cost.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 2.98 |
| 403 | `Concepts/Algorithmic Decision-Making.md` | — | 1 (1) | 0 / 0 | — | ACIA-M2 (CIA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications | — | 2.98 |
| 404 | `Concepts/Alternative Reference Rate.md` | — | 1 (1) | 0 / 0 | — | FIE-M2 (CIA) | FIE-M2 (CIA) › Considerations in Canadian practice | — | 2.98 |
| 405 | `Concepts/Amortizing Swap.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | — | 2.98 |
| 406 | `Concepts/Antithetic Variate.md` | — | 1 (1) | 0 / 0 | — | FIE-M1 (CIA) | FIE-M1 (CIA) › Actuarial models | — | 2.98 |
| 407 | `Concepts/Asset Forecasting.md` | — | 1 (1) | 0 / 0 | — | RET-M2 (CIA) | RET-M2 (CIA) › Pension plan projections | — | 2.98 |
| 408 | `Concepts/Assumption Governance.md` | — | 1 (1) | 0 / 0 | — | ILA-M1 (CIA) | ILA-M1 (CIA) › Actuarial models | — | 2.98 |
| 409 | `Concepts/Autonomous Vehicle.md` | — | 1 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Emerging trends in liability insurance | — | 2.98 |
| 410 | `Concepts/Banking Industry.md` | — | 1 (1) | 0 / 0 | — | F3BNK (CIA) | F3BNK (CIA) › Principal terms | — | 2.98 |
| 411 | `Concepts/Basis of Claim Payment.md` | — | 1 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Anatomy of a property policy: The homeowners form | — | 2.98 |
| 412 | `Concepts/Bid-Ask Spread.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 2.98 |
| 413 | `Concepts/Blockchain Technology.md` | — | 1 (1) | 0 / 0 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › B. The actuarial environment | — | 2.98 |
| 414 | `Concepts/Break-Even Analysis.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 2.98 |
| 415 | `Concepts/Business Case.md` | — | 1 (1) | 0 / 0 | — | FAC (SOA) | FAC (SOA) › Synchronous Meeting | — | 2.98 |
| 416 | `Concepts/Business Email.md` | — | 1 (1) | 0 / 0 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › A. Introduction and actuarial communications | — | 2.98 |
| 417 | `Concepts/Business Entity.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 2.98 |
| 418 | `Concepts/Business Sustainability.md` | — | 1 (1) | 0 / 0 | — | FIE-M2 (CIA) | FIE-M2 (CIA) › Strategic decision-making | — | 2.98 |
| 419 | `Concepts/CGL Exclusions.md` | — | 1 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Standard commercial general liability policy | — | 2.98 |
| 420 | `Concepts/Canadian Drug Insurance Pooling Corporation.md` | — | 1 (1) | 0 / 0 | — | GB-M2 (CIA) | GB-M2 (CIA) › Risk management and reinsurance | — | 2.98 |
| 421 | `Concepts/Canadian Financial Institution.md` | — | 1 (1) | 0 / 0 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › B. The actuarial environment | — | 2.98 |
| 422 | `Concepts/Canadian Independent Adjusters' Association.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Industry organizations: The customer | — | 2.98 |
| 423 | `Concepts/Canadian Insurance Claims Managers Association.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Industry organizations: The customer | — | 2.98 |
| 424 | `Concepts/Caregiver Benefit.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Accident benefits | — | 2.98 |
| 425 | `Concepts/Catastrophic Mortality.md` | — | 1 (1) | 0 / 0 | — | ILA-M1 (CIA) | ILA-M1 (CIA) › Actuarial models | — | 2.98 |
| 426 | `Concepts/Causal Loop Diagram.md` | — | 1 (1) | 0 / 0 | — | FIE-M2 (CIA) | FIE-M2 (CIA) › Strategic decision-making | — | 2.98 |
| 427 | `Concepts/Communication Strategy.md` | — | 1 (1) | 0 / 0 | — | DMAC (SOA) | DMAC (SOA) › Implement Decision | — | 2.98 |
| 428 | `Concepts/Concise Writing.md` | — | 1 (1) | 0 / 0 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › A. Introduction and actuarial communications | — | 2.98 |
| 429 | `Concepts/Condominium Insurance.md` | — | 1 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Other property coverages | — | 2.98 |
| 430 | `Concepts/Consensus Decision-Making.md` | — | 1 (1) | 0 / 0 | — | DMAC (SOA) | DMAC (SOA) › Make Decision | — | 2.98 |
| 431 | `Concepts/Consolidated Financial Statements.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 2.98 |
| 432 | `Concepts/Contract Law.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Insurance as a contract: The insurance policy | — | 2.98 |
| 433 | `Concepts/Contractual Provision.md` | — | 1 (1) | 0 / 0 | — | ILA-M1 (CIA) | ILA-M1 (CIA) › Life insurance product development process | — | 2.98 |
| 434 | `Concepts/Control Variate.md` | — | 1 (1) | 0 / 0 | — | FIE-M1 (CIA) | FIE-M1 (CIA) › Actuarial models | — | 2.98 |
| 435 | `Concepts/Correlation and Causation.md` | — | 1 (1) | 0 / 0 | — | ACIA-M2 (CIA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications | — | 2.98 |
| 436 | `Concepts/Cox Proportional Hazards Model.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics | — | 2.98 |
| 437 | `Concepts/Data Analysis Method.md` | — | 1 (1) | 0 / 0 | — | FAP (SOA) | FAP (SOA) › Monitoring Results | — | 2.98 |
| 438 | `Concepts/Data Bias.md` | — | 1 (1) | 0 / 0 | — | ACIA-M2 (CIA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications | — | 2.98 |
| 439 | `Concepts/Data Cleaning.md` | — | 1 (1) | 0 / 0 | — | ACIA-M2 (CIA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications | — | 2.98 |
| 440 | `Concepts/Data Governance.md` | — | 1 (1) | 0 / 0 | — | ACIA-M2 (CIA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications | — | 2.98 |
| 441 | `Concepts/Data Reconciliation.md` | — | 1 (1) | 0 / 0 | — | ASF (SOA) | ASF (SOA) › Actuarial Solutions | — | 2.98 |
| 442 | `Concepts/Death and Funeral Benefits.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Accident benefits | — | 2.98 |
| 443 | `Concepts/Declarations Page.md` | — | 1 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Declarations page, other employer’s liability coverages | — | 2.98 |
| 444 | `Concepts/Default Risk Premium.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | Risk Premium | 2.98 |
| 445 | `Concepts/Descriptive Statistics.md` | — | 1 (1) | 0 / 0 | — | ACIA-M2 (CIA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications | — | 2.98 |
| 446 | `Concepts/Detached Private Structures Coverage.md` | — | 1 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Anatomy of a property policy: The homeowners form | — | 2.98 |
| 447 | `Concepts/Deterministic Model.md` | — | 1 (1) | 0 / 0 | — | ACIA-M2 (CIA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications | — | 2.98 |
| 448 | `Concepts/Distributed Consensus.md` | — | 1 (1) | 0 / 0 | — | FIE-M2 (CIA) | FIE-M2 (CIA) › Considerations in Canadian practice | — | 2.98 |
| 449 | `Concepts/Driver's Auto Policy.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Endorsements for use with the owner’s policy, the driver’s policy | — | 2.98 |
| 450 | `Concepts/Dwelling Coverage.md` | — | 1 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Anatomy of a property policy: The homeowners form | — | 2.98 |
| 451 | `Concepts/Dynamic Rebalancing.md` | — | 1 (1) | 0 / 0 | — | RET-M2 (CIA) | RET-M2 (CIA) › Pension plan projections | — | 2.98 |
| 452 | `Concepts/ERM Regulation.md` | — | 1 (1) | 0 / 0 | — | FIE-M1 (CIA) | FIE-M1 (CIA) › Introduction to enterprise risk management (ERM) | — | 2.98 |
| 453 | `Concepts/ESG Investing.md` | — | 1 (1) | 0 / 0 | — | FIE-M2 (CIA) | FIE-M2 (CIA) › Considerations in Canadian practice | — | 2.98 |
| 454 | `Concepts/Economic Growth.md` | — | 1 (1) | 0 / 0 | — | VEE-ECON (SOA) | VEE-ECON (SOA) › Macroeconomics | — | 2.98 |
| 455 | `Concepts/Emotional Trigger.md` | — | 1 (1) | 0 / 0 | — | PAF (SOA) | PAF (SOA) › Building Your Emotional Intelligence Skills | — | 2.98 |
| 456 | `Concepts/Experience Monitoring.md` | — | 1 (1) | 0 / 0 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › C. Actuarial work | — | 2.98 |
| 457 | `Concepts/Factor Analysis.md` | — | 1 (1) | 0 / 0 | — | FIE-M1 (CIA) | FIE-M1 (CIA) › Quantitative techniques | — | 2.98 |
| 458 | `Concepts/Family Protection Endorsement.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Uninsured automobile coverage | — | 2.98 |
| 459 | `Concepts/Final Salary Plan.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics | — | 2.98 |
| 460 | `Concepts/Financial Product.md` | — | 1 (1) | 0 / 0 | — | F1FIE (CIA) | F1FIE (CIA) › Principal terms | — | 2.98 |
| 461 | `Concepts/Fortuitous Event.md` | — | 1 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Perils and hazards | — | 2.98 |
| 462 | `Concepts/Gamma Hedging.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 2.98 |
| 463 | `Concepts/Government Plan Cost Shifting.md` | — | 1 (1) | 0 / 0 | — | GB-M2 (CIA) | GB-M2 (CIA) › Risk management and mitigation | — | 2.98 |
| 464 | `Concepts/Group Insurance Underwriting.md` | — | 1 (1) | 0 / 0 | — | GB-M2 (CIA) | GB-M2 (CIA) › Risk management and reinsurance | Group Insurance | 2.98 |
| 465 | `Concepts/Group Supervision.md` | — | 1 (1) | 0 / 0 | — | FAP (SOA) | FAP (SOA) › Selection of Initial Assumptions | — | 2.98 |
| 466 | `Concepts/Health Insurance Pricing.md` | — | 1 (1) | 0 / 0 | — | F2GB (CIA) | F2GB (CIA) › Principal terms | — | 2.98 |
| 467 | `Concepts/IBC Habitational Forms.md` | — | 1 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Perils and hazards | — | 2.98 |
| 468 | `Concepts/IFRS 17 Financial Statements.md` | — | 1 (1) | 0 / 0 | — | FIE-M2 (CIA) | FIE-M2 (CIA) › Canadian financial reporting | — | 2.98 |
| 469 | `Concepts/IFRS 17 Measurement Model.md` | — | 1 (1) | 0 / 0 | — | ILA-M2 (CIA) | ILA-M2 (CIA) › Canadian financial reporting | — | 2.98 |
| 470 | `Concepts/Impaired Driving.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Loss or damage coverages | — | 2.98 |
| 471 | `Concepts/Importance Sampling.md` | — | 1 (1) | 0 / 0 | — | FIE-M1 (CIA) | FIE-M1 (CIA) › Actuarial models | — | 2.98 |
| 472 | `Concepts/Income Replacement Benefit.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Accident benefits | — | 2.98 |
| 473 | `Concepts/Indirect Loss.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Claims | — | 2.98 |
| 474 | `Concepts/Institute for Catastrophic Loss Reduction.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Industry organizations: The customer | — | 2.98 |
| 475 | `Concepts/Insurance Brokers Association of Canada.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Industry organizations: The customer | — | 2.98 |
| 476 | `Concepts/Insurance Discipline.md` | — | 1 (1) | 0 / 0 | — | 6T (CAS) | 6T (CAS) › AICT Exam 6GB3 — Insurance Regulations and Discipline | — | 2.98 |
| 477 | `Concepts/Insurance Institute of Canada.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Industry organizations: The customer | — | 2.98 |
| 478 | `Concepts/Interpersonal Skills.md` | — | 1 (1) | 0 / 0 | — | DMAC (SOA) | DMAC (SOA) › Build Team | — | 2.98 |
| 479 | `Concepts/Kaplan-Meier Estimator.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics | — | 2.98 |
| 480 | `Concepts/Key Performance Indicator.md` | — | 1 (1) | 0 / 0 | — | ILA-M1 (CIA) | ILA-M1 (CIA) › Life insurance product development process | — | 2.98 |
| 481 | `Concepts/LIBOR Transition.md` | — | 1 (1) | 0 / 0 | — | FIE-M2 (CIA) | FIE-M2 (CIA) › Considerations in Canadian practice | — | 2.98 |
| 482 | `Concepts/Legal Duty.md` | — | 1 (1) | 0 / 0 | — | FAC (SOA) | FAC (SOA) › E-Learning Module | — | 2.98 |
| 483 | `Concepts/Liability Forecasting.md` | — | 1 (1) | 0 / 0 | — | RET-M2 (CIA) | RET-M2 (CIA) › Pension plan projections | — | 2.98 |
| 484 | `Concepts/Liquidity Stress Testing.md` | — | 1 (1) | 0 / 0 | — | FIE-M1 (CIA) | FIE-M1 (CIA) › Actuarial models | — | 2.98 |
| 485 | `Concepts/Lloyd's of London.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Insurance companies | — | 2.98 |
| 486 | `Concepts/Long-Run Investment.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 2.98 |
| 487 | `Concepts/MCMC Diagnostics.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A5. Predictive analytics | — | 2.98 |
| 488 | `Concepts/Market Segmentation Theory.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | — | 2.98 |
| 489 | `Concepts/Maturity Risk Premium.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | Risk Premium | 2.98 |
| 490 | `Concepts/Mean-Variance Portfolio Theory.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 2.98 |
| 491 | `Concepts/Medical and Rehabilitation Benefits.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Accident benefits | — | 2.98 |
| 492 | `Concepts/Model Risk Management.md` | — | 1 (1) | 0 / 0 | — | ILA-M1 (CIA) | ILA-M1 (CIA) › Actuarial models | — | 2.98 |
| 493 | `Concepts/Modigliani-Miller Theorem.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 2.98 |
| 494 | `Concepts/Mortality Improvement.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics | — | 2.98 |
| 495 | `Concepts/Motor Vehicle Act.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Automobile insurance consumer protection | — | 2.98 |
| 496 | `Concepts/Motor Vehicle Liability Insurance Card.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Introduction to automobile insurance | — | 2.98 |
| 497 | `Concepts/Multivariate Time Series.md` | — | 1 (1) | 0 / 0 | — | FIE-M1 (CIA) | FIE-M1 (CIA) › Quantitative techniques | — | 2.98 |
| 498 | `Concepts/Municipal Liability.md` | — | 1 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › General legal principles | — | 2.98 |
| 499 | `Concepts/Neighbour Principle.md` | — | 1 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Negligence: The ABC rule (common Law) | — | 2.98 |
| 500 | `Concepts/Nelson-Aalen Estimator.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics | — | 2.98 |
| 501 | `Concepts/Non-Earner Benefit.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Accident benefits | — | 2.98 |
| 502 | `Concepts/Non-Hedgeable Risk.md` | — | 1 (1) | 0 / 0 | — | FIE-M1 (CIA) | FIE-M1 (CIA) › Topics in corporate finance | — | 2.98 |
| 503 | `Concepts/Non-Standard Peril.md` | — | 1 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Perils and hazards | Peril | 2.98 |
| 504 | `Concepts/Non-evidence Maximum.md` | — | 1 (1) | 0 / 0 | — | GB-M2 (CIA) | GB-M2 (CIA) › Risk management and reinsurance | — | 2.98 |
| 505 | `Concepts/Nonverbal Communication.md` | — | 1 (1) | 0 / 0 | — | DMAC (SOA) | DMAC (SOA) › Investigate Options | — | 2.98 |
| 506 | `Concepts/Open and Closed Coding.md` | — | 1 (1) | 0 / 0 | — | ILA-M1 (CIA) | ILA-M1 (CIA) › Actuarial models | — | 2.98 |
| 507 | `Concepts/Option Elasticity.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 2.98 |
| 508 | `Concepts/Optional Accident Benefit.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Accident benefits | — | 2.98 |
| 509 | `Concepts/Oral Communication.md` | — | 1 (1) | 0 / 0 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › A. Introduction and actuarial communications | — | 2.98 |
| 510 | `Concepts/Organizational Decision-Making Process.md` | — | 1 (1) | 0 / 0 | — | ILA-M2 (CIA) | ILA-M2 (CIA) › Communication and organizational behaviour | — | 2.98 |
| 511 | `Concepts/Pecking Order Theory.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 2.98 |
| 512 | `Concepts/Pension Plan Projection.md` | — | 1 (1) | 0 / 0 | — | RET-M2 (CIA) | RET-M2 (CIA) › Pension plan projections | — | 2.98 |
| 513 | `Concepts/Perfect Competition.md` | — | 1 (1) | 0 / 0 | — | VEE-ECON (SOA) | VEE-ECON (SOA) › Microeconomics | — | 2.98 |
| 514 | `Concepts/Personal Lines Property Policy.md` | — | 1 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Anatomy of a property policy: Overview | — | 2.98 |
| 515 | `Concepts/Preferred Habitat Theory.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A2. Financial mathematics | — | 2.98 |
| 516 | `Concepts/Prescribed Basis.md` | — | 1 (1) | 0 / 0 | — | FAP (SOA) | FAP (SOA) › Designing and Pricing an Actuarial Solution | — | 2.98 |
| 517 | `Concepts/Private Placement.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 2.98 |
| 518 | `Concepts/Probing Question.md` | — | 1 (1) | 0 / 0 | — | DMAC (SOA) | DMAC (SOA) › Build Team | — | 2.98 |
| 519 | `Concepts/Provincial Taxation.md` | — | 1 (1) | 0 / 0 | — | ILA-M2 (CIA) | ILA-M2 (CIA) › Regulation and taxation of insurance | — | 2.98 |
| 520 | `Concepts/Proxy Model.md` | — | 1 (1) | 0 / 0 | — | ACIA-M2 (CIA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications | — | 2.98 |
| 521 | `Concepts/Public Speaking.md` | — | 1 (1) | 0 / 0 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › A. Introduction and actuarial communications | — | 2.98 |
| 522 | `Concepts/Reflect-Adapt-Relate Model.md` | — | 1 (1) | 0 / 0 | — | PAF (SOA) | PAF (SOA) › Building Your Emotional Intelligence Skills | — | 2.98 |
| 523 | `Concepts/Relationship Management.md` | — | 1 (1) | 0 / 0 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › C. Actuarial work | — | 2.98 |
| 524 | `Concepts/Representative Scenario.md` | — | 1 (1) | 0 / 0 | — | ILA-M1 (CIA) | ILA-M1 (CIA) › Actuarial models | — | 2.98 |
| 525 | `Concepts/Reproducible Research.md` | — | 1 (1) | 0 / 0 | — | ACIA-M2 (CIA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications | — | 2.98 |
| 526 | `Concepts/Risk Metrics.md` | — | 1 (1) | 0 / 0 | — | ILA-M1 (CIA) | ILA-M1 (CIA) › Life insurance product development process | — | 2.98 |
| 527 | `Concepts/Risk-Adjusted Performance Appraisal.md` | — | 1 (1) | 0 / 0 | — | ILA-M2 (CIA) | ILA-M2 (CIA) › Asset and portfolio management | — | 2.98 |
| 528 | `Concepts/Scenario-Based Model.md` | — | 1 (1) | 0 / 0 | — | ACIA-M2 (CIA) | ACIA-M2 (CIA) › E. Advanced actuarial models and predictive analytics applications | — | 2.98 |
| 529 | `Concepts/Security (Finance).md` | — | 1 (1) | 0 / 0 | — | F1FIE (CIA) | F1FIE (CIA) › Principal terms | — | 2.98 |
| 530 | `Concepts/Sharing Economy.md` | — | 1 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Emerging trends in liability insurance | — | 2.98 |
| 531 | `Concepts/Short Run and Long Run.md` | — | 1 (1) | 0 / 0 | — | VEE-ECON (SOA) | VEE-ECON (SOA) › Microeconomics | — | 2.98 |
| 532 | `Concepts/Social Awareness.md` | — | 1 (1) | 0 / 0 | — | PAF (SOA) | PAF (SOA) › Building Your Emotional Intelligence Skills | — | 2.98 |
| 533 | `Concepts/Source of Error.md` | — | 1 (1) | 0 / 0 | — | FAP (SOA) | FAP (SOA) › Monitoring Results | — | 2.98 |
| 534 | `Concepts/Spreadsheet Model Management.md` | — | 1 (1) | 0 / 0 | — | ILA-M1 (CIA) | ILA-M1 (CIA) › Actuarial models | — | 2.98 |
| 535 | `Concepts/Stakeholder Engagement.md` | — | 1 (1) | 0 / 0 | — | DMAC (SOA) | DMAC (SOA) › Build Team | — | 2.98 |
| 536 | `Concepts/Standard Automobile Policy.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Introduction to automobile insurance | — | 2.98 |
| 537 | `Concepts/Stock and Flow Diagram.md` | — | 1 (1) | 0 / 0 | — | FIE-M2 (CIA) | FIE-M2 (CIA) › Strategic decision-making | — | 2.98 |
| 538 | `Concepts/Strategic Thinking.md` | — | 1 (1) | 0 / 0 | — | FIE-M2 (CIA) | FIE-M2 (CIA) › Strategic decision-making | — | 2.98 |
| 539 | `Concepts/Supervisory Review Process.md` | — | 1 (1) | 0 / 0 | — | FAP (SOA) | FAP (SOA) › Selection of Initial Assumptions | — | 2.98 |
| 540 | `Concepts/Sustainability Reporting.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A3. Business, economics, and finance | — | 2.98 |
| 541 | `Concepts/Taiwan Actuarial Standards of Practice.md` | — | 1 (1) | 0 / 0 | — | 6T (CAS) | 6T (CAS) › AICT Exam 6GA3 — Actuarial Standard of Practice and Accounting | — | 2.98 |
| 542 | `Concepts/Tenants Insurance.md` | — | 1 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Other property coverages | — | 2.98 |
| 543 | `Concepts/Third-Party Liability Coverage.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Third-party liability coverage; direct compensation-property damage coverage | — | 2.98 |
| 544 | `Concepts/Traffic Safety Act.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Automobile insurance consumer protection | — | 2.98 |
| 545 | `Concepts/U.S. Pension Legislation.md` | — | 1 (1) | 0 / 0 | — | RET-M1 (CIA) | RET-M1 (CIA) › The U.S. retirement environment and professionalism | — | 2.98 |
| 546 | `Concepts/Underwriters Laboratories of Canada.md` | — | 1 (1) | 0 / 0 | — | PC-M1 (CIA) | PC-M1 (CIA) › Industry organizations: The customer | — | 2.98 |
| 547 | `Concepts/Underwriting Regime.md` | — | 1 (1) | 0 / 0 | — | RET-M1 (CIA) | RET-M1 (CIA) › Insurance company operations | — | 2.98 |
| 548 | `Concepts/Visual Aid.md` | — | 1 (1) | 0 / 0 | — | ACIA-M1 (CIA) | ACIA-M1 (CIA) › A. Introduction and actuarial communications | — | 2.98 |
| 549 | `Concepts/Water-Damage Exclusion.md` | — | 1 (1) | 0 / 0 | — | PC-M2 (CIA) | PC-M2 (CIA) › Anatomy of a property policy: Exclusions | — | 2.98 |
| 550 | `Concepts/Written Communication.md` | — | 1 (1) | 0 / 0 | — | FAP (SOA) | FAP (SOA) › FAP Risk in Actuarial Problems | — | 2.98 |
| 551 | `Concepts/Yield Curve Bootstrapping.md` | — | 1 (1) | 0 / 0 | — | FIE-M1 (CIA) | FIE-M1 (CIA) › Quantitative techniques | — | 2.98 |
| 552 | `Concepts/Zero-Modified Distribution.md` | — | 1 (1) | 0 / 0 | — | ACIA-CAPSTONE (CIA) | ACIA-CAPSTONE (CIA) › A4. Actuarial mathematics | — | 2.98 |

</details>

### Link fixes — the target is a variant of a page that exists

Writing a page would duplicate one. Each of these wants its guide link changed to the page (not done here: the task leaves the study guides alone). Top 60 by link count.

| Link target | Existing page | Links | Guides |
|---|---|---|---|

### Cut-short links — the shown text plus its neighbours names an existing page

| Link target | Existing page | Links | In context |
|---|---|---|---|
| `Product Development` | `Product Development Process` | 4 | `with regards to [[Product Development]] and pricing` |
| `Credit Derivative` | `Credit` | 2 | `credit risk in [[Credit Derivative]]` |
| `Strategic Management` | `Strategic Management Process` | 2 | `understand and apply [[Strategic Management]] concepts and frameworks` |
| `Investment Governance` | `Portfolio Management Process` | 1 | `process and recommend [[Investment Governance]] structure` |
| `Variation Margin` | `Daily Settlement` | 1 | `> - [[Variation Margin]] and daily settle` |
| `Pension Plan Registration` | `Canadian Pension Legislation` | 1 | `> - [[Pension Plan Registration]]` |

### Ambiguous targets — for you to decide

| Target | Why | Links | Guides | Candidates | Proposed |
|---|---|---|---|---|---|
| `ESG` | bare acronym — which expansion does this exam mean? | 20 | F2FIE (CIA), F2RET (CIA), F3ILA (CIA), F3PC (CIA) | Economic Scenario Generator | link `Economic Scenario Generator` |
| `Hazard` | one word — the one existing page it begins is probably what is meant | 6 | FIE-M1 (CIA), GB-M1 (CIA), ILA-M1 (CIA), PC-M1 (CIA) | Hazard Rate | link `Hazard Rate` |
| `LICAT` | bare acronym — which expansion does this exam mean? | 5 | F1ILA (CIA), F2FIE (CIA), F2GB (CIA), GB-M2 (CIA) | — | — |
| `Self-Insurance` | one word — the one existing page it begins is probably what is meant | 4 | F1GB (CIA), F2GB (CIA), GB-M2 (CIA) | Self-Insurance Funding | link `Self-Insurance Funding` |
| `Stakeholder` | one word — the one existing page it begins is probably what is meant | 3 | ACIA-M1 (CIA), FAC (SOA), PAF (SOA) | Stakeholder Reporting | link `Stakeholder Reporting` |
| `Salvage` | one word — the one existing page it begins is probably what is meant | 2 | PC-M1 (CIA) | Salvage and Subrogation | link `Salvage and Subrogation` |
| `LIMRA` | bare acronym — which expansion does this exam mean? | 1 | F2GB (CIA) | — | — |
| `CIA Predictive Analytics Model for Canadian Group Disability Termination Experience` | sentence-length target | 1 | F2GB (CIA) | — | — |
| `ERISA` | bare acronym — which expansion does this exam mean? | 1 | GH-201U (SOA) | — | — |
| `HIPAA` | bare acronym — which expansion does this exam mean? | 1 | GH-201U (SOA) | — | — |
| `CANATICS` | bare acronym — which expansion does this exam mean? | 1 | PC-M1 (CIA) | — | — |

### One-word targets that aren't terms of art (39)

Not batched. Most are a phrase cut short (`Call` for *call option*); a page named after the bare word would have nothing exam-specific to say. Promote one by adding it to `TERMS_OF_ART` in the script.

<details><summary>Show the list</summary>

`Professionalism` (6), `Elasticity` (4), `Money` (4), `Audience` (4), `Blockchain` (4), `Assuris` (4), `Binder` (4), `Indexation` (3), `Cryptocurrency` (3), `Rider` (3), `Morbidity` (3), `Utility` (2), `Arbitrage` (2), `Moneyness` (2), `Memorandum` (2), `Unemployment` (2), `Leadership` (2), `Self-Awareness` (2), `Subrogation` (2), `Takaful` (1), `Negotiation` (1), `Uncertainty` (1), `Parsimony` (1), `Chunking` (1), `Facilitation` (1), `Cross-Selling` (1), `Locking-In` (1), `Portability` (1), `F-Test` (1), `ICD-10` (1), `Swap` (1), `Adaptability` (1), `Prejudice` (1), `Forfeiture` (1), `Floater` (1), `Bailment` (1), `Foreseeability` (1), `Insurance` (1), `De-Risking` (1)

</details>

### Link noise (6)

Targets that name no concept. The fix is to unlink them (in `scripts/syllabus_write.py`'s linker), not to write pages.

<details><summary>Show the list</summary>

`Pricing` (5), `Specific Risk` (4), `Select and Ultimate Mortality` (2), `Risk-Based Pricing` (1), `Other Comprehensive Income` (1), `Complete Market` (1)

</details>

### Missing resource pages (0)

Linked only from a Source Material shelf — a `Resources/Books/` reading, written to `docs/resource-pages.md` from the real document, not a concept page. Out of scope for this plan.

<details><summary>Show the list</summary>


</details>

### Secondary list — stub concept pages (24)

Nearly empty (under 40 words of prose); or under 100 words and missing a part of the definition → formula → worked example shape; or linked from a guide, under 250 words and with no worked example. Sorted by inbound guide links.

| Page | Words | Missing | Inbound guide links |
|---|---|---|---|
| `Associate of the Casualty Actuarial Society (ACAS)` | 229 | formula, example | 13 |
| `Decision-Making` | 120 | formula, example | 12 |
| `Associate of the Society of Actuaries (ASA)` | 130 | formula, example | 7 |
| `Fellow of the Society of Actuaries (FSA)` | 135 | formula, example | 4 |
| `Fellow of the Casualty Actuarial Society (FCAS)` | 122 | formula, example | 3 |
| `Prepayment Risk` | 187 | formula, example | 2 |
| `Canadian Institute of Actuaries (CIA)` | 0 | definition, formula, example | 1 |
| `Pension` | 0 | definition, formula, example | 1 |
| `Constraint` | 26 | definition, formula, example | 1 |
| `Capital` | 27 | definition, formula, example | 1 |
| `Climate Change` | 45 | definition, formula, example | 1 |
| `Accuracy and Precision` | 0 | definition, formula, example | 0 |
| `Alignment` | 0 | definition, formula, example | 0 |
| `Credit` | 0 | definition, formula, example | 0 |
| `Qualitative Risk Analysis` | 0 | definition, formula, example | 0 |
| `Risk Aware Culture` | 0 | definition, formula, example | 0 |
| `Risk-Informed Decision Making (RIDM)` | 0 | definition, formula, example | 0 |
| `VIN Fraud` | 0 | definition, formula, example | 0 |
| `Probability Addition Rules` | 20 | example | 0 |
| `Set Theory and Venn Diagrams` | 39 | definition, formula, example | 0 |
| `Catastrophe Modelling Framework` | 69 | definition, formula, example | 0 |
| `Policy Adjustments` | 83 | formula | 0 |
| `Risk as a Commodity` | 89 | definition, formula, example | 0 |
| `Agent` | 92 | formula, example | 0 |

<!-- gaps:end -->
