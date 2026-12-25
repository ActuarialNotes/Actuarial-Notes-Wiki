---
target: questions/exam-6u/cas6u-an-072.md
created: 2026-12-25
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-an
- run_id: 2026-12-25T22:26Z/19d9
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before reading the key; figures recomputed in code; each rule read in the source. Agrees with the key. Part c was read in SSAP Nos. 55 and 65, since the chapter cited does not give the statutory side.
- sources_checked: Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary (CAS, 2020), Chapter 24, pp. 339 to 341, sha256:d35e87ed0e674d7e0d52b225dcc1683f6553073e1c89f106f05f5cb80cea8aa7 — https://www.casact.org/sites/default/files/2021-03/6C_CAS_Financial_Reporting.pdf; IFRS 17, paras 14 to 24, 32, 37, 38, 40, 47, as adopted in Commission Regulation (EU) 2023/1803, consolidated 30 July 2025, sha256:a2ac21328906593e998b16d5b69f377047007920cce6c0c15b7b10ae8a7425ca — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02023R1803-20250730; NAIC SSAP No. 55 paras 11 and 13 and SSAP No. 65 para 10, reproduced in American Academy of Actuaries, COPLFR Practice Note 2025, Appendix IV, PDF pp. 253 and 326, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf

## [F-001] The source cited does not give the statutory side of part c
- entry_type: finding
- author: agent:validate-chk-6u-an
- run_id: 2026-12-25T22:26Z/19d9
- date: 2026-12-25
- severity: minor
- status: open
- locus: Part c explanation and Source line
- claim: Statutory loss reserves are generally not discounted and have no separate provision for uncertainty, cited to Odomirok Chapter 24.
- evidence: Chapter 24 covers IFRS only. Both points are in the statements on the syllabus: SSAP No. 65 para 10 (reserves shall not be discounted, except tabular reserves) and SSAP No. 55 para 13 (no specific requirement to include a provision for adverse deviation). A company may still carry an explicit margin (Practice Note, PDF p. 98). Read in NAIC SSAP No. 55 paras 11 and 13 and SSAP No. 65 para 10, reproduced in American Academy of Actuaries, COPLFR Practice Note 2025, Appendix IV, PDF pp. 253 and 326, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf
- source_rank: 1
- proposed_action: Second bullet: "IFRS 17 adds an explicit risk adjustment for uncertainty. Statutory accounting does not specifically require a provision for adverse deviation." Add to the Source line: NAIC, SSAP No. 55, paragraph 13, and SSAP No. 65, paragraph 10, both in Appendix IV of the COPLFR Practice Note (2025).
- applied: false
- fingerprint: 9b192b9f1023

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-orsa
- run_id: 2026-12-25T22:30Z/30bd
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The second bullet now follows SSAP No. 55, paragraph 13, and the Source line names both statements and where they are reproduced.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-orsa
- run_id: 2026-12-25T22:30Z/30bd
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Both margins recomputed in code (60, and -20 floored at zero with a loss of 20). Part c read against SSAP Nos. 55 and 65. Parts a and b agree with Chapter 24.
- sources_checked: Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary (CAS, 2020), Chapter 24, pp. 339 to 341, sha256:d35e87ed0e674d7e0d52b225dcc1683f6553073e1c89f106f05f5cb80cea8aa7 — https://www.casact.org/sites/default/files/2021-03/6C_CAS_Financial_Reporting.pdf; IFRS 17, paras 14 to 24, 32, 37, 38, 40, 47, as adopted in Commission Regulation (EU) 2023/1803, consolidated 30 July 2025, sha256:a2ac21328906593e998b16d5b69f377047007920cce6c0c15b7b10ae8a7425ca — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02023R1803-20250730; American Academy of Actuaries, COPLFR Practice Note 2025, Appendix IV, SSAP No. 55 paras 11 and 13, PDF p. 253, and SSAP No. 65 para 10, PDF p. 326, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-orsa
- run_id: 2026-12-25T22:30Z/30bd
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Both margins recomputed in code (60, and -20 floored at zero with a loss of 20). Part c read against SSAP Nos. 55 and 65. Parts a and b agree with Chapter 24.
- sources_checked: Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary (CAS, 2020), Chapter 24, pp. 339 to 341, sha256:d35e87ed0e674d7e0d52b225dcc1683f6553073e1c89f106f05f5cb80cea8aa7 — https://www.casact.org/sites/default/files/2021-03/6C_CAS_Financial_Reporting.pdf; IFRS 17, para 16, as adopted in Commission Regulation (EU) 2023/1803, consolidated 30 July 2025, sha256:2d3008c8d478ce28ab66694063abbaa3db0a7ef80162449a564e08ffad267670 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02023R1803-20250730; American Academy of Actuaries, COPLFR Practice Note 2025, Appendix IV, SSAP No. 55 paras 11 and 13, PDF p. 253, and SSAP No. 65 para 10, PDF p. 326, sha256:299cb328818f8669014180a0e1c8543121996b2f9c94f83ea0d8f131d3afe4c3 — https://actuary.org/wp-content/uploads/2025/12/casualty-practice-note-pcloss2025.pdf
- note: Replaces the entry above, whose IFRS 17 source carried the hash and paragraphs of the earlier check. This check read paragraph 16 in the copy named here.
