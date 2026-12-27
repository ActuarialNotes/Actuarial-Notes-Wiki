---
target: Concepts/Earnings Quality.md
created: 2026-12-23
---

## [F-001] Unsourced claim about loss reserves
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Questionable practices, last paragraph
- claim: The loss reserves are an insurer's largest estimate.
- evidence: No source opened ranks an insurer's estimates by size. The effect of over- and under-reserving follows from Levitt's account of cookie jar reserves and is kept.
- source_rank: 5
- applied: true
- fingerprint: c5a47434a178

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page.

## [F-002] Growth in receivables stated as proof
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: First example
- claim: Receivables growing faster than revenue points to early booking, looser credit or slow collection.
- evidence: Dechow and Schrand report studies in which faster receivables growth was not on average followed by lower earnings. The sentence now says "can point to".
- source_rank: 3
- applied: true
- fingerprint: b0eb192d4fe5

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page.

## [F-003] Unsourced review steps
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Reviewing earnings, steps 3 and 4
- claim: Read the notes for policy changes; restate ratios without unusual items and compare with peers.
- evidence: Thompson, Financial Management, 7.4, supports removing nonrecurring charges and adjusting for different accounting policies. The steps now say that.
- source_rank: 3
- applied: true
- fingerprint: 36ac5ff4b953

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-003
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
- sources_checked: Dechow and Schrand, Earnings Quality (CFA Institute Research Foundation, 2004), printed pp. 1-8, 15-24, 41-43 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2004/rf-v2004-n3-3927-pdf.pdf (sha256 82a3f208a6a3d556705e98b8b6fb09b3a17cabd8d3423b609586c072e3d61302); Journal of Accountancy, December 1998 special report, five practices — https://www.journalofaccountancy.com/issues/1998/dec/special-dec-1998/ (sha256 d4756369d3817641c71b8c72839d5c8a12cb91aeecf6fd9b709329995b0c8c37); OpenStax: 9-4-discuss-the-role-of-accounting-for-receivables-in-earnings-management, whole page — https://openstax.org/books/principles-financial-accounting/pages/9-4-discuss-the-role-of-accounting-for-receivables-in-earnings-management (sha256 24a8011d1f5cad72fea09f248a1ada757d8f58716e74f180f27f11eb747d95fd); Levitt, The Numbers Game, reprinted in the CPA Journal, December 1998, whole speech — http://archives.cpajournal.com/1998/1298/Features/F141298.html (sha256 7e068c291d487c1bef984fe8ff5b69e8debf57e0fa3c4edd48abbcaa338fd535); Thompson, Financial Management (Thompson Rivers University), Module 7, 7.4 (adjusting earnings) — https://financialmanagement.pressbooks.tru.ca/chapter/module-7-business-valuation/ (sha256 dca99574ece2c0774e4598287c19d111bbbeaaacce6dcbfcea9c1176bd63c723)
