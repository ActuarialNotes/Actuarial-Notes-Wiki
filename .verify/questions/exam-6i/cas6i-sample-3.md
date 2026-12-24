---
target: questions/exam-6i/cas6i-sample-3.md
created: 2026-12-23
---

## [F-001] The regulator named no longer exists
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: major
- status: open
- locus: question and answer, item iii
- claim: The question gives the China Insurance Regulatory Commission as the primary regulator of private insurance.
- evidence: The National Financial Regulatory Administration, set up in March 2023, now supervises insurers (Skadden, China chapter, section 2; Tipping, p.10). Chen, whom the question follows, was writing before the change. The matching itself is right for the system Chen describes.
- source_rank: 1
- proposed_action: Add a note that the regulator today is the National Financial Regulatory Administration.
- applied: false
- fingerprint: a344470ab809

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. The answer was compared with Chen, whose account it follows, and with Skadden and Tipping for the position today.
- sources_checked: CAS, Exam 6I Sample Exam workbook, question 3, https://www.casact.org/sites/default/files/2025-10/6I_Sample_Exam.xlsx (sha256:ca8eb1161e57e57b3d0500c8f9d85448ee6fa182d662e44a2df376335bdde30b); Chen, p.247-249, https://www.casact.org/sites/default/files/2021-05/6I_Chen.pdf (sha256:2662da48c6c7a79deb4cf75446a5ba8fa492a73677084035029614dd5f7a4cf8); Skadden, China chapter, section 2, https://www.skadden.com/insights/publications/2025/09/chapter-7-the-prudential-solvency-regime-of-china (sha256:02a50feedd4587f5ac316910fac68eb9faa79a0da1817a3ecf5f0592e66b06b7); Tipping, p.10, https://www.nishimura.com/sites/default/files/articles/file/911.pdf (sha256:9e1c6a6166f49b5e188ca686b0c5f6a95c02d4cbe00b7c5d73ba75517a74584d)
- note: Nothing in the question was left unchecked. The difficulty rating was not reviewed.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:57Z/17ed
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: An editor's note under the answer now gives the correction. The CAS's words are unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:57Z/17ed
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. The answer was compared with Chen, whose account it follows, and with Skadden and Tipping for the position today. The editor's notes were then compared with the same sources, and the figures in them reworked.
- sources_checked: CAS, Exam 6I Sample Exam workbook, question 3, https://www.casact.org/sites/default/files/2025-10/6I_Sample_Exam.xlsx (sha256:ca8eb1161e57e57b3d0500c8f9d85448ee6fa182d662e44a2df376335bdde30b); Chen, p.247-249, https://www.casact.org/sites/default/files/2021-05/6I_Chen.pdf (sha256:2662da48c6c7a79deb4cf75446a5ba8fa492a73677084035029614dd5f7a4cf8); Skadden, China chapter, section 2, https://www.skadden.com/insights/publications/2025/09/chapter-7-the-prudential-solvency-regime-of-china (sha256:02a50feedd4587f5ac316910fac68eb9faa79a0da1817a3ecf5f0592e66b06b7); Tipping, p.10, https://www.nishimura.com/sites/default/files/articles/file/911.pdf (sha256:9e1c6a6166f49b5e188ca686b0c5f6a95c02d4cbe00b7c5d73ba75517a74584d)
- note: Nothing in the question was left unchecked. The difficulty rating was not reviewed.
