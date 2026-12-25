---
target: questions/exam-acia-capstone/capstone-an-151.md
created: 2026-12-25
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-25T23:00Z/chkc2b
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved in code from the question before reading the key, and the two agree. The sign and size of the mortality gain recalculated.
- sources_checked: SOA, ALTAM Sample Solutions (January 2026), question 32, sha256:3e52f41d261382185358d31d5ce2eed38ef94578f2c04dce17a3d38b50385e90 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf

## [F-001] Question 31 is cited for a mortality gain it doesn't work out
- entry_type: finding
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-25T23:00Z/chkc2b
- date: 2026-12-25
- severity: nit
- status: open
- locus: Explanation, Source line
- claim: Questions 31 and 32 are cited on gain from mortality.
- evidence: Question 31(e) works out only the gain from interest. The gain from mortality is in question 32(d), pp. 63 to 65.
- source_rank: 1
- proposed_action: Cite question 32, pp. 63 to 65, alone.
- applied: false
- fingerprint: b69fc4d242e1

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T00:30Z/chkc2c
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The Source line now cites question 32 alone, pp. 63 to 65.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T00:30Z/chkc2c
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Only the Source line changed since the last check. It now cites the question that works out the gain from mortality.
- sources_checked: SOA, ALTAM Sample Solutions (January 2026), question 32, sha256:3e52f41d261382185358d31d5ce2eed38ef94578f2c04dce17a3d38b50385e90 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf
