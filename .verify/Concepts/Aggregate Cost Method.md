---
target: Concepts/Aggregate Cost Method.md
created: 2026-12-24
---

## [F-001] Closing a plan doesn't make the rate climb
- entry_type: finding
- author: agent:validate-chk3
- date: 2026-12-24
- severity: major
- status: open
- locus: Gains and losses, last paragraph, last sentence
- claim: If the plan closes, the future pay shrinks each year and the rate climbs steeply.
- evidence: From the page's own formula, a closed group whose experience matches the assumptions keeps the same rate: the unfunded benefits and the future pay shrink in the same proportion. A closed group projected for 16 years in code held its rate at 10.4656% throughout. The question f1ret-an-146 has 'it rises' as a wrong answer for this case. What closure changes is that a loss is spread over less pay each year.
- source_rank: 5
- proposed_action: Write: "Closing the plan doesn't change the rate by itself. Each later loss is spread over less future pay, so the same loss raises the rate by more each year."
- applied: false
- fingerprint: af6cf88ddf95

## [F-002] Why new members lower the rate
- entry_type: finding
- author: agent:validate-chk3
- date: 2026-12-24
- severity: minor
- status: open
- locus: Gains and losses, last paragraph, second sentence
- claim: New members bring future pay with little unfunded benefit, and the rate falls.
- evidence: A new member arrives with no assets, so the whole of the projected benefit is unfunded. The rate falls only if the new member's own cost, as a share of future pay, is below the group's rate.
- source_rank: 5
- proposed_action: Write: "A new member whose own cost is below the group's rate, as is usual for a young member, brings the rate down."
- applied: false
- fingerprint: 08d0479ccca4

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk3
- date: 2026-12-24
- status_set: in_review
- checks_run: Whole page read. The formula matches the SOA solutions; subsection 14(8.1) read in the Regulation; the example recomputed (10%, 2.80, 12%, 3.36). In review because of the sentence on closed plans.
- sources_checked: SOA, Exam RET 201 curated past exam solutions, aggregate cost method, pp. 9-10 and 39-40, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf; Ontario Regulation 909 under the Pension Benefits Act, subsection 14(8.1), sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/regulation/900909
