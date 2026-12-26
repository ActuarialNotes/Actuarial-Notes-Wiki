---
target: questions/exam-f3gb/cia-f3gb-2025s-q3.md
created: 2026-12-24
---

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- status_set: in_review
- checks_run: Question, tables and published answer compared with the CIA paper, sample solutions and workbook by code; translations and our solution to c(ii) read; findings recorded with the note text to add
- sources_checked: CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427; Ontario, Retail Sales Tax: Insurance and Benefits Plans, group insurance premiums, sha256:41acf8cbd509ab89062453ecd9f0167fec81307a7d8737f53b5e65673c860eee — https://www.ontario.ca/document/retail-sales-tax/insurance-and-benefits-plans

## [F-001] Published answer has the employee paying HST on premiums
- entry_type: finding
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- severity: major
- status: open
- locus: Part a (i), Explanation
- claim: The employee pays harmonized sales tax on the premium
- evidence: Ontario charges 8% retail sales tax on group insurance premiums; insurance premiums do not bear HST. NOTE TEXT for the Errors callout in part a: '- The employee does not pay HST on the premium, because insurance is exempt from it. For an employee who lives and works in Ontario, the tax is the 8% retail sales tax on group insurance premiums.'
- source_rank: 1
- applied: false
- fingerprint: 194b5478cd4f

## [F-002] Our solution treats a closed purchase as open
- entry_type: finding
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- severity: major
- status: open
- locus: Part c (ii), Solution by Actuarial Notes
- claim: The change can be put into the accounting valuation before the purchase closes, and ACME should ask for a lower purchase price
- evidence: The question says ACME has recently acquired APR, so the purchase is done. Replace the first with 'The change can be put into the next accounting valuation.' and delete the purchase-price sentence. The recommendation itself, a fixed dollar employer share, is sound.
- source_rank: 1
- applied: false
- fingerprint: 5040028d912a

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The note on part a says it.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: The solution to c(ii) now treats the purchase as closed: 'the next accounting valuation', and nothing on price.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Worked from the paper and workbook before the note was read. a(i): Ontario taxes an employee's group premium at 8% only if they live and work there, and insurance is exempt from HST. c(ii): recommends an option from (i), fits a closed purchase, and its claims about cost growth, eligibility and legal risk follow from the plan in the question.
- sources_checked: CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427; Ontario, Retail Sales Tax: Insurance and Benefits Plans, group insurance premiums, sha256:41acf8cbd509ab89062453ecd9f0167fec81307a7d8737f53b5e65673c860eee — https://www.ontario.ca/document/retail-sales-tax/insurance-and-benefits-plans
