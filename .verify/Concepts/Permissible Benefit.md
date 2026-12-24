---
target: Concepts/Permissible Benefit.md
created: 2026-12-24
---

## [F-001] What makes a downsizing program approvable is missing
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- severity: minor
- status: open
- locus: Section on downsizing
- claim: The page says the Minister can approve a downsizing program but not what the CRA looks for, which the served question ret301-retfrc-2021f-q5 asks.
- evidence: Registered Plans Directorate technical manual, chapter 13: a net reduction of at least the greater of 50 employees and 10% of the employees in the locality within two years, no more than 35% of the terminable employees in the top earnings quartile, and additional benefits that do not favour higher-paid employees or members of a registered pension plan.
- source_rank: 1
- proposed_action: Add these three tests to the downsizing paragraph, citing the manual.
- applied: false
- fingerprint: 6cd3844e984c

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Whole page read. Each rule, limit and date compared with the Act, the Regulations and the CRA document cited, and every example worked again from its inputs.
- sources_checked: Justice Canada, Income Tax Regulations, 8503(2)-(3), 8504, 8505(2)-(4), 8306(2), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; Canada Revenue Agency, Registered Plans Directorate technical manual, chapter 13 (section 8505), approval conditions, sha256:2aa18245276270fbc85c091c1dbaeb4f3ff097c6a1d99e1e6b981be50c2aae73 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/registered-plans-directorate-technical-manual-12.html

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The three tests match section 13.2.1 of the manual. It also lets the Minister allow more than two years, and the CRA accept up to 40% in the second test; the page can leave both out.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The downsizing section against chapter 13 of the manual (13.2.1, 13.4 to 13.6) and Regulation 8505(2)-(4), including age 55, seven years, two years and the reduction. The rest has not changed.
- sources_checked: Justice Canada, Income Tax Regulations, 8503(2)-(3), 8504, 8505(2)-(4), 8306(2), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; Canada Revenue Agency, Registered Plans Directorate technical manual, chapter 13 (section 8505), approval conditions, sha256:2aa18245276270fbc85c091c1dbaeb4f3ff097c6a1d99e1e6b981be50c2aae73 — https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/registered-plans-directorate-technical-manual-12.html
