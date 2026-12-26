---
target: questions/exam-f2gb/cia-f2gb-2025f-q2.md
created: 2026-12-24
---

## [F-001] A larger risk adjustment or CSM doesn't raise the Total Ratio
- entry_type: finding
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- severity: major
- status: open
- locus: Part f, answer (ii)
- claim: Gamma could increase its risk adjustments and CSM to improve its capital.
- evidence: The Total Ratio is Available Capital plus Surplus Allowance plus Eligible Deposits, over the Base Solvency Buffer. Surplus Allowance equals the net risk adjustment, and section 2.1.1 adds the CSM back to retained earnings. OSFI LICAT 2025, chapters 1 and 2.
- proposed_action: Add this note to part f: "Raising the risk adjustment or the CSM doesn't raise the Total Ratio. Both are liabilities, so an increase lowers retained earnings by the same amount. LICAT adds the CSM back to retained earnings (section 2.1.1) and counts the risk adjustment as Surplus Allowance (section 1.1.3), so the total stays the same. Higher profit margins in the premiums would help over time, as profits are retained."
- applied: false
- fingerprint: ca4f86963f9a

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- status_set: in_review
- checks_run: Each part worked before the published answer was read. Question, tables, points and answers compared with the paper, the solutions and the workbook. Parts a to e agree, and the notes on c and e are right: 105/92 = 114.1% and 105/91 = 115.4%. Section 6.8.4, on eligible deposits, is for reinsurance only. The translation of e is right. Part f needs a note.
- sources_checked: CIA, Exam F2GB, Fall 2025, question paper, sha256:ec83b0e8af4be5130b65f32526e168ce09e8fa485502b099cd252df2c41d7689 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2-2025-2-GB-EQ-EN-FR.pdf; CIA, Exam F2GB, Fall 2025, sample solutions, sha256:9cefce48a621308130653afcf06309b66d878e55b50a80e57b9fd798d937183e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/Fall%202025%20F2GB%20Exam%20Sample%20Solutions_clean.pdf; CIA, Exam F2GB, Fall 2025, sample solutions workbook, sha256:cb9d557e1a606eaaa250643b40d4af979b55bc25b0c541a80b3c59dd636aaaef — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2GB%20Sample%20solutions.xlsx; OSFI, LICAT 2025, chapter 6, sections 6.8.2 to 6.8.5, sha256:d12215b76b1ee74c4a891d3dece306e02555b81686509020e787c523c88c6680 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk; OSFI, LICAT 2025, chapter 1, Total Ratio, Core Ratio and Surplus Allowance, sha256:901e740a15c357e16cbcd20b6b113bf9b8d74c5f14c5ab4b9174f6f4f454c75f — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-1-overview-general-requirements; OSFI, LICAT 2025, chapter 2, Adjusted Retained Earnings, sha256:df03bcf3ac581595dce86499ca26d62ebb68b9527aeeae915d1eedff72658c41 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-2-available-capital

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2gb
- run_id: 2026-12-24T04:40Z/7e42
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The note on part f says it, with the qualifier 'before tax'. Checked by an agent that wrote neither the finding nor the note.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2gb
- run_id: 2026-12-24T04:40Z/7e42
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Part f worked before its note was read, then each sentence of the note judged. LICAT 1.1.1: Total Ratio = (Available Capital + Surplus Allowance + Eligible Deposits) / Base Solvency Buffer. 1.1.3: the Surplus Allowance is the net risk adjustment. 2.1.1: every CSM reported as a liability is added to retained earnings. An increase of 100 takes 100 from pre-tax earnings and adds 100 back. After tax, earnings fall by less than 100, so the qualifier 'before tax' is needed and right. Parts a to e are as the earlier independent pass found them.
- sources_checked: CIA, Exam F2GB, Fall 2025, question paper, sha256:ec83b0e8af4be5130b65f32526e168ce09e8fa485502b099cd252df2c41d7689 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2-2025-2-GB-EQ-EN-FR.pdf; CIA, Exam F2GB, Fall 2025, sample solutions, sha256:9cefce48a621308130653afcf06309b66d878e55b50a80e57b9fd798d937183e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/Fall%202025%20F2GB%20Exam%20Sample%20Solutions_clean.pdf; CIA, Exam F2GB, Fall 2025, sample solutions workbook, sha256:cb9d557e1a606eaaa250643b40d4af979b55bc25b0c541a80b3c59dd636aaaef — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2GB%20Sample%20solutions.xlsx; OSFI, LICAT 2025, chapter 6, sections 6.8.2 to 6.8.5, sha256:d12215b76b1ee74c4a891d3dece306e02555b81686509020e787c523c88c6680 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk; OSFI, LICAT 2025, chapter 1, Total Ratio, Core Ratio and Surplus Allowance, sha256:901e740a15c357e16cbcd20b6b113bf9b8d74c5f14c5ab4b9174f6f4f454c75f — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-1-overview-general-requirements; OSFI, LICAT 2025, chapter 2, Adjusted Retained Earnings, sha256:df03bcf3ac581595dce86499ca26d62ebb68b9527aeeae915d1eedff72658c41 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-2-available-capital
