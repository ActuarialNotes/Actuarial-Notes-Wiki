---
target: Concepts/Regulatory Capital.md
created: 2026-12-23
---

## [F-001] Wrong LICAT scalar
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- severity: major
- status: open
- locus: Canada section
- claim: The page gave a 1.05 scalar in the base solvency buffer.
- evidence: OSFI, LICAT 2025, section 1.1.5, p. 6: the sum is "multiplied by a scalar of 1.0" (also section 11.3, p. 207). Changed to 1.0.
- source_rank: 1
- applied: true
- fingerprint: 8bd31ca4b6b3

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed on the page from the source named in the finding.
