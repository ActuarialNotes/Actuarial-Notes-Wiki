---
target: questions/exam-f1ret/f1ret-an-146.md
created: 2026-12-24
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before the answer was read. The key follows from the aggregate equation when experience matches the assumptions.
- sources_checked: SOA, Exam RET 201 curated past exam solutions, RETFRC Spring 2023 Q5, pp. 39-40 (aggregate), sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf

## [F-001] The value of future pay does not always shrink in a closed plan
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-25T21:00Z/chk3
- date: 2026-12-25
- severity: nit
- status: open
- locus: Explanation, option A
- claim: Future pay does shrink, and so does the unfunded cost, in the same proportion.
- evidence: Projected in code at 5% interest and 3% pay growth with every assumption met, a closed group aged 30 to 57 has a falling present value of future pay. In one aged 25 to 28 it rises for at least 11 years. The unfunded cost moves in the same proportion in both, so the rate holds and the key is still C.
- source_rank: 5
- proposed_action: Write: "Fewer years of pay are left, but the unfunded cost changes in the same proportion as the value of future pay."
- applied: false
- fingerprint: dd2fa35d2930

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T21:00Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The reworded sentence only, against the formula and Concepts/Aggregate Cost Method, which says the same. Three closed groups projected in code: the rate holds in each, and the effect of a fixed loss on the rate grows each year in the groups aged 30 to 57 and 50 to 59. In one aged 25 to 28 it does not at first, which "as the members near retirement" now allows for. Option A has the same point in a nit.
- sources_checked: SOA, Exam RET 201 curated past exam solutions, RETFRC Spring 2023 Q5, pp. 39-40 (aggregate), sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf
