---
target: Concepts/Employment Standards Legislation.md
created: 2026-12-25
---

## [F-001] The severance example leaves out the rule for pay in lieu of notice
- entry_type: finding
- author: agent:validate-chk-f2ret-b
- run_id: 2026-12-25T20:42Z/0d2d
- date: 2026-12-25
- severity: major
- status: open
- locus: Worked example, severance pay
- claim: Notice is eight weeks, or $9,600 in lieu, and severance pay is 1,200 × 11.5 = $13,800.
- evidence: Section 65(4) says that when the required notice isn't given, severance is calculated as if the job had continued for the notice period. Eight more weeks add one completed month, so with pay in lieu it is 1,200 × (11 + 7/12) = $13,900. The page never states the rule.
- source_rank: 1
- proposed_action: Say that $13,800 applies if the notice is worked and $13,900 if it is paid in lieu, and add the rule to the section on severance pay.
- applied: false
- fingerprint: cb6fdf68a4c0

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f2ret-b
- run_id: 2026-12-25T20:42Z/0d2d
- date: 2026-12-25
- status_set: in_review
- checks_run: Independent check by an agent that didn't write the item. Every statement of law was read in the source, and the examples were recomputed. The severance example leaves out one rule.
- sources_checked: Ontario, Employment Standards Act, 2000, sections 44, 51, 57 to 61, 64 and 65, sha256:778af7afb2a5795741241465362d85cb2180d20c2967ae860f03999968f6e5ac — https://www.ontario.ca/laws/docs/00e41_e.doc; Ontario, O. Reg. 288/01, sections 3 and 9, sha256:c579ad78be8c61e4e47819dbc2ec2a2fed20566270cf3ba37a57efdcf355ca91 — https://www.ontario.ca/laws/docs/010288_e.doc; Ontario, O. Reg. 286/01 (Benefit Plans), section 2(1), sha256:2a590a9d8c3d7dc31597322dcdd29ad7ecf2b0ffbfb46aadaaf07d5b2fa2cde7 — https://www.ontario.ca/laws/docs/010286_e.doc

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-25T22:20Z/chk3
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The page now states section 65(4), and the example gives both cases.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T22:20Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The changed sentence, against section 65(4). The example was recalculated: 13,900 with pay in lieu, 13,800 if the notice was worked.
- sources_checked: Ontario, Employment Standards Act, 2000, sections 44, 51, 57 to 61, 64 and 65, sha256:778af7afb2a5795741241465362d85cb2180d20c2967ae860f03999968f6e5ac — https://www.ontario.ca/laws/docs/00e41_e.doc; Ontario, O. Reg. 288/01, sections 3 and 9, sha256:c579ad78be8c61e4e47819dbc2ec2a2fed20566270cf3ba37a57efdcf355ca91 — https://www.ontario.ca/laws/docs/010288_e.doc; Ontario, O. Reg. 286/01 (Benefit Plans), section 2(1), sha256:2a590a9d8c3d7dc31597322dcdd29ad7ecf2b0ffbfb46aadaaf07d5b2fa2cde7 — https://www.ontario.ca/laws/docs/010286_e.doc
