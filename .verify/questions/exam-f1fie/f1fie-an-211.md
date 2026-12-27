---
target: questions/exam-f1fie/f1fie-an-211.md
created: 2026-12-25
---

## [F-001] Not all of the new debt was subordinate
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:38Z/0641
- date: 2026-12-25
- severity: minor
- status: open
- locus: part a, Explanation, first paragraph
- claim: The new debt was subordinate to the debentures.
- evidence: The cited article says that most of the debt was subordinate to the debentures, as the trial judge found.
- source_rank: 2
- proposed_action: Change to "Most of the new debt was subordinate to the debentures".
- applied: false
- fingerprint: 7879bd850d4f

## [F-002] A bond's value can rise when its issuer improves
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:38Z/0641
- date: 2026-12-25
- severity: minor
- status: open
- locus: part a, Explanation, first sentence
- claim: A debenture's holder has a fixed claim, so its value can't rise with the company's fortunes.
- evidence: The payments are fixed, but the price rises when the issuer's credit improves. The Federal Reserve Bank of Chicago study cited in question 209 found that the bonds of 12 of 20 buyout targets gained value.
- source_rank: 2
- proposed_action: Change to: "A debenture's holder has a fixed claim. The payments can't rise with the company's fortunes, but the value falls when the chance of being paid falls."
- applied: false
- fingerprint: ccca8f78b6c2

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:38Z/0641
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before reading the key. Every figure, including those in the working, was recalculated in code and agrees with the key. The cited sources were opened.
- sources_checked: Bennett Jones, BCE, Bondholders and the Oppression Remedy (2008), whole article, sha256:0916c0a26318852c5de42d7b06200813c854614da455785580ab41b2f0781219 — https://www.bennettjones.com/Publications-Section/Updates/BCE-Bondholders-and-the-Oppression-Remedy?sc_lang=en; Sallée and Tournier, Canadian Bar Review, passage on the BCE plan and the appeals, sha256:9ace653c461e26036503a24aacb1c002f5f2659a214f94892f84bed929142147 — https://cbr.cba.org/index.php/cbr/article/download/4127/4120/4127

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The explanation now says that most of the new debt was subordinate, as the cited article does.

## [F-002/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The sentence now says that the payments are fixed and that the value falls when the chance of being paid falls. It no longer says that the value cannot rise.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-b
- run_id: 2026-12-24T04:45Z/9109
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by a third agent of the two sentences in part a and of the court history in the source line. The rest is unchanged since the last pass.
- sources_checked: Bennett Jones, BCE, Bondholders and the Oppression Remedy (2008), whole article, sha256:0916c0a26318852c5de42d7b06200813c854614da455785580ab41b2f0781219 — https://www.bennettjones.com/Publications-Section/Updates/BCE-Bondholders-and-the-Oppression-Remedy?sc_lang=en; Sallée and Tournier, Canadian Bar Review, passage on the BCE plan and the appeals, sha256:9ace653c461e26036503a24aacb1c002f5f2659a214f94892f84bed929142147 — https://cbr.cba.org/index.php/cbr/article/download/4127/4120/4127
