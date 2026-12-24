---
id: "ila201i-ilalfmc-2022f-q7"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "IFRS 17"
learning_objective: "International Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Life+Insurance
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:34f4699ebaa429a555299aca833a0d5cbac9ff15f38a8a929335896f04d95846
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 82–83, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 148–152, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs F22 Q7(b) Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2022f-q7.md
---

Company BCS sells a Universal Life (UL) product:

- The death benefit is 50,000 plus the account value balance.
- At the end of 5 years, the policy terminates and the benefit paid is the account value balance.

The reserves for the policy are calculated under IFRS 17.

You are given:

| | Descriptions |
|---|---|
| Expected Mortality | 0% for the first 4 years, 10% at the end of year 5 |
| Expected Lapse | 0% |
| Premium | 3,000 at the beginning of the year for 5 years |
| Cost of Insurance deducted at the beginning of each year | 4% of Net Amount at Risk |
| Annual Management Fee deducted at the end of the year | 1% of account value at the end of the year |
| Credited interest on Account Value | 7% |
| Discount Rate | 5% |

## Part a (1 point)

Identify the cash flows included for the UL product under the:

(i) Whole Contract view

(ii) Core Cash Flows view

### Explanation

(i) The whole contract view includes all cashflows transferred between the insurer and the policyholder. This view includes cash flows that do not vary such as premium, fixed death benefit costs and expenses; and cash flows that do vary such as account value payable on death.

(ii) The core cash flows view includes just cash flows transferred between the insurer and the product's account value. Transfers in and out of the account value by the policyholder are excluded. The fees collected from the account value. This view includes cash flows that do not vary such as fixed death benefit, cost of insurance (COI rate x net amount at risk); and cash flows that do vary such as the annual management Fee charge (MER x account value).

### Examiner Report

This question tested the candidates' knowledge of IFRS 17.

Candidates received full credit by providing a complete description of cash flows included in both views.

## Part b (5 points)

Calculate the Best Estimate Liability at issue using:

(i) The Whole Contract view

(ii) The Core Cash Flows view

### Explanation

(i) The Whole Contract view

| t = | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Premium – (A) | 3,000 | 3,000 | 3,000 | 3,000 | 3,000 | 3,000 |
| Death Benefit – (B) | 50,000 | 50,000 | 50,000 | 50,000 | 50,000 | 50,000 |
| COI rate – (C) | 4% | 4% | 4% | 4% | 4% | 4% |
| COI charge = C x B | 2,000 | 2,000 | 2,000 | 2,000 | 2,000 | 2,000 |
| Account Value (EOP) | | 1,059 | 2,181 | 3,370 | 4,629 | 5,963 |

Where

$$AV_t=AV_{t-1}+(\text{Premium}-\text{COI charge})\times(1+\text{Credit rate})\times(1-\text{MER}\%)$$

| t = | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Mortality rate | 0% | 0% | 0% | 0% | 0% | 10% |
| Mortality costs | = ( DB + $\mathrm{AV}_{5}$) x $q_{5}$ | | | | | 5,596.30 |
| Prob of Survival | 100% | 100% | 100% | 100% | 100% | 90% |
| Survival Benefit | = $\mathrm{AV}_{5}$ x tPx | | | | | 5,366.73 |

Discount factors

| t = | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Discount rate | | 5% | 5% | 5% | 5% | 5% |
| Discount Factor | 1 | 95% | 91% | 86% | 82% | 78% |

Therefore,

**PV (Premiums) = \$13,637.85**

**PV (Death Benefits) = \$4,384.85**

**PV (Survival Benefits) = \$4,204.97**

**Best Estimate Liability**

= PV (Survival Benefits) + PV (Death Benefits) - PV (Premiums)

= \$4,204.97

(ii) The Core Cash Flows view

The core cash flow view includes just cash flows transferred between the insurer and the product's account value

| t = | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| COI charge = C x B | 2,000 | 2,000 | 2,000 | 2,000 | 2,000 | 2,000 |
| Death Benefit – (B) | 50,000 | 50,000 | 50,000 | 50,000 | 50,000 | 50,000 |
| Account Value (EOP) | | 1,059 | 2,181 | 3,370 | 4,629 | 5,963 |
| MER % | 1% | 1% | 1% | 1% | 1% | 1% |
| MER charge | | 10.6 | 21.8 | 33.7 | 46.3 | 59.6 |

Discount factors

| t = | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Discount rate | | 5% | 5% | 5% | 5% | 5% |
| Discount Factor | 1 | 95% | 91% | 86% | 82% | 78% |

Therefore,

**PV (COI charge) = \$9,091.90**

**PV (Death Benefits) = \$3,917.63**

**PV (MER charge) = \$145.25**

**Best Estimate Liability**

= PV (Death Benefits) - PV (COI charge) - PV (MER charge)

= -\$5,319.52

> [!note] Editor's note
> The best estimate liability in (i) is $4{,}204.97 + 4{,}384.85 - 13{,}637.85 = -\$5{,}048.03$. The SOA's answer repeats the first term, \$4,204.97, as the result.

### Examiner Report

Candidates generally did well on this part of the question. Common errors for this part of the question include:

1. In the Whole contract view, the COI charge is calculated based on (DB + Account Value) or (DB – Account Value);

2. The MER % or Credit rate is applied to Premium rather than (Premium – COI charge);

3. The survival benefit is not considered when calculating the Best Estimate Liability for the whole contract view.

## Part c (2 points)

Describe the approach for deriving the discount rates applied to cash flows that do not vary with returns on underlying items using the following two approaches:

(i) Top down approach

(ii) Bottom up approach

### Explanation

(i) In the top-down approach, a reference portfolio of assets is selected with characteristics that are similar to those of the insurance contract liability. The yield on the reference portfolio would be adjusted to remove the portion of the yield attributed to credit and market risks on the assets.

There are two approaches to derive the credit risk adjustment:

1. a credit loss model can be used to calculated credit losses which are then deducted from the yield or

2. a market-based approach where the credit default swap is used to determine the adjustment.

(ii) In the bottom-up approach, a risk-free discount curve is adjusted by adding an illiquidity premium that reflects the characteristics of the insurance contract liabilities.

The risk free discount curve is typically based on government bonds or swaps, and the actuary would have to use an ultimate reinvestment rate if there is a need to extend the yield curve beyond the observable period

The liquidity premium can be calculated using the difference between an asset reference portfolio spread and the risk-free rate, while adjusting for credit risk and the difference between the liquidity characteristics of the insurance contract and the asset reference portfolio.

The liquidity premium can also be calculated using market-based techniques, which quantify the liquidity premium using the spread difference between covered bonds (where there is no credit risk) and the risk-free rates.

### Examiner Report

Most candidates provided general descriptions for top-down and bottom-up approaches. For the top-down approach, candidates received full credit if they identified and describe the approaches to derive the credit risk adjustment. For the bottom-up question, candidates received full credit if they described:

1. the approach to derive the risk-free risk from the observable market

2. examples for the approach(s) used to calculate the illiquidity premium
