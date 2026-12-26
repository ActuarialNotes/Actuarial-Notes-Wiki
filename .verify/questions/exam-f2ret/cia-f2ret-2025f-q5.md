---
target: questions/exam-f2ret/cia-f2ret-2025f-q5.md
created: 2026-12-25
---

## [F-001] Our solution to part c is missing
- entry_type: finding
- author: agent:validate-chk-f2ret-b
- run_id: 2026-12-25T20:42Z/0d2d
- date: 2026-12-25
- severity: major
- status: open
- locus: Part c
- claim: No solutions deemed sufficient were available.
- evidence: A solution to part c was written and checked, on volatility risk, prepayment risk and their measures, but the question shows only the CIA's line that no answer was available. A reader has nothing to mark the part against.
- source_rank: 1
- proposed_action: Print the solution under the CIA's line and check the question again.
- applied: false
- fingerprint: 33aee506b1d2

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f2ret-b
- run_id: 2026-12-25T20:42Z/0d2d
- date: 2026-12-25
- status_set: in_review
- checks_run: Independent check by an agent that didn't write the item. The question and the published answer match the CIA's PDFs. Every part was reworked and every figure recomputed. The reading of the dates in part a is stated clearly. Our solution to part c is right but isn't shown.
- sources_checked: CIA, FCIA Exam 2-RET, Fall 2025, question paper, pages 10-11, sha256:a03f13b82492e4bb51e4126e99ba130182af381fd33278f3d2db9bf14d40284d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837772&fid=837774#member=EN/F2-2025-1-RET-EQ-EN-FR.pdf; CIA, FCIA Exam 2-RET, Fall 2025, sample solutions, page 9-10, sha256:bff31fc9a18f41c92e34fb8a3b356ccbb685988ecd8802a37a196108b54b6433 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837772&fid=837774#member=EN/Fall%202025%20F2RET%20Exam%20Sample%20Solutions.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-25T22:20Z/chk3
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Part c now prints an answer to (i), (ii) and (iii).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T22:20Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: The new answer to part c. The New York Fed report confirms that an MBS investor is short the borrowers' prepayment option and gains little when rates fall. Freddie Mac's report confirms volatility risk and the use of effective duration and convexity. The definitions of vega and prepayment duration are standard but weren't found in either source.
- sources_checked: CIA, FCIA Exam 2-RET, Fall 2025, question paper, pages 10-11, sha256:a03f13b82492e4bb51e4126e99ba130182af381fd33278f3d2db9bf14d40284d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837772&fid=837774#member=EN/F2-2025-1-RET-EQ-EN-FR.pdf; CIA, FCIA Exam 2-RET, Fall 2025, sample solutions, page 9-10, sha256:bff31fc9a18f41c92e34fb8a3b356ccbb685988ecd8802a37a196108b54b6433 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837772&fid=837774#member=EN/Fall%202025%20F2RET%20Exam%20Sample%20Solutions.pdf; Federal Reserve Bank of New York, Staff Report 674, Understanding Mortgage Spreads, section 2, sha256:915a587b23ef8db0ffd136e5d9d2cfb9a535a3583b694d2a608be85f988ba95b — https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr674.pdf; Freddie Mac, 2024 Form 10-K, page 76, Interest-Rate Risk, sha256:fbf240901eced310757472f6ddd7743303d8f391c87d5ac794108aa410c4d50e — https://www.freddiemac.com/investors/financials/pdf/10k_021325.pdf

## [F-002] Our answer to part c names no source
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-25T22:20Z/chk3
- date: 2026-12-25
- severity: nit
- status: open
- locus: Part c, solution by Actuarial Notes
- claim: The solution gives no source line.
- evidence: Our printed solution to question 10 names its source. New York Fed Staff Report 674, section 2, and Freddie Mac's 2024 Form 10-K, page 76, support the option, volatility and effective duration statements.
- source_rank: 1
- proposed_action: Add a source line to the sidecar naming the two documents.
- applied: false
- fingerprint: cd2253917562
