---
id: "f2fie-an-203"
exam: "Exam F2FIE"
topic: "Factor Investing"
learning_objective: "Equities"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Factor+Investing
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:4b6b0d90545fa03cdb1c0891d94ced98479eeaa7dd49ddf519e2c91691964797
  sources:
    - "Sharpe, Asset Allocation: Management Style and Performance Measurement, sha256:3f82fa85b9e0cf9f13877d4ab87eae0cf7d6efe3e47853e635b820831a676286 — https://web.stanford.edu/~wfsharpe/art/sa/sa.htm"
    - "Kenneth R. French Data Library, description of the Fama/French factors, sha256:c47f2501fa3a5a762fc6a73b5e84eb378933eed02dcc969b6c53f2ee2af7785d — https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/Data_Library/f-f_factors.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-203.md
---

An insurer's equity fund returned 8.0% above the risk-free rate last year. A regression gives these exposures, and the factors had these returns:

| Factor | Fund's exposure | Factor return |
| :--- | ---: | ---: |
| Market | 1.05 | 6.0% |
| Value | 0.40 | 2.0% |
| Size | 0.20 | 1.0% |
| Momentum | -0.10 | 3.0% |

## Part a (2 points)

Calculate the part of the fund's excess return that the factors explain, and its alpha.

### Answer

Explained 7.0%, alpha 1.0%

### Explanation

${}1.05(6.0) + 0.40(2.0) + 0.20(1.0) - 0.10(3.0) = 6.3 + 0.8 + 0.2 - 0.3 = 7.0\%$

The alpha is ${}8.0 - 7.0 = 1.0\%$.

## Part b (2 points)

The manager reports, "We beat the market by 2.0%, which shows the value of our stock selection." Evaluate the statement.

### Explanation

**Sample answer**

Half of the 2.0% isn't selection. The extra market exposure added 0.3%, value 0.8% and size 0.2%, while momentum took away 0.3%, so the factors gave 1.0% of it. An investor could buy those exposures cheaply through rules-based funds. The other 1.0% is alpha for the year.

One year doesn't show skill either. The alpha has to be compared with the size of the fund's unexplained risk over a longer record.

**What earns credit:** splitting the 2.0% into factor returns and alpha, and noting that one year is weak evidence.

## Part c (2 points)

The insurer wants a momentum exposure of zero and doesn't want to change this manager. It can buy a momentum fund with a market exposure of 1.00 and a momentum exposure of 0.50. Calculate the share of the equity portfolio to put in the momentum fund, with the rest left in the present fund.

### Answer

16.7%

### Explanation

With share $w$ in the momentum fund, the exposure is ${}0.50w - 0.10(1-w) = 0$. This gives ${}0.60w = 0.10$ and $w = 16.7\%$.

The value and size exposures fall by the same share if the new fund has none, so the insurer should check them as well.

Source: Sharpe, [*Asset Allocation: Management Style and Performance Measurement*](https://web.stanford.edu/~wfsharpe/art/sa/sa.htm) (1992), on splitting a return into style and selection. The fund and its figures are the solution's own.
