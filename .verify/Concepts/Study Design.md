---
target: Concepts/Study Design.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Definitions read against CDC and OpenStax; validity ratings compared with Paper 5's table and dated 2005 on the page; matching checked in the cohort paper; example recomputed.
- sources_checked: CDC, Principles of Epidemiology in Public Health Practice, Lesson 1, Section 7: Analytic Epidemiology, Section 7 — https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson1/section7.html (sha256 dd106c756f20b4e0ee2b9e16b1c338410236c4d240c1faee53fb839a2ca3da62); OpenStax, Population Health for Nurses, 12.4 Types of Study Design, 12.4 — https://openstax.org/books/population-health/pages/12-4-types-of-study-design (sha256 24debfd35dfefa77bb327988829afbb31a09cf9e62857a63ff1360613b532839); SOA (Duncan), Paper 5: Evaluating Disease Management Savings Outcomes (2005), pp.1-15; validity table pp.14-15 — https://www.soa.org/globalassets/assets/files/research/projects/savings_methodologies_20051005paper-5_final.pdf (sha256 f45113c17a3e6c46e38f830e4742d343060358293941b32d7f9fbb271d29cd75); End-of-life outcomes with or without early palliative care: a propensity score matched, population-based cancer cohort study (PMC7883853), Methods — https://pmc.ncbi.nlm.nih.gov/articles/PMC7883853/ (sha256 e73e8d2068e8402a5567850502b67434bcaa33a22e6b2dfb31559aa1fde72a0e)

## [F-001] Statements the sources don't support
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Introduction; propensity score
- claim: A propensity score is usually fitted with a logistic regression.
- evidence: The cohort study read for this page used a logistic regression. It doesn't say how common that is.
- source_rank: 3
- proposed_action: Say that a logistic regression can be used.
- applied: true
- fingerprint: 76f49ab00029

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page. Say that a logistic regression can be used.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Read again sentence by sentence. Each statement outside the examples is supported by a listed source or follows from one by arithmetic or logic. The examples are invented scenarios.
- sources_checked: CDC, Principles of Epidemiology in Public Health Practice, Lesson 1, Section 7: Analytic Epidemiology, Section 7 — https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson1/section7.html (sha256 dd106c756f20b4e0ee2b9e16b1c338410236c4d240c1faee53fb839a2ca3da62); OpenStax, Population Health for Nurses, 12.4 Types of Study Design, 12.4 — https://openstax.org/books/population-health/pages/12-4-types-of-study-design (sha256 24debfd35dfefa77bb327988829afbb31a09cf9e62857a63ff1360613b532839); SOA (Duncan), Paper 5: Evaluating Disease Management Savings Outcomes (2005), pp.1-15; validity table pp.14-15 — https://www.soa.org/globalassets/assets/files/research/projects/savings_methodologies_20051005paper-5_final.pdf (sha256 f45113c17a3e6c46e38f830e4742d343060358293941b32d7f9fbb271d29cd75); End-of-life outcomes with or without early palliative care: a propensity score matched, population-based cancer cohort study (PMC7883853), Methods — https://pmc.ncbi.nlm.nih.gov/articles/PMC7883853/ (sha256 e73e8d2068e8402a5567850502b67434bcaa33a22e6b2dfb31559aa1fde72a0e)
