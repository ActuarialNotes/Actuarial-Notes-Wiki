---
target: Concepts/Allowable Surplus.md
created: 2026-12-24
---

## [F-001] The old 20% was not the whole test
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- severity: nit
- status: open
- locus: Last lines, "The limit rose from 20% to 25% in 2010"
- claim: The page says the limit rose from 20% to 25% in 2010.
- evidence: CRA registered pension plan FAQ, question 28: the change raised the ceiling in 147.2(2)(d)(ii) from 20% to 25% of liabilities and also repealed (iii), a second ceiling. The CRA describes the overall change as "from 10 per cent to 25 per cent".
- source_rank: 1
- proposed_action: Say that before 2010 the ceiling was 20%, with a second, usually lower, ceiling of about 10%, and that one 25% limit replaced both.
- applied: false
- fingerprint: d95c0e823f07

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Whole page read. Each rule, limit and date compared with the Act, the Regulations and the CRA document cited, and every example worked again from its inputs.
- sources_checked: Justice Canada, Income Tax Act, 147.2(2)(d), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Canada Revenue Agency, Registered pension plans, frequently asked questions, question 28, sha256:2b0ffd72d66f8e3389dfb8df618ccbaa245779543b76c6fe5d8977bc2fd98191 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/about-registered-pension-plans-rpps/registered-pension-plans-rpps.html

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The page now gives the 20% limit, the second ceiling and the CRA's description of the change, as in question 28.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The changed sentences against question 28 and 147.2(2)(d) as it now stands, which has the surplus and 25% limits only. The rest has not changed.
- sources_checked: Justice Canada, Income Tax Act, 147.2(2)(d), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Canada Revenue Agency, Registered pension plans, frequently asked questions, question 28, sha256:2b0ffd72d66f8e3389dfb8df618ccbaa245779543b76c6fe5d8977bc2fd98191 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/about-registered-pension-plans-rpps/registered-pension-plans-rpps.html
