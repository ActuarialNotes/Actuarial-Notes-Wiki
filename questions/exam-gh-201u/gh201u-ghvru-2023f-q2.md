---
id: "gh201u-ghvru-2023f-q2"
exam: "Exam GH-201U"
originally_exam: "Exam GHVRU"
topic: "Reserve"
learning_objective: "Reserving"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Reserve
  - Concepts/Health+Care+System
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:071a52039ee506ad4551d105e19a3026e9e44b9f7fc2b6eb1788ce2c48a158c5
  sources:
    - "Exam GH 201-U curated past exam questions, pp. 32-34, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 43-47, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
    - "Exam GH 201-U curated past exam workbook, tabs LO1 Q13 and A13, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghvru-2023f-q2.md
---

You are the valuation actuary for a large multi-line managed care organization. Your chief actuary has tasked you with identifying and measuring non-claim liabilities. There are three distinct blocks of business with different provider or outcome-based contingencies:

- Non-Grandfathered Small Group Fully Insured
  - This block is subject to ACA regulations.
  - Providers are solely reimbursed by a set fee schedule.
- Grandfathered HMO Small Group Fully Insured
- Large Group with Claim Stabilization Reserves (CSR)

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx), tab *LO1 Q13*.

## Part a (1 point)

Identify and describe any provider or outcome-based liabilities that should be accounted for on the Non-Grandfathered Small Group Fully Insured block.

### Explanation

- There are no outcome or provider based liabilities needed in a discounted FFS Model, as there are no incentive or bonus payments contracted to providers
- MLR - The actuary should consider accruing a liability if the MLR is lower than the MLR Threshold for rebates.
- Risk Adjustment - the actuary should consider accruing payments or receipts from HHS risk adjustment.

### Examiner Report

Most candidates were able to describe either one of the ACA-related liabilities.

Nearly all candidates did not identify that no provider-related liabilities were needed. Some candidates identified group-specific liabilities, but these are not relevant in Non-Grandfathered Small Group space.

## Part b (1 point)

Identify and describe considerations when setting the liabilities in part (a).

### Explanation

- MLR - Make sure to adjust claims by gross reinsurance, risk adjustment recoveries, IBNR, and allowable quality improvement expenses. Make sure to adjust revenue by taxes
- MLR - Collectability and required adjustments
- Risk Adjustment - The actuary must estimate the MCO's average risk score against the statewide average, knowing that this is a zero-sum game
- Risk Adjustment - Understand whether payments are market neutral and the collectability
- Risk Adjustment - Understand the payments methodology prescribed by law
- Risk Adjustment - the outcome of a RADV audit

### Examiner Report

Most candidates were able to describe some considerations related to the ACA liabilities.

## Part c (2 points)

For the Grandfathered HMO Small Group Fully Insured block, there are four groups of providers that are reimbursed with the following structure:

- Inpatient services
  - \$100 PMPM target
  - If inpatient experience is lower than the target amount, providers keep 40% of the surplus.
- Physician services
  - \$50 PMPM target
  - Physician claims are subject to a 10% withhold. If a positive balance exists in the fund, providers will earn up to the withhold amount.
  - The withhold on physician services will be applied against any deficits created by losses in inpatient services.

In the Excel spreadsheet, you are provided additional financial data for each provider group.

Calculate the withhold and incentive liabilities for each provider group. Justify your answer and show your work.

### Explanation

Inpatient Incentive:

| Provider | Claims | Inpatient (Block-Wide) Target | Balance | Liability |
|---|---|---|---|---|
| Provider Group A | \$2,000,000 | \$2,000,000 | \$0 | \$0 |
| Provider Group B | \$1,100,000 | \$1,000,000 | -\$100,000 | \$0 |
| Provider Group C | \$450,000 | \$500,000 | \$50,000 | \$20,000 |
| Provider Group D | \$2,000,000 | \$2,500,000 | \$500,000 | \$200,000 |

Claims = Claim PMPM \* Member Months

Target = Target PMPM (\$100) \* Member Months

Balance = Claims – Target

Liability = Maximum of (Balance \* Bonus Percentage (40%)) and 0.

Providers A and B do not book an Inpatient Incentive liability since their balance is either 0 or a negative amount.

Providers C and D do have positive liabilities since their balances are positive.

Physician Withhold:

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201u-ghvru-2023f-q2-1.png)

Total Claims = Actual Claim PMPM \* Member Months

Withhold = Total Claims \* Withhold Percentage (10%)

Adjusted Claims = Total Claims – Withhold

Target Claims = Target Claim PMPM \* Member Months

Balance = Target Claims – Adjusted Claims

Liability = Maximum of (Balance + Inpatient Loss (If Any)) and 0.

Providers A and D will book a physician withhold liability since they do not have any IP losses and they have positive Physician balances.

Provider B has positive physician balance but is completely offset by the IP balance.

Provider C has a negative physician balance and no liability is booked.

### Examiner Report

Most candidates were able to calculate the inpatient incentive correctly.

Most candidates were not able to calculate the physician incentive correctly. Common mistakes were: calculating the withhold as a percentage of the target PMPM, allocating the whole withhold given a positive balance, or not offsetting a positive physician balance by inpatient losses. Partial credit was given if any of these occurred.

Candidates also failed to properly justify their work given their mathematical responses.

## Part d (1 point)

Describe considerations when accounting for physician withholding.

### Explanation

- Monthly accounting is needed to keep track of complex reimbursement arrangements to estimate liabilities. This matches fully incurred costs against revenue.
- Since the maximum payment is the withhold, the MCO could book the withhold amount as a reserve until more experience develops. This is particularly true in the early months of a contract before experience develops.
- Adjustments for data errors, reduce claims for internal stop loss arrangements, and to account for fully incurred claims.
- Disputes over incurred claims estimates are typically minimized by paying claims run-out for a period after the contract date.

### Examiner Report

Candidates struggled to identify specific considerations related to physician withhold liabilities. Responses containing information from ASOP 42 were commonly used but not specifically relevant to physician withholding.

## Part e (1 point)

Describe considerations when estimating provider-related assets and liabilities.

### Explanation

- Provider Risk-Sharing and Capitation Arrangements - The actuary should consider the relevant contractual arrangements with providers to determine whether the contractual arrangements require an asset or liability to be estimated.
- Provider Financial Condition - When a risk-bearing entity shares risk with a provider under a risk-sharing or capitation arrangement, the actuary should estimate, to the extent practical, whether the provider's overall financial condition will allow it to meet its obligations, and, if not, adjust the asset or liability accordingly.
- Provider Incentive or Penalty Payments - If a provider agreement calls for incentive or penalty payments if certain conditions are met, such as quality of care standards or claim targets, the actuary should consider whether the risk-bearing entity should record a provider-related asset or liability.
- Provider Risk-Bearing Entities - When the risk-bearing entity is a provider, the actuary should also consider relevant contractual arrangements with other providers as well as non-provider entities to determine whether the contractual arrangements require an asset or a liability to be estimated.

### Examiner Report

A majority of candidates were able to describe some considerations from ASOP 42.

## Part f (1 point)

Describe Claim Stabilization Reserves (CSR), including their advantages to employer groups.

### Explanation

- These are contracts designed to minimize risk charges to employers by sharing the risk of emerging claims cost experience.
- Favorable claims experience under the contract creates surplus that is retained for the benefit of the employer as a partial offset to future losses or to reduce future rate increases.
- These amounts may be paid out to the employer in the form of rate credits.
- Employer groups are entitled to the entire CSR if the account terminates after all claims run-out has been paid.

### Examiner Report

A majority of candidates were able to describe CSRs, including employer advantages.

## Part g (2 points)

Assume the following for four large group customers each with a CSR:

- The minimum CSR is 5% of premium.
- Risk charges are 2% of premium.
- Interest is 5% of the prior CSR.
- Groups do not have to retroactively fund a minimum CSR.

In the Excel spreadsheet, you are provided additional financial data for each large group customer.

Calculate the maximum experience refund for each of the four large group customers. Justify your answer and show your work.

### Explanation

| | | Group A | Group B | Group C | Group D |
|---|---|---|---|---|---|
| | Prior CSR | \$5,000 | \$25,000 | \$10,000 | \$75,000 |
| + | Interest | \$250 | \$1,250 | \$500 | \$3,750 |
| + | Premium | \$100,000 | \$200,000 | \$210,000 | \$350,000 |
| - | Claims | \$110,000 | \$190,000 | \$215,000 | \$404,250 |
| - | Risk Charge | \$2,000 | \$4,000 | \$4,200 | \$7,000 |
| = | Balance | -\$6,750 | \$32,250 | \$1,300 | \$17,500 |
| | Minimum CSR | \$5,000 | \$10,000 | \$10,500 | \$17,500 |
| | Refund | \$0 | \$22,250 | \$0 | \$0 |

Interest = Prior CSR \* Interest Percentage (5%)

Risk Charge = Premium \* Risk Charge Percentage (2%)

Balance = Prior CSR + Interest + Premium – Claims – Risk Charge

Minimum CSR = Premium \* Minimum CSR Percentage (5%)

Refund = Maximum of (Balance – Minimum CSR) and 0

Group A has a negative balance and thus no CSR refund is given. Group A does not have to retroactively fund a minimum CSR.

Group B has a positive balance that is greater than the minimum CSR, and thus receives a CSR refund of the difference.

Group C has a positive balance that is less than the minimum CSR, and thus no CSR refund is given.

Group D has a positive balance that is equal to the minimum CSR, thus no CSR refund is given.

### Examiner Report

Most candidates were able to set up the calculation and its individual components well. Common mistakes were to not compare the ending balance against the minimum CSR and omitting the risk charges and interest from the balance calculation.

Candidates also failed to properly justify their work given their mathematical responses.
