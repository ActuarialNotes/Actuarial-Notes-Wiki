---
target: questions/exam-gi-201/gi201-giadv-2021f-q2.md
created: 2026-12-23
---

## [F-001] The formula for the target total rate of return was missing, so the part a answer opened w
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:30Z/97cc
- date: 2026-12-23
- severity: minor
- status: open
- locus: parts a and b, answer
- claim: The formula for the target total rate of return was missing, so the part a answer opened with "= 2%". A line break also split the list of symbols in part b.
- evidence: The SOA solution prints Target total rate of return (TRR) = Risk-free rate + Insurer's beta × Market risk premium above the figures.
- source_rank: 1
- applied: true
- fingerprint: eeceb91f87bc

## [F-002] The answer prints owner's equity as "500
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:30Z/97cc
- date: 2026-12-23
- severity: nit
- status: open
- locus: part b, answer
- claim: The answer prints owner's equity as "500.000".
- evidence: The question gives 500,000, and the result of -3.0% uses 500,000. The SOA prints 500.000.
- source_rank: 1
- proposed_action: Add a note: read 500,000.
- applied: false
- fingerprint: 29533fbbd8d2

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:30Z/97cc
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's PDF.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:30Z/97cc
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, points and answer compared word by word with the SOA's PDFs; figures recomputed; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA GI 201 curated questions, October 7, 2026, GIADV, 2021f, Q2, p. 45, sha256:ca11d2cf229ed4fb18b45a69f2e565374f02b6ef4290c2c5ea6863c4243f9254 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-201-questions.pdf; SOA GI 201 curated solutions, GIADV, 2021f, Q2, p. 75, sha256:7fb890ecb893518499afbbbebc9906413df9e812704f416680b03f37fb07944f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-201-solutions.pdf
- note: The question, points and answer match the SOA's. Every calculation was worked again: 9.0% and -3.0%. 1 point in the SOA's own text is noted as open.
