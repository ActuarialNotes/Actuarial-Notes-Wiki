---
id: "f1ila-an-001"
exam: "Exam F1ILA"
topic: "Unallocated Loss Adjustment Expenses ULAE"
learning_objective: "Principles of valuation – advanced topics"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Unallocated+Loss+Adjustment+Expenses+ULAE
  - Concepts/IBNR
  - Concepts/Liability+for+Incurred+Claims
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:d2de3210bdd763953772ac422332e1e88876e7f00127ca41efe819d40ae5f99d
  sources:
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), chapter 17, pp. 386-388, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraphs 42(b), 103 and B65(f) — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-001.md
---

A life insurer is setting its liability for incurred claims at 31 December 2025. Its claims department costs can't be assigned to single claims. They have run as follows, in \$000:

| Year | Claims department costs paid | Death claims paid |
| :--- | ---: | ---: |
| 2023 | 912 | 76,000 |
| 2024 | 946 | 78,200 |
| 2025 | 978 | 82,000 |

At 31 December 2025, reported death claims not yet paid are \$9,400 thousand. Deaths that have occurred but not been reported are estimated at \$6,200 thousand.

## Part a (2 points)

Select a ratio to the nearest 0.1%. Use the classical technique, with half the cost spent when a claim is opened and half when it is closed, to estimate the unpaid claims department cost in \$000. Round to one decimal place.

### Answer
130.8

### Explanation

- The yearly ratios are 1.20%, 1.21% and 1.19%. The three-year weighted average is ${}2{,}836/236{,}200 = 1.20\%$. There is no trend, so 1.2% is reasonable.
- Reported claims are already open, so only half of the cost remains. Unreported claims need all of it.

$$
0.012 \times (0.5 \times 9{,}400 + 6{,}200) = 130.8
$$

The unpaid cost is **\$130.8 thousand**. Applying the full ratio to both amounts gives 187.2, which charges the cost of opening the reported claims twice.

## Part b (2 points)

The claims manager says that most of the department's time goes to a small number of contested claims, which stay open for two years or more. Evaluate the 50/50 assumption for this insurer and suggest one improvement.

### Explanation

A full answer says that the assumption doesn't fit the contested claims, gives the direction of the error, and proposes a workable change.

**Sample answer**

The 50/50 rule puts the whole cost at the opening and closing of a claim. A simple death claim fits this well, because it is checked and paid within weeks. A contested claim keeps using staff time while it is open. Half the ratio is then too little for the open contested claims, and the liability is understated.

One improvement is to split the claims. Simple claims keep the ratio method. For contested claims, the insurer can record staff hours, estimate the hours left on each open claim and multiply by an hourly cost. A second possibility is to give the maintenance stage a share of the cost, for example by using a larger share than half on open claims.

## Part c (1 point)

State where this amount belongs in the IFRS 17 liabilities, and how a later increase in the estimate would reach profit or loss.

### Explanation

**Sample answer**

The liability for incurred claims covers the obligation to investigate and pay valid claims for deaths that have already occurred, reported or not. Claim handling costs, including the internal costs of investigating claims and processing payments, are in its cash flows. A later increase relates to past service. It goes to insurance service expenses at once and doesn't adjust the contractual service margin.

Source: Friedland, [*Estimating Unpaid Claims Using Basic Techniques*](https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf), chapter 17, for the classical technique and its assumptions. IFRS 17, paragraphs 42(b), B65(f) and B97(b), and the definition of the liability for incurred claims in Appendix A, as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036).
