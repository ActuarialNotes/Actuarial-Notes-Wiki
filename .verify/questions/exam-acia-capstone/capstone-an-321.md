---
target: questions/exam-acia-capstone/capstone-an-321.md
created: 2026-12-25
---

## [F-001] No published source is named
- entry_type: finding
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- severity: nit
- status: open
- locus: the Source line
- claim: The Source line cites only Actuarial Notes pages.
- evidence: Opened OpenStax, Principles of Finance, 19.2 What Is Trade Credit?, https://openstax.org/books/principles-finance/pages/19-2-what-is-trade-credit. It supports the annual rate of forgoing a discount (it uses a 360-day year, the question states 365). The key and every figure recompute.
- proposed_action: Name in the Source line: OpenStax, Principles of Finance, 19.2 What Is Trade Credit?, https://openstax.org/books/principles-finance/pages/19-2-what-is-trade-credit.
- applied: false
- fingerprint: dbcbbf8f77a8

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved before reading the key. Recomputed every figure, the wrong options included, in code. Read the published sources named.
- sources_checked: OpenStax, Principles of Finance, 19.2 What Is Trade Credit?, https://openstax.org/books/principles-finance/pages/19-2-what-is-trade-credit

## [F-002] An official document gives the formula that Dummies is cited for
- entry_type: finding
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- severity: nit
- status: open
- locus: ## Explanation, Source line
- claim: The formula is sourced to Dummies.
- evidence: OIG-13-CA-008 prints the Treasury Financial Manual formula: discount/(100% - discount) x 360/(days in the payment period - days left in the discount period). It supports the use of 35 days. It uses a 360-day year, while the stem states 365. The Fiscal Service page describes the calculator but does not print the formula.
- proposed_action: Replace Dummies with: U.S. Treasury Office of Inspector General, *OIG-13-CA-008* (2013) (https://www.oversight.gov/sites/default/files/oig-reports/OIG-13-CA-008.pdf).
- applied: false
- fingerprint: c7e91b790835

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
- checks_run: Read whole after the correction, new sources opened. 15.9%, 298 and the 12.4% slip recomputed.
- sources_checked: U.S. Treasury Office of Inspector General, OIG-13-CA-008, quoting Treasury Financial Manual 1-6-8040.40, sha256:a753cf674393b847ac3ec5b268802f451404a08baf8f30d39d44e448c063a287 — https://www.oversight.gov/sites/default/files/oig-reports/OIG-13-CA-008.pdf; U.S. Bureau of the Fiscal Service, Formula and Calculator for Discounts, sha256:235bf688f3da06c758c8cfaad807a5fed446d2c881a1ca61b263bfb1bdc92aab — https://fiscal.treasury.gov/payments-from-government/prompt-payment/calculator

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:36Z/5627
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: OIG-13-CA-008 replaces Dummies and prints the formula.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:36Z/5627
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file. Only the Source line changed since the last pass. The new source was opened and covers what it is cited for.
- sources_checked: U.S. Treasury Office of Inspector General, OIG-13-CA-008, quoting Treasury Financial Manual 1-6-8040.40, sha256:a753cf674393b847ac3ec5b268802f451404a08baf8f30d39d44e448c063a287 — https://www.oversight.gov/sites/default/files/oig-reports/OIG-13-CA-008.pdf; U.S. Bureau of the Fiscal Service, Formula and Calculator for Discounts, sha256:235bf688f3da06c758c8cfaad807a5fed446d2c881a1ca61b263bfb1bdc92aab — https://fiscal.treasury.gov/payments-from-government/prompt-payment/calculator
