---
target: questions/exam-gi-201/gi201-gifreu-2021f-q15.md
created: 2026-12-23
---

## [F-001] The BSCR formula was set as separate pieces with the sum signs run together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:30Z/9636
- date: 2026-12-23
- severity: nit
- status: open
- locus: part a, answer
- claim: The BSCR formula was set as separate pieces with the sum signs run together.
- evidence: Set as one formula with the symbols the SOA prints.
- source_rank: 1
- applied: true
- fingerprint: d4503d5998f6

## [F-002] The answer takes the smaller of 30% of the BSCR and the larger of gross earned premiums an
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:30Z/9636
- date: 2026-12-23
- severity: major
- status: open
- locus: part c, answer
- claim: The answer takes the smaller of 30% of the BSCR and the larger of gross earned premiums and technical provisions, with no percentage applied to premiums or provisions.
- evidence: Delegated Regulation (EU) 2015/35, Article 204: the operational risk charge is min(0.3 × BSCR, Op) + 0.25 × Exp_ul, where Op is the larger of a premium charge and a provisions charge. For non-life business these are 3% of earned premiums (plus 3% of premiums above 120% of the prior year) and 3% of technical provisions. The SOA answer is transcribed correctly.
- source_rank: 3
- proposed_action: Add a note: Op is the larger of 3% of non-life earned premiums and 3% of non-life technical provisions, not the full amounts.
- applied: false
- fingerprint: 68dbd4384665

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:30Z/9636
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's PDF.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:30Z/9636
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, points and answer compared word by word with the SOA's PDFs; answer compared with the standard or regulation cited; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA GI 201 curated questions, October 7, 2026, GIFREU, 2021f, Q15, p. 19, sha256:ca11d2cf229ed4fb18b45a69f2e565374f02b6ef4290c2c5ea6863c4243f9254 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-201-questions.pdf; SOA GI 201 curated solutions, GIFREU, 2021f, Q15, p. 33, sha256:7fb890ecb893518499afbbbebc9906413df9e812704f416680b03f37fb07944f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-201-solutions.pdf; Commission Delegated Regulation (EU) 2015/35, Article 204, as at 31 December 2020, sha256:61d39d8b2a44951b9945c92878208ab6cece5b880d5e5da425df8dc4563c4de3 — https://www.legislation.gov.uk/eur/2015/35/article/204/2020-12-31/data.xml
- note: The question, points and answer match the SOA's. There is nothing to calculate. 1 point in the SOA's own text is noted as open.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/c8b2
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The SOA's words are kept. An editor's note beside the answer now gives the correction, and it agrees with the source.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:43Z/c8b2
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's note compared with the source it cites, and its place in the answer
- sources_checked: SOA GI 201 curated questions, October 7, 2026, GIFREU, 2021f, Q15, p. 19, sha256:ca11d2cf229ed4fb18b45a69f2e565374f02b6ef4290c2c5ea6863c4243f9254 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-201-questions.pdf; SOA GI 201 curated solutions, GIFREU, 2021f, Q15, p. 33, sha256:7fb890ecb893518499afbbbebc9906413df9e812704f416680b03f37fb07944f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-201-solutions.pdf; Commission Delegated Regulation (EU) 2015/35, Article 204, as at 31 December 2020, sha256:61d39d8b2a44951b9945c92878208ab6cece5b880d5e5da425df8dc4563c4de3 — https://www.legislation.gov.uk/eur/2015/35/article/204/2020-12-31/data.xml
- note: Only the editor's note was added since the last check. It sits beside the answer it corrects and says what the source says.
