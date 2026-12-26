---
target: Concepts/Return on Equity.md
created: 2026-12-23
---

## [F-001] Example uses superseded DAC accounting without saying so
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: major
- status: open
- locus: Return on equity and the pricing return
- claim: DAC is amortised with 10% interest under GAAP.
- evidence: The figures match Smith (1999). Under ASU 2018-12, DAC is charged to expense on a constant level basis and interest is not accrued on it (KPMG handbook, PDF p. 12).
- source_rank: 3
- proposed_action: The page now dates the example to 1999 and states the current rule.
- applied: true
- fingerprint: a7cbc00f0ea3

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page: The page now dates the example to 1999 and states the current rule.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: formula and three drivers; example recomputed (13.65%, 1,479.50, 34.67%, 11.28%)
- sources_checked: Smith, ROE monograph, SOA 50th anniversary (1999), Tables 2, 3 and 5, pp. 82-88 — https://www.soa.org/globalassets/assets/library/monographs/50th-anniversary/product-development-section/1999/january/m-as99-3-04.pdf (sha256 41440ace2fac8d5cd2dfbce729ed92a70de189d59a479f4fcb3fe521e7cae87a); KPMG handbook, Long-duration contracts (2026), PDF pp. 12 and 160, ASC 944-30-35-3A — https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/long-duration-contracts-targeted-improvements-handbook.pdf (sha256 82d8f0c5557bd580d5b007ad4ccba1355f692b20ddb2953bcc4500dc336b7f6d)

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The rest of the page was already checked and hasn't changed; the new section was read against the source and its example recomputed. 4.5%, 3.0%, 1.50, 12% and 10%, and 20% against 10%, agree.
- sources_checked: Smith, pricing in a return-on-equity environment, SOA monograph (1999), pp. 82-88, sha256:41440ace2fac8d5cd2dfbce729ed92a70de189d59a479f4fcb3fe521e7cae87a — https://www.soa.org/globalassets/assets/library/monographs/50th-anniversary/product-development-section/1999/january/m-as99-3-04.pdf; Smith, ROE monograph, SOA 50th anniversary (1999), Tables 2, 3 and 5, pp. 82-88 — https://www.soa.org/globalassets/assets/library/monographs/50th-anniversary/product-development-section/1999/january/m-as99-3-04.pdf (sha256 41440ace2fac8d5cd2dfbce729ed92a70de189d59a479f4fcb3fe521e7cae87a); KPMG handbook, Long-duration contracts (2026), PDF pp. 12 and 160, ASC 944-30-35-3A — https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/long-duration-contracts-targeted-improvements-handbook.pdf (sha256 82d8f0c5557bd580d5b007ad4ccba1355f692b20ddb2953bcc4500dc336b7f6d)
