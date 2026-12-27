---
target: Concepts/Canadian Asset Liability Method.md
created: 2026-12-24
---

## [F-001] Braces print in five numbers
- entry_type: finding
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- severity: nit
- status: open
- locus: first example, third line
- claim: 217{,}779 grows to 226{,}490 and leaves 126{,}490 ... 129{,}020 and leaves 49{,}020
- evidence: The numbers sit outside math, so the braces are printed. Write plain commas: 217,779 and so on. The figures are right.
- source_rank: 1
- applied: false
- fingerprint: 1a254e2abb16

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f3gb
- run_id: 2026-12-24T04:30Z/66cb
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Read whole. The page says that IFRS 17 replaced the method in 2023 and keeps the past tense. The definition and the term of the liability agree with the 2010 note, sections 6 and 7, and the comparison table with IFRS 17 paragraphs 33, 36, 37, 38 and B74. Recomputed 214,568, 217,779, the roll-forward to 50,000, and 14 months. One nit on formatting.
- sources_checked: CIA, Valuation of Group Life and Health Policy Liabilities (Document 210034, June 2010, archived September 2026), sections 6 and 7, sha256:4edcf03acef786ead0fb3fdff69842f9e17b26ff31411a673196bec7c4ad075a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=37443&fid=33156; Commission Regulation (EU) 2021/2036, IFRS 17 Insurance Contracts, paragraphs 32 to 38 and B74, sha256:995b5958e0229e3609fe5e2e0841d54f46dc17deed81af2cc8ce2f207b4ad78a — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The braces are gone.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk2-f3gb
- run_id: 2026-12-24T04:47Z/d029
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: 214,568, 217,779, 226,490, 129,020 and 3,211 recomputed. The numbers now print with plain commas.
- sources_checked: CIA, Valuation of Group Life and Health Policy Liabilities (Document 210034, June 2010, archived September 2026), sections 6 and 7, sha256:4edcf03acef786ead0fb3fdff69842f9e17b26ff31411a673196bec7c4ad075a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=37443&fid=33156; Commission Regulation (EU) 2021/2036, IFRS 17 Insurance Contracts, paragraphs 32 to 38 and B74, sha256:995b5958e0229e3609fe5e2e0841d54f46dc17deed81af2cc8ce2f207b4ad78a — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036
