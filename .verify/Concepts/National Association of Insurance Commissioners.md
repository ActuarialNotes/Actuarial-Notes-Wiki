---
target: Concepts/National Association of Insurance Commissioners.md
created: 2026-12-23
---

## [F-001] Accreditation table left out Part D
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:33Z/a0a1
- date: 2026-12-23
- severity: major
- status: open
- locus: Accreditation, table of parts
- claim: The accreditation standards cover Parts A, B and C.
- evidence: The NAIC white paper divides the standards into four parts, Part D being organization, licensing and change of control of domestic insurers (PDF pp.31-32).
- source_rank: 1
- proposed_action: Add Part D to the table.
- applied: true
- fingerprint: 34d25276caa8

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
- confidence: medium
- checks_run: every statement compared with the source; example recomputed in code; links and page shape
- sources_checked: NAIC, The U.S. National State-Based System of Insurance Financial Regulation and the Solvency Modernization Initiative (Aug 2013), PDF pp.8-13, 21-39, sha256:77020d3a75a8043a1c773a26bb3b750c65274d68e764757c018e9e0099621e77 — https://www.casact.org/sites/default/files/2021-03/6U_NAIC_Solvency_Regulatory_Framework.pdf; SOA, GI 302 Curated Past Exam Solutions, PDF pp.10, 25, 27, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf; SOA, GI 302 March 2026 Solutions, PDF p.4, sha256:a5befb2f68dae5b8c581f6f475c2f88c93c9a2c708792cce3a0d398b1cf7d74b — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-gi302-solution.pdf
- note: naic.org refused the request, so the services and examination sections rest on SOA solutions.
