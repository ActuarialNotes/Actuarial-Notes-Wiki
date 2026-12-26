---
target: Concepts/Performance Evaluation.md
created: 2026-12-23
---

## [F-001] Unsourced rule for judging the unit
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Closing trap
- claim: The unit is evaluated on all of its results.
- evidence: OpenStax 9.4 would leave uncontrollable costs out of both evaluations. principlesofaccounting.com, ch. 23, keeps them for deciding whether the unit is viable. The sentence now makes only that narrower statement.
- source_rank: 3
- applied: true
- fingerprint: 6d1a8a3bf563

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page.

## [F-002] Baseline not in the source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: nit
- status: open
- locus: List of characteristics, item 4
- claim: A peer is a baseline.
- evidence: OpenStax 12.2 names budgeted results, standards and past performance.
- source_rank: 3
- applied: true
- fingerprint: c44933c48e1e

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-002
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
- sources_checked: OpenStax: 12-1-explain-the-importance-of-performance-measurement, whole page — https://openstax.org/books/principles-managerial-accounting/pages/12-1-explain-the-importance-of-performance-measurement (sha256 59e6108b0b95dae94ee729f60c2655062e3ad741232186bd56ce2b6e691dc5d1); OpenStax: 12-2-identify-the-characteristics-of-an-effective-performance-measure, whole page — https://openstax.org/books/principles-managerial-accounting/pages/12-2-identify-the-characteristics-of-an-effective-performance-measure (sha256 0ef1b00aad4502b305010e9e29013fa247a73a1b9207b65f3a8f97db44d68ecc); OpenStax: 12-3-evaluate-an-operating-segment-or-a-project-using-return-on-investment-residual-income-and-economic-value-added, whole page — https://openstax.org/books/principles-managerial-accounting/pages/12-3-evaluate-an-operating-segment-or-a-project-using-return-on-investment-residual-income-and-economic-value-added (sha256 a71089dffef7e2315ea6b8da589951db90951a22b5af87888c0a95d725dc8837); OpenStax: 12-4-describe-the-balanced-scorecard-and-explain-how-it-is-used, whole page — https://openstax.org/books/principles-managerial-accounting/pages/12-4-describe-the-balanced-scorecard-and-explain-how-it-is-used (sha256 b13df8882d81140f734fb11a74bd1519b17c2e4bfd0a7f6e79c39f9303ff8d39); OpenStax: 9-3-describe-the-types-of-responsibility-centers, whole page — https://openstax.org/books/principles-managerial-accounting/pages/9-3-describe-the-types-of-responsibility-centers (sha256 87b81a4115da467f92f93e935c1a543dd722e621435a7be934c7cba0462cd72c); OpenStax: 9-4-describe-the-effects-of-various-decisions-on-performance-evaluation-of-responsibility-centers, whole page — https://openstax.org/books/principles-managerial-accounting/pages/9-4-describe-the-effects-of-various-decisions-on-performance-evaluation-of-responsibility-centers (sha256 1385996362227360547386d33874c7d3f0913d8805038b2f821f2fbb95be8733); principlesofaccounting.com, ch. 23, Segment Reporting, segment margin and controllable margin — https://www.principlesofaccounting.com/chapter-23/segment-reporting/ (sha256 f9b9021d47cd0b221222946f61d798c73a6281bc07385db0ab91bb52063f5191); IAIS, Insurance Core Principles and ComFrame (December 2024), 7.6.9-7.6.10 (multi-year measurement) — https://www.iais.org/uploads/2025/06/IAIS-ICPs-and-ComFrame-December-2024.pdf (sha256 a380ef874c62e97932f4151abbb1b4f60623cb8b4171bf3769b2fcdbd32547f9); Dechow and Schrand, Earnings Quality (CFA Institute Research Foundation, 2004), earnings management incentives (bonuses) — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2004/rf-v2004-n3-3927-pdf.pdf (sha256 82a3f208a6a3d556705e98b8b6fb09b3a17cabd8d3423b609586c072e3d61302)
- note: Sources differ on whether uncontrollable costs belong in a unit's evaluation; the trap says only what both allow.
