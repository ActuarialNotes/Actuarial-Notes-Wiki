---
target: questions/exam-f2ret/cia-f2ret-2025f-q2.md
created: 2026-12-25
---

## [F-001] The published answer to part d covers one plan type only
- entry_type: finding
- author: agent:validate-chk-f2ret-b
- run_id: 2026-12-25T20:42Z/0d2d
- date: 2026-12-25
- severity: minor
- status: open
- locus: Part d, published answer
- claim: The participant answers for the defined contribution plan.
- evidence: Part d asks about the defined contribution plan and the hybrid plan. The published answer never deals with the hybrid plan, and our note on the errors doesn't say so.
- source_rank: 1
- proposed_action: Add a line to the note saying that the hybrid plan is not answered, with a short answer for it.
- applied: false
- fingerprint: cf845f7554c6

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2ret-b
- run_id: 2026-12-25T20:42Z/0d2d
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Independent check by an agent that didn't write the item. The question and the published answer match the CIA's PDFs. Every part was reworked and every figure recomputed. The returns, volatilities, ESG scores and Sharpe ratios of both portfolios reproduced. The reasoning in our solutions to parts a and b is our own and is sound.
- sources_checked: CIA, FCIA Exam 2-RET, Fall 2025, question paper, pages 5-6, sha256:a03f13b82492e4bb51e4126e99ba130182af381fd33278f3d2db9bf14d40284d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837772&fid=837774#member=EN/F2-2025-1-RET-EQ-EN-FR.pdf; CIA, FCIA Exam 2-RET, Fall 2025, sample solutions, page 6, sha256:bff31fc9a18f41c92e34fb8a3b356ccbb685988ecd8802a37a196108b54b6433 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837772&fid=837774#member=EN/Fall%202025%20F2RET%20Exam%20Sample%20Solutions.pdf; CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (2024), sections 7.4.2 to 7.4.7, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-25T22:20Z/chk3
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The note on part d now says that plan B isn't covered and that only rule I is applied to a plan. It gives a short answer for each part of a hybrid plan.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T22:20Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The changed note, against the question, the participant's answer and CAPSA sections 7.1 to 7.3 on delegation and prudence. The figures in parts b and c were recalculated: expected return 5.0% to 5.1%, ESG score 66.0 to 70.5.
- sources_checked: CIA, FCIA Exam 2-RET, Fall 2025, question paper, pages 5-6, sha256:a03f13b82492e4bb51e4126e99ba130182af381fd33278f3d2db9bf14d40284d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837772&fid=837774#member=EN/F2-2025-1-RET-EQ-EN-FR.pdf; CIA, FCIA Exam 2-RET, Fall 2025, sample solutions, page 6, sha256:bff31fc9a18f41c92e34fb8a3b356ccbb685988ecd8802a37a196108b54b6433 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837772&fid=837774#member=EN/Fall%202025%20F2RET%20Exam%20Sample%20Solutions.pdf; CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (2024), sections 7.4.2 to 7.4.7, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101; CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (2024), sections 7.1 and 7.3, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101
