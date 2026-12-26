---
target: questions/exam-acia-capstone/capstone-an-305.md
created: 2026-12-25
---

## [F-001] The tax rates are not labelled as illustrative
- entry_type: finding
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- severity: nit
- status: open
- locus: part c
- claim: 30% on the dividend, with no word on the dividend gross-up and tax credit.
- evidence: TaxTips, Ontario 2026 (https://www.taxtips.ca/taxrates/on.htm): at a rate of about 43% on other income, non-eligible dividends are taxed at about 36% to 37%. Then 0.88(1 - 0.361) = 56.2%, close to the 56.6% kept by a sole proprietor.
- proposed_action: Write "For illustration" before the rates, and add to the explanation: "In Canada the dividend tax credit is designed to bring the two results close together, so the lasting gain is the deferral of tax on profit left in the company."
- applied: false
- fingerprint: 2d5059a1dbc9

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved before reading the key. Recomputed every figure, the wrong options included, in code. Read the published sources named.
- sources_checked: https://www.bdc.ca/en/articles-tools/start-buy-business/start-business/how-choose-your-business-structure; https://www2.gov.bc.ca/gov/content/employment-business/business/managing-a-business/starting-a-business/choosing-your-business-structure; TaxTips, Ontario 2026 rates, https://www.taxtips.ca/taxrates/on.htm

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Fixed in the current text: outside sources are named, or the wording is corrected. Sources opened.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Read whole after the correction, new sources opened. Rates are now labelled illustrative. 92,400 and 87,000 recomputed. The tax credit sentence suggested before was optional and is not needed for made-up rates.
- sources_checked: Government of British Columbia, Choosing your business structure, sha256:f916f79bd6b20ce4ac87ebbca27222560e263111f00629737dc36ef68cf63ba6 — https://www2.gov.bc.ca/gov/content/employment-business/business/managing-a-business/starting-a-business/choosing-your-business-structure; BDC, How to choose your business structure, sha256:73c12d81da8d78f28fb7f7f27c1850e32af6c4d40131100829acb772a851e106 — https://www.bdc.ca/en/articles-tools/start-buy-business/start-business/how-choose-your-business-structure
