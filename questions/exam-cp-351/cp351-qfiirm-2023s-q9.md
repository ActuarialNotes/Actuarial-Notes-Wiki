---
id: "cp351-qfiirm-2023s-q9"
exam: "Exam CP-351"
originally_exam: "Exam QFIIRM"
topic: "Interest Rate Derivative"
learning_objective: "Tools and Strategies to Manage ALM Risks"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Interest+Rate+Derivative
  - Concepts/Interest+Rate+Risk
  - Concepts/Spot+Rates+and+Forward+Rates
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:705f32dac8b102055686b122c7122cb0ba56947be5a45f0fdf2cdc6d39f6e9b0
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.64-65, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.92-94, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
    - "CP 351 curated past exam workbook, tab QFI IRM S23 Q9, sha256:5d28bb3f45dae8baae552e175276cbc027f70f7075e8bc5ebe4a20476b4be79e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfiirm-2023s-q9.md
---

On January 1, 2000, your company sold a line of business for \$100M and will receive the full payment in six months at $t_{1}$. Your company does not need the money at $t_{1}$ but will need it in twelve months at $t_{2}$ to fund a capital investment. Your company would like to lock in the interest rate to be applicable on the \$100 million receivable for the six-month period from $t_{1}$ to $t_{2}$.

Assume that interest rates are positively correlated with futures prices.

## Part a (0.5 points)

Explain whether the price of a futures contract may be different from the price of an otherwise equivalent forward contract.

### Explanation

Price of a futures contract is greater than the price of an otherwise equivalent forward contract.

If interest rates are positively correlated with futures prices, interest earned on cash from daily settlement gains on futures contract will be greater than the opportunity cost of interest on daily settlement losses, and a futures contract will have a higher price than an otherwise equivalent forward contract that does not feature daily settlement.

### Examiner Report

Candidates generally did poorly on this question. Very few candidates recognized that the price of a futures contract is greater than the price of an otherwise equivalent forward contract, when the interest rates are positively correlated with futures prices. Most candidates received partial credits for stating that the daily settlement of futures could result in differences in the price, if all else equal.

## Part b (1 point)

Your firm enters into a 6-month forward rate agreement (FRA) expiring on July 1, 2000 with a bank on January 1, 2000 for the period of July 1, 2000 to January 1, 2001. The current price of the 6-month zero coupon bond is \$96.79 and the price of the 1-year zero coupon bond is \$93.51.

(i) Determine the semi-annually compounded forward rate of the contract.

(ii) Calculate the value of the FRA at inception.

### Explanation

(i) F(0,0.5,1) = Z(0,1)/Z(0,0.5) = 93.51/96.79 = 0.96611 f= 2\*(1/F(0,0.5,1)-1) = 7.02%

(ii) The value of the forward at inception is zero as no money changes hands.

### Examiner Report

Candidates overall did well on this question. For part (ii), most candidates were able to receive full credits by explaining that the value of the forward at inception is zero as no money changes hands.

## Part c (2 points)

Consider that it's now July 1, 2000. You receive the discount factors Z(0,T) in the following table.

| Maturity | July 1, 2000 Z(0,T) |
|---|---|
| 0.25 | 0.9848 |
| 0.5 | 0.9692 |
| 0.75 | 0.9545 |
| 1 | 0.9402 |

(i) Calculate the value of the FRA on $t_{1}$, July 1, 2000.

(ii) Calculate the current semi-annually compounded spot interest rate.

(iii) Determine the net amount to be paid at the settlement of the FRA on $t_{2}$, January 1, 2001and which party will be responsible for it.

### Explanation

(i) At inception, M = Z(0,0.5)/Z(0,1) = 96.79/93.51 = 1.0351 T-bills maturing in 1 year.

FRA(0.5) = 100(M\*Z(0.5,1) - Z(0.5,0.5)) = 100\*(1.0351\*0.9692 -1) = \$0.3219

(ii) r(0, 0.5) = 2\*(1/Z(0,0.5) – 1) = 6.36%

(iii) f2(0, 0.5,1) is from b,i) r2(0.5,1) is from c,ii)

Net payment of the firm at T2 = N/2 \* [f2(0, 0.5,1) – r2(0.5,1)] = \$100 / 2

\* (7.02% - 6.36%) = \$0.3298million (paid by the bank to the firm)

### Examiner Report

Candidates generally did well in part (ii), but poorly in part (i) and part (iii) of this question. In part (ii), most candidates were able to calculate the spot rate correctly, but some candidates calculated the continuously compounded rate instead of the semi-annually compounded rate and therefore, receive partial credits.

## Part d (1.5 points)

You are also given that on July 1, 2000, the European Call option and Put option on the 13-week Treasury bill with maturity in 6 months and strike price of \$99.12 is priced at \$0.2934 and \$0.1044, respectively.

(i) (0.5 points) Demonstrate that the securities are priced incorrectly.

(ii) (0.5 points) Recommend a strategy to take advantage of the arbitrage opportunity.

(iii) (0.5 points) Determine the net cashflow of d (ii).

### Explanation

(i) The securities are not correctly priced, as the put-call parity is violated.

Pfwd = 100\*(0.9545/0.9692) = 98.4833

Call (K) = Put (K) + Z(0, 0.05)\* (Pfwd – K), where

Z(0, 0.05)\* (Pfwd – K) = 0.9692\*(98.4833 – 99.12) = -0.6171

Call from Put-Call Parity = 0.1044 – 0.6171 = \$-0.5127

(ii) Strategy should be to long call, short put, and short forward. This will give a positive cashflow of \$0.8061 at no risk.

> [!note] Editor's note
> The positions are the wrong way round. The call trades at \$0.2934, above its parity value of -\$0.5127, so it is overpriced. The arbitrage sells the call, buys the put and goes long the forward. That collects the \$0.8061.

(iii) \$0.2934 – ( - \$0.5127) = \$0.8061

### Examiner Report

Candidates generally performed poorly on this question. Many candidates were able to receive full credits or partial credits in part (i) by demonstrating the correct formula of the pull-call parity. Few candidates correctly stated the strategy and the net cashflow from the arbitrage opportunity.
