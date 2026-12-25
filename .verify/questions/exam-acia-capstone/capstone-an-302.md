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
