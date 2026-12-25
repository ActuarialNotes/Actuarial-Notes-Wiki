---
target: questions/exam-acia-capstone/capstone-an-201.md
created: 2026-12-25
---

## [F-001] The cited page does not give the basic personal amount
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:09Z/4a07
- date: 2026-12-25
- severity: minor
- status: open
- locus: Source line and stem
- claim: The basic personal amount of $16,452, cited to Current income tax rates.
- evidence: The amount is right. Canada Revenue Agency, T4127 Payroll Deductions Formulas, 122nd edition, effective 1 January 2026, basic personal amount, read by WebFetch — https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jan-122nd-edition-effective-january-1-2026/t4127-jan-payroll-deductions-formulas-computer-programs.html: $16,452 applies where net income is at most $181,440 and falls to $14,829 at $258,482. The page cited gives brackets only.
- source_rank: 2
- proposed_action: Add to the Source line: Canada Revenue Agency, *Payroll Deductions Formulas* (T4127), 122nd edition, with its link.
- applied: false
- fingerprint: 9635a70032fc

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:09Z/4a07
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before reading the key; every figure recomputed in code where there is one; the rule tested read in the source. Agrees with the key.
- sources_checked: Canada Revenue Agency, Current income tax rates, 2026 federal and Ontario brackets (modified 2026-06-25), read by WebFetch — https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html; Canada Revenue Agency, T4127 Payroll Deductions Formulas, 122nd edition, effective 1 January 2026, basic personal amount, read by WebFetch — https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jan-122nd-edition-effective-january-1-2026/t4127-jan-payroll-deductions-formulas-computer-programs.html

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:31Z/81ba
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: T4127 is now cited and gives both amounts: $16,452 up to $181,440 of net income, and $14,829 from $258,482.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:31Z/81ba
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. The answer was worked again from the stem and agrees, and the paragraphs cited were read.
- sources_checked: Canada Revenue Agency, Current income tax rates, 2026 federal and Ontario brackets (modified 2026-06-25), read by WebFetch — https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html; Canada Revenue Agency, T4127 Payroll Deductions Formulas, 122nd edition, effective 1 January 2026, basic personal amount, read by WebFetch — https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jan-122nd-edition-effective-january-1-2026/t4127-jan-payroll-deductions-formulas-computer-programs.html
