---
target: Concepts/Income Tax Accounting.md
created: 2026-12-23
---

## [F-001] Missing exception for subsidiaries
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: major
- status: open
- locus: Foreign exchange
- claim: A parent has a temporary difference on a foreign subsidiary through undistributed profits.
- evidence: IAS 12 paragraph 39 exempts the difference from deferred tax when the parent controls the timing of the reversal and reversal is not probable in the foreseeable future. Without it a reader would book a liability that the standard does not require.
- source_rank: 3
- applied: true
- fingerprint: b2f1bb96701a

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence read against a source; worked figures recomputed; links and headings
- sources_checked: IAS 12 Income Taxes (2026 issued standards), paras 5-24, 34, 38, 41, 46-47, 53, 58, 60, 86 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias12.html (sha256 190d69edc7b9f090e6c05fc28b34345d86f30543d7cac0eddfbdc7d2bdeeb19b); Dechow and Schrand, Earnings Quality (CFA Institute Research Foundation, 2004), PDF p. 112 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2004/rf-v2004-n3-3927-pdf.pdf (sha256 82a3f208a6a3d556705e98b8b6fb09b3a17cabd8d3423b609586c072e3d61302)
- note: Paragraphs 39-40 and 61A of IAS 12 were read in addition to those listed.
