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

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The page now says closing the plan does not change the rate by itself. Shown from the formula, and by projecting two closed groups for 15 years in code: the rate held in both. It agrees with f1ret-an-146.

## [F-002/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The page now says a new member lowers the rate when that member's own cost is below the group's rate. That follows from the formula: adding a member moves the ratio toward the member's own ratio.

## [F-003] The effect of a loss grows each year only once future pay is shrinking
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- severity: nit
- status: open
- locus: Gains and losses, last paragraph, last two sentences
- claim: After a plan closes, each later loss is spread over less future pay, so the same loss raises the rate by more each year
- evidence: In a closed group aged 30 to 57, projected at 5% interest and 3% pay growth, this holds every year. In one aged 25 to 28, the present value of future pay grows for about 12 years, so the same dollar loss raises the rate by slightly less at first.
- source_rank: 5
- proposed_action: Optional: add "as the members near retirement". The explanation of f1ret-an-146 has the same wording.
- applied: false
- fingerprint: 449434f66101

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck of the paragraph on how the rate changes, by a checker who did not word it, against the formula, a projection in code and f1ret-an-146. The rest is unchanged since the last pass, which read the whole page.
- sources_checked: SOA, Exam RET 201 curated past exam solutions, aggregate cost method, pp. 9-10 and 39-40, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf; Ontario Regulation 909 under the Pension Benefits Act, subsection 14(8.1), sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/regulation/900909

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:38Z/a663
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: The sentence now opens with "As the members near retirement". Four closed groups projected in code, with and without terminations: once future pay starts to fall it falls every year to the last retirement, so the same loss raises the rate by more each year. It may grow at first in a very young group, which the new wording allows for.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:38Z/a663
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Whole page read. The paragraph on new members and closing was checked against the formula and by projecting four closed groups: the rate holds until the last member retires, and a loss weighs more as the members near retirement. The example recomputes: 10%, 2.80, 12% and 3.36.
- sources_checked: SOA, Exam RET 201 curated past exam solutions, aggregate cost method, pp. 9-10 and 38-40, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf; Winklevoss, Pension Mathematics with Numerical Illustrations, 2nd ed. (Pension Research Council), ch. 10, p. 147, sha256:74fba6d0b52a402134af346bf0d254c1ecdecbb8cbe20a8f29ee77e7f7e6c10e — https://pensionresearchcouncil.wharton.upenn.edu/wp-content/uploads/2015/09/0-8122-3196-1-10.pdf; Ontario Regulation 909 under the Pension Benefits Act, subsection 14(8.1), sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/regulation/900909
