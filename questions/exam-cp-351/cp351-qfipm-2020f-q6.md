---
id: "cp351-qfipm-2020f-q6"
exam: "Exam CP-351"
originally_exam: "Exam QFIPM"
topic: "Asset-Liability Management"
learning_objective: "Objectives of Asset Liability Management"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Asset-Liability+Management
  - Concepts/Interest+Rate+Risk
  - Concepts/Duration
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:339b706af124334607bafd1b41ca55a8df71691cd3de04459b6233a206ae98c1
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.19-20, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.21-24, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfipm-2020f-q6.md
---

You are evaluating XYZ ALM process during which you observe the following:

- XYZ's assets include treasuries, corporate bonds, commercial mortgages and MBS, and a small portion of equities.
- XYZ calculates and reports the effective durations of liabilities and assets quarterly. For the most recent quarter, the asset duration is 15 years and the liability duration is 33 years.
- XYZ liabilities consist of products that have policy holder options and guarantees.
- Below are sensitivity results from XYZ's ALM model:

| Interest Rate Move | Asset | Liability |
|---|---|---|
| Shock Up 50 bps | 180M | 160M |
| No Shocks | 200M | 180M |
| Shock Down 50 bps | 210M | 220M |

## Part a (1 point)

Define in words:

(i) Macaulay duration

(ii) Effective duration

(iii) Dollar duration

(iv) Partial duration

### Explanation

Macaulay duration – A measure of interest rate sensitivity of the present value of cash flows. It is calculated as the time weighted present value of cash flows divided by present value of cash flows.

Effective duration – A measure of interest rate sensitivity to parallel shifts in the yield curve. Can be calculated by shocking the yield curve used to value the asset up and down and dividing the difference by the unshocked asset value. Result is the sensitivity of the asset value for a parallel shift in yield curve as a percentage of the asset value.

Dollar duration – Similar to Effective duration but measures interest rate sensitivity in dollar terms of the present value of cash flows for parallel shifts in the yield curve. Can be calculated as the product of Effective Duration and Asset value.

Partial duration – Similar to Effective duration but measures interest rate sensitivity to a single point on the yield curve. Can be calculated by partitioning the yield curve by various terms and shocking each term separately to measure the impact to the present value of cash flows.

### Examiner Report

This question tests the candidate's knowledge of the considerations that must be taken for asset allocation strategies of long tail liabilities.

The candidates performed as expected on this question. Candidates that did well provided answers that related specifically to Company XYZ and the situation described by the question. Candidates that did poorly did not tie their answers back to the situation presented in the question.

The candidates performed as expected on this section. The candidates that performed above averaged described in words each item listed, clearly identifying the key feature of that duration compared to the others in the list. For example, a description of Effective Duration included the concept of percentage change in the asset value to clearly contrast that to the Dollar Duration that included the concept of a dollar change to the asset value.

## Part b (1 point)

Explain four reasons that the value of the assets could move differently from the effective duration predicted value.

### Explanation

Duration measures the exposure to an immediate shock on the present value of cash flows and assumes that shock persists indefinitely into the future; in reality present values are constantly changing due to constantly changing yields

Duration is based on small, parallel changes in the yield curve; in reality changes are not parallel, additionally history has proven that large shifts in yield curves can happen

Duration is based on the first derivative but the second derivative, Convexity, should be considered: as interest rates decrease, the increase in present value of asset cash flows increases at a faster rate

Duration is typically calculated using either a risk-free rate or a risky-rate with a static credit risk component; it is possible that the credit spreads may change

Optionality in the assets may cause asymmetric price changes as interest rates change. Consider the example of an MBS that has underlying prepayments that impact the assets cash flow.

### Examiner Report

The candidates performed above average on this section. Candidates that did well described the drawbacks of Effective durations and how these drawbacks occur in reality but are not captured by Effective duration.

## Part c (1 point)

Identify two risks that XYZ faces in a falling interest rate environment.

### Explanation

Interest Rate risk / Asset-Liability Mismatch risk – Asset duration is shorter than liability duration; in falling interest rate scenario, liabilities will be much larger than asset values

Reinvestment risk – in a low interest rate environment, maturing bonds and cash inflow (e.g. reinvested assets) may not earn enough interest to support liabilities that were priced during the higher interest rate environment.

Options/Guarantee risk – policyholders may have incentives in a low interest rate environment to cash out in-the-money guarantees; bond issuers may be able to call the bond early (incentive to replace with a lower paying bond) reducing the higher interest coupon.

### Examiner Report

The candidates performed above average on this section. Candidates that did well listed the risk and described the risk. Candidates that did poorly only listed the risks. Three risks are provided below but describing two risks was sufficient for full marks as the question only asked for two risks.

## Part d (2 points)

Your assistant reviewed XYZ's ALM policy along with current economic conditions and made the following suggestions:

- In the current low interest rate environment, the company should lower the allocation in bonds and increase allocation to equities to boost investment earnings.
- With a nearly flat yield curve, the company should reduce the duration of the assets to stay liquid in case interest rates spike up.
- The company should invest in emerging market debt because it achieved a high rate of return last year.

Critique your assistant's suggestions.

### Explanation

The assistant's suggestion doesn't seem to consider the significant duration mismatch between the assets and liabilities. The primary goal of ALM is to minimize asset-liability mismatch to immunize the portfolio against interest rate risk. With this in mind, the assistant's suggestions need to consider the following:

Statement 1:

- Equity has a zero (or near zero) duration so allocating more to equities will shorten the asset duration, creating a larger mismatch between the asset and liability durations.
- Allocating more to equities can result in higher financial statement volatility.
- Allocating more to equities can result in higher capital requirements.
- Simply focusing on more return is not properly managing the surplus of the company.

Statement 2:

- Duration between asset and liability should be closely matched for better immunization, not just because the yield curve is flat.
- ALM frameworks are not based on timing interest rate changes because it is difficult to predict rates

Statement 3:

- Allocating to emerging market debt exposes the company to currency risk.
- Currency risk is not possible to hedge unless the liability duration is short.
- Historical interest rates are not predictors of future yields

### Examiner Report

The candidates performed poorly on this section. Candidates that did well described the shortfalls of the assistant's suggestion as it relates to XYZ's situation, particularly the large duration mismatch between the assets and liabilities.
