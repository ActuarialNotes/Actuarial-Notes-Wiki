---
target: Concepts/Personal Income Tax.md
created: 2026-12-25
---

## [F-001] The $16,452 is the maximum amount
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:09Z/4a07
- date: 2026-12-25
- severity: minor
- status: open
- locus: Worked example, basic personal amount
- claim: The basic personal amount of $16,452, with no condition and no source.
- evidence: Canada Revenue Agency, T4127 Payroll Deductions Formulas, 122nd edition, effective 1 January 2026, basic personal amount, read by WebFetch — https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jan-122nd-edition-effective-january-1-2026/t4127-jan-payroll-deductions-formulas-computer-programs.html: $16,452 where net income is at most $181,440, falling to $14,829 at $258,482.
- proposed_action: Say: the basic personal amount, $16,452 for 2026 for a person with net income of $181,440 or less.
- applied: false
- fingerprint: 292aa1e66d02

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:09Z/4a07
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Definitions, formulas and dated figures compared with the sources; worked examples reworked.
- sources_checked: Canada Revenue Agency, Current income tax rates, 2026 federal and Ontario brackets (modified 2026-06-25), read by WebFetch — https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html; Canada Revenue Agency, T4127 Payroll Deductions Formulas, 122nd edition, effective 1 January 2026, basic personal amount, read by WebFetch — https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jan-122nd-edition-effective-january-1-2026/t4127-jan-payroll-deductions-formulas-computer-programs.html

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:31Z/81ba
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The page now says that $16,452 is the maximum amount.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:31Z/81ba
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. The changes were compared with the sources and every example was recalculated.
- sources_checked: Canada Revenue Agency, Current income tax rates, 2026 federal and Ontario brackets (modified 2026-06-25), read by WebFetch — https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html; Canada Revenue Agency, T4127 Payroll Deductions Formulas, 122nd edition, effective 1 January 2026, basic personal amount, read by WebFetch — https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jan-122nd-edition-effective-january-1-2026/t4127-jan-payroll-deductions-formulas-computer-programs.html
