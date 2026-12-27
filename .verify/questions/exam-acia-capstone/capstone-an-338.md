---
target: questions/exam-acia-capstone/capstone-an-338.md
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
- evidence: Opened SOA, Exam IFM Derivatives Sample Questions and Solutions, https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-derivatives-questions-solutions.pdf. It supports payoffs of forwards, calls and puts, long and short. The key and every figure recompute.
- proposed_action: Name in the Source line: SOA, Exam IFM Derivatives Sample Questions and Solutions, https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-derivatives-questions-solutions.pdf.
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
- sources_checked: SOA, Exam IFM Derivatives Sample Questions and Solutions, https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-derivatives-questions-solutions.pdf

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
- checks_run: Read whole after the correction, new sources opened. Four payoffs worked.
- sources_checked: SOA, Exam IFM Derivatives Sample Questions and Solutions, sha256:cc7a79d610e7057202ab0ac5c7164f6ff997459341fdcdbefbd9f81cff13f29b — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-derivatives-questions-solutions.pdf
