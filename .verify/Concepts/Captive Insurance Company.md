---
target: Concepts/Captive Insurance Company.md
created: 2026-12-23
---

## [F-001] Rental captive said to need no capital
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:33Z/a0a1
- date: 2026-12-23
- severity: minor
- status: open
- locus: Types of captive, Rental row
- claim: A rental captive has no capital to raise.
- evidence: The SOA study note p.8 says only that a rental captive lowers start-up costs and has relatively high ongoing administration costs.
- source_rank: 1
- proposed_action: State the lower start-up cost and the high ongoing cost only.
- applied: true
- fingerprint: cf78b8055971

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:33Z/a0a1
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page from the source named in the finding.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:33Z/a0a1
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every statement compared with the source; example recomputed in code; links and page shape
- sources_checked: Captive Insurance (SOA study note GI-201, May 2025), sections 1-5, pp.1-15, sha256:bd24dc208d0d0005d9875453ed88aa7359cec785ee7a157b6e9006fe0c3e551c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-captive-ins.pdf
