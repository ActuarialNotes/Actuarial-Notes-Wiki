---
target: questions/exam-f1ila/f1ila-an-035.md
created: 2026-12-24
---

## [F-001] Stray backslash
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- severity: minor
- status: open
- locus: solution, source line
- claim: The source line printed a backslash in "solution's".
- evidence: Read on the page. Removed; no other character changed.
- source_rank: 1
- applied: true
- fingerprint: 05b0cc5684a4

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Answered from the question alone before reading the solution; the answer agrees. Figures recomputed in code. The return on the insurer's own capital and the cost of capital read in section 2.2.
- sources_checked: Frasca and LaSorella, Embedded Value: Practice and Theory (SOA Actuarial Practice Forum, March 2009), section 2.2, pp. 5-6, sha256:2c9a6abef31e4f54a75c99dc79875b3a490b2527a7730e0d2efa52e24f5f3392 — https://www.soa.org/globalassets/assets/library/journals/actuarial-practice-forum/2009/march/apf-2009-03-frasca-lasorella.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The backslash is gone.
