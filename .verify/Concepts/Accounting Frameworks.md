---
target: Concepts/Accounting Frameworks.md
created: 2026-10-10
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-10T21:00Z/dv06
- date: 2026-10-10
- status_set: verified
- confidence: high
- checks_run: SAP prescribed or permitted by domiciliary state, solvency, conservatism, nonadmitted assets, acquisition costs expensed: Odomirok PDF pp.9-10, Preamble ¶18-20. Primary users regulators, ability to pay claims: Preamble ¶20, ¶30. Statement list (balance sheet, summary of operations, changes in capital and surplus, cash flow): Preamble ¶31. Loss reserves and UPR net of reinsurance: Odomirok PDF pp.12, 38 ('net loss reserves, net unearned premium ... are net of reinsurance'). GAAP: FASB set, SEC oversight, public and privately held companies, matching, DAC: Odomirok PDF pp.9-10; gross with recoverable asset: PDF pp.12, 306. Primary users investors, lenders, creditors; regulators not primary; management obtains information internally: CON8 OB2, OB5, OB9, OB10. IFRS by IASB, used outside the U.S., reaching U.S. subsidiaries/parents of IFRS filers: Odomirok PDF p.11; IFRS 17 effective for periods beginning on or after 1 January 2023: IFRS Foundation page. Tax: starts from SAP income, adjustments accelerate income via reserve discounting and UPR reduction, may be more or less conservative: Odomirok PDF p.10. Economic basis for surplus needs: Odomirok PDF p.25. GASB for state and local governments, actuary for public sector: PDF p.10. Example 2 recomputed: 500-120 = 380 SAP; GAAP liability 500, assets 900+120 = 1,020; equity 520 on both; agrees, and the net-for-SAP/gross-for-GAAP comparison follows Odomirok PDF p.12 word for word in substance. Links resolve.
- sources_checked: Odomirok, McFarlane, Kennedy & Brenden, Financial Reporting Through the Lens of a Property/Casualty Actuary (CAS, 2014), Ch.1 pp.8-11, Ch.2 p.12, p.25 (printed 7-11, 24), Ch.22 pp.302-306, sha256:eee4cf26c25cc24d4802029ecc44bbc9b419f2bfa9d1859e6e808884a0ec04e6 — https://www.casact.org/sites/default/files/database/studynotes_odomirok-etal_financial-reportingv4.pdf; NAIC, Accounting Practices and Procedures Manual, as of March 2025, Part 1 (Indiana DOI copy), Preamble ¶17-20, ¶30-31, ¶36 (PDF pp.34-37), sha256:a29e7223b53854eff1beb79c3fd6a969c54529d2dacc74510ea122a5c7b4ad13 — https://www.in.gov/idoi/files/INDAP25-Pt-1.pdf; FASB, Concepts Statement No. 8, Conceptual Framework for Financial Reporting (as amended), OB2, OB5, OB9, OB10 (PDF pp.11-13), sha256:30fc0735a3362490d5708953fbbb78ee9e6baf2e05fa02efd1e753d5aa2effae — https://storage.fasb.org/Concepts_Statement_No._8_(As_Amended).pdf; IFRS Foundation, IFRS 17 Insurance Contracts standard page (fetched 2026-10-10), sha256:ed3f063f8346f9f29d379aa4eaa2a0c56d1df5bf5d82e05e2a175305c14ebac9 — https://www.ifrs.org/issued-standards/list-of-standards/ifrs-17-insurance-contracts/
- note: No findings.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T23:03Z/d840
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every example recomputed in a script and agrees. New IFRS 17 and U.S. GAAP table read line by line against IFRS 17 and the EFRAG paper: discounting in limited cases, no explicit margin, successful acquisition costs only, premium deficiency first writes off deferred costs. Sections outside the new one are as verified on 2026-10-10 and were read again.
- sources_checked: IFRS 17 as adopted by Regulation (EU) 2021/2036, ¶55, 59, 78, 86 and Appendix A, sha256:c3fd00c0bff726d1886fffc0404815217cba23a84d155d681cfbf9fa631ec315 — https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32021R2036; EFRAG, Summary of US GAAP requirements for insurance and comparison with IFRS 17 (TEG paper 05-06, March 2020), ¶12-41, sha256:aa5b2e0698b924ac1adaa27f17e814bd897313006af02edc6a81406d1e7c87e5 — https://efrag.org/system/files/sites/webpublishing/Meeting%20Documents/1912072022590542/05-06%20-%20US%20GAAP%20updated%20March%202020%20-%20EFRAG%20TEG%2020-03-05.pdf; Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary (CAS, 2014), printed pp.8-11, 302-306, sha256:eee4cf26c25cc24d4802029ecc44bbc9b419f2bfa9d1859e6e808884a0ec04e6 — https://www.casact.org/sites/default/files/database/studynotes_odomirok-etal_financial-reportingv4.pdf; NAIC, Accounting Practices and Procedures Manual, March 2025, Part 1 (Indiana DOI copy), Preamble ¶17-31, SSAP 65 ¶10, SSAP 71 ¶2, sha256:a29e7223b53854eff1beb79c3fd6a969c54529d2dacc74510ea122a5c7b4ad13 — https://www.in.gov/idoi/files/INDAP25-Pt-1.pdf
- note: The table now says no explicit margin, since EFRAG describes the U.S. GAAP margin as implicit.
