---
target: questions/exam-f2pc/cia-f2pc-2025f-q7.md
created: 2026-12-23
---

## [F-001] Risk adjustment taken on the discounted losses
- entry_type: finding
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- severity: minor
- status: open
- locus: Part d (iii), explanation
- claim: Risk adjustment 199,909
- evidence: The question gives 5.8% of expected losses: 5.8% of 3,800,000 is 220,400, which makes the liability for remaining coverage 4,167,112 and the difference -1,832,888. The remark that premiums haven't been received yet is the wrong way round. The conclusion doesn't change.
- proposed_action: Keep the participant's words and list this under "Errors in this answer".
- applied: false
- fingerprint: af551cc006d2

## [F-002] A 31% difference is called immaterial
- entry_type: finding
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- severity: major
- status: open
- locus: Part d (iv), explanation
- claim: the New lights is eligible since the difference is not material, under 2M
- evidence: The difference of about 1.85 million is 31% of the premium allocation approach's 6,000,000 for the same contracts, and the answer gives no reason for a threshold of 2 million. The coverage runs 24 months, so eligibility rests on the two measurements being close.
- proposed_action: Keep the participant's words and list this under "Errors in this answer".
- applied: false
- fingerprint: 4b5dae4c3697

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-cia
- run_id: 2026-12-23T23:21Z/5bb8
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: questions, points, tables and figures compared with the paper and answer workbook; answers compared with the sample solutions and their workbook; every calculation redone in code; objective and concept tags read against the CIA's syllabus
- sources_checked: CIA Exam F2PC Fall 2025 paper, Q7, pp. 11-12, sha256:a2172d478d41143fe7f1d606208d775b7b1cc93d3ef17b53da71490f2d6ef068 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2-2025-1-PC-EQ-EN-FR.pdf; CIA Exam F2PC Fall 2025 sample solutions, Q7, sha256:b1bc94e17224e3e05e0bde4f43beb214fb3e8d8c6c063578bb640c7932fa4aa0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/Fall%202025%20F2PC%20Exam%20Sample%20Solutions_clean.pdf; CIA Exam F2PC Fall 2025 sample solutions workbook, Q7 tabs, sha256:5dc6bc17c9247ddf0ab49092ccbb56d878a566e864d991f21c0634eb75db0a94 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2PC%20Sample%20solutions.xlsx

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-cia
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The error note under part d now says this, with the right figures. The answer is kept as the CIA printed it.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-cia
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The error note under part d now says this, with the right figures. The answer is kept as the CIA printed it.

## [C-002] Comment
- entry_type: comment
- author: agent:validate-chk-pc-cia
- date: 2026-12-23
- note: Correction to F-001. It says the conclusion doesn't change. That is wrong: F-002 finds that the conclusion of part d (iv), that New Lights is eligible for the premium allocation approach, isn't supported by a difference of about 31%.

## [C-003] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-pc-cia
- date: 2026-12-23
- status_set: in_review
- checks_run: questions, points, tables and figures compared with the paper and answer workbook; answers compared with the sample solutions and their workbook; every calculation redone in code; objective and concept tags read against the CIA's syllabus; error notes, where there are any, recomputed and read against the sources
- sources_checked: CIA Exam F2PC Fall 2025 paper, Q7, pp. 11-12, sha256:a2172d478d41143fe7f1d606208d775b7b1cc93d3ef17b53da71490f2d6ef068 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2-2025-1-PC-EQ-EN-FR.pdf; CIA Exam F2PC Fall 2025 sample solutions, Q7, sha256:b1bc94e17224e3e05e0bde4f43beb214fb3e8d8c6c063578bb640c7932fa4aa0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/Fall%202025%20F2PC%20Exam%20Sample%20Solutions_clean.pdf; CIA Exam F2PC Fall 2025 sample solutions workbook, Q7 tabs, sha256:5dc6bc17c9247ddf0ab49092ccbb56d878a566e864d991f21c0634eb75db0a94 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2PC%20Sample%20solutions.xlsx; IFRS 17, paragraphs 53 and 54, as adopted by Commission Regulation (EU) 2021/2036, sha256:ca60fe3f74332d87cab044702a3d8de422b5bd6b232ff65dd3ecf7de90b420ca — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036
- note: The checks pass. The file carries Actuarial Notes' own additions (an English translation, an error note, or both), so it stays in review until a person has read them.

## [F-003] Error note is unfair about the materiality threshold
- entry_type: finding
- author: agent:validate-chk-pc-cia2
- run_id: 2026-12-24T00:19Z/602c
- date: 2026-12-24
- severity: major
- status: open
- locus: Part d, error note on part (iv)
- claim: the answer gives no reason for its threshold of 2 million ... A 31% difference doesn't support that
- evidence: The paper sets materiality at 10% of total written premium, and part (a) works it out as 2,000,000. The corrected difference, 1,832,888, is under it, so the participant's conclusion follows the paper. IFRS 17 paragraph 53 asks for no material difference and sets no percentage.
- proposed_action: Drop the point on part (iv) and say in the point on part (iii) that the conclusion doesn't change. This replaces F-002 and C-002.
- applied: true
- fingerprint: 433b3d137449

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-pc-cia2
- run_id: 2026-12-24T00:19Z/602c
- date: 2026-12-24
- resolves: F-003
- status: resolved
- note: Corrected in the question and in its sidecar. The CIA's own words are unchanged.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-pc-cia2
- run_id: 2026-12-24T00:19Z/602c
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: second agent's check of the text Actuarial Notes wrote: each error note recomputed or read against the answer and its source. The CIA's own text, figures and tags were checked in the pass before this one.
- sources_checked: CIA Exam F2PC Fall 2025 paper, Q7, pp. 11-12, sha256:a2172d478d41143fe7f1d606208d775b7b1cc93d3ef17b53da71490f2d6ef068 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2-2025-1-PC-EQ-EN-FR.pdf; CIA Exam F2PC Fall 2025 sample solutions, Q7, sha256:b1bc94e17224e3e05e0bde4f43beb214fb3e8d8c6c063578bb640c7932fa4aa0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/Fall%202025%20F2PC%20Exam%20Sample%20Solutions_clean.pdf; CIA Exam F2PC Fall 2025 sample solutions workbook, Q7 tabs, sha256:5dc6bc17c9247ddf0ab49092ccbb56d878a566e864d991f21c0634eb75db0a94 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=838782&fid=838783#member=226096/F2PC%20Sample%20solutions.xlsx; IFRS 17, paragraphs 53 and 54, as adopted by Commission Regulation (EU) 2021/2036, sha256:ca60fe3f74332d87cab044702a3d8de422b5bd6b232ff65dd3ecf7de90b420ca — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036
- note: A second agent, which did not write this text, has checked it, which is enough to verify it (maintainer's decision, 24 Dec 2026). No person has read it yet, so its label stays.
