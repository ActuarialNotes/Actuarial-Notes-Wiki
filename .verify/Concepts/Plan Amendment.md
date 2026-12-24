---
target: Concepts/Plan Amendment.md
created: 2026-12-23
---

## [F-001] Contribution when the plan is already below 80%
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- severity: major
- status: open
- locus: Limits when a plan is underfunded
- claim: The contribution is the amount that brings the percentage to 80%, with no rule for a plan already below 80%.
- evidence: IRC section 436(c)(2)(A) sets the contribution at the whole increase in the funding target when the plan is already below 80%. Section 436(c)(3) exempts some increases not based on pay.
- source_rank: 1
- applied: true
- fingerprint: 83791a05b86c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Both rules were added, and the example says it takes the percentage as assets over the funding target.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: statutes read section by section; examples recomputed in code; links and headings
- sources_checked: 29 U.S.C. 1054 (Cornell LII), (g), (h) — https://www.law.cornell.edu/uscode/text/29/1054 (sha256 b078f18f036b403cff1fc66d4cb33ef2dcc8aedb3a95c4117f16df80e77ecf07); Pension Benefits Act, R.S.O. 1990, c. P.8 (consolidation from November 30, 2026), ss. 14, 26 — https://www.ontario.ca/laws/docs/90p08_e.doc (sha256 62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751); 26 U.S.C. 436 (Cornell LII), (c) — https://www.law.cornell.edu/uscode/text/26/436 (sha256 f2837ce45b4721c50cbc9dba3cc9a1081cbc16096c1d96a5bb7d1495934db153); IAS 19 Employee Benefits, in Commission Regulation (EU) 2023/1803, paras 8, 99-108 — https://publications.europa.eu/resource/celex/32023R1803 (sha256 7dfd2c91324df9fb8d188a42228c0529c402a97ffdaf4f07577c5916e9af3941); FASB Statement No. 87 (codified in ASC 715-30), paras 24-28 — https://storage.fasb.org/fas87.pdf (sha256 35bde2a2b7adcf57dce79808360293746155e03c0a748bacfe360a901b56dc1d); Pension Risk Transfer (SOA, June 2021), pp. 5-15 — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf (sha256 e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f); 26 CFR 1.436-1, paragraphs (c) and (f)(2)(iv) — https://www.law.cornell.edu/cfr/text/26/1.436-1 (sha256 6e81a8369be97fd4bd4401ed6ac62a476c07187c7d023157ff623b916196e329); Actuarial Standards Board, ASOP No. 27 (December 2023, Doc. No. 211), section 3.10 (early retirement subsidy) and the investment return section (cash flow timing, benefit volatility) — https://www.actuarialstandardsboard.org/asops/adopted-asop-no-27-selection-of-assumptions-for-measuring-pension-obligations/ (sha256 4661ca09bd1421e6ce8d4cc16f59dec92640d1cd3c5f47dd163487d322ebbaa0)

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: page re-read sentence by sentence against the sources; statements with no source cut or reworded; worked figures recomputed; links and headings
- sources_checked: 29 U.S.C. 1054 (Cornell LII), (g), (h) — https://www.law.cornell.edu/uscode/text/29/1054 (sha256 b078f18f036b403cff1fc66d4cb33ef2dcc8aedb3a95c4117f16df80e77ecf07); Pension Benefits Act, R.S.O. 1990, c. P.8 (consolidation from November 30, 2026), ss. 14, 26 — https://www.ontario.ca/laws/docs/90p08_e.doc (sha256 62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751); 26 U.S.C. 436 (Cornell LII), (c) — https://www.law.cornell.edu/uscode/text/26/436 (sha256 f2837ce45b4721c50cbc9dba3cc9a1081cbc16096c1d96a5bb7d1495934db153); IAS 19 Employee Benefits, in Commission Regulation (EU) 2023/1803, paras 8, 99-108 — https://publications.europa.eu/resource/celex/32023R1803 (sha256 7dfd2c91324df9fb8d188a42228c0529c402a97ffdaf4f07577c5916e9af3941); FASB Statement No. 87 (codified in ASC 715-30), paras 24-28 — https://storage.fasb.org/fas87.pdf (sha256 35bde2a2b7adcf57dce79808360293746155e03c0a748bacfe360a901b56dc1d); Pension Risk Transfer (SOA, June 2021), pp. 5-15 — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf (sha256 e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f); 26 CFR 1.436-1, paragraphs (c) and (f)(2)(iv) — https://www.law.cornell.edu/cfr/text/26/1.436-1 (sha256 6e81a8369be97fd4bd4401ed6ac62a476c07187c7d023157ff623b916196e329); Actuarial Standards Board, ASOP No. 27 (December 2023, Doc. No. 211), section 3.10 (early retirement subsidy) and the investment return section (cash flow timing, benefit volatility) — https://www.actuarialstandardsboard.org/asops/adopted-asop-no-27-selection-of-assumptions-for-measuring-pension-obligations/ (sha256 4661ca09bd1421e6ce8d4cc16f59dec92640d1cd3c5f47dd163487d322ebbaa0)
