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
