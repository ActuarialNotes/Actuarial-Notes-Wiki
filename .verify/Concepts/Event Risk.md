---
target: Concepts/Event Risk.md
created: 2026-12-25
---

## [F-001] The court history stops at the first decision
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:38Z/0641
- date: 2026-12-25
- severity: minor
- status: open
- locus: Who gains and who loses, last two sentences of the first paragraph
- claim: The Superior Court of Quebec approved the plan, holding that the debentureholders had the rights their trust indentures gave them.
- evidence: The Canadian Bar Review article says the Quebec Court of Appeal quashed that decision and the Supreme Court of Canada then set aside the Court of Appeal decision, so the approval stood.
- source_rank: 2
- proposed_action: Add: "The Quebec Court of Appeal reversed the decision, and the Supreme Court of Canada restored it in 2008."
- applied: false
- fingerprint: 3d968608ff19

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:38Z/0641
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Every formula and worked example was recalculated in code. The statements of fact were compared with the sources listed.
- sources_checked: Bennett Jones, BCE, Bondholders and the Oppression Remedy (2008), whole article, sha256:0916c0a26318852c5de42d7b06200813c854614da455785580ab41b2f0781219 — https://www.bennettjones.com/Publications-Section/Updates/BCE-Bondholders-and-the-Oppression-Remedy?sc_lang=en; Sallée and Tournier, Canadian Bar Review, passage on the BCE plan and the appeals, sha256:9ace653c461e26036503a24aacb1c002f5f2659a214f94892f84bed929142147 — https://cbr.cba.org/index.php/cbr/article/download/4127/4120/4127; Federal Reserve Bank of Chicago, Chicago Fed Letter, January 1989, results for 20 buyouts, table 4, sha256:ea1c3f514ae1e980eb58d1062699939e6903092eaacd3c5d93cee625e57686bd — https://www.chicagofed.org/publications/chicago-fed-letter/1989/january-17; Feldhütter and co-authors, paper on leveraged buyouts and bond spreads, introduction (21 basis points between protected and unprotected bonds), sha256:5abcaab91db861b43ef141d6a8b74510a2ad221e2af7cd01b5656b67dbfe72a2 — https://research-api.cbs.dk/ws/files/60082880/peter_feldh_tter_et_al_leveraged_buyouts_acceptedmanuscript.pdf

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The page now gives the reversal by the Quebec Court of Appeal and the decision of the Supreme Court of Canada in 2008 (2008 SCC 69), as in the Canadian Bar Review article.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a third agent of the court history against the Canadian Bar Review article. The rest is unchanged since the last pass.
- sources_checked: Bennett Jones, BCE, Bondholders and the Oppression Remedy (2008), whole article, sha256:0916c0a26318852c5de42d7b06200813c854614da455785580ab41b2f0781219 — https://www.bennettjones.com/Publications-Section/Updates/BCE-Bondholders-and-the-Oppression-Remedy?sc_lang=en; Sallée and Tournier, Canadian Bar Review, passage on the BCE plan and the appeals, sha256:9ace653c461e26036503a24aacb1c002f5f2659a214f94892f84bed929142147 — https://cbr.cba.org/index.php/cbr/article/download/4127/4120/4127; Federal Reserve Bank of Chicago, Chicago Fed Letter, January 1989, results for 20 buyouts, table 4, sha256:ea1c3f514ae1e980eb58d1062699939e6903092eaacd3c5d93cee625e57686bd — https://www.chicagofed.org/publications/chicago-fed-letter/1989/january-17; Feldhütter and co-authors, paper on leveraged buyouts and bond spreads, introduction (21 basis points between protected and unprotected bonds), sha256:5abcaab91db861b43ef141d6a8b74510a2ad221e2af7cd01b5656b67dbfe72a2 — https://research-api.cbs.dk/ws/files/60082880/peter_feldh_tter_et_al_leveraged_buyouts_acceptedmanuscript.pdf
