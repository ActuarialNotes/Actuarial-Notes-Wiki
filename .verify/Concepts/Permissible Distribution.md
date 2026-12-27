---
target: Concepts/Permissible Distribution.md
created: 2026-12-24
---

## [F-001] One transfer route left out of the table
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- severity: nit
- status: open
- locus: Transfer table
- claim: The table does not show a move from a defined contribution account to another plan's defined benefit provision.
- evidence: Income Tax Act 147.3(2) permits it, to fund benefits under the defined benefit provision.
- source_rank: 1
- proposed_action: Add the route to the table.
- applied: false
- fingerprint: 66a45321acfe

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Whole page read. Each rule, limit and date compared with the Act, the Regulations and the CRA document cited, and every example worked again from its inputs.
- sources_checked: Justice Canada, Income Tax Regulations, 8502(d), 8503(20), 8517(1), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; Justice Canada, Income Tax Act, 147.3(1)-(4), (7), (10), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The route is in the table. 147.3(2) allows it for a single amount sent directly to another registered plan to fund the member's defined benefits.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-24T04:55Z/9df5
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The new row against 147.3(2). The rest has not changed.
- sources_checked: Justice Canada, Income Tax Regulations, 8502(d), 8503(20), 8517(1), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; Justice Canada, Income Tax Act, 147.3(1)-(4), (7), (10), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml
