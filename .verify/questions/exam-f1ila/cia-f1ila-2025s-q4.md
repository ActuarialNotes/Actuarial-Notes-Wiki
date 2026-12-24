---
target: questions/exam-f1ila/cia-f1ila-2025s-q4.md
created: 2026-12-24
---

## [F-001] The figure is cut off
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- severity: major
- status: open
- locus: introduction, distribution of mortality claims
- claim: The image shows only the horizontal axis, and the vertical axis values are printed as a list of numbers.
- evidence: Page 9 of the CIA's paper shows a curve that peaks near 50 million and falls to 180 million. Part b asks how each proposal changes it, so a reader can't answer without it.
- source_rank: 1
- proposed_action: In the converter, capture the whole figure from the paper and drop the stray axis values.
- applied: false
- fingerprint: 685ecae26d1f

## [F-002] Half of part b has no answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- severity: minor
- status: open
- locus: part b, solution
- claim: The answer stops at "2)", so the effect of stop-loss reinsurance on the distribution is missing.
- evidence: The participant left it blank in the CIA's file.
- source_rank: 1
- proposed_action: Add a solution by Actuarial Notes for the second half.
- applied: false
- fingerprint: 07cd9e6f25f2

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T00:55Z/4ee7
- date: 2026-12-24
- status_set: in_review
- checks_run: Question, points, tables and answer compared with the CIA's files by regenerating the question; the English translation read against the French; objective and concept tags read against the CIA's syllabus. The figures in the tables compared with the paper.
- sources_checked: CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q4, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/; OSFI, Life Insurance Capital Adequacy Test (2025), section 10.4 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025; CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064
