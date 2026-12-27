---
target: questions/exam-f2ila/cia-f2ila-2024f-q12.md
created: 2026-12-26
---

## [C-001] As the CIA printed it
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- locus: question
- note: The note about formulas refers to the CIA answer sheet for 12(a). They are published there and are not on the page: reinsurance premium = (premium + commission) x 60%; allowance = premium x 50% in the first year and 10% after; death benefit x (1 - 60%); surrender benefit x 50%. The figures on the page match what they give.

## [F-001] Two separate paragraphs are joined
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- severity: nit
- status: open
- locus: Set-up, paragraph after the reinsurance quotation
- claim: "Note: The expense allowance is expressed as a percentage of the reinsurance premium. Based on the cash-flow projection, your associate estimates the following reinsurance cash-flow projection:" is one paragraph.
- evidence: The exam paper prints the note under the quotation at the foot of p.28 and starts a new paragraph, "Based on the cash-flow projection", at the top of p.29. The CIA answer sheet for 12(a) also keeps them apart (cells B20 and B22).
- source_rank: 1
- proposed_action: Start a new paragraph at "Based on the cash-flow projection".
- applied: false
- fingerprint: 7863cb70fa7a

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:08Z/bb64
- date: 2026-12-26
- status_set: in_review
- checks_run: every word, number and table cell compared with the exam paper, by script and against the page images; pictures, formulas, part letters and points read by eye; topic, objective and concepts checked against the exam page; table figures compared with the CIA answer sheet cell by cell
- sources_checked: CIA FCIA Exam 2-ILA, November 2024, exam paper, Question 12, p.28-29, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617032&fid=617033, sha256 58651797607049a9d999192f55607e207393d83d11412a12044c3a67d582d3ba; CIA FCIA Exam 2-ILA, November 2024, Excel files, answer sheet 12a, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628787&fid=628788, sha256 d5d3edc4c9ff2852990a718fe274fa78ecd007d4ce774be893edc581f7fa052f
- note: The CIA published no solutions to this paper, so there is no answer to check. The rest of the question matches the paper; the open issue is to be fixed.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-26T01:18Z/c193
- date: 2026-12-26
- resolves: F-001
- status: resolved
- note: The note and "Based on the cash-flow projection" are now separate paragraphs, as on pp.28-29 of the exam paper.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T01:18Z/c193
- date: 2026-12-26
- status_set: verified
- confidence: high
- checks_run: the whole corrected question compared with the exam paper again, by script and by eye, and each corrected place read against its page
- sources_checked: CIA FCIA Exam 2-ILA, November 2024, exam paper, Question 12, p.28-29, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617032&fid=617033, sha256 58651797607049a9d999192f55607e207393d83d11412a12044c3a67d582d3ba; CIA FCIA Exam 2-ILA, November 2024, Excel files, answer sheet 12a, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628787&fid=628788, sha256 d5d3edc4c9ff2852990a718fe274fa78ecd007d4ce774be893edc581f7fa052f
- note: The CIA published no solutions to this paper, so there is no answer to check.
