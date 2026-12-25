---
target: questions/exam-acia-capstone/capstone-an-109.md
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
- proposed_action: Replace the link with the SOA Exam FM sample solutions, solutions 31 and 32, https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf, which use the same method.
- applied: false
- fingerprint: 6d6102f92033

## [F-002] Option C depends on what is held fixed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:01Z/9afb
- date: 2026-12-25
- severity: minor
- status: open
- locus: stem and option C
- claim: Raising the required return and the growth rate by one percentage point leaves the price unchanged.
- evidence: That holds when the next dividend is fixed. If the last dividend is fixed instead, a higher growth rate raises the next dividend and so the price, and C would also apply. The stem doesn't say which is fixed.
- source_rank: 5
- proposed_action: Add to the stem: "The next dividend is the same unless the option says otherwise."
- applied: false
- fingerprint: 930a9c944c0a

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:01Z/9afb
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Solved from the stem before reading the key. Every figure, including those in the working, was recalculated in code and agrees with the key. The cited source was opened.
- sources_checked: Society of Actuaries, Exam FM sample solutions, solutions 31 and 32, level and growing dividends, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-25T23:00Z/chkc2b
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The source is now the SOA's own FM solutions. Opened, and it supports the method.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-25T23:00Z/chkc2b
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The question now says the next dividend is the same unless the option says otherwise. With it held fixed, C is a false statement as keyed.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-25T23:00Z/chkc2b
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Every figure in the key, the explanation and the wrong options was calculated again in code, and all agree. The new source was opened.
- sources_checked: SOA, Exam FM Sample Solutions (October 2018), sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf
