---
target: Concepts/Financial Distress.md
created: 2026-12-25
---

## [F-001] A forced sale of assets is given as a direct cost
- entry_type: finding
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- severity: minor
- status: open
- locus: Direct and indirect costs, table row "Assets sold cheaply"
- claim: Assets sold cheaply: Direct.
- evidence: Andrade and Kaplan (1997), section 5.2, list asset sales at depressed prices with cut investment and lost customers and suppliers, apart from the direct costs of about 3% of value.
- proposed_action: Change the row to Indirect.
- applied: false
- fingerprint: 938476f23546

## [F-002] The range quoted is the 1997 working paper's and not the 1998 article's
- entry_type: finding
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- severity: minor
- status: open
- locus: the sentence after the table
- claim: Andrade and Kaplan (1998) put the cost at 10% to 23% of the company's value.
- evidence: The abstract of the 1998 article says "10 to 20 percent of firm value" (read through OpenAlex). The 10% and 23% are in the 1997 working paper, where 23% is the most conservative estimate.
- proposed_action: Write: "Andrade and Kaplan (1998) studied highly leveraged companies that became distressed and put the cost at 10% to 20% of the company's value."
- applied: false
- fingerprint: 9ee0d512cea2

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- status_set: in_review
- checks_run: Read the whole page and recomputed its example. Two minor findings are open.
- sources_checked: Andrade and Kaplan, How Costly is Financial (not Economic) Distress? (NBER working paper 6145, 1997), https://www.nber.org/papers/w6145; Damodaran, Valuing Distressed and Declining Companies, https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/NewDistress.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The row now reads Indirect.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The page now gives 10% to 20%, as the 1998 article does.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Whole page read. The gamble and the trade-off table recomputed. The 10% to 20% range is in the abstract of the 1998 article; the 1997 working paper gives 10%, and at most 23%.
- sources_checked: Damodaran, Dealing with Distress in Valuation, sha256:bde6bad1ff1fee2a095641d9f79429db780397f465253ffff50473b874e3a957 — https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/NewDistress.pdf; Andrade and Kaplan, How Costly is Financial (not Economic) Distress? (NBER working paper 6145, 1997), abstract, sha256:f02de4e9b0eb479a419eae6378f8e226f27c14eaa26a303f39208eda5d562b28 — https://www.nber.org/papers/w6145; Andrade and Kaplan (1998), Journal of Finance 53(5), abstract as registered with Crossref (hash of the abstract text), sha256:dc684ac35d060a30274d939b13a38c65e67e8a17fb07b2f81ee265c99caec4cc — https://api.crossref.org/works/10.1111/0022-1082.00062
