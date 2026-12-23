---
target: Concepts/Legal Risk.md
created: 2026-12-23
---

## [F-001] Insured plans said to be tested under another discrimination rule
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:33Z/a0a1
- date: 2026-12-23
- severity: minor
- status: open
- locus: Insured and self-insured plans, table
- claim: A fully insured plan that favours the highly paid is tested under a different rule.
- evidence: 26 USC 105(h) taxes highly paid employees only under a self-insured plan. No source on the page supports a rule in force for insured plans.
- source_rank: 1
- proposed_action: Say that the tax rule does not apply to an insured plan.
- applied: true
- fingerprint: 9bce5492d034

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:33Z/a0a1
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page from the source named in the finding.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:33Z/a0a1
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every statement compared with the source; example recomputed in code; links and page shape
- sources_checked: 12 CFR 3.101(b), Operational risk, sha256:f9f0dcb20d309e1e73e605fed39e502fe1f4cee3595308b66e7864df5e8d9395 — https://www.law.cornell.edu/cfr/text/12/3.101; Cornell LII Wex, contra proferentem, sha256:f77d4214d60b6388969e9664ff5273b90e43cebe2e0ae9523cee884e56de75d8 — https://www.law.cornell.edu/wex/contra_proferentem; 29 USC 1144(a), (b)(2), sha256:df2e6960a69f037174ac8adba0703c433069dae7cab479c3c5ac94f79c913b05 — https://www.law.cornell.edu/uscode/text/29/1144; 29 USC 1104(a)(1), sha256:c41884f90446e9f75256cf0b89d094130d745a69718827c1cdebb573bdbe3e6a — https://www.law.cornell.edu/uscode/text/29/1104; 29 USC 1109(a), sha256:0367782c69cbbc2522e78bb6f9699475ab7dd26386d5c0a047a5d1072df8b410 — https://www.law.cornell.edu/uscode/text/29/1109; 29 USC 1132(a)(1), sha256:1fb3bb23d3f486930db9cda9afc98d3955508a52083508bb0f8eaff095c5f0c6 — https://www.law.cornell.edu/uscode/text/29/1132; 26 USC 4980H, sha256:460bcd772ff5ef8fe8f129a65b690cfbd1a73e87e3b893bedb67c536052dccef — https://www.law.cornell.edu/uscode/text/26/4980H; IRS, Questions and answers on employer shared responsibility (2023 amounts; 95 percent test), sha256:af899894ce941a542b7a41868452439fc3ff7559efb9988a2c7692fb91d49300 — https://www.irs.gov/affordable-care-act/employers/questions-and-answers-on-employer-shared-responsibility-provisions-under-the-affordable-care-act; 26 USC 105(h), sha256:276c2dedf302cc70692a9401a20a9e850576c70f76cbb61df76c08ab0c3fffc8 — https://www.law.cornell.edu/uscode/text/26/105; 26 USC 79(d), sha256:d19fc0939124c07b44e88a60de3e687d4a9103514cdca5fa1120b4083f26b786 — https://www.law.cornell.edu/uscode/text/26/79; 45 CFR 146.145(b)(3), limited excepted benefits, sha256:df064351c428a9ed846ebcc9b63c09dcce72e53d657626d6828bd873a3a832df — https://www.law.cornell.edu/cfr/text/45/146.145; CMS, Prescription Drug Data Collection, sha256:306f7b396fa88d0866bdf7aac43bec5e663f5e860f01755fa479bbe6f3199335 — https://www.cms.gov/marketplace/about/oversight/other-insurance-protections/prescription-drug-data-collection-rxdc; SOA, The Role of the Actuary in Self-Insurance (2018), sections 2-4 and 6, incl. mental health parity, sha256 of the zip:adeb31907cf1f24ceba865ab5bde0f3049a6dd3df1ad1a89b2d81782df28a1bd — https://www.soa.org/globalassets/assets/files/communities/health/archived/2018/self-insurance-strategic-report.zip
