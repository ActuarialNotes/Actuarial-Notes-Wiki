---
target: questions/exam-f2ret/f2ret-an-215.md
created: 2026-12-25
---

## [F-001] The severance answer depends on notice the question never mentions
- entry_type: finding
- author: agent:validate-chk-f2ret-b
- run_id: 2026-12-25T20:42Z/0d2d
- date: 2026-12-25
- severity: major
- status: open
- locus: Stem and explanation
- claim: Severance pay is 1,350 × 14.667 = $19,800, and eight weeks of pay is owed as well.
- evidence: Under section 65(4), an employer that ends employment without the required notice must calculate severance as if the job had continued for the notice period. The explanation says eight weeks' pay is owed as well, which means no notice was worked. Service is then 14 years and 9 full months, and severance is 1,350 × 14.75 = $19,912.50.
- source_rank: 1
- proposed_action: Say in the question that the full eight weeks of written notice were worked. The key of 19,800 is then right. Reword the note on 10,800 to match, or keep pay in lieu and change the key to 19,912.50.
- applied: false
- fingerprint: 8e775486d24e

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f2ret-b
- run_id: 2026-12-25T20:42Z/0d2d
- date: 2026-12-25
- status_set: in_review
- checks_run: Independent check by an agent that didn't write the item. Solved from the stem before the answer was read, and every figure recomputed. The answer holds only if notice was worked, which the question doesn't say.
- sources_checked: Ontario, Employment Standards Act, 2000, sections 57, 64 and 65, sha256:778af7afb2a5795741241465362d85cb2180d20c2967ae860f03999968f6e5ac — https://www.ontario.ca/laws/docs/00e41_e.doc

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-25T22:20Z/chk3
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The question now says that eight weeks' written notice was given and worked.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T22:20Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Sections 57, 64(1) and 65(1), (4) and (5) read. 1,350 x 14 8/12 = 19,800, and 19,912.50 is right for the case with no notice.
- sources_checked: Ontario, Employment Standards Act, 2000, sections 57, 64 and 65, sha256:778af7afb2a5795741241465362d85cb2180d20c2967ae860f03999968f6e5ac — https://www.ontario.ca/laws/docs/00e41_e.doc
