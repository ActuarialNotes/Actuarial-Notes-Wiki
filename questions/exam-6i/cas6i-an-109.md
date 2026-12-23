---
id: "cas6i-an-109"
exam: "Exam 6I"
topic: "Financial Statement Presentation"
learning_objective: "Financial Reporting"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Financial+Statement+Presentation
  - Concepts/Financial+Statements
  - Concepts/IFRS+17
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5f8969ad7618795d6204f9dde2c0c9e2c1e4d6f6446a891c6c122091ea2576ec
  sources:
    - "IFRS 17 as adopted by Regulation (EU) 2021/2036, ¶78-79, sha256:c3fd00c0bff726d1886fffc0404815217cba23a84d155d681cfbf9fa631ec315 — https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32021R2036"
    - "EY, Applying IFRS 17 (June 2021), s.15.1 (PDF p.293), sha256:7725d88a25f15d8e90b50b89d30411c40953ff4ed57759552fbec7b9976bb54b — https://www.casact.org/sites/default/files/2023-05/6I_EY_Applying_IFRS17.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-an-109.md
---

An insurer reports under IFRS 17. At year end it has the following balances, in \$ millions. Negative amounts are assets.

| Portfolio | Remaining coverage | Incurred claims |
| :--- | ---: | ---: |
| Home insurance issued | 90 | 210 |
| Travel insurance issued | $-30$ | 12 |
| Quota share reinsurance held on home insurance | $-25$ | $-60$ |

The home insurance figure for remaining coverage is after deducting \$40 million of premiums receivable.

Determine the total insurance and reinsurance contract assets and the total insurance and reinsurance contract liabilities in the statement of financial position.

- A) Assets of \$18 million and liabilities of \$215 million
- B) Assets of \$85 million and liabilities of \$282 million
- C) Assets of \$103 million and liabilities of \$300 million
- D) Assets of \$115 million and liabilities of \$312 million
- E) Assets of \$143 million and liabilities of \$340 million

## Explanation

Each portfolio is one net amount:

- Home insurance is ${90} + 210 = 300$, a liability.
- Travel insurance is $-30 + 12 = -18$, an asset.
- The quota share is $-25 - 60 = -85$, an asset.

Portfolios of contracts issued that are assets, contracts issued that are liabilities, and reinsurance held are each shown separately. Assets are ${18} + 85 = 103$ and liabilities are 300. The answer is **C**.

**Why not the others**

- **A** deducts the quota share from the home insurance liability. Reinsurance held isn't offset against the contracts it covers.
- **B** offsets the travel portfolio against the home portfolio. A portfolio that is an asset is shown apart from one that is a liability.
- **D** shows the travel portfolio's remaining coverage and incurred claims separately. They belong in one amount for the portfolio.
- **E** shows premiums receivable as an asset of its own. IFRS 17 includes them in the carrying amount of the portfolio.

Source: IFRS 17, paragraphs 78 and 79; EY, *Applying IFRS 17* (2021), section 15.1.
