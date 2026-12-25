---
target: questions/exam-f2ret/f2ret-an-211.md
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
- evidence: The docket page gives the facts, the parties and the history of the appeal. The rulings the answer relies on are in the judgment itself (2010 SCC 34 and 2013 SCC 6). They were read there and are right.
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
- checks_run: Independent check by an agent that didn't write the item. Solved from the stem before the answer was read, and every figure recomputed. Each ruling read in the judgment or an account of it.
- sources_checked: Osgoode Hall Law School, Buschau v Rogers Communication, sha256:8be1de210076cc4b000ddde28087f0aaddacd99025a298734192088c5bed0549 — https://yorku.ca/osgoode/thecourt/2007/01/15/buschau-v-rogers-communication; Surplus Distribution on the Partial Wind-Up of a Pension Plan (Mondaq), on Monsanto, 2004 SCC 54, sha256:394f599890786c160a846b8c8f6078aba2a824190faeb2d942c6b9965bf16b4f — https://www.mondaq.com/canada/workforce-management/27835/surplus-distribution-on-the-partial-wind-up-of-a-pension-plan; Supreme Court of Canada, docket 29586, Monsanto, summary of the case, sha256:8b22fb3b76cf0c88b564b8457baa923e729ab4dc215a3eee77d11169aa3223be — https://www.scc-csc.ca/cases-dossiers/search-recherche/29586; Burke v. Hudson's Bay Co., 2010 SCC 34, judgment as reproduced in a court book of authorities (paragraphs 27 to 29 on Nolan v. Kerry), sha256:0ffb777779fd23c397ff3f6f28315269c60a2ff1c92d9d91788769d47f13360c — https://kmlaw.ca/wp-content/uploads/2021/07/Book-of-Authorities.pdf; Sun Indalex Finance, LLC v. United Steelworkers, 2013 SCC 6, judgment as reproduced in a court book of authorities, sha256:3ca6a37e38a34634142dde0338b55d5d91c189cda493f6435d06a7748d2486b3 — https://rsmcanada.com/content/dam/rsm/restructuring/vonc/book-of-authorities-fsco-aug-25-tab-10.pdf; Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, sections 77.1 and 77.2, sha256:62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751 — https://www.ontario.ca/laws/docs/90p08_e.doc

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-25T22:20Z/chk3
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The sources are now the judgments in Burke and Indalex, and published articles on the other three. Burke is tab 7 of the book cited.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T22:20Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Each match, against the judgments and articles. Burke: the seller had no duty to transfer surplus with the employees.
- sources_checked: Osgoode Hall Law School, Buschau v Rogers Communication, sha256:8be1de210076cc4b000ddde28087f0aaddacd99025a298734192088c5bed0549 — https://yorku.ca/osgoode/thecourt/2007/01/15/buschau-v-rogers-communication; Surplus Distribution on the Partial Wind-Up of a Pension Plan (Mondaq), on Monsanto, 2004 SCC 54, sha256:394f599890786c160a846b8c8f6078aba2a824190faeb2d942c6b9965bf16b4f — https://www.mondaq.com/canada/workforce-management/27835/surplus-distribution-on-the-partial-wind-up-of-a-pension-plan; Burke v. Hudson's Bay Co., 2010 SCC 34, judgment as reproduced in a court book of authorities (paragraphs 27 to 29 on Nolan v. Kerry), sha256:0ffb777779fd23c397ff3f6f28315269c60a2ff1c92d9d91788769d47f13360c — https://kmlaw.ca/wp-content/uploads/2021/07/Book-of-Authorities.pdf; Sun Indalex Finance, LLC v. United Steelworkers, 2013 SCC 6, judgment as reproduced in a court book of authorities, sha256:3ca6a37e38a34634142dde0338b55d5d91c189cda493f6435d06a7748d2486b3 — https://rsmcanada.com/content/dam/rsm/restructuring/vonc/book-of-authorities-fsco-aug-25-tab-10.pdf; Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, sections 77.1 and 77.2, sha256:62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751 — https://www.ontario.ca/laws/docs/90p08_e.doc
