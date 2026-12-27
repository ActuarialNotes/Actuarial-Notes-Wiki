---
target: Concepts/Basis Risk.md
created: 2026-12-23
---

## [F-001] The source does not rank the mapping error first
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- severity: minor
- status: open
- locus: Where it comes from, first bullet
- claim: The error in the mapping is the largest part of basis risk in variable annuity hedging.
- evidence: Milliman (2016), page 8, says the gap between mapped and actual fund returns "can be a significant component of hedge inefficiency", and that futures add basis risk "to a significantly smaller degree". It does not call the first the largest part.
- source_rank: 3
- proposed_action: Say that it can be a large part of what the hedge misses.
- applied: true
- fingerprint: e64a8b57d0a9

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected in the page: Say that it can be a large part of what the hedge misses.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Checked against the sources: mapping by regression or benchmark weights, futures basis, passive funds, R-squared and tracking error, minimum-variance ratio, RILA compared with a traditional variable annuity, LICAT weekly-return correlation. Every example figure was recomputed with separate code and agrees after any fix logged in this run.
- sources_checked: Milliman, How effective is variable annuity guarantee hedging? (2016), p.8, sha256:c150f51ce833e0e0c1410d184e53caa93b99101c1a0c485fd621d9651c1191fc — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/variable-annuity-guarantee-hedging.pdf; SOA, variable annuity hedging survey (2007), PDF pp.15-16, sha256:aab666f6b40b7ff7365d789b9f43cd6e4ff4af182e1a02b8541ae46b040f639c — https://www.soa.org/globalassets/assets/files/research/projects/va-hedging-final-07.pdf; Bohner, Missouri S&T Math 5737 lecture notes, Chapter 3, Definition 3.4 and Theorem 3.5, sha256:56ea9cf4483ae797dbbd4abe081f1d35a5ef5ad2683f5562d80ff4663b7c1e4f — https://web.mst.edu/~BOHNER/math5737-26/5737-chap3.pdf; SOA, INV 201 March 2026 solutions, Question 7(a), pp.26-27, sha256:e9bf394ca329d071b3a527a5fe3a79b81d6853d279c0ca36de62e6e3528e69cd — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-inv201-solution.pdf; OSFI, Life Insurance Capital Adequacy Test (2025), section 7.3.1, p.154, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf
- note: Hull (2021), the assigned text, is not freely available and was not opened. The remaining standard deviation was derived from the minimum-variance ratio and is not printed in a source read. The maturity mismatch bullet and the advice to update weights were judged by reasoning only.
