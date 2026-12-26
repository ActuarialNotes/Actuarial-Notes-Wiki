---
target: questions/exam-f3ila/f3ila-an-013.md
created: 2026-12-24
---

## [F-001] A source was missing
- entry_type: finding
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- severity: minor
- status: open
- locus: Source line
- claim: The way the variance is split had no source.
- evidence: Loss Data Analytics, credibility chapter, splits a total variance into the expected process variance and the variance of the means, which is the calculation used.
- source_rank: 3
- proposed_action: Name the source.
- applied: true
- fingerprint: 3bde68175b94

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The source is now named. The question and answer did not change.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Answered before reading the key, then compared; every number recomputed in code; the explanation and each wrong option read against the source; checked against its syllabus line.
- sources_checked: Frees et al., Loss Data Analytics, credibility chapter, decomposition of variance, sha256:35a840449990c8fda61687ebde4646508b6296ffac3daba18f0181eb2511fa36 — https://openacttexts.github.io/Loss-Data-Analytics/ChapCredibility.html; OSFI, Life Insurance Capital Adequacy Test (2025), chapter 6, sha256:55fb9c560cdc2013e3b61733db0203d2853bd97f8126362b175bfc7edcf9d837 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025
