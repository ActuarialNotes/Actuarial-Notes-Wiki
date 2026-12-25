---
target: questions/exam-f2ret/f2ret-an-213.md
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
- checks_run: Independent check by an agent that didn't write the item. Solved from the stem before the answer was read, and every figure recomputed. Each statement was tested against the act and the judgment.
- sources_checked: Justice Canada, Companies' Creditors Arrangement Act, sections 3, 6, 11.02 and 11.2, sha256:196572613194923275cb146ebd1f05db98bfdaf053fbb3593ce69120a98e2d10 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/C-36.xml; Sun Indalex Finance, LLC v. United Steelworkers, 2013 SCC 6, judgment as reproduced in a court book of authorities, sha256:3ca6a37e38a34634142dde0338b55d5d91c189cda493f6435d06a7748d2486b3 — https://rsmcanada.com/content/dam/rsm/restructuring/vonc/book-of-authorities-fsco-aug-25-tab-10.pdf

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
- checks_run: The Indalex statement, against the judgment. The rest hasn't changed since the last pass.
- sources_checked: Justice Canada, Companies' Creditors Arrangement Act, sections 3, 6, 11.02 and 11.2, sha256:196572613194923275cb146ebd1f05db98bfdaf053fbb3593ce69120a98e2d10 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/C-36.xml; Sun Indalex Finance, LLC v. United Steelworkers, 2013 SCC 6, judgment as reproduced in a court book of authorities, sha256:3ca6a37e38a34634142dde0338b55d5d91c189cda493f6435d06a7748d2486b3 — https://rsmcanada.com/content/dam/rsm/restructuring/vonc/book-of-authorities-fsco-aug-25-tab-10.pdf
