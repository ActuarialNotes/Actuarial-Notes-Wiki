---
target: Concepts/Fair Value.md
created: 2026-12-23
---

## [F-001] Asset category sentence had no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: Fair value in the accounts, last sentence
- claim: The choice of asset category affects how well movements in assets and liabilities offset each other in income.
- evidence: IFRS 9 para 4.1.5 allows an asset to be designated at fair value through profit or loss if that eliminates or significantly reduces an accounting mismatch. The page did not mention this option. The sentence now states it.
- source_rank: 1
- applied: true
- fingerprint: 4ac2405b33c3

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
- confidence: high
- checks_run: Definition, market, inputs, hierarchy, asset categories and insurance contract measurement against the standards' text in the EU regulation; bond recomputed (956.71); links; objective lines of GH-201C and F2FIE
- sources_checked: IFRS 13 Fair Value Measurement, About page (IFRS Foundation), About — https://www.ifrs.org/issued-standards/list-of-standards/ifrs-13-fair-value-measurement/ (sha256 a23b46dbe9803bb240abf447fcf1ee93aed857cff7481ef701c745912fabd784); Good General Insurance (International) Limited, illustrative disclosures (EY, May 2026), accounting policies 2.5(f) and 2.5(j); IFRS 17 policies — https://www.ey.com/content/dam/ey-unified-site/ey-com/en-gl/technical/ifrs-technical-resources/documents/en-gl-good-general-insurance-05-2026.pdf (sha256 80fb5d1cc9ebafffcd3b55796e1241245f13e3b90a7cda188f55efb0f8f43ccf); RSM IFRS Insurance Limited illustrative annual report, 31 December 2025 (RSM), accounting policies; Note 33 — https://www.rsm.global/sites/default/files/media/PDF/Pinnacle%20IFRS%20Insurance%20Limited%20-%20Annual%20Report%20-%2031122025.pdf (sha256 55a4ec692c2b87d947ec62c1aa2442e6771bed97748259f123e819a936d173c7); Commission Regulation (EU) 2023/1803, consolidated text, IFRS 13 paras 2-3, 9, 16, 24, 72-90, B35-B36; IFRS 9 paras 4.1.1-4.1.5; IFRS 17 para 32 — http://publications.europa.eu/resource/celex/02023R1803-20240109 (sha256 9c7ca00da50c8b2f01865f01ce1986d65c70f8c267db4300218d58b226ee2bb6)

## [F-002] Exceptions to other comprehensive income missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/4857
- date: 2026-12-23
- severity: minor
- status: open
- locus: Fair value in the accounts, table
- claim: All fair value changes on a debt investment in the second category go to other comprehensive income.
- evidence: IFRS 9 para 5.7.10 sends impairment gains and losses and foreign exchange gains and losses elsewhere. The table now names both exceptions.
- source_rank: 1
- applied: true
- fingerprint: 09170dd96698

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
- confidence: high
- checks_run: Second read, sentence by sentence: every statement traced to a source below, to arithmetic from one, or to an example; unsupported sentences cut or reworded. Earlier checks: Definition, market, inputs, hierarchy, asset categories and insurance contract measurement against the standards' text in the EU regulation; bond recomputed (956.71); links; objective lines of GH-201C and F2FIE
- sources_checked: IFRS 13 Fair Value Measurement, About page (IFRS Foundation), About — https://www.ifrs.org/issued-standards/list-of-standards/ifrs-13-fair-value-measurement/ (sha256 a23b46dbe9803bb240abf447fcf1ee93aed857cff7481ef701c745912fabd784); Good General Insurance (International) Limited, illustrative disclosures (EY, May 2026), accounting policies 2.5(f) and 2.5(j); IFRS 17 policies — https://www.ey.com/content/dam/ey-unified-site/ey-com/en-gl/technical/ifrs-technical-resources/documents/en-gl-good-general-insurance-05-2026.pdf (sha256 80fb5d1cc9ebafffcd3b55796e1241245f13e3b90a7cda188f55efb0f8f43ccf); RSM IFRS Insurance Limited illustrative annual report, 31 December 2025 (RSM), accounting policies; Note 33 — https://www.rsm.global/sites/default/files/media/PDF/Pinnacle%20IFRS%20Insurance%20Limited%20-%20Annual%20Report%20-%2031122025.pdf (sha256 55a4ec692c2b87d947ec62c1aa2442e6771bed97748259f123e819a936d173c7); Commission Regulation (EU) 2023/1803, consolidated text, IFRS 13 paras 2-3, 9, 16, 24, 57, 61-67, 72-90, B13, B35-B36; IFRS 9 paras 4.1.1-4.1.5, 5.7.10; IFRS 17 paras 32-33 — http://publications.europa.eu/resource/celex/02023R1803-20240109 (sha256 9c7ca00da50c8b2f01865f01ce1986d65c70f8c267db4300218d58b226ee2bb6)
