---
target: Concepts/Best-Estimate Reserve.md
created: 2026-12-23
---

## [F-001] Canadian definition of best estimate out of date
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- severity: major
- status: open
- locus: opening paragraph
- claim: Canadian actuarial standards have defined best estimate as "without bias".
- evidence: Part 1000 of the Canadian Standards of Practice, 1120.12 (May 2026), says "Best estimate means without statistical bias." A memorandum of 6 May 2026 restored the missing word "statistical". The page quoted the January 2020 text.
- source_rank: 1
- proposed_action: Quote the current definition.
- applied: true
- fingerprint: 4ed308ffc827

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page on 23 December 2026.

## [F-002] Life estimate left out future premiums
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- severity: minor
- status: open
- locus: How it is estimated, life and health bullet
- claim: The life and health bullet describes the estimate as payments only.
- evidence: IFRS 17 paragraph 33 counts all future cash flows within the contract boundary, and B65(a) lists premiums among them.
- source_rank: 1
- proposed_action: Say that premiums within the contract boundary reduce the estimate.
- applied: true
- fingerprint: e14bec60e439

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page on 23 December 2026.

## [F-003] Large claims in the data overstated
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- severity: nit
- status: open
- locus: How it is estimated, property and casualty bullet
- claim: The data often holds too few very large claims.
- evidence: The CIA note on IFRS 17 (PDF p.42) says the data may not hold enough large claims, not that it often does not.
- source_rank: 2
- proposed_action: Change to may.
- applied: true
- fingerprint: 6baf745d5c07

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page on 23 December 2026.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: both examples recomputed in code; best-estimate definition read in the May 2026 Canadian standard; IFRS 17 and ASOP No. 43 paragraphs read; every link opened
- sources_checked: IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued standards), paras 32-34, 37, B37-B41, B65(a), App. A — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html (sha256 81fe96357c6c94d322df581daed3d3ade75c7273274b5fadd232aa4c5239cfdf); CIA educational note, Application of IFRS 17 Insurance Contracts (October 2021), paras 32-34, 37, B37-B41, B65(a), App. A — https://www.casact.org/sites/default/files/2022-05/6C_CIA_IRFS_Ins_Contracts.pdf (sha256 65a95da09b5890eeb227c41adb727139c2e1ee5162b276c77d91d8b591247735); Actuarial Standards Board (Canada), Standards of Practice (January 2020), 1120.12 — https://www.casact.org/sites/default/files/2021-03/6C_CIA_CSOP.pdf (sha256 5044eee0ecfc09935b6ac9429f31c58b9190c31e04f6ad0aa2c276fec58d16cf); Actuarial Standards Board, ASOP No. 43, s.2.1 and s.3.3(a), PDF pp.7, 9 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop043_159.pdf (sha256 776302c442cb8d3210fc41269d38caeec4c547da8159084b80fa2ac4ce949cce); OSFI, Memorandum to the Appointed Actuary 2026, 4.10 — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/memorandum-appointed-actuary-2026 (sha256 a3f4011b7d2c98676fd37c44bbbff8fa09fc9f753a92be1d8b87844e2f874a38); Actuarial Standards Board (Canada), Standards of Practice, Part 1000 (May 2026), 1120.12 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=711973&fid=711974 (sha256 d6617d655af053ab7124e485d13ac8ab14489579502b7554d05f4ff0719d45ed); Actuarial Standards Board (Canada), Minor Revision, Part 1000 General (Document 226060, 6 May 2026), whole memorandum — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=823583&fid=823587 (sha256 41f24627c0317d95258796c714fb8b694b067f31f9aa7ae9f6c0e09f5134f942)

## [F-004] Mean said to differ from the median and mode as a rule
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- severity: nit
- status: open
- locus: opening section
- claim: The mean is generally different from the most likely outcome and from the median.
- evidence: The CIA note (PDF pp.42-43) separates the three measures but also describes symmetric distributions, where they can be equal.
- source_rank: 2
- proposed_action: Change generally to can be.
- applied: true
- fingerprint: 8321c575ef72

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Corrected on the page on 23 December 2026.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence, table cell and card reread against the cited sources; statements no source supported were cut or reworded; worked numbers unchanged since the previous pass
- sources_checked: IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued standards), paras 32-34, 37, B37-B41, B65(a), App. A — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html (sha256 81fe96357c6c94d322df581daed3d3ade75c7273274b5fadd232aa4c5239cfdf); CIA educational note, Application of IFRS 17 Insurance Contracts (October 2021), paras 32-34, 37, B37-B41, B65(a), App. A — https://www.casact.org/sites/default/files/2022-05/6C_CIA_IRFS_Ins_Contracts.pdf (sha256 65a95da09b5890eeb227c41adb727139c2e1ee5162b276c77d91d8b591247735); Actuarial Standards Board (Canada), Standards of Practice (January 2020), 1120.12 — https://www.casact.org/sites/default/files/2021-03/6C_CIA_CSOP.pdf (sha256 5044eee0ecfc09935b6ac9429f31c58b9190c31e04f6ad0aa2c276fec58d16cf); Actuarial Standards Board, ASOP No. 43, s.2.1 and s.3.3(a), PDF pp.7, 9 — https://www.actuarialstandardsboard.org/wp-content/uploads/2014/02/asop043_159.pdf (sha256 776302c442cb8d3210fc41269d38caeec4c547da8159084b80fa2ac4ce949cce); OSFI, Memorandum to the Appointed Actuary 2026, 4.10 — https://www.osfi-bsif.gc.ca/en/data-forms/reporting-returns/filing-financial-returns/financial-reporting-instructions/memorandum-appointed-actuary-2026 (sha256 a3f4011b7d2c98676fd37c44bbbff8fa09fc9f753a92be1d8b87844e2f874a38); Actuarial Standards Board (Canada), Standards of Practice, Part 1000 (May 2026), 1120.12 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=711973&fid=711974 (sha256 d6617d655af053ab7124e485d13ac8ab14489579502b7554d05f4ff0719d45ed); Actuarial Standards Board (Canada), Minor Revision, Part 1000 General (Document 226060, 6 May 2026), whole memorandum — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=823583&fid=823587 (sha256 41f24627c0317d95258796c714fb8b694b067f31f9aa7ae9f6c0e09f5134f942)
