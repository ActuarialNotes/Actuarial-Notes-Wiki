---
target: questions/exam-f2ret/f2ret-an-216.md
created: 2026-12-25
---

## [F-001] Marc's severance pay leaves out the notice period
- entry_type: finding
- author: agent:validate-chk-f2ret-b
- run_id: 2026-12-25T20:42Z/0d2d
- date: 2026-12-25
- severity: major
- status: open
- locus: Part b, sample answer
- claim: Marc gets 1,500 × 12 = $18,000.
- evidence: Part c says the company pays eight weeks of wages at once and lets everyone go on Friday, so no notice is given. Section 65(4) then counts service as if it had continued for the eight weeks. That adds one completed month, and severance is 1,500 × (12 + 1/12) = $18,125.
- source_rank: 1
- proposed_action: Change the answer to $18,125 and explain the rule, with the facts about pay in lieu moved ahead of part b. Or say that Marc worked his notice, and change part c.
- applied: false
- fingerprint: 4018571cd73d

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f2ret-b
- run_id: 2026-12-25T20:42Z/0d2d
- date: 2026-12-25
- status_set: in_review
- checks_run: Independent check by an agent that didn't write the item. Solved from the stem before the answer was read, and every figure recomputed. The notice in part a and the $1,080 in part c are right. The severance in part b isn't.
- sources_checked: Ontario, Employment Standards Act, 2000, sections 57 to 65, sha256:778af7afb2a5795741241465362d85cb2180d20c2967ae860f03999968f6e5ac — https://www.ontario.ca/laws/docs/00e41_e.doc; Ontario, O. Reg. 288/01, section 3, sha256:c579ad78be8c61e4e47819dbc2ec2a2fed20566270cf3ba37a57efdcf355ca91 — https://www.ontario.ca/laws/docs/010288_e.doc

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-25T22:20Z/chk3
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The question now says that no notice is given, and Marc's severance pay counts it.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T22:20Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Sections 61, 64(1) and 65(4) read. 1,500 x (12 + 1/12) = 18,125; the 9% contribution for eight weeks is 1,080.
- sources_checked: Ontario, Employment Standards Act, 2000, sections 57 to 65, sha256:778af7afb2a5795741241465362d85cb2180d20c2967ae860f03999968f6e5ac — https://www.ontario.ca/laws/docs/00e41_e.doc; Ontario, O. Reg. 288/01, section 3, sha256:c579ad78be8c61e4e47819dbc2ec2a2fed20566270cf3ba37a57efdcf355ca91 — https://www.ontario.ca/laws/docs/010288_e.doc
