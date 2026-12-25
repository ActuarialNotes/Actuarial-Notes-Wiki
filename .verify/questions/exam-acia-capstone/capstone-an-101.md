---
target: questions/exam-acia-capstone/capstone-an-101.md
created: 2026-12-25
---

## [F-001] The source link isn't the author's or publisher's copy
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:01Z/9afb
- date: 2026-12-25
- severity: minor
- status: open
- locus: Source line
- claim: The question links to a PDF of Finan's text on departments.central.edu.
- evidence: The document names its author as Marcel B. Finan of Arkansas Tech University and reserves all rights. The link is to Central College's site. The author's own page could not be opened in this check, so permission for this copy could not be confirmed.
- source_rank: 5
- proposed_action: Cite the text without a link, or replace it with an official source for the method. The SOA Exam FM sample solutions have no question on it.
- applied: false
- fingerprint: 6d6102f92033

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:01Z/9afb
- date: 2026-12-25
- status_set: in_review
- checks_run: Solved from the stem before reading the key. Every figure was recalculated in code and agrees with the key. No official source for the method was opened, so the question is not marked verified.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-25T23:00Z/chkc2b
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The source is now Business Math 14.4, a page open to all. Opened, and it supports the method.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-25T23:00Z/chkc2b
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Every figure in the key, the explanation and the wrong options was calculated again in code, and all agree. The new source was opened.
- sources_checked: Olivier, Business Math (LibreTexts), 14.4 Debt Retirement and Amortization, sha256:c557c2552d31b26baea9fbbf20e20d9d90c0e5020f25f4de469a91658f370045 — https://math.libretexts.org/Bookshelves/Applied_Mathematics/Business_Math_%28Olivier%29/14%3A_Bonds_and_Sinking_Funds/14.04%3A__Debt_Retirement_and_Amortization
