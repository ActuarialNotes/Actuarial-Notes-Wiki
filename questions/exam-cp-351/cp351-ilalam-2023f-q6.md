---
id: "cp351-ilalam-2023f-q6"
exam: "Exam CP-351"
originally_exam: "Exam ILALAM"
topic: "Interest Rate Risk"
learning_objective: "Measuring Risks from Assets and Liabilities"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Interest+Rate+Risk
  - Concepts/Macaulay+Duration
  - Concepts/Duration
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:2f8c0bf77b2400c6f9fb2cb1477535963aa999cf48336f45d9eaa6b6eb88cacf
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-ilalam-2023f-q6.md
---

You are given the following information about a bond:

| Face value | 250,000 |
|---|---|
| Time to maturity | 10 years |
| Annualized yield to maturity | 3.0% |
| Semi-annual coupon payment | 4.5% |

## Part a (1 point)

Calculate the Macaulay Duration of the bond.

You want to exchange one bond issue for another that you believe is undervalued.

| | Existing Bond | New Bond |
|---|---|---|
| Market Value | 350,000 | n/a |
| Price | 90 | 115 |
| Duration | 5 | 7 |

(c) (1 point) Determine the par value of the new bond needed to keep the duration of the portfolio constant.

### Explanation

Semi-annual coupons of 250,000 \* 4.5% \* 0.5 = 5,625

Face at maturity = 250,000

t1 = 0.5, 1, 1.5,..., 10 (weightings)

t2 = 1,2,3,..., 20 (discount periods)

Discount rate = 3% \* 0.5 = 1.5% per period

Bond price = sum[(coupons +face) \* discount rate] = 282,191

Numerator = sum[t1\* (coupons+face) \* discount rate] = 2,339,319

Macauley duration = numerator / bond price = 8.29

Detailed calculations below:

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-ilalam-2023f-q6-1.png)

(c) Determine the par value of the new bond needed to keep the duration of the portfolio constant.

Dollar duration(old) = price(old) \* duration(old) / 100 = 90 \* 5 / 100 = 4.5

Dollar duration(new) = price(new) \* duration(new) /100 = 115 \* 7 / 100 = 8.05

#units = MV(old) / price(old) = 350,000 / 90 = 3,889

MV(new) = dollar duration (old) / dollar duration (new) \* 100 \* #units

= 4.5 / 8.05 \* 100 \* 3,889

=217,391

Par value = MV(new) / price(new) \* 100 = 217,391 / 115 \* 100 = 189,036

(d)

(i) Explain why insurance companies have different liquidity concerns than banks.

(ii) Describe two possible liquidity risk metrics your company can use.

(i)

- In the insurance business model, the payments/premiums are collected upfront and services/claims/benefits provided in the future. The cycle makes insurers liquidity rich.
- Insurers, unlike banks, generally have liabilities with a longer maturity than their assets, which makes them less vulnerable to customer runs. In addition, insurers' liabilities are in general less liquid than bank deposits, as the possibilities for savings withdrawals are restricted in most insurance contracts and are also more costly for customers (owing to tax and surrender penalties).
- Liability-side liquidity risks still exist for insurers. For example, life insurers, in particular, face the risk of simultaneous withdrawals or policy surrenders by policyholders.
- Insurance companies are much less interconnected than banks and by pooling a large number of risks and retaining the bulk of the risks underwritten on their balance sheet, potential liquidity issues are likely to be idiosyncratic.
- Liquidity is a key factor in insurers' investment strategies but it is less of a risk for the sector players than for banks which rely primarily on the wholesale funding market and engage in maturity transformation.

(ii) Metrics include liquidity coverage ratio, a calculation covering an excess or deficit liquidity amount, survival period, asset (only) liquidity, or liability (only) liquidity.

### Examiner Report

Commentary listed underneath question component.

Candidates generally did well on this part of the question. Common errors included not halving the coupon rate, discounting at the annual yield instead of the semi-annual yield, and weighting with annual coupons instead of semi-annual coupons (ie. t=1, 2, 3... instead of t=0.5, 1, 1.5,...) and partial credit was given accordingly.

Candidates did poorly on this part of the question. The majority of candidates incorrectly calculated dollar duration based on market value instead of price. Partial credit was awarded to those who correctly calculated dollar durations.

Candidates received full credit for identifying at least four of the points below for part (i). Candidates generally did well on part (i) of this question. Most candidates correctly identified the long-term nature of insurance liabilities and upfront premiums leading to insurers being liquidity rich and the contrast with banks facing runs. Fewer candidates mentioned insurance liabilities being less liquid and that liability side risks still exist for insurers.

Candidates generally did very well on part (ii) of this question. Some candidates provided risk measures such as VaR and CTE and did not receive any credit.
