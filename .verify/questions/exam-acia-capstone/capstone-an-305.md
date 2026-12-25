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
