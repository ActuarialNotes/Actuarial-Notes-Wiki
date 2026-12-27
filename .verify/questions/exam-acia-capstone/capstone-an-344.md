---
target: questions/exam-acia-capstone/capstone-an-344.md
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
- evidence: Opened OpenStax, Introductory Statistics 2e, 4.2 Mean or Expected Value and Standard Deviation, https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation. It supports the mean and standard deviation of a probability distribution. The key and every figure recompute.
- proposed_action: Name in the Source line: OpenStax, Introductory Statistics 2e, 4.2 Mean or Expected Value and Standard Deviation, https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation.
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
- sources_checked: OpenStax, Introductory Statistics 2e, 4.2 Mean or Expected Value and Standard Deviation, https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation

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
- checks_run: Read whole after the correction, new sources opened. 5.9 and 9.8 recomputed.
- sources_checked: White, SOA IFM-21-18, sha256:73b1e08232bea036a194edc8d09e5d758c99a84fa0c8756e2cc9637ebff9f277 — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-21-18-study-note.pdf
