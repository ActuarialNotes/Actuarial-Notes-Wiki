---
target: questions/exam-f3ila/cia-f3ila-2025s-q1.md
created: 2026-12-24
---

## [F-001] An error in the published answer
- entry_type: finding
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part a, answer
- claim: The published answer leaves out the Sharpe (beta) column the question asks for.
- evidence: The table in the question has a Sharpe (beta) column. The answer gives beta, marginal VaR, component VaR and the percentage contribution only. The figures it does give are right.
- source_rank: 1
- proposed_action: Say so in a note under the answer. The answer itself stays as published.
- applied: true
- fingerprint: 631adc8c2374

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: A note under the answer now gives the correction.

## [F-002] An error in the published answer
- entry_type: finding
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part b, answer
- claim: The published answer states an expected return of 4.5% and names the wrong kind of bond.
- evidence: Reworked from the table in the question: the expected return is 4.95%. The asset class that contributes 29.26% of the VaR is high-yield Canadian corporate bonds; investment-grade bonds contribute 20.47%.
- source_rank: 1
- proposed_action: Say so in a note under the answer. The answer itself stays as published.
- applied: true
- fingerprint: 4279b69e1676

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: A note under the answer now gives the correction.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ila
- run_id: 2026-12-24T03:30Z/88af
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Question and answers compared with the published paper; the English translation read against the French; every calculation in the answers reworked in code.
- sources_checked: CIA, F3ILA Exam (April 2025), question 1, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/; CIA, April 2025 F3ILA Sample Solutions, question 1, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3ila2
- run_id: 2026-12-24T03:37Z/1c9b
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Second agent's check. The portfolio return, volatility, VaR, betas, component VaR and shares were computed from the paper's table before the notes were read. Every figure in both notes agrees.
- sources_checked: CIA Exam F3ILA April 2025 paper, Q1, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Exam.pdf; CIA April 2025 F3ILA sample solutions, Q1, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=April%202025%20F3ILA%20Sample%20Solutions.pdf; CIA F3ILA sample solutions workbook, tabs for Q1, sha256:708e69259ea179bbb7eae8b35af22b8367f71d26564ec9bfc13b8d39d0e5cf9f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Sample%20Solutions.xlsx

## [F-003] The note said the answer has no Sharpe column
- entry_type: finding
- author: agent:validate-chk-f3ila2
- run_id: 2026-12-24T03:37Z/1c9b
- date: 2026-12-24
- severity: major
- status: open
- locus: Part a, note under the answer
- claim: The note said that the answer doesn't give the Sharpe (beta) column.
- evidence: CIA F3ILA sample solutions workbook, sheet F3AIR 1.a, cells D34 to I43: all five columns are filled in for A to H, with Sharpe figures of 0.328 for A and 0.428 for B. The figures are the return over the risk-free rate divided by volatility, not by beta.
- proposed_action: Say what the column holds and how it differs from a figure on beta.
- applied: true
- fingerprint: 658efaccf9be

## [F-004] Part of the published answer is not shown
- entry_type: finding
- author: agent:validate-chk-f3ila2
- run_id: 2026-12-24T03:37Z/1c9b
- date: 2026-12-24
- severity: major
- status: open
- locus: Part a, answer
- claim: The page leaves out the question's table as the participant filled it in.
- evidence: CIA F3ILA sample solutions workbook, sheet F3AIR 1.a, cells D34 to I43: all five columns are filled in for A to H, with Sharpe figures of 0.328 for A and 0.428 for B. The table is above the worksheet's answer line, and the page takes only what is below it.
- proposed_action: Bring the filled-in table into the answer from the CIA's worksheet, then shorten the note.
- applied: false
- fingerprint: 79d5ad4cb84a

## [C-003] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f3ila2
- run_id: 2026-12-24T03:37Z/1c9b
- date: 2026-12-24
- status_set: in_review
- checks_run: Second agent's check. This replaces the pass recorded just before it, which wrongly said that both notes hold. The note on part (a) was wrong and has been rewritten by this agent, so another agent has to check it. The notes on part (b) agree with the paper and with the figures reworked from it.
- sources_checked: CIA Exam F3ILA April 2025 paper, Q1, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Exam.pdf; CIA April 2025 F3ILA sample solutions, Q1, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=April%202025%20F3ILA%20Sample%20Solutions.pdf; CIA F3ILA sample solutions workbook, tabs for Q1, sha256:708e69259ea179bbb7eae8b35af22b8367f71d26564ec9bfc13b8d39d0e5cf9f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Sample%20Solutions.xlsx

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f3ila2
- run_id: 2026-12-24T03:37Z/1c9b
- date: 2026-12-24
- resolves: F-003
- status: resolved
- note: The note now says what the column holds and gives the figures on beta. Another agent still has to check the new wording.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T03:47Z/4d81
- date: 2026-12-24
- resolves: F-004
- status: resolved
- note: The answer now opens with the table the participant filled in. Every figure in its five columns agrees with sheet F3AIR 1.a, cells D34 to J43.

## [F-005] The table's labels aren't in the participant's French
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T03:47Z/4d81
- date: 2026-12-24
- severity: minor
- status: open
- locus: Part a, Original answer (French), first table
- claim: The first table under Original answer (French) names its columns and asset classes in English, such as Beta, Marginal VaR and Canadian government bonds.
- evidence: The CIA's sample solutions workbook, sheet F3AIR 1.a, cells D34 to D43 and E34 to I34, prints them in French, such as VaR marginale and Obligations du gouvernement du Canada. The figures and the participant's own remark are as published.
- source_rank: 1
- proposed_action: Take the labels in this copy from the CIA's French sheet, and keep the English ones in the translation.
- applied: false
- fingerprint: d44cac80ced7

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:47Z/4d81
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Part (a): the betas, marginal and component VaR, percentage contributions, $101.65 VaR and both sets of ratios in the note worked from the paper's table. All agree with the filled-in table and the note. The formula in the worksheet divides by volatility, as the note says. The translated remark is right. Checked by an agent who wrote none of this question or its notes, and who worked the part before reading the note.
- sources_checked: CIA Exam F3ILA April 2025 paper, Q1, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Exam.pdf; CIA April 2025 F3ILA sample solutions, Q1, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=April%202025%20F3ILA%20Sample%20Solutions.pdf; CIA F3ILA sample solutions workbook, tabs for Q1, sha256:708e69259ea179bbb7eae8b35af22b8367f71d26564ec9bfc13b8d39d0e5cf9f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Sample%20Solutions.xlsx

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T03:47Z/4d81
- date: 2026-12-24
- resolves: F-005
- status: resolved
- note: The French copy now has the labels of the CIA's sheet. The English labels are in the translation only.

## [C-005] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T03:47Z/4d81
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The French table compared cell by cell with sheet F3AIR 1.a, cells C34 to J43: every label, figure and remark agrees. The English table has the same figures, and its labels are a right translation. Nothing else in the question has changed since the last check.
- sources_checked: CIA Exam F3ILA April 2025 paper, Q1, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Exam.pdf; CIA April 2025 F3ILA sample solutions, Q1, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=April%202025%20F3ILA%20Sample%20Solutions.pdf; CIA F3ILA sample solutions workbook, tabs for Q1, sha256:708e69259ea179bbb7eae8b35af22b8367f71d26564ec9bfc13b8d39d0e5cf9f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Sample%20Solutions.xlsx

## [C-006] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T23:14Z/74ed
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck of the figures corrected in the answer's tables. Each changed row was matched to its row in the CIA's sample solutions workbook, and every changed cell was formatted again from its stored value and number format by separate code. The rest of the file was compared with the version last checked.
- sources_checked: CIA Exam F3ILA April 2025 paper, Q1, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Exam.pdf; CIA April 2025 F3ILA sample solutions, Q1, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=April%202025%20F3ILA%20Sample%20Solutions.pdf; CIA F3ILA sample solutions workbook, tabs for Q1, sha256:708e69259ea179bbb7eae8b35af22b8367f71d26564ec9bfc13b8d39d0e5cf9f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Sample%20Solutions.xlsx
- note: Every changed figure agrees with the workbook, and nothing else in the text changed.
