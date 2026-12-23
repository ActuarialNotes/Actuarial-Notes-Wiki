---
target: Concepts/Dental Benefit.md
created: 2026-12-23
---

## [F-001] One plan's terms given as general
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: Controlling cost
- claim: Exams, cleanings and X-rays are covered a set number of times a year, and a replacement crown or inlay only once in several years.
- evidence: The terms come from one brochure (BCBS FEP Dental 2027), which limits inlays and onlays to 1 per tooth every 60 months and some X-rays to 1 every 60 months rather than a number a year. Pre-treatment estimates are optional there. The section now names the plan and gives its limits.
- source_rank: 2
- applied: true
- fingerprint: 1ecc2c829b81

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this pass.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: FEP brochure classes, coinsurance, maximums, deductible order, limits; Cabral pp. 1-3; 45 CFR 146.145(b)(3); CDCP rules and shares; example recomputed (1,590 capped at 1,500; member 1,520)
- sources_checked: BCBS FEP Dental 2027 brochure, pp. 12-17 and Section 5 — https://www.fepblue.org/-/media/PDFs/Brochures/2027/BCBS-Dental_2027-Brochure.pdf (sha256 a427a2e9b177f60803dbd6db2e369a6d8519b0b805ad2bdd681f1350d7f7ca7e); Cabral, Claim Timing and Ex Post Adverse Selection (2013 working paper, author hosted at NYU Stern), abstract, pp. 1-3, 13-15 — https://pages.stern.nyu.edu/~agavazza/cabral.PDF (sha256 c10bd2ca0af5608d1f6cebdbffe8551db1c2bcf654ce81e1dad462bc0b2fbcbe); 45 CFR 146.145 (Cornell LII copy), (b)(1), (b)(3)(i) and (iii) — https://www.law.cornell.edu/cfr/text/45/146.145 (sha256 df064351c428a9ed846ebcc9b63c09dcce72e53d657626d6828bd873a3a832df); Canadian Dental Care Plan: who can qualify, whole page — https://www.canada.ca/en/services/benefits/dental/dental-care-plan/qualify.html (read on 2026-12-23 through WebFetch; no local copy to hash); Canadian Dental Care Plan: coverage, whole page — https://www.canada.ca/en/services/benefits/dental/dental-care-plan/coverage.html (read on 2026-12-23 through WebFetch; no local copy to hash); What OHIP covers (Ontario, updated 2026-11-09), whole page — https://www.ontario.ca/page/what-ohip-covers (sha256 d630f173c3414c68ae11a47f39f59b6e28dec042d0e9f0f4c9dcd0add42c5a6a)

## [F-002] Provincial dental coverage and selection controls overstated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: Adverse selection; United States and Canada
- claim: Most care in a dentist's office is outside the provincial health plans, and waiting periods and similar terms reduce adverse selection.
- evidence: Only Ontario's list was read for the first. The Canada Health Act report defines insured surgical-dental services as those that need a hospital, and the page now says that. Cabral (2013, pp. 1-3) says such terms may help.
- source_rank: 1
- applied: true
- fingerprint: d13ebb904fa4

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page in this pass.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Second read, sentence by sentence: every statement traced to a source below, to arithmetic from one, or to an example; unsupported sentences cut or reworded. Earlier checks: FEP brochure classes, coinsurance, maximums, deductible order, limits; Cabral pp. 1-3; 45 CFR 146.145(b)(3); CDCP rules and shares; example recomputed (1,590 capped at 1,500; member 1,520)
- sources_checked: BCBS FEP Dental 2027 brochure, pp. 12-17 and Section 5 — https://www.fepblue.org/-/media/PDFs/Brochures/2027/BCBS-Dental_2027-Brochure.pdf (sha256 a427a2e9b177f60803dbd6db2e369a6d8519b0b805ad2bdd681f1350d7f7ca7e); Cabral, Claim Timing and Ex Post Adverse Selection (2013 working paper, author hosted at NYU Stern), abstract, pp. 1-3, 13-15 — https://pages.stern.nyu.edu/~agavazza/cabral.PDF (sha256 c10bd2ca0af5608d1f6cebdbffe8551db1c2bcf654ce81e1dad462bc0b2fbcbe); 45 CFR 146.145 (Cornell LII copy), (b)(1), (b)(3)(i) and (iii) — https://www.law.cornell.edu/cfr/text/45/146.145 (sha256 df064351c428a9ed846ebcc9b63c09dcce72e53d657626d6828bd873a3a832df); Canadian Dental Care Plan: who can qualify, whole page — https://www.canada.ca/en/services/benefits/dental/dental-care-plan/qualify.html (read on 2026-12-23 through WebFetch; no local copy to hash); Canadian Dental Care Plan: coverage, whole page — https://www.canada.ca/en/services/benefits/dental/dental-care-plan/coverage.html (read on 2026-12-23 through WebFetch; no local copy to hash); What OHIP covers (Ontario, updated 2026-11-09), whole page — https://www.ontario.ca/page/what-ohip-covers (sha256 d630f173c3414c68ae11a47f39f59b6e28dec042d0e9f0f4c9dcd0add42c5a6a); Canada Health Act Annual Report 2023-2024 (Health Canada), opening chapters: surgical-dental services — https://www.canada.ca/en/health-canada/services/publications/health-system-services/canada-health-act-annual-report-2023-2024.html (read on 2026-12-23 through WebFetch; no local copy to hash)
