---
target: questions/exam-f2ret/f2ret-an-214.md
created: 2026-12-25
---

## [F-001] The linked court page doesn't state the ruling
- entry_type: finding
- author: agent:validate-chk-f2ret-b
- run_id: 2026-12-25T20:42Z/0d2d
- date: 2026-12-25
- severity: minor
- status: open
- locus: Source line
- claim: The source links to the Supreme Court of Canada docket page.
- evidence: The docket page gives the facts, the parties and the history of the appeal. The rulings the answer relies on are in the judgment itself (2013 SCC 6). They were read there and are right.
- source_rank: 1
- proposed_action: Link to the judgment.
- applied: false
- fingerprint: 90d609f26647

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2ret-b
- run_id: 2026-12-25T20:42Z/0d2d
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Independent check by an agent that didn't write the item. Solved from the stem before the answer was read, and every figure recomputed. The breach at the loan motion, the deemed trust for the plan being wound up, the lender's priority and the refusal of a constructive trust were read in the judgment.
- sources_checked: Sun Indalex Finance, LLC v. United Steelworkers, 2013 SCC 6, judgment as reproduced in a court book of authorities, sha256:3ca6a37e38a34634142dde0338b55d5d91c189cda493f6435d06a7748d2486b3 — https://rsmcanada.com/content/dam/rsm/restructuring/vonc/book-of-authorities-fsco-aug-25-tab-10.pdf; Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, sections 22 and 57, sha256:62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751 — https://www.ontario.ca/laws/docs/90p08_e.doc

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-25T22:20Z/chk3
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The source now links to the judgment as filed in a court book of authorities.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T22:20Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: All five parts, against the judgment: no breach in the first filing, a breach at the loan motion without notice, the steps open to the employer, and no constructive trust.
- sources_checked: Sun Indalex Finance, LLC v. United Steelworkers, 2013 SCC 6, judgment as reproduced in a court book of authorities, sha256:3ca6a37e38a34634142dde0338b55d5d91c189cda493f6435d06a7748d2486b3 — https://rsmcanada.com/content/dam/rsm/restructuring/vonc/book-of-authorities-fsco-aug-25-tab-10.pdf; Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, sections 22 and 57, sha256:62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751 — https://www.ontario.ca/laws/docs/90p08_e.doc
