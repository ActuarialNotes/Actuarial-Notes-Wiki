---
target: Concepts/External Force.md
created: 2026-12-23
---

## [F-001] Unsourced effects in the table of categories
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Table of five categories
- claim: Each category has the stated effect on actuarial work, such as attitudes to saving changing claim behaviour.
- evidence: The SOA's module objectives and the contents of Understanding Actuarial Management, chapter 5, support the five categories and the examples, but don't state these effects.
- source_rank: 3
- proposed_action: Remove the column and keep the sourced examples.
- applied: true
- fingerprint: 0fdd392b8789

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page. Remove the column and keep the sourced examples.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Definition and five categories read in the SOA objectives; examples matched to the contents of Understanding Actuarial Management, chapter 5; present values recomputed.
- sources_checked: SOA, FAP Module Objectives (2020), pp.21, 23-25 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11); SOA, Actuarial Science Foundations Module Objectives (2026), External Forces 1-4 — https://www.soa.org/globalassets/assets/files/edu/asf-objectives.pdf (sha256 5051f1a7a4bf94e25664b77b90fa1586b8c5836396954b752ce912d18d55ded9); Understanding Actuarial Management: the actuarial control cycle, 2nd ed. (published excerpt: contents and Introduction), pp.4-5; contents of ch.5 — https://www.soa.org/globalassets/assets/files/pubs/book-understanding-act.pdf (sha256 38d894def2a563e9aab167631ce7426af6dc1020bf6909089247bd27dacc3642); CAS Enterprise Risk Management Committee, Overview of Enterprise Risk Management (2003), pp.113-114 — https://www.casact.org/pubs/forum/03sforum/03sf099.pdf (sha256 f433c8300785640b2f4fd168d3b38878d1bfbc9b9f8f74c08e43de8e98982efd)

## [F-002] Statements about how forces act had no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Control cycle and change sections, closing paragraph and warning
- claim: An ageing workforce prompts pension questions, longer lives delay life insurance claims, risk is greatest for long fixed promises, and internal weaknesses are not external forces.
- evidence: The SOA's module objectives and the introduction to Understanding Actuarial Management were read for each statement and don't make them.
- source_rank: 3
- proposed_action: Cut these statements or replace them with what the sources say.
- applied: true
- fingerprint: 57ad652488bb

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page. Cut these statements or replace them with what the sources say.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Each sentence outside the examples matched to a passage in the SOA objectives, the textbook's introduction and contents, the CAS overview or ASOP No. 56. The examples are invented scenarios; the present values were recomputed.
- sources_checked: SOA, FAP Module Objectives (2020), pp.21, 23-25 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11); SOA, Actuarial Science Foundations Module Objectives (2026), External Forces 1-4 — https://www.soa.org/globalassets/assets/files/edu/asf-objectives.pdf (sha256 5051f1a7a4bf94e25664b77b90fa1586b8c5836396954b752ce912d18d55ded9); Understanding Actuarial Management: the actuarial control cycle, 2nd ed. (published excerpt: contents and Introduction), pp.4-5; contents of ch.5 — https://www.soa.org/globalassets/assets/files/pubs/book-understanding-act.pdf (sha256 38d894def2a563e9aab167631ce7426af6dc1020bf6909089247bd27dacc3642); CAS Enterprise Risk Management Committee, Overview of Enterprise Risk Management (2003), pp.113-114 — https://www.casact.org/pubs/forum/03sforum/03sf099.pdf (sha256 f433c8300785640b2f4fd168d3b38878d1bfbc9b9f8f74c08e43de8e98982efd); ASB, ASOP No. 56, Modeling, s.3.1.1, 3.6.1 — https://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195-1.pdf (sha256 fba1fcec717852b4ce7611104841f39659e94cbe46f4dfb7d621b2cbf8e41f33)
