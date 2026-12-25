---
target: questions/exam-acia-capstone/cia-acia-capstone-2025s-q2.md
created: 2026-12-25
---

## [F-001] The note on part a calls a right volatility wrong
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-26T00:00Z/chk3
- date: 2026-12-25
- severity: minor
- status: open
- locus: Part a, Errors in this answer, second bullet
- claim: The sample standard deviation gives an annual volatility of 0.0449.
- evidence: The participant's sheet uses unrounded prices. They give a monthly standard deviation of 0.012939 and an annual volatility of 0.0448, as the answer says. Only the prices rounded to two decimals give 0.0449.
- source_rank: 1
- proposed_action: Delete the second bullet. In the first, write "their standard deviation is 0.0129" and "0.0448²/2". The drift stays -0.0047.
- applied: false
- fingerprint: 68675054d7ae

## [F-002] The memo can say more about shares traded
- entry_type: finding
- author: agent:validate-chk3
- run_id: 2026-12-26T00:00Z/chk3
- date: 2026-12-25
- severity: nit
- status: open
- locus: Part e (ii), solution by Actuarial Notes
- claim: The number of shares traded may change little.
- evidence: A simulation of the monthly hedge gives about 0.51 shares traded for each call at the lower volatility and 0.64 at the higher, before the first purchase and the last step.
- source_rank: 5
- proposed_action: Write: "The \$5 fees are less certain. Prices move more, but at a higher volatility delta changes less for the same move, so I expect the number of shares traded to rise by less than the volatility does."
- applied: false
- fingerprint: 0e4ade15726e

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-26T00:00Z/chk3
- date: 2026-12-25
- status_set: in_review
- checks_run: The words match the CIA's PDFs, and every figure in the tables is in the published workbook. Prices, deltas, gammas and the hedge in d recalculated: 33.83, -25.63, -17.26, 31.23 and 18.10, net 40.27, fees 12.18, total 52.45. The prices in e are 0.21 and 0.90. The second bullet of the note on a is wrong, so the file waits for that change.
- sources_checked: CIA, ACIA Capstone Exam, May 2025, common part, sha256:23e10207e0a7e6ae7734e1c0566a8b87df13073d54ad21f92dccd82baee5a176 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623655&fid=623656; CIA, ACIA Capstone Exam, May 2025, sample solutions (zip of a PDF and three workbooks), sha256:6e3770d92ce6103278044e4f75a8f2d1479bfd80bcfe539140f2290b41f81c4a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622
