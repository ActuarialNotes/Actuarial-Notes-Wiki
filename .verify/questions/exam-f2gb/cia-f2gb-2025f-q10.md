---
target: questions/exam-f2gb/cia-f2gb-2025f-q10.md
created: 2026-12-24
---

## [F-001] The 650 applies a rule for group life to health
- entry_type: finding
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- severity: major
- status: open
- locus: Part c, answer
- claim: The deductible amount is the least of a reasonable amount, 25% of all premiums and the reported reserve, 650.
- evidence: Income Tax Regulation 1401(1)(c.1) opens "in respect of a group life insurance policy". Section 140(1) governs refunds on other business.
- proposed_action: Add this note to part c: "The limit used here, the least of a reasonable amount, 25% of the premium for the last 12 months and the reported reserve, is in Income Tax Regulation 1401(1)(c.1), which covers group life insurance only. For life it gives the least of a reasonable amount, 1,250 and 250, which is 250 ('000s). The rule doesn't support deducting the 400 for health. A health refund is deductible when it is paid, credited without condition or applied to premiums in the year or within 12 months after it (subsection 140(1))."
- applied: false
- fingerprint: 844b0d3f2db3

## [F-002] No Québec exception to the deduction
- entry_type: finding
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part a, answer, second paragraph
- claim: The investment income tax can be deducted unless Phi is in Québec.
- evidence: Section 138(3) allows the deduction without a condition on province.
- proposed_action: Add to the note on part a: "The federal *Income Tax Act* lets a life insurer deduct its investment income tax with no exception for Québec (paragraph 138(3)(c))."
- applied: false
- fingerprint: 09e31e2bed03

## [F-003] The refund reserve answer omits the main test
- entry_type: finding
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part b, answer (ii)
- claim: A deduction isn't permitted for amounts credited under participating life policies.
- evidence: The answer doesn't say when a refund is deductible. Sections 138(3)(a)(v) and 140(1); SOA GH 201-C solutions, p. 173, list the same test.
- proposed_action: Add this note to part b: "This gives only the exception for participating policies. A refund is deductible if it is paid, credited without condition or applied to premiums in the year or within 12 months after it (subsection 140(1) and subparagraph 138(3)(a)(v)). A reserve held against future claims doesn't meet that test."
- applied: false
- fingerprint: 99d7db38b5ac

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- status_set: in_review
- checks_run: Each part worked before the published answer was read. Question, tables, points and answers compared with the paper, the solutions and the workbook. The present note on a is right, the translations are right, and our solution to d is right: tax applies to life alone at 15%, 0.15 x 400 = 60, with its assumption stated. Parts a, b and c need notes.
- sources_checked: CIA, Exam F2GB, Fall 2025, question paper, sha256:ec83b0e8af4be5130b65f32526e168ce09e8fa485502b099cd252df2c41d7689 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2-2025-2-GB-EQ-EN-FR.pdf; CIA, Exam F2GB, Fall 2025, sample solutions, sha256:9cefce48a621308130653afcf06309b66d878e55b50a80e57b9fd798d937183e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/Fall%202025%20F2GB%20Exam%20Sample%20Solutions_clean.pdf; CIA, Exam F2GB, Fall 2025, sample solutions workbook, sha256:cb9d557e1a606eaaa250643b40d4af979b55bc25b0c541a80b3c59dd636aaaef — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2GB%20Sample%20solutions.xlsx; Income Tax Act, sections 18, 111, 138, 140, 211 and 211.1, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Income Tax Regulations, sections 1400 to 1404, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; SOA GH 201-C curated solutions, private drug plans and the RAMQ plan, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2gb
- run_id: 2026-12-24T04:40Z/7e42
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The note on part c now says that the 25% limit covers group life only and doesn't support the 400 for health. F-004 raises a separate point about the same note.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2gb
- run_id: 2026-12-24T04:40Z/7e42
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: The second bullet of the note on part a agrees with paragraph 138(3)(c), which has no condition on province.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2gb
- run_id: 2026-12-24T04:40Z/7e42
- date: 2026-12-24
- resolves: F-003
- status: resolved
- note: The note on part b gives the test in subsection 140(1) and subparagraph 138(3)(a)(v). F-005 asks for one more sentence.

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f2gb
- run_id: 2026-12-24T04:40Z/7e42
- date: 2026-12-24
- status_set: in_review
- checks_run: Parts a, b(ii) and c worked from the paper, the Act and the Regulations before the notes were read. The note on a is right in both bullets. The note on b(ii) is right but incomplete. The note on c claims more for life than the Regulations support.
- sources_checked: CIA, Exam F2GB, Fall 2025, question paper, sha256:ec83b0e8af4be5130b65f32526e168ce09e8fa485502b099cd252df2c41d7689 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2-2025-2-GB-EQ-EN-FR.pdf; CIA, Exam F2GB, Fall 2025, sample solutions, sha256:9cefce48a621308130653afcf06309b66d878e55b50a80e57b9fd798d937183e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/Fall%202025%20F2GB%20Exam%20Sample%20Solutions_clean.pdf; CIA, Exam F2GB, Fall 2025, sample solutions workbook, sha256:cb9d557e1a606eaaa250643b40d4af979b55bc25b0c541a80b3c59dd636aaaef — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2GB%20Sample%20solutions.xlsx; Income Tax Act, sections 18, 111, 138, 140, 211 and 211.1, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Income Tax Regulations, sections 1400 to 1404, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; SOA GH 201-C curated solutions, private drug plans and the RAMQ plan, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf

## [F-004] Regulation 1401(1)(c.1) doesn't set the deduction from income
- entry_type: finding
- author: agent:validate-chk-f2gb
- run_id: 2026-12-24T04:40Z/7e42
- date: 2026-12-24
- severity: major
- status: open
- locus: Part c, error note, both bullets
- claim: For life it gives the least of a reasonable amount, 1,250 and 250, which is 250 ('000s).
- evidence: Section 1401(1) opens 'For the purposes of applying section 307 and subsection 211.1(3) of the Act'. The life insurer's reserve deduction, 138(3)(a)(i), is set by section 1404(3): liability for remaining coverage plus liability for incurred claims, less 90% of the CSM and the reinsurance amounts. Section 1400(3) does the same for other business. Neither refers to 1401 or to a 25% limit. The definitions of the two liabilities in 138(12) don't exclude refunds. So the 250 is the right result of a rule that doesn't decide the answer, and health may also be deductible through the reserve, which the second bullet leaves out.
- source_rank: 1
- proposed_action: Replace the note with: '- The limit used here, the least of a reasonable amount, 25% of the premium for the last 12 months and the reported reserve, is in Income Tax Regulation 1401(1)(c.1). It covers group life insurance only, so it can't support the 400 for health. For life alone it gives 250 (1,250 is 25% of the premium). - That limit doesn't set the deduction from income today. For taxation years beginning after 2022, the policy reserve is based on the IFRS 17 liabilities for remaining coverage and incurred claims, under Regulation 1404(3) for life and 1400(3) for health. The refund reserve is deductible to the extent that it is part of those liabilities, which the question doesn't say. - Outside the reserve, a refund is deductible when it is paid, credited without condition or applied to premiums in the year or within 12 months after it (subsection 140(1)).' Someone other than its author should check it.
- applied: false
- fingerprint: ee032a17af05

## [F-005] The note on b(ii) stops before the policy reserve
- entry_type: finding
- author: agent:validate-chk-f2gb
- run_id: 2026-12-24T04:40Z/7e42
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part b, error note, last sentence
- claim: An amount held against future claims doesn't meet that test.
- evidence: True of subsection 140(1). The item asked about is a reserve, and since 2023 the policy reserve in Regulations 1400(3) and 1404(3) is based on the liabilities for remaining coverage and incurred claims. A reader would conclude that the reserve can't be deducted at all.
- source_rank: 1
- proposed_action: Add: 'It can be deducted only as part of the policy reserve, to the extent that the liabilities in Regulations 1400(3) and 1404(3) include it.'
- applied: false
- fingerprint: 9ca229753752

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- resolves: F-004
- status: resolved
- note: The rewritten note on part c limits 1401(1)(c.1) to the investment income tax base and bases the deduction on Regulations 1404(3) and 1400(3). Read against the Act and the Regulations by an agent that proposed none of the wording.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- resolves: F-005
- status: resolved
- note: The note on b(ii) now ends with the policy reserve.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Parts b(ii) and c worked from the paper, the Act and the Regulations before the notes were read, then each sentence of both notes judged. 1401(1) applies only for section 307 and subsection 211.1(3); (c.1) covers group life only; 25% of 5,000 is 1,250, so life gives 250. 1404(3) and 1400(3) start from the liabilities for remaining coverage and incurred claims, for taxation years that begin after 2022 (2022, c. 19, ss. 78 and 80). The definition in 138(12) leaves out amounts payable already deducted, so the reserve and subsection 140(1) don't count a refund twice. The published 650 is MIN(650, 0.25 x 13,000) in the workbook. Parts a and d unchanged since the last check.
- sources_checked: CIA, Exam F2GB, Fall 2025, question paper, sha256:ec83b0e8af4be5130b65f32526e168ce09e8fa485502b099cd252df2c41d7689 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2-2025-2-GB-EQ-EN-FR.pdf; CIA, Exam F2GB, Fall 2025, sample solutions, sha256:9cefce48a621308130653afcf06309b66d878e55b50a80e57b9fd798d937183e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/Fall%202025%20F2GB%20Exam%20Sample%20Solutions_clean.pdf; CIA, Exam F2GB, Fall 2025, sample solutions workbook, sha256:cb9d557e1a606eaaa250643b40d4af979b55bc25b0c541a80b3c59dd636aaaef — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2GB%20Sample%20solutions.xlsx; Income Tax Act, sections 18, 111, 138, 140, 211 and 211.1, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Income Tax Regulations, sections 1400 to 1404, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; SOA GH 201-C curated solutions, private drug plans and the RAMQ plan, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; Fall Economic Statement Implementation Act, 2022 (S.C. 2022, c. 19), sections 78 and 80, sha256:d690e14607d1639536f9eac63eda3d1c8424fb30a36753861044922309ab75d6 — https://www.parl.ca/DocumentViewer/en/44-1/bill/C-32/royal-assent

## [C-004] Sources this pass carried from the last one
- entry_type: comment
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- note: The SOA GH 201-C solutions are listed because the note on part a rests on them. I opened the file and its hash matches, but I did not judge part a against it: that is the earlier checkers' work. My pass covers parts b(ii), c and d.

## [C-005] Why the SOA solutions are listed
- entry_type: correction
- author: agent:validate-chk2-f2gb
- run_id: 2026-12-24T04:44Z/e5e5
- date: 2026-12-24
- note: My last comment gave the wrong reason. The SOA GH 201-C solutions, p. 173, are the earlier checker's second source for the refund test in b(ii), not for part a. I have now read the page: a deduction for experience rating refunds that during the year or the 12 months after it were paid, credited or applied. It agrees with the note on b(ii).
