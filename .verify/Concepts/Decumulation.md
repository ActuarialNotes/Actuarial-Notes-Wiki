---
target: Concepts/Decumulation.md
created: 2026-12-25
---

## [F-001] Age 71 falls between the two rules
- entry_type: finding
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- severity: nit
- status: open
- locus: RRIF minimum
- claim: under 71 … Beyond 71
- evidence: The table in Regulation 7308(4) starts at 71, with 0.0528.
- source_rank: 1
- proposed_action: Write "from 71".
- applied: false
- fingerprint: 3a21ef9cfc8d

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret
- run_id: 2026-12-25T20:23Z/882e
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Minimum factors agree. Every worked figure was recomputed in code and agrees.
- sources_checked: Income Tax Regulations, C.R.C., c. 945, 7308(4), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; Ontario, R.R.O. 1990, Regulation 909, Schedule 1.1, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The page now says "From 71". The table in 7308(4) has 1/(90 - Y) for under 71 and starts its percentages at 71, with 0.0528.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1ret-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a second agent of the age at which the RRIF table starts, against Regulation 7308(4). The rest is unchanged since the last pass.
- sources_checked: Income Tax Regulations, C.R.C., c. 945, 7308(4), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; Ontario, R.R.O. 1990, Regulation 909, Schedule 1.1, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc
