---
target: questions/exam-f1ret/f1ret-an-042.md
created: 2026-12-24
---

## [F-001] The Income Tax Regulations set 9.8 at age 52, not 12.90
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- severity: minor
- status: open
- locus: stem and part a
- claim: For her age, the Income Tax Regulations let the plan move $12.90 for each $1 of yearly pension
- evidence: The table in subsection 8517(1) gives a present value factor of 9.8 at age 52, and no age has a factor above 12.4. The stem calls 12.90 illustrative, but it also says the Regulations allow it. At 9.8 the most that can move is $215,600 and the excess is $125,400.
- source_rank: 1
- proposed_action: Use the printed factor, 9.8, and state that she is exactly 52: the answer becomes 125400, and the tax point in part c uses the same amount. Otherwise, say that the factor is invented and not the one in the Regulations.
- applied: false
- fingerprint: ba3486122d52

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before the answer was read. Part a recomputed from the factor given; that factor does not match the Regulations, see the finding.
- sources_checked: Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, s. 14, sha256:62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751 — https://www.ontario.ca/laws/statute/90p08; Ontario Regulation 909 under the Pension Benefits Act, s. 21.1, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/regulation/900909; Justice Canada, Income Tax Regulations, s. 8517(1), table, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-25T00:30Z/chk3
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The stem uses the printed factor, 9.8 at age 52, and says she turns 52 today. Part a is 125400 and part c uses the same amount.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T00:30Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The changed stem, answer, working and tax point only. Factor read in the table to subsection 8517(1): 9.6 at 51, 9.8 at 52, 10.0 at 53. 9.80 x 22,000 = 215,600 and 341,000 - 215,600 = 125,400 recomputed in code.
- sources_checked: Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, s. 14, sha256:62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751 — https://www.ontario.ca/laws/statute/90p08; Ontario Regulation 909 under the Pension Benefits Act, s. 21.1, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/regulation/900909; Justice Canada, Income Tax Regulations, s. 8517(1), table, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml
