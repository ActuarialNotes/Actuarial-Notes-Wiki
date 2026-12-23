---
target: Concepts/Capital Adequacy.md
created: 2026-12-23
---

## [F-001] Discount rate not defined as in the paper
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- severity: minor
- status: open
- locus: capital release formula
- claim: The page called r the discount rate and did not say which.
- evidence: Painter and Isaac, Appendix C, pp. 40–41, discount by the projected return on the asset portfolio. The definition now says so.
- source_rank: 1
- applied: true
- fingerprint: 22d9d4fc48b2

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed on the page from the source named in the finding.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every statement and formula compared with the sources; every worked figure recomputed; objective and concept tags read against the text.
- sources_checked: Painter and Isaac, A Multi-Stakeholder Approach to Capital Adequacy, SOA, 2007, sections 5–8, pp. 12–31, and Appendix C, pp. 40–41, sha256:818a7df694672fafa14bb14abded7526b9172c33eb4442647b1da811928c1635 — https://www.soa.org/globalassets/assets/files/pubs/apf0702_01.pdf
