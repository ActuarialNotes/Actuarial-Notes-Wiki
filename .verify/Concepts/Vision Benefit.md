---
target: Concepts/Vision Benefit.md
created: 2026-12-23
---

## [F-001] Adverse selection stated as shown for vision plans
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: Network and selection
- claim: A voluntary vision plan is open to adverse selection in the same way as a dental benefit.
- evidence: Cabral (2013) studies dental claims and says on p. 3 that the same incentives may arise in any insurance where people control the timing of care. The page now says the evidence comes from dental plans.
- source_rank: 3
- applied: true
- fingerprint: 1550cb2cb9f2

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this pass.

## [F-002] Discount shown without its limit
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: Opening table
- claim: In-network terms include 20% and 15% discounts.
- evidence: BCBS FEP Vision 2027 brochure, frames and contact lens notes: the discounts apply only at independent network providers, not at network national and online retailers. The table is now labelled for independent providers.
- source_rank: 2
- applied: true
- fingerprint: 2aa86ae710c6

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page in this pass.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: FEP brochure Standard Option rows, network rules and exclusions; frequency times severity; 45 CFR 146.145(b)(3); OHIP eye exams; examples recomputed (68; 32.50; 45.50; 40%)
- sources_checked: BCBS FEP Vision 2027 brochure, Sections 3-5 and 7 — https://www.fepblue.org/-/media/PDFs/Brochures/2027/BCBS-Vision_2027-Brochure.pdf (sha256 dc9a85b64567de96ebc78f75d16b12387dd44f4d61cbd1925fc0832daebdb8c2); Cabral, Claim Timing and Ex Post Adverse Selection (2013 working paper, author hosted at NYU Stern), abstract, pp. 1-3, 13-15 — https://pages.stern.nyu.edu/~agavazza/cabral.PDF (sha256 c10bd2ca0af5608d1f6cebdbffe8551db1c2bcf654ce81e1dad462bc0b2fbcbe); 45 CFR 146.145 (Cornell LII copy), (b)(1), (b)(3)(i) and (iii) — https://www.law.cornell.edu/cfr/text/45/146.145 (sha256 df064351c428a9ed846ebcc9b63c09dcce72e53d657626d6828bd873a3a832df); What OHIP covers (Ontario, updated 2026-11-09), whole page — https://www.ontario.ca/page/what-ohip-covers (sha256 d630f173c3414c68ae11a47f39f59b6e28dec042d0e9f0f4c9dcd0add42c5a6a); Canada's health care system (Health Canada), whole page — https://www.canada.ca/en/health-canada/services/canada-health-care-system.html (read on 2026-12-23 through WebFetch; no local copy to hash); Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), p. 8 (PDF p. 20), pure premium = frequency x severity — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c)

## [F-003] General statements about vision plans had no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: Opening; Network and selection; United States and Canada
- claim: A vision benefit is often a separate plan, eye disease is normally a medical claim, new glasses can often wait, and public cover of eye exams depends on the province.
- evidence: The brochure read shows one plan, which excludes medical treatment of eye disease. Cabral (2013) studies dental care only. Health Canada says provinces help groups such as seniors and children with vision care. The sentences were cut or tied to these sources.
- source_rank: 2
- applied: true
- fingerprint: 0da795818e13

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page in this pass.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Second read, sentence by sentence: every statement traced to a source below, to arithmetic from one, or to an example; unsupported sentences cut or reworded. Earlier checks: FEP brochure Standard Option rows, network rules and exclusions; frequency times severity; 45 CFR 146.145(b)(3); OHIP eye exams; examples recomputed (68; 32.50; 45.50; 40%)
- sources_checked: BCBS FEP Vision 2027 brochure, Sections 3-5 and 7 — https://www.fepblue.org/-/media/PDFs/Brochures/2027/BCBS-Vision_2027-Brochure.pdf (sha256 dc9a85b64567de96ebc78f75d16b12387dd44f4d61cbd1925fc0832daebdb8c2); Cabral, Claim Timing and Ex Post Adverse Selection (2013 working paper, author hosted at NYU Stern), abstract, pp. 1-3, 13-15 — https://pages.stern.nyu.edu/~agavazza/cabral.PDF (sha256 c10bd2ca0af5608d1f6cebdbffe8551db1c2bcf654ce81e1dad462bc0b2fbcbe); 45 CFR 146.145 (Cornell LII copy), (b)(1), (b)(3)(i) and (iii) — https://www.law.cornell.edu/cfr/text/45/146.145 (sha256 df064351c428a9ed846ebcc9b63c09dcce72e53d657626d6828bd873a3a832df); What OHIP covers (Ontario, updated 2026-11-09), whole page — https://www.ontario.ca/page/what-ohip-covers (sha256 d630f173c3414c68ae11a47f39f59b6e28dec042d0e9f0f4c9dcd0add42c5a6a); Canada's health care system (Health Canada), whole page — https://www.canada.ca/en/health-canada/services/canada-health-care-system.html (read on 2026-12-23 through WebFetch; no local copy to hash); Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), p. 8 (PDF p. 20), pure premium = frequency x severity — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c)
