---
target: Concepts/Pension Accounting.md
created: 2026-12-23
---

## [F-001] The corridor leaves out some asset gains and losses
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- severity: major
- status: open
- locus: Cost under ASC 715, definition of G0
- claim: G0 is the whole net gain or loss in accumulated OCI.
- evidence: FASB Statement 87, paragraphs 31 and 32, leaves out asset gains and losses not yet in the market-related value of assets. The two amounts differ whenever the assets are smoothed.
- source_rank: 2
- applied: true
- fingerprint: c31355429218

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The definition of G0 now leaves them out.

## [F-002] Discount rate under ASC 715
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- severity: minor
- status: open
- locus: Opening section, discount rate
- claim: Both standards use the yields on high-quality corporate bonds.
- evidence: IAS 19, paragraph 83, does. FASB Statement 87, paragraph 44, uses the rate at which the benefits could be settled, and lets employers look at high-quality fixed-income investments.
- source_rank: 2
- applied: true
- fingerprint: 76a1d16c637b

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The two rules are now given separately.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: every rule compared with IAS 19 and FASB Statements 87 and 158; both costs recomputed in code; links and headings
- sources_checked: IAS 19 Employee Benefits, in Commission Regulation (EU) 2023/1803, paras 8, 51, 57-68, 83-85, 101-108, 120-126, 135-147 — https://publications.europa.eu/resource/celex/32023R1803 (sha256 7dfd2c91324df9fb8d188a42228c0529c402a97ffdaf4f07577c5916e9af3941); FASB Statement No. 87 (codified in ASC 715-30), paras 16-37, 44 — https://storage.fasb.org/fas87.pdf (sha256 35bde2a2b7adcf57dce79808360293746155e03c0a748bacfe360a901b56dc1d); FASB Statement No. 158 (codified in ASC 715), paras 1-6 — https://storage.fasb.org/fas158.pdf (sha256 4c9a0827c9de6b51c4079f5e35dfe9026dc42aa4f2712928567bd3ee5a62ccfe); PwC, IFRS and US GAAP: similarities and differences, 5.1, 5.1 — https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/ifrs_and_us_gaap_sim/ifrs_and_us_gaap_sim_US/chapter_5_expense_re_US/51_expense_recogniti_US.html (sha256 5c5ec5e2c9352f27c27af9433c25cfc878dd7231f2237db47278602578bbc585); PwC, IFRS and US GAAP: similarities and differences, 5.13 Asset ceiling — https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/ifrs_and_us_gaap_sim/ifrs_and_us_gaap_sim_US/chapter_5_expense_re_US/512_asset_ceiling_US.html (sha256 50d2ff631dac1b701ebe76e2b525e85a32c641cf1eccea2c5baa1799dec404ba)
- note: The ASC 715 text itself is behind a sign-in. It was checked through FASB Statements 87 and 158 as issued and PwC's April 2025 comparison.

## [F-003] The two standards do not fully agree on the balance sheet
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- severity: minor
- status: open
- locus: Opening section, sentence before the table
- claim: The two standards agree on the balance sheet and differ on profit or loss.
- evidence: IAS 19, paragraph 64, limits a surplus to the asset ceiling, and U.S. GAAP has no ceiling (PwC comparison, 5.13), so the balance sheets can differ. The page also did not say which edition of the U.S. standard it was read from.
- source_rank: 2
- applied: true
- fingerprint: 0a0c516b6db2

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: The sentence now says the standards differ mainly on profit or loss. The page now names the U.S. documents its rules were read from.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- status_set: verified
- confidence: medium
- checks_run: page re-read sentence by sentence against the sources; statements with no source cut or reworded; worked figures recomputed; links and headings
- sources_checked: IAS 19 Employee Benefits, in Commission Regulation (EU) 2023/1803, paras 8, 51, 57-68, 83-85, 101-108, 120-126, 135-147 — https://publications.europa.eu/resource/celex/32023R1803 (sha256 7dfd2c91324df9fb8d188a42228c0529c402a97ffdaf4f07577c5916e9af3941); FASB Statement No. 87 (codified in ASC 715-30), paras 16-37, 44 — https://storage.fasb.org/fas87.pdf (sha256 35bde2a2b7adcf57dce79808360293746155e03c0a748bacfe360a901b56dc1d); FASB Statement No. 158 (codified in ASC 715), paras 1-6 — https://storage.fasb.org/fas158.pdf (sha256 4c9a0827c9de6b51c4079f5e35dfe9026dc42aa4f2712928567bd3ee5a62ccfe); PwC, IFRS and US GAAP: similarities and differences, 5.1, 5.1 — https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/ifrs_and_us_gaap_sim/ifrs_and_us_gaap_sim_US/chapter_5_expense_re_US/51_expense_recogniti_US.html (sha256 5c5ec5e2c9352f27c27af9433c25cfc878dd7231f2237db47278602578bbc585); PwC, IFRS and US GAAP: similarities and differences, 5.13 Asset ceiling — https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/ifrs_and_us_gaap_sim/ifrs_and_us_gaap_sim_US/chapter_5_expense_re_US/512_asset_ceiling_US.html (sha256 50d2ff631dac1b701ebe76e2b525e85a32c641cf1eccea2c5baa1799dec404ba)
- note: The ASC 715 text itself is behind a sign-in. Its rules were checked in FASB Statements 87 and 158 as issued and in PwC's April 2025 comparison, and the page says so.
