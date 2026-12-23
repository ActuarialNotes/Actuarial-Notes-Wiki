---
id: "inv101-qfipm-2021f-q2"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Fixed Income Portfolio"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Fixed+Income+Portfolio
  - Concepts/Government+Bond
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:fc5411995d60a287c80ae74911f33409528cc587dc0f98e5a82dd8829487b556
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2021f-q2.md
---

A US based insurance company XYZ is considering an investment in a USD-denominated global sovereign bond fund with an absolute return target. The portfolio manager for the fund provides the following composition for the portfolio:

| Bond | Currency | Maturity (years) | Yield to Maturity (AEY) | Country Beta | Annual Coupon | Duration | Par Amount | Price |
|---|---|---|---|---|---|---|---|---|
| A | USD | 5 | 0.85% | 1.00 | 3.00% | 4.71 | 3,000,000.00 | 110.47% |
| B | EUR | 4 | -0.34% | 0.42 | 0.20% | 3.99 | 3,000,000.00 | 102.18% |
| C | CAD | 3 | 0.89% | 0.47 | 2.25% | 2.92 | 4,000,000.00 | 104.00% |

The current spot currency rates are quoted as EURUSD = 1.2161 (1.2161 USD per

EUR) and USDCAD = 1.2120 (1.2120 CAD per USD). Assume that at any point in time the yield curve is flat, yields are in annual equivalents, and the bonds have no credit risk. The bonds pay annual coupons with the first coupon due one year from today.

## Part a

Calculate the US dollar duration of the portfolio.

You ask the portfolio manager about his outlook on the economy. He provides the following projections for 1 year into the future.

Bond Local Yield Curve Shift Duration

| A | +0.15% | 3.82 |
|---|---|---|
| B | +0.07% | 3.00 |
| C | +0.08% | 1.97 |

The portfolio manager also expects EURUSD to be at 1.10 and USDCAD at 1.30 in one year.

Each country's beta is also assumed to remain unchanged at the end of the year.

At that time, he would like to maintain the US dollar duration of the portfolio equal to today's.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q2-1.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q2-2.png)

### Examiner Report

This question tests the understanding of constructing a bond portfolio along with its associated risks. Candidates are reminded to always show their working, especially when asked to calculate, in order to receive partial credit. Overall, candidates performed below average on this question.

Candidates performed as expected on this question. Some candidates did not use the correct direction for the currency conversion to USD, and many candidates did not consider the foreign country betas. Another common mistake was not dividing duration by 100, which showed a fundamental misunderstanding of the dollar duration measure.

## Part b

Calculate the rebalancing ratio for the portfolio given the stated goals.

The manager says that he plans on hedging all currency exposure over the 1-year horizon and has determined that the hedged return will be 1.00% for Bond A, -0.27% for Bond B, and 0.97% for Bond C

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q2-3.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q2-4.png)

### Examiner Report

Candidates performed below average on this question. Two common mistakes were estimating the bond prices at year 1 (instead of calculating the future bond prices from first principles using the projections), and subtracting 1 from the rebalancing ratio. Successful candidates used the provided information to calculate the new bond prices at year 1 before following similar steps to part (a) to derive the new dollar duration and the consequent rebalancing ratio.

## Part c

Critique the portfolio manager's plan on hedging all currency exposures assuming Interest Rate Parity holds.

### Explanation

Since the yield curves are flat and Interest Rate Parity holds, we can approximate the hedged return (HR) as

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q2-5.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv101-qfipm-2021f-q2-6.png)

### Examiner Report

Candidates performed poorly on this question. Many candidates provided the definition of Interest Rate Parity (IRP) without tailoring their answer to the context of the question, which is currency hedging. Successful candidates recognized that since currency is hedged and the sovereign bonds were assumed to have no credit risk, the returns should be equal under IRP. Partial credit was given to reasonable answers showing that hedged returns are higher than unhedged returns.
