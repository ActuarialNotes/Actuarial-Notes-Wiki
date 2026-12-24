---
id: "ila101-ilalpm-2022f-q10"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Immunization"
learning_objective: "Introduction to Assets and Risk Management"
difficulty: medium
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Immunization
  - Concepts/Cash+Flow+Matching
  - Concepts/Duration
  - Concepts/Asset-Liability+Management
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a977c615961cc9329397c0e3aa650e97f0e980940d15f147139b31b7b29dd493
  sources:
    - "ILA101 Questions, Fall 2022 LPM Question 10, p.92-100, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Fall 2022 LPM Question 10, p.181-186, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2022f-q10.md
---

## Part a (2 points)

Define the following dedication strategies:

(i) **Immunization**

- Aims to construct a portfolio that will earn a predetermined return regardless of interest rate changes
- Popular for "locking in" a guaranteed rate of return over a particular time horizon
- Requires management of duration to offset price risk and reinvestment risk

Three variations:

- Classical Single-Period Immunization: Produces assured return for specific time horizon
- Multiple Liability Immunization: Produces enough funds to pay all liabilities when due
- Immunization for General Cash Flows: Given schedule of liabilities met by investment funds that are not fully available at the time portfolio is constructed

ii) **Cash flow matching**

- Provides future funding of a liability stream from the coupon and matured principal payments of the portfolio
- Alternative to multiple liability immunization
- Select securities to match timing and amount of liabilities

### Examiner Report

The question was wanting candidates to indicate an understanding of asset portfolios and matching strategies.

Many candidates did discuss managing the duration of assets and liabilities or the management of the cash flows of the assets and liabilities. Many also discussed constructing a portfolio that would earn a predetermined return regardless of interest rate changes. A smaller number of candidates discussed the Classical Single Period Immunization that produces an assured return for a specified time horizon. Partial credit was given for each of the above. Full credit required discussion of all variations and what they involve.

For ii) Most candidates did discuss selecting securities to match the timing and amount of the liabilities. Very few candidates discussed that it provides a future funding of a liability stream from the coupon and matured principal payments of the portfolio. Even fewer discussed that it's an alternative to multiple liability immunization. Partial credit was given. Full credit required discussion of all three points.

## Part b (6 points)

You have the following performance report for an asset portfolio:

| Asset Class | Book Value | Market Value | Duration | Dollar Duration |
|---|---|---|---|---|
| Short term bonds | 125,000 | 100,000 | 1.50 | 1,500 |
| Medium term bonds | 175,000 | 200,000 | 5.25 | 10,500 |
| Long term bonds | 95,000 | 100,000 | 9.75 | 9,750 |
| Liability dollar duration | | | | 8,000 |
| Duration variance (%) | | | | -6.6% |

The objective is to manage the asset portfolio to within +/- 10% of the liability dollar duration.

Assess the effectiveness of each of the following proposed changes to the asset portfolio based on the objective:

(i) Replacing medium term bonds with 50/50 split of short and long term bonds on a book value basis.

(ii) Replacing 25% of the short-term bonds with long term bonds on a book value basis.

(iii) Rebalancing to an equal split among short, medium, and long-term bonds on a book value basis.

### Explanation

**(i) Replace medium with 50/50 split of short/long**

| Asset Class | Book Value | Market Value | Duration | Dollar Duration |
|---|---|---|---|---|
| Short term bonds | 212,500 | 170,000 | 1.50 | 2,550 |
| Medium term bonds | - | - | 5.25 | - |
| Long term bonds | 182,500 | 192,105 | 9.75 | 18,730 |
| Total Bonds | 395,000 | 362,105 | | 10,026 |
| Liability dollar duration | | | | 8,000 |
| Duration variance(%) | | | | 25.3% |

**(ii) Replace 25% short term bonds with long term bonds**

| Asset Class | Book Value | Market Value | Duration | Dollar Duration |
|---|---|---|---|---|
| Short term bonds | 93,750 | 75,000 | 1.50 | 1,125 |
| Medium term bonds | 175,000 | 200,000 | 5.25 | 10,500 |
| Long term bonds | 126,250 | 132,895 | 9.75 | 12,957 |
| Total Bonds | 395,000 | 407,895 | | 9,060 |
| Liability dollar duration | | | | 8,000 |
| Duration variance(%) | | | | 13.3% |

**(iii) Shifting to 33/33/33 split**

| Asset Class | Book Value | Market Value | Duration | Dollar Duration |
|---|---|---|---|---|
| Short term bonds | 131,667 | 105,333 | 1.50 | 1,580 |
| Medium term bonds | 131,667 | 150,476 | 5.25 | 7,900 |
| Long term bonds | 131,667 | 138,596 | 9.75 | 13,513 |
| Total Bonds | 395,000 | 394,406 | | 7,664 |
| Liability dollar duration | | | | 8,000 |
| Duration variance(%) | | | | -4.2% |

i) BV(ST) = 125,000+.5(175,000) ie Starting BV for ST + .5 Starting BV Med.

MV(ST) = 100,000x212,500/125,000 ie Starting MV for ST x Calculated BV for ST/starting BV for ST

Dollar Duration(ST) = 170,000x1.5x.01 ie Calculated MV(ST)xDuration(ST ...given) x.01

Total portfolio duration = sumproduct Calculated BVxCalculated Dollar

Duration/Total calculated BV = 10,026

Duration Variance = (Calculated total portfolio dollar duration – given liability dollar duration)/given liability dollar duration = 25.3 %

This is outside the 10 % variance (7200-8800) therefore not effective. Do not implement.

ii) Same approach as above.

Variance = 13.3 %

Outside the range therefore not effective. Do not implement.

Also gave marks for ... 13.3 % is fairly close so could be effective and could implement. Consider shifting less than 50% of short bonds.

Iii) Same approach as above.

Variance = -4.2 %

Total Dollar Duration is within the range. It is effective and should be implemented.

> [!note] Editor's note
> The SOA averages the dollar durations of the bonds, as does the -6.6% in the question. Dollar durations add. The portfolio's is 21,750 now, and 21,280, 24,582 and 22,993 under the three proposals. All are far above the liability's 8,000, so none of the proposals meets the objective, including (iii), which the SOA finds effective.

### Examiner Report

This question was not answered well overall. Even calculating the new Book Value and Market Value based on the split, were often not calculated correctly. Many candidates did calculate the new Book Value based on the split but did not update the Market Values based on the split.

Most Candidates did calculate Dollar Duration correctly. However, a number of candidates just added the dollar durations for the portfolio dollar duration, where full credit for this part required candidates to weight average the dollar duration by book value in order to calculate the variance.

Many candidates did not provide an assessment of the effectiveness of the changes, as asked by the question, thereby not receiving credit for that portion of the question. Candidates that commented on whether their calculated value for portfolio duration was inside or outside the range received credit for that statement.

## Part c (2 points)

Explain how leverage can be used to increase an asset portfolio's rate of return.

### Explanation

To be successful the manager must earn a rate of return that is in excess of the cost of the borrowed funds.

If unsuccessful (ie if the rate of return is lower than the cost of the borrowed funds) leverage will decrease profit.

The larger the amount of borrowed funds, the greater the variation in potential outcomes.

The greater the variability in the annual return of the invested funds. The greater the variation in the possible outcomes.

r (total) = r (funds) + B/E (r (funds) – r (Borrowed)) where r is return; B is borrowed funds; E is equity.

Repurchase agreements, or repos, are a favourite financial instrument in leverage deals.

Repos involve the sale of securities coupled with an agreement to repurchase the same securities at a later date.

The repo market presents a low-cost way for managers to borrow funds and it allows investors to earn a return above the risk-free rate on treasuries.

### Examiner Report

The question was wanting candidates to indicate an understanding of what leverage is and how it works as well as any risks/rewards. Credit was given for discussion of this. Most candidates did indicate an understanding of leverage, but a number did not go further, in terms of discussing what can increase or decrease the impact of leverage. Further credit was given for discussing what can increase or decrease the impact of leverage. Full credit was given for the above as well as discussion of the repo market.
