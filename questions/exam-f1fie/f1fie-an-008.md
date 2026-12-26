---
id: "f1fie-an-008"
exam: "Exam F1FIE"
topic: "Foreign Exchange Market"
learning_objective: "Introduction to option pricing theory"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Foreign+Exchange+Market
  - Concepts/No-Arbitrage+Condition
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:09228efa4c48a513d9517dea1e3d38ca5e6050982b3387720c844b5e8d8bd7bf
  sources:
    - "An Introduction to Financial Derivatives: Open Lecture Notes, Exercise 3.7, p.71, and Exercise 6.9, p.122, sha256:49d8cd318c822708f3ae8ffd88f506c808622ae531c86465b844915e0b1b2cca — https://arxiv.org/pdf/2611.01355"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-008.md
---

A Canadian insurer's trading desk sees these quotes. Ignore bid-ask spreads until part c.

| Rate | Quote |
| :--- | ---: |
| Canadian dollars per U.S. dollar, spot | 1.3600 |
| U.S. dollars per pound sterling, spot | 1.2500 |
| Canadian dollars per pound sterling, spot | 1.7200 |
| Canadian dollars per U.S. dollar, one-year forward | 1.3600 |
| One-year Canadian interest rate, annual effective | 3.2% |
| One-year U.S. interest rate, annual effective | 4.1% |

## Part a (3 points)

Show that the three spot rates are inconsistent. Describe the trades that profit from this, and calculate the profit on 2,000,000 Canadian dollars, to the nearest dollar.

### Answer

23,529

### Explanation

The cross rate through the U.S. dollar is ${}1.3600 \times 1.2500 = 1.7000$ Canadian dollars per pound. The direct quote is 1.7200, so the pound is dear when sold directly.

1. Sell C\$2,000,000 for ${}2{,}000{,}000/1.3600 = 1{,}470{,}588$ U.S. dollars.
2. Buy ${}1{,}470{,}588/1.2500 = 1{,}176{,}471$ pounds.
3. Sell the pounds for ${}1{,}176{,}471 \times 1.7200 = \text{C}\$2{,}023{,}529$.

The profit is **C\$23,529**.

## Part b (4 points)

Calculate the one-year forward rate for the U.S. dollar that allows no arbitrage. Set out the trades that profit from the quoted forward rate, and calculate the profit in one year if the desk borrows 1,000,000 Canadian dollars.

### Explanation

$$F = 1.3600 \times \frac{1.032}{1.041} = \mathbf{1.3482}$$

The quoted 1.3600 is too high, so the desk sells U.S. dollars forward.

1. Borrow C\$1,000,000 for a year. The debt will be C\$1,032,000.
2. Convert to ${}1{,}000{,}000/1.3600 = 735{,}294$ U.S. dollars, and invest at 4.1% to have 765,441 in a year.
3. Today, sell 765,441 U.S. dollars forward at 1.3600. In a year this brings in C\$1,041,000.

The profit is ${}1{,}041{,}000 - 1{,}032{,}000 = \textbf{C\$9{,}000}$. It is known today, whatever happens to the exchange rate.

## Part c (3 points)

In practice such gaps are small and short-lived. Explain why, and state two reasons why a gap in part b could last longer than one in part a.

### Explanation

The trades themselves close the gap. Buying pounds with U.S. dollars and selling them for Canadian dollars pushes the three rates together. What is left is within the bid-ask spreads and other costs of trading.

Any two reasons why the forward gap could last longer:

- **It ties up money for a year.** The desk has to borrow and lend for the whole term, and it may not be able to do so at the quoted rates.
- **It carries credit risk.** The forward counterparty or the U.S. borrower could fail before the year ends.
- **It uses capital and credit limits**, which have a cost.

The trades in part a are done at once and leave nothing outstanding after settlement.

Source: Lorig, *An Introduction to Financial Derivatives* ([lecture notes](https://arxiv.org/pdf/2611.01355)), Exercises 3.7 and 6.9, for a currency market with no arbitrage. The figures are illustrative.
