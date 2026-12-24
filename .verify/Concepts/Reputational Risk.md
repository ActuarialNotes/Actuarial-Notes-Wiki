---
target: Concepts/Reputational Risk.md
created: 2026-12-23
---

## [F-001] Unsupported definition and list of harms
- entry_type: finding
- author: agent:validate-chk-pc-new3
- run_id: 2026-12-23T23:36Z/e228
- date: 2026-12-23
- severity: major
- status: open
- locus: opening and sentence after the first table
- claim: Definition without a source; 'often called a risk of risks'; harms include rating downgrade, higher funding costs, lawsuits, closer supervision.
- evidence: Rewritten from the CEA/Groupe Consultatif definition and the share-price studies. Kamiya, Schmit and Rosenberg, Determinants of Insurers' Reputational Risk (CAS/CIA/SOA, Aug 2010), pp. 1-4, sha256:a4e2ee03b60a1575ac58b36138613ed38055737e890405eb67a3695fdf863295 — https://www.soa.org/globalassets/assets/files/research/projects/research-determinants-insurers-report.pdf
- applied: true
- fingerprint: d99d0493a359

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-new3
- run_id: 2026-12-23T23:36Z/e228
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every definition, attribution and figure read against the source; worked examples (invented inputs) recomputed in code.
- sources_checked: Kamiya, Schmit and Rosenberg, Determinants of Insurers' Reputational Risk (CAS/CIA/SOA, Aug 2010), pp. 1-4, sha256:a4e2ee03b60a1575ac58b36138613ed38055737e890405eb67a3695fdf863295 — https://www.soa.org/globalassets/assets/files/research/projects/research-determinants-insurers-report.pdf; OSFI, Minimum Capital Test guideline (2026), definition of operational risk, sha256:c9e2f9936a1a923ae85542d3be934bef36fa8f2aa45e80d11f70893d45596093 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026; OSFI, Supervisory Framework, business risk category, sha256:097ab34a6b7694e2b87ad44dbeeb08016dcf9a1ada24b71bd3a3c0c5fc4886bb — https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/supervisory-framework; OSFI, Guideline E-19, Own Risk and Solvency Assessment, risks not captured by the capital guidelines, sha256:fc75a7cc09738606e39c12d1f0464dbcdad0d32829e2fc120edf99927c59f2a5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/own-risk-solvency-assessment

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-new3
- run_id: 2026-12-23T23:37Z/6750
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected in the file in this run, then read again against the source.
