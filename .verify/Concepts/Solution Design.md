---
target: Concepts/Solution Design.md
created: 2026-12-23
---

## [F-001] List of risk treatments had no full source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Matching the solution to the risk
- claim: The ways of dealing with risk are avoid, reduce, share, transfer and keep.
- evidence: The CAS Overview of Enterprise Risk Management (2003), p.114, lists avoid, retain and finance, reduce, transfer, and exploit.
- source_rank: 3
- proposed_action: Use the published list and name it.
- applied: true
- fingerprint: 7af69a96537a

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page. Use the published list and name it.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: Stage, order of work and reinvestment problem read in the SOA objectives; annuity case and client's needs read in Understanding Actuarial Management, pp.3-7; risk treatments read in the CAS overview.
- sources_checked: SOA, FAP Module Objectives (2020), pp.11, 26-28 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11); SOA, Actuarial Science Foundations Module Objectives (2026), Actuarial Solutions 1-6 — https://www.soa.org/globalassets/assets/files/edu/asf-objectives.pdf (sha256 5051f1a7a4bf94e25664b77b90fa1586b8c5836396954b752ce912d18d55ded9); Understanding Actuarial Management: the actuarial control cycle, 2nd ed. (published excerpt: contents and Introduction), pp.3-7; contents 6.4, 8.3 — https://www.soa.org/globalassets/assets/files/pubs/book-understanding-act.pdf (sha256 38d894def2a563e9aab167631ce7426af6dc1020bf6909089247bd27dacc3642); CAS Enterprise Risk Management Committee, Overview of Enterprise Risk Management (2003), p.114, Treat/Exploit Risks — https://www.casact.org/pubs/forum/03sforum/03sf099.pdf (sha256 f433c8300785640b2f4fd168d3b38878d1bfbc9b9f8f74c08e43de8e98982efd)

## [F-002] Several statements about design had no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:11Z/f5cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Steps, treatment of risk, what makes a design succeed, warning
- claim: Options are described precisely enough to be costed, assumptions cover what the data can't settle, a risk is avoided by leaving it out of the cover, and a design leaves room through adjustable premiums.
- evidence: The SOA's module objectives say data are used to decide which assumptions are appropriate. Neither they nor the introduction to Understanding Actuarial Management make the other statements.
- source_rank: 3
- proposed_action: Cut these statements or replace them with what the sources say.
- applied: true
- fingerprint: 9c0b10518625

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
- checks_run: Each sentence outside the examples matched to a passage in the SOA objectives, the textbook's introduction and contents, the CAS overview or ASOP No. 56. The examples are invented scenarios.
- sources_checked: SOA, FAP Module Objectives (2020), pp.11, 26-28 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11); SOA, Actuarial Science Foundations Module Objectives (2026), Actuarial Solutions 1-6 — https://www.soa.org/globalassets/assets/files/edu/asf-objectives.pdf (sha256 5051f1a7a4bf94e25664b77b90fa1586b8c5836396954b752ce912d18d55ded9); Understanding Actuarial Management: the actuarial control cycle, 2nd ed. (published excerpt: contents and Introduction), pp.3-7; contents 6.4, 8.3 — https://www.soa.org/globalassets/assets/files/pubs/book-understanding-act.pdf (sha256 38d894def2a563e9aab167631ce7426af6dc1020bf6909089247bd27dacc3642); CAS Enterprise Risk Management Committee, Overview of Enterprise Risk Management (2003), pp.113-114 — https://www.casact.org/pubs/forum/03sforum/03sf099.pdf (sha256 f433c8300785640b2f4fd168d3b38878d1bfbc9b9f8f74c08e43de8e98982efd); ASB, ASOP No. 56, Modeling, s.3.1.1, 3.6.1 — https://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195-1.pdf (sha256 fba1fcec717852b4ce7611104841f39659e94cbe46f4dfb7d621b2cbf8e41f33)
