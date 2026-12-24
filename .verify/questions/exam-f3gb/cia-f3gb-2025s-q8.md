---
target: questions/exam-f3gb/cia-f3gb-2025s-q8.md
created: 2026-12-24
---

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- status_set: in_review
- checks_run: Question, tables and published answer compared with the CIA paper, sample solutions and workbook by code; fees and taxes recomputed; existing error note agreed; findings recorded with the note text to add
- sources_checked: CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427; Ontario, Retail Sales Tax: Insurance and Benefits Plans, group insurance and benefits plans, sha256:41acf8cbd509ab89062453ecd9f0167fec81307a7d8737f53b5e65673c860eee — https://www.ontario.ca/document/retail-sales-tax/insurance-and-benefits-plans

## [F-001] Published answer to c leaves out HST and GST on the ASO fees
- entry_type: finding
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- severity: major
- status: open
- locus: Part c, Explanation
- claim: Premium tax and RST are the only taxes applicable
- evidence: The administrator's fees bear HST in Ontario and GST and QST in Quebec, and the answer computes neither, although its own part b names GST and HST. Ontario exempts the part of a fee that bears HST from the 8% retail sales tax. Fees in the answer: Ontario 4,500 + 12,500 + 3,375 + 10,125 = $30,500; Quebec 1,500 + 5,000 + 975 + 2,925 = $10,400. NOTE TEXT for an Errors callout in part c: '- The answer leaves out HST and GST on the administration and claims fees. In Ontario, HST is 13% of $30,500, or $3,965. In Quebec, GST is 5% of $10,400, or $520, and Quebec sales tax also applies.' and '- Ontario does not charge the 8% on fees that bear HST, so retail sales tax there is 8% of $495,000, or $39,600.'
- source_rank: 1
- applied: false
- fingerprint: 12e12558c86b
