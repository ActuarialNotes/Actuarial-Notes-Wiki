---
target: Concepts/Monitoring Results.md
created: 2026-12-23
---

## [F-001] Number of monitoring tasks isn't in the source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: nit
- status: open
- locus: list of tasks
- claim: Monitoring has seven elements.
- evidence: The SOA module objectives list the tasks and state no number.
- source_rank: 1
- proposed_action: The list now opens "Monitoring covers these tasks".
- applied: true
- fingerprint: 9e475cf4cd0a

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page: The list now opens "Monitoring covers these tasks".

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: formula, interpolation caution and three responses against Friedland; example recomputed (4,000; 1,500; 1,800; 20%)
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques, pp. 351-353 — https://www.casact.org/sites/default/files/database/studynotes_friedland_estimating.pdf (sha256 5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464); SOA, FAP module objectives (2020), monitoring section — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11); ASOP No. 2 (2021), sections 3.4.2.2-3.4.2.3 — https://www.actuarialstandardsboard.org/wp-content/uploads/2021/12/asop002_204-2.pdf (sha256 c382b936a659fc265ace0a5541868c527e390f62866b2e75be5a256a28918ab2)
