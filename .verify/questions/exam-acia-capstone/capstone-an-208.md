---
target: questions/exam-acia-capstone/capstone-an-208.md
created: 2026-12-25
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:09Z/4a07
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before reading the key; every figure recomputed in code where there is one; the rule tested read in the source. Agrees with the key.
- sources_checked: Canada Business Corporations Act, R.S.C. 1985, c. C-44, ss. 102, 155, 158, 160, 161, 171, saved copy of the Justice Laws XML, sha256:698d6002af7b8d69aaa5c5820fd53c4fd4e9e2d627d92cdaae0f8e54628aa1f8 — https://laws-lois.justice.gc.ca/eng/acts/C-44/; Accounting Standards Board, About, sha256:3abf56bd1a0706a349f92d230b52d46998d96f8e94937baaaad2cea902390cae — https://www.frascanada.ca/en/acsb/about; Ontario Securities Commission, National Instrument 52-107, unofficial consolidation January 2016, Part 3, sha256:026a3278073ee933cea1e3d1ec8d10ab170a60d69518c06164e7cfb96185e87e — https://www.osc.ca/sites/default/files/pdfs/irps/ni_20160113_52-107_unofficial-consolidated.pdf; Canadian Public Accountability Board, home page, About CPAB, sha256:3abd289a1707fc3266e6eefd4f37a2aaa3cbd70f664ea51b6292d27ed61360f6 — https://cpab-ccrc.ca/

## [F-001] The source for item 4 is the wrong instrument
- entry_type: finding
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:31Z/81ba
- date: 2026-12-25
- severity: minor
- status: open
- locus: Source line
- claim: National Instrument 52-107, Part 3 is cited, and item 4 is about the filing deadline in National Instrument 51-102.
- evidence: NI 52-107 sets accounting principles and auditing standards and gives no filing deadline. Section 4.2 of NI 51-102 sets it: the 90th day after year-end, or the 120th for a venture issuer. The answer is right.
- source_rank: 1
- proposed_action: Cite National Instrument 51-102, section 4.2, as capstone-an-210 does. NI 52-107 can go.
- applied: false
- fingerprint: e3c69f27752c

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:31Z/81ba
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. A script comparison with the version checked before shows that only the Source line changed. Each source on it was opened and covers what the answer uses, except as noted in the finding. The Act was read from a saved copy of the Justice Laws XML, because the site refuses scripts. The filing deadline in item 4 was checked in NI 51-102, section 4.2.
- sources_checked: Canada Business Corporations Act, R.S.C. 1985, c. C-44, ss. 102, 155, 158, 160, 161, 171, saved copy of the Justice Laws XML, sha256:698d6002af7b8d69aaa5c5820fd53c4fd4e9e2d627d92cdaae0f8e54628aa1f8 — https://laws-lois.justice.gc.ca/eng/acts/C-44/; Accounting Standards Board, About, sha256:3abf56bd1a0706a349f92d230b52d46998d96f8e94937baaaad2cea902390cae — https://www.frascanada.ca/en/acsb/about; Ontario Securities Commission, National Instrument 52-107, unofficial consolidation January 2016, Part 3, sha256:026a3278073ee933cea1e3d1ec8d10ab170a60d69518c06164e7cfb96185e87e — https://www.osc.ca/sites/default/files/pdfs/irps/ni_20160113_52-107_unofficial-consolidated.pdf; Canadian Public Accountability Board, home page, About CPAB, sha256:3abd289a1707fc3266e6eefd4f37a2aaa3cbd70f664ea51b6292d27ed61360f6 — https://cpab-ccrc.ca/; Ontario Securities Commission, National Instrument 51-102 Continuous Disclosure Obligations, unofficial consolidation June 2023, Parts 4 and 5, sha256:0cfe8b96d862deefaa55a97d756ff8f85b8614cd8f01def2c301a07b1ca08b86 — https://www.osc.ca/sites/default/files/2025-08/ni_20230609_51-102_unofficial-consolidation.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:32Z/7856
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: NI 51-102 is now cited, and section 4.2 sets the deadline.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:32Z/7856
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Second recheck, after the Source line was corrected. Only that line changed since the last pass. The new source was opened and covers the item it is cited for.
- sources_checked: Canada Business Corporations Act, R.S.C. 1985, c. C-44, ss. 102, 155, 158, 160, 161, 171, saved copy of the Justice Laws XML, sha256:698d6002af7b8d69aaa5c5820fd53c4fd4e9e2d627d92cdaae0f8e54628aa1f8 — https://laws-lois.justice.gc.ca/eng/acts/C-44/; Accounting Standards Board, About, sha256:3abf56bd1a0706a349f92d230b52d46998d96f8e94937baaaad2cea902390cae — https://www.frascanada.ca/en/acsb/about; Ontario Securities Commission, National Instrument 52-107, unofficial consolidation January 2016, Part 3, sha256:026a3278073ee933cea1e3d1ec8d10ab170a60d69518c06164e7cfb96185e87e — https://www.osc.ca/sites/default/files/pdfs/irps/ni_20160113_52-107_unofficial-consolidated.pdf; Canadian Public Accountability Board, home page, About CPAB, sha256:3abd289a1707fc3266e6eefd4f37a2aaa3cbd70f664ea51b6292d27ed61360f6 — https://cpab-ccrc.ca/; Ontario Securities Commission, National Instrument 51-102 Continuous Disclosure Obligations, unofficial consolidation June 2023, section 4.2, sha256:0cfe8b96d862deefaa55a97d756ff8f85b8614cd8f01def2c301a07b1ca08b86 — https://www.osc.ca/sites/default/files/2025-08/ni_20230609_51-102_unofficial-consolidation.pdf
