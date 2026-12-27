---
target: questions/exam-acia-capstone/capstone-an-302.md
created: 2026-12-25
---

## [F-001] No published source is named
- entry_type: finding
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- severity: nit
- status: open
- locus: the Source line
- claim: The Source line cites only Actuarial Notes pages.
- evidence: Opened Damodaran, Capital Budgeting under Uncertainty, https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/cbuncert.html; White, Measures of Investment Risk, Monte Carlo Simulation, and Empirical Evidence on the Efficient Markets Hypothesis (SOA IFM-21-18), https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-21-18-study-note.pdf. It supports break-even, scenario, sensitivity and simulation as methods of project risk analysis. The key and every figure recompute.
- proposed_action: Name in the Source line: Damodaran, Capital Budgeting under Uncertainty, https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/cbuncert.html; White, Measures of Investment Risk, Monte Carlo Simulation, and Empirical Evidence on the Efficient Markets Hypothesis (SOA IFM-21-18), https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-21-18-study-note.pdf.
- applied: false
- fingerprint: dbcbbf8f77a8

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved before reading the key. Recomputed every figure, the wrong options included, in code. Read the published sources named.
- sources_checked: Damodaran, Capital Budgeting under Uncertainty, https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/cbuncert.html; White, Measures of Investment Risk, Monte Carlo Simulation, and Empirical Evidence on the Efficient Markets Hypothesis (SOA IFM-21-18), https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-21-18-study-note.pdf

## [F-002] Neither source covers break-even analysis
- entry_type: finding
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- severity: nit
- status: open
- locus: ## Explanation, Source line
- claim: Break-even analysis solves for the value of one input that makes the result zero.
- evidence: Damodaran's page covers sensitivity, scenario and simulation, and White covers simulation. Neither describes break-even analysis. Singer's slides give all four and put break-even at the sales level where the net present value is zero.
- proposed_action: Add to the Source line: Singer, Project Analysis, University of Houston (https://www.bauer.uh.edu/singer/Fina7330/fall08/7330-l03-project-analysis-f08.ppt).
- applied: false
- fingerprint: b11fee101dff

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Fixed in the current text: outside sources are named, or the wording is corrected. Sources opened.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Read whole after the correction, new sources opened. Key and each distractor.
- sources_checked: Damodaran, Capital Budgeting under Uncertainty, sha256:b000d5e8fb2a8c8c2887e3be0037810f6583bfb88a9f3156f743d3262f135375 — https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/cbuncert.html; White, SOA IFM-21-18, sha256:73b1e08232bea036a194edc8d09e5d758c99a84fa0c8756e2cc9637ebff9f277 — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-21-18-study-note.pdf; Singer, FINA 7330 lecture 3, Project Analysis, University of Houston (2008), sha256:d3a497cd2cccf648b6f1250b657eba5bc8f0f3382e21e60b691c31e1a2619638 — https://www.bauer.uh.edu/singer/Fina7330/fall08/7330-l03-project-analysis-f08.ppt

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:36Z/5627
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: Singer is now cited and covers break-even analysis.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:36Z/5627
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file. Only the Source line changed since the last pass. The new source was opened and covers what it is cited for.
- sources_checked: Damodaran, Capital Budgeting under Uncertainty, sha256:b000d5e8fb2a8c8c2887e3be0037810f6583bfb88a9f3156f743d3262f135375 — https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/cbuncert.html; White, SOA IFM-21-18, sha256:73b1e08232bea036a194edc8d09e5d758c99a84fa0c8756e2cc9637ebff9f277 — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-21-18-study-note.pdf; Singer, FINA 7330 lecture 3, Project Analysis, University of Houston (2008), sha256:d3a497cd2cccf648b6f1250b657eba5bc8f0f3382e21e60b691c31e1a2619638 — https://www.bauer.uh.edu/singer/Fina7330/fall08/7330-l03-project-analysis-f08.ppt
