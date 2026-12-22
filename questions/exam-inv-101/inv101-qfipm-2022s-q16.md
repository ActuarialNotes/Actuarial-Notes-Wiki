---
id: "inv101-qfipm-2022s-q16"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Immunization"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Immunization
  - Concepts/Fixed+Income+Portfolio
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:9ff5f4a55661d0ef999dfbeca38bc7a25b15ab60e011879644cfe817345a962d
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2022s-q16.md
---

You manage a portfolio of bonds to support a group of liabilities.

- Liabilities in the next three years have payments of \$1 million annually at the end of each year.
- The liabilities are supported by 3 bonds that pay coupons at the end of each year that were just purchased.
- All bonds are also readily available for additional purchase at par.

| Bonds | Par Value (\$ in millions) | Coupon |
|---|---|---|
| 30 years | 10 | 3.50% |
| 20 years | 4 | 3.25% |
| 3 years | 1 | 1.00% |

To support this liability, you are required to use cashflow matching using the principal and coupon payments of the above bonds.

## Part a

Calculate the unfunded liability position of your matching strategy at the end of each of years 1-3 for the liabilities and the supporting assets.

### Explanation

The coupons from bonds 1, 2, and three are \$0.35, \$0.13, and \$0.01 million respectively from multiplying their par values and coupon rates, or \$0.49 million per annum. Since the liability is 1 each year there is a deficiency of \$0.51 million in years 1 and 2. There is a maturity payment of \$1 million in year 3, thus the fund is not underfunded in that year.

### Examiner Report

This question tests a variety of methods to manage a portfolio against liabilities, testing concepts relating to cashflow matching and duration matching. Successful candidates identified the relation between cashflows and funding status and recommended solutions, then proceeded calculating and comparing asset and liability durations.

Candidates performed above average on this section. Most candidates identified the magnitude of the coupon payments and compared it to the liability cash flows as required. Failing to recognize the maturity payment in year three was a common mistake.

## Part b

Assume excess cash at the end of the period is allowed.

Calculate the minimum value of bonds to purchase to fully cashflow match the liabilities.

### Explanation

The company should purchase more of the thirty-year bond to fill the deficit because that has the highest coupon payment. \$0.51 / 0.035 = 14.57 bonds are needed.

### Examiner Report

Candidates performed as expected on this section. Many candidates recommended purchasing the thirty-year bond to fill the deficit and performed a calculation on the number of bonds needed. Recommending a bond with a lower coupon rate was a common mistake.

## Part c

Evaluate if cashflow matching is an appropriate method for these liabilities.

### Explanation

Evaluate if cashflow matching is an appropriate method for these liabilities. Commentary on Question:

Candidates performed below average on this section. Most candidates made the wrong recommendation that cash flow matching was inappropriate.

Cashflow matching works well in this case since the liabilities are known in advance. Available assets can be found to match the fixed stream of cashflows.

## Part d

Other liabilities are backed by bonds in another asset portfolio as shown below.

| | PV of Position (\$ in Million) | Duration |
|---|---|---|
| Assets | 550 | 8 |
| Liabilities | 540 | 12 |

Calculate the amount of assets above that you will need to purchase to immunize this net asset/liability position.

### Explanation

The dollar duration of assets is 550 x 8 x 0.01 = 44. Similarly, liability duration

is 540 x 12 x 0.01 = 64.8. This difference of 20.8 is hedged by purchasing 20.8

/ 0.08 = \$260 million of assets.

### Examiner Report

Candidates performed as expected on this section. Most candidates calculated the dollar duration of assets and liabilities correctly and recognized the difference. Occasionally, they miscalculated the amount to purchase.

## Part e

Alternatively, interest rate futures can be purchased to immunize the net position from interest rate risk. Bond A is used to settle the futures contract as it is the Cheapest-to-Deliver:

| | Duration | Market Value of Bond (\$ in millions) | Conversion Factor |
|---|---|---|---|
| Bond A | 7 | 10 | 1.2 |

Calculate the number of full future contracts that would be needed to be bought or sold to successfully immunize the net position.

### Explanation

The formula is dollar duration to hedge / asset dollar duration x price of the bond to hedge x CTD factor. We know the dollar duration to hedge from part d: \$20.8 million. Substituting, the answer is 20.8 / (7 x 0.01 x 10) x 1.2 = 35.66, requiring 36 contracts.

### Examiner Report

Candidates performed above average on this section. Many candidates received full credit. Common mistakes included calculation errors in the final answer.

## Part f

The portfolio manager would like to decrease the duration of the asset to 6 to support another, shorter, set of liabilities,

Calculate the number of full future contracts that would need to be bought or sold to achieve this.

### Explanation

The formula needed is (Target – initial duration) x 550 / (duration of hedge contract x price of CTD bond) x CTD factor. Substituting, the answer is -2 x 550 / (7 x 10) x 1.2 = -18.57, 19 contract sales are required.

### Examiner Report

Candidates performed as expected on this section. Most candidates recognized the correct formula and calculated an answer. Receiving full credit was not uncommon. Calculation errors were a common reason full credit was not achieved.
