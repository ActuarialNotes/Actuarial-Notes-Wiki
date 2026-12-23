---
target: Concepts/Actuarial Model.md
created: 2026-12-23
---

## [F-001] Link pointed to a page on a different subject
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Uses and forms
- claim: Model Selection describes how to choose between a deterministic and a stochastic model.
- evidence: Model Selection covers the choice among models fitted to the same data, by AIC, BIC and similar tests. It doesn't discuss deterministic and stochastic models.
- source_rank: 3
- proposed_action: Remove the pointer.
- applied: true
- fingerprint: 27a26aa3c251

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page. Remove the pointer.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Definition, three components, intended purpose, testing and validation read in ASOP No. 56; model uses read in the SOA objectives; present values recomputed.
- sources_checked: ASB, ASOP No. 56, Modeling, s.2.6, 2.8-2.10, 3.1, 3.6 — https://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195-1.pdf (sha256 fba1fcec717852b4ce7611104841f39659e94cbe46f4dfb7d621b2cbf8e41f33); Understanding Actuarial Management: the actuarial control cycle, 2nd ed. (published excerpt: contents and Introduction), pp.5-6 — https://www.soa.org/globalassets/assets/files/pubs/book-understanding-act.pdf (sha256 38d894def2a563e9aab167631ce7426af6dc1020bf6909089247bd27dacc3642); SOA, FAP Module Objectives (2020), pp.9-11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11)

## [F-002] Statements the sources don't support
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Uses and forms; model risk; warning
- claim: A pricing model reused for capital looks precise and leaves out the risk, and model risk is the chance of a bad decision.
- evidence: ASOP No. 56, sections 2.9 and 3.1.1, defines model risk as adverse consequences from relying on a model that doesn't adequately represent its subject, or from misuse or misinterpretation, and asks whether the model can identify volatility.
- source_rank: 3
- proposed_action: Use the standard's definitions.
- applied: true
- fingerprint: 408865019902

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page. Use the standard's definitions.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Read again sentence by sentence. Each statement outside the examples is supported by a listed source or follows from one by arithmetic or logic. The examples are invented scenarios.
- sources_checked: ASB, ASOP No. 56, Modeling, s.2.6, 2.8-2.10, 3.1, 3.6 — https://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195-1.pdf (sha256 fba1fcec717852b4ce7611104841f39659e94cbe46f4dfb7d621b2cbf8e41f33); Understanding Actuarial Management: the actuarial control cycle, 2nd ed. (published excerpt: contents and Introduction), pp.5-6 — https://www.soa.org/globalassets/assets/files/pubs/book-understanding-act.pdf (sha256 38d894def2a563e9aab167631ce7426af6dc1020bf6909089247bd27dacc3642); SOA, FAP Module Objectives (2020), pp.9-11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11); CAPSA Guideline No. 7, Pension Plan Funding Policy, footnotes 2-3 on deterministic and stochastic projections — https://www.capsa-acor.org/Documents/View/1846 (sha256 5927bba0abd82213c1d18b9f00e6e62f7b87c7f22dd3e08a15b6ce15462ea33f); SOA, Pension Risk Transfer (June 2021), passage on stochastic forecasting — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf (sha256 e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f); SOA, Career Paths, table of examples — https://www.soa.org/future-actuaries/career-paths/ (sha256 8af4e3fe023513112c72173ec1704cfb34656fb0801af187501abc4a5573fa49)
