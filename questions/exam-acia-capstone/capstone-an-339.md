---
id: "capstone-an-339"
exam: "Exam ACIA-CAPSTONE"
topic: "Short Selling"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Short+Selling
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:655949c4301d313aa7c422ed9ae96a5536ed1e0e27ea7bf35cc43756c5f59748
  sources:
    - "https://www.getsmarteraboutmoney.ca/invest/investment-products/stocks/short-selling/"
    - "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/stock-purchases-and-sales-long-and"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-339.md
---

An investor sells 300 shares short at \$60 and deposits margin of 50% of their value. The maintenance margin is 25% of the current value of the shares. The account earns no interest. At what share price will the investor first get a margin call?

- A) \$40.00
- B) \$48.00
- C) \$72.00
- D) \$75.00
- E) \$90.00

## Explanation

**C is correct.** The account holds the \$18,000 from the sale and the \$9,000 deposit, or \$27,000. The equity is ${}27{,}000 - 300S$, and it must be at least ${}0.25(300S)$. The two are equal when

$$S = \frac{27{,}000}{300(1.25)} = \$72.00$$

**Why not the others:**

- **A**: This is the call price for someone who bought the shares with 50% borrowed money: ${}30/(1 - 0.25)$. A buyer's margin call comes when the price falls.
- **B**: This is ${}60/1.25$ and leaves out the deposit. A short seller gains when the price falls to \$48.
- **D**: This is a rise of 25% in the price. The maintenance margin applies to the equity, not to the price change.
- **E**: At this price the whole \$27,000 is needed to buy the shares back, so the equity is zero. The call comes well before that.

Source: U.S. SEC, *Stock Purchases and Sales: Long and Short* (https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/stock-purchases-and-sales-long-and); Ontario Securities Commission, *Short selling* (https://www.getsmarteraboutmoney.ca/invest/investment-products/stocks/short-selling/).
