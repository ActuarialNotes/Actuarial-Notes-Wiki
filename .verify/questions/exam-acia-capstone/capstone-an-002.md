---
target: questions/exam-acia-capstone/capstone-an-002.md
created: 2026-12-25
---

## [F-001] The question doesn't say that a school and a library are among the buildings
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-26T00:00Z/chk3
- date: 2026-12-25
- severity: nit
- status: open
- locus: Question and part b
- claim: Part b asks about the school and the library.
- evidence: The question says only that there are 7 damaged buildings.
- source_rank: 5
- proposed_action: Add to the question: "Two of the 7 are a school and a library."
- applied: false
- fingerprint: b5efc48a9e47

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-26T00:00Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the question before reading the key, and the two agree. All 210 orders were listed in code: 10 have the school first and the library later, or 0.0476.
- sources_checked: Siegrist (randomservices.org), Combinatorial Structures, sha256:63ef90fd651593defb33d7772ecbe92f6198b6b655219a5cb726c76cdc393ccb — https://www.randomservices.org/random/foundations/Structures.html
