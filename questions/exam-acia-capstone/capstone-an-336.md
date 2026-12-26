---
id: "capstone-an-336"
exam: "Exam ACIA-CAPSTONE"
topic: "Short Selling"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Short+Selling
  - Concepts/Security+(Finance)
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:5f735a5c2715676c67297cf0c9fd7590d5ab439270af6da00811e7fb83d6d8d3
  sources:
    - "https://www.getsmarteraboutmoney.ca/invest/investment-products/stocks/short-selling/"
    - "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/stock-purchases-and-sales-long-and"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-336.md
---

An investor thinks a share is overpriced and sells 500 shares short when it is quoted at \$32.40 bid, \$32.50 ask. The broker charges \$15 for each trade. While the position is open, the share pays a dividend of \$0.30.

## Part a (2 points)

Describe the steps of the short sale, from the start until the position is closed.

### Explanation

1. The investor borrows 500 shares through the broker and deposits margin.
2. The investor sells the borrowed shares in the market.
3. While the position is open, the investor pays the lender any dividend.
4. The investor later buys 500 shares and returns them to the lender.

## Part b (3 points)

Calculate the profit if the position is closed when the quote is (i) \$27.00 bid, \$27.10 ask and (ii) \$36.00 bid, \$36.10 ask. Ignore interest and the borrowing fee.

### Answer
(i) \$2,470 profit; (ii) \$2,030 loss

### Explanation

The investor sells at the bid and buys back at the ask. The dividend costs ${}500 \times 0.30 = \$150$ and the commissions \$30.

- (i) ${}500(32.40 - 27.10) - 150 - 30 = \$2{,}470$.
- (ii) ${}500(32.40 - 36.10) - 150 - 30 = -\$2{,}030$.

## Part c (2 points)

Compare the risk of this position with buying a put option on the same shares.

### Explanation

- The loss on the short sale has no limit, because the share price can rise without limit. The loss on the put is limited to its premium.
- A rising price brings margin calls on the short sale, and the lender may ask for the shares back. The holder of a put owes nothing more and can wait until expiry.
- The put costs a premium and expires. The short sale gains from any fall, while the put needs a fall larger than its premium.

Source: U.S. SEC, *Stock Purchases and Sales: Long and Short* (https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/stock-purchases-and-sales-long-and); Ontario Securities Commission, *Short selling* (https://www.getsmarteraboutmoney.ca/invest/investment-products/stocks/short-selling/).
