---
target: questions/exam-6i/cas6i-sample-4.md
created: 2026-12-23
---

## [F-001] The protection limits may be out of date
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- severity: minor
- status: open
- locus: answer
- claim: The answer protects 50,000 in full and 90% or 80% of the rest.
- evidence: That is the rule in Chen, p.256. China issued new rules for the protection fund in 2022, and their text could not be opened to confirm the same limits.
- source_rank: 1
- proposed_action: Say that the limits are those in Chen, and check them against the 2022 rules.
- applied: false
- fingerprint: 818292f36c6f

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:55Z/a13c
- date: 2026-12-23
- status_set: in_review
- checks_run: The question, tables, answer and point values were compared with the CAS workbook cell by cell by script, and the differences read by eye. 905,000 and 450,000 were reworked, and the rule was compared with Chen.
- sources_checked: CAS, Exam 6I Sample Exam workbook, question 4, https://www.casact.org/sites/default/files/2025-10/6I_Sample_Exam.xlsx (sha256:ca8eb1161e57e57b3d0500c8f9d85448ee6fa182d662e44a2df376335bdde30b); Chen, p.256, https://www.casact.org/sites/default/files/2021-05/6I_Chen.pdf (sha256:2662da48c6c7a79deb4cf75446a5ba8fa492a73677084035029614dd5f7a4cf8)
- note: Not checked: Whether the limits of 50,000, 90% and 80% are still law was not confirmed. No official text of the 2022 rules on the protection fund could be opened. The difficulty rating was not reviewed.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T23:02Z/9540
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Article 20 of the 2022 order, in force since December 12, 2022, keeps the same limits: 50,000 in full, then 90% for an individual and 80% for an institution.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T23:02Z/9540
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: The question, table, answer and point value were compared with the CAS workbook. The rule was compared with Chen and, in Chinese, with Article 20 of the 2022 order: 50,000 in full, then 90% of the rest for an individual and 80% for an institution. All four amounts were reworked: 2,000, 905,000, 45,000 and 450,000.
- sources_checked: CAS, Exam 6I Sample Exam workbook, question 4, https://www.casact.org/sites/default/files/2025-10/6I_Sample_Exam.xlsx (sha256:ca8eb1161e57e57b3d0500c8f9d85448ee6fa182d662e44a2df376335bdde30b); Chen, p.256, https://www.casact.org/sites/default/files/2021-05/6I_Chen.pdf (sha256:2662da48c6c7a79deb4cf75446a5ba8fa492a73677084035029614dd5f7a4cf8); China, Measures for the Administration of the Insurance Protection Fund (Order 2022 No. 7, State Council Gazette, in Chinese), Article 20, https://www.gov.cn/gongbao/content/2023/content_5738947.htm (sha256:c97624eb7847ea0a0d487606cfb8994f54854cb11823fa1f6827c30db6e61710)
- note: The order has been in force since December 12, 2022. No search was made for a later amendment. The fund pays when the insurer's liquidated assets are not enough. The difficulty rating was not reviewed.
