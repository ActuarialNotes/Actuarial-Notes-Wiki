---
target: Concepts/Completion Factor Method.md
created: 2026-12-23
---

## [F-001] Rounded factor doesn't give the figure shown
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: nit
- status: open
- locus: second example, second line
- claim: 1,120/0.5570 = 2,010.6.
- evidence: 1,120/0.5570 is 2,010.8. The unrounded factor, 1/(1.60 x 1.10 x 1.02), gives 1,120 x 1.7952 = 2,010.6.
- source_rank: 5
- proposed_action: The line now uses 1.7952. The reserve figures are unchanged.
- applied: true
- fingerprint: 441250b3f487

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page: The line now uses 1.7952. The reserve figures are unchanged.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: formulas, bias table and error figures; both examples recomputed (925.6, 77%; 2,010.6; 410.6)
- sources_checked: Lewis & Ellis for the SOA, IBNR report (2009), pp. 13-14, 23-29 and Appendix B — https://www.soa.org/globalassets/assets/files/research/projects/research-ibnr-report-2009.pdf (sha256 4068bbccd6707c147f76231bf298b212a1f0c9270b5054dd3cc324db7e742e55)
