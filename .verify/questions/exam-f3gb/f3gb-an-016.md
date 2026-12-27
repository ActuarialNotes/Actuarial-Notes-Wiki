---
target: questions/exam-f3gb/f3gb-an-016.md
created: 2026-12-24
---

## [F-001] One listed wrong entry can't be reached as described
- entry_type: finding
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- severity: minor
- status: open
- locus: Common wrong entries, second bullet
- claim: 24.20 or 22.20 releases 15% of the opening CSM, before the adjustments.
- evidence: Releasing 15% of 24.0 and then adding both changes gives 24.0 x 0.85 + 3.0 - 1.2 = 22.20. The described mistake does not give 24.20. Drop 24.20 from the bullet.
- source_rank: 1
- applied: false
- fingerprint: f97d1148fa8c

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Solved before the answer was read, and the key agrees. 25.8 x 0.85 = 21.93, and the entries 21.01 and 23.97 recomputed. A minor finding on the listed entry 24.20.
- sources_checked: Commission Regulation (EU) 2021/2036, IFRS 17 Insurance Contracts, paragraphs 45, B104, B111 to B113 and B119, sha256:995b5958e0229e3609fe5e2e0841d54f46dc17deed81af2cc8ce2f207b4ad78a — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: 24.20 is gone from the bullet.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: 21.93, 21.01, 22.20 and 23.97 recomputed, each from the mistake it describes.
- sources_checked: Commission Regulation (EU) 2021/2036, IFRS 17 Insurance Contracts, paragraphs 45, B104, B111 to B113 and B119, sha256:995b5958e0229e3609fe5e2e0841d54f46dc17deed81af2cc8ce2f207b4ad78a — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036
