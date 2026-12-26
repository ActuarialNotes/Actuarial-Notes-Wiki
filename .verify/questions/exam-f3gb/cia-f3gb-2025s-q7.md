---
target: questions/exam-f3gb/cia-f3gb-2025s-q7.md
created: 2026-12-24
---

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- status_set: in_review
- checks_run: Question, tables and published answer compared with the CIA paper, sample solutions and workbook by code; interest gain and loss recomputed; translation read; findings recorded with the note text to add
- sources_checked: CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427; Commission Regulation (EU) 2021/2036, IFRS 17 Insurance Contracts, paragraphs B81 to B85, sha256:995b5958e0229e3609fe5e2e0841d54f46dc17deed81af2cc8ce2f207b4ad78a — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036

## [F-001] Published answer lets credit spread raise the top-down rate in full
- entry_type: finding
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- severity: major
- status: open
- locus: Part d, Explanation
- claim: Widening spreads increase the yield, thereby raising the discount rate
- evidence: IFRS 17 B83(b) excludes market risk premiums for credit risk, and B85 says the effect of credit risk is eliminated from the bond yield. So added credit spread does not raise the top-down rate by itself. NOTE TEXT for the Errors callout in part d: '- Under the top-down approach, the part of a bond's spread that pays for credit risk is taken out of the reference portfolio's yield (IFRS 17, paragraphs B83 and B85). Taking on more credit risk raises the discount rate only by the part of the added spread that is not for credit risk, such as illiquidity.' and '- The bottom-up curve is a liquid risk-free curve adjusted for the liquidity of the insurance contracts. It does not change because it does not depend on the assets Gamma holds.'
- source_rank: 1
- applied: false
- fingerprint: 9d1bd558b7b7

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The note on part d says it.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Worked from the paper and workbook before the note was read. IFRS 17 B80, B81, B83(b) and B85 read: credit risk premiums are excluded from the reference portfolio's yield, no adjustment for liquidity is required, and the bottom-up curve starts from a liquid risk-free curve. Each sentence of the note stands.
- sources_checked: CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427; Commission Regulation (EU) 2021/2036, IFRS 17 Insurance Contracts, paragraphs B81 to B85, sha256:995b5958e0229e3609fe5e2e0841d54f46dc17deed81af2cc8ce2f207b4ad78a — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036
