---
id: "gh101-ghdp-2022f-q9cf"
exam: "Exam GH-101"
originally_exam: "Exam GHDP"
topic: "Funding"
learning_objective: "Underwriting and Funding"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Funding
  - Concepts/Underwriting
  - Concepts/Claim+Pooling
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:56033b963601de30a6d21510c5df634733f8700d8783444a073a1968f76ca7c1
  sources:
    - "SOA Exam GH 101 curated past questions, GHDP, Fall 2022, Q9cf, pp. 78-79, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf"
    - "SOA Exam GH 101 curated past solutions, GHDP, Fall 2022, Q9cf, pp. 101-103, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf"
    - "SOA Exam GH 101 curated workbook, tabs LO3 Q9 and LO3 A9, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-101/gh101-ghdp-2022f-q9cf.md
---

You are an actuary for Quantum. You are evaluating experience for Company REF, a client of Quantum with 90 employees. At this year's renewal, Quantum is considering whether to keep Company REF on their ACA small group HMO block of business or offer them Quantum's new level funding products.

You are given the credibility weighted medical and Rx claims cost for Year 4 below:

- Year 4: \$300.47 PMPM

## Part c (1 point)

Describe the underwriting considerations applicable to a level funding product.

### Explanation

Items from Group Insurance Chapter 29:

- Age and gender
- Location or area
- Type of Industry
- Financial strength
- Ease of administration
- Level of participation
- Prior persistency

Items from Role of the Actuary in Self-Insurance:

- Eligibility and enrollment information, including the location of the self-insured plan and its members' residences;
- Underlying health benefit plan design, which might consist of the benefit schedule, the SPD or, if available, the plan document;
- Competition, which might include current rates, proposed renewal rates and name of the incumbent;
- Past stop-loss experience, including both premiums and claims;
- Claimants with high claims costs, typically any member exceeding one-half the specific stop-loss deductible; and
- Claimants with diagnoses (trigger diagnoses) and/or prognoses that indicate a high likelihood of a large claim.

### Examiner Report

The list of considerations can come from Chapter 29 of Group Insurance or The Role of the Actuary in Self-Insurance reading. Applicable descriptions must accompany each item in order to get any points.

## Part d (1 point)

Describe ways that Quantum can mitigate the risk of high cost claims if the group selects a:

(i) Fully insured small group HMO product

(ii) Level funding product

(iii) Self-funded product

### Explanation

(i) Reinsurance and renewal rate increase, otherwise carrier retain all risk.

(ii) Reinsurance and renewal rate increase, otherwise carrier retain all risk.

(iii) For ASO contracts, client retain all risks. If stop loss exists, lasering and aggregating specific stop loss deductible can help mitigate the risk.

### Examiner Report

Candidates should describe the risk mitigation method for Quantum, not the client group. Many candidates confused the stop-loss mechanism in level-funding product with risk mitigation methods for high cost claims.

## Part e (3 points)

Company REF's high cost claim experience is:

- Year 3

  - Employee A: \$75,000
  - Employee B: \$100,000
  - Employee C: \$80,000

- Year 4

  - Employee A: \$80,000
  - Employee B: \$30,000
  - Employee D: \$100,000

You are given:

- Quality Improvement Expense (QIE): \$20 PMPM
- General Administrative Expense (excluding QIE): \$100 PMPM
- Pharmacy Rebates: \$5 PMPM
- State Risk Adjustment Transfer Payment: \$15 PMPM
- Broker Commission: 2% of premium
- Premium Tax: 3% of premium
- Trend 0% per year
- Aggregate Stop Loss Corridor: 120%
- Specific Stop Loss Deductible: \$75,000
- Quantum will incur the same level of administrative costs for the small group HMO and the level funding product

Calculate the base premium for Company REF in their Year 5 renewal under:

(i) Fully insured ACA small group HMO product

(ii) Level funding product

State your assumptions. Show your work.

### Explanation

(i) From part (b), base claim costs = \$300.47

Base premium = Incurred claims cost + All Administrative Expenses (Quality Improvement Expense and General) - Pharmacy Rebate + State Risk Adjustment Transfer Payment + Broker Commission + Premium Tax

Base Premium = (300.47+20+100-5+15)/(1-0.02-0.03) = \$453.12

(ii) Given, base claim costs = \$300.47

Determine the paid claims fund/maximum liability PMPM:

Claims costs over the SSL threshold need to be deducted from the base claims cost

Year 3:

25,000 5,000

Year 4:

5,000 25,000

Total claims cost above SSL: 60,000

Total Member Month for 2 years: 90\*24 = 2,160

Total claims cost above SSL PMPM: 60,000/2,160 = \$27.28

Paid claims fund/Maximum liability PMPM = (300.47-27.28)\*1.2 = \$327.23

Base Premium = Paid Claims Fund + All Administrative Expenses (Quality Improvement Expense and General) - Pharmacy Rebate + Broker Commission

Base Premium = (327.23+20+100-5)/(1-0.02) = \$451.25

\*Note that based on the reading, level funding products have 5 cost components; however, costs of stop loss coverages and reserve fund are not given in the question. It is not necessary to assume them in the calculations.

> [!note] Editor's note
> In (ii), $60{,}000 / 2{,}160$ is \$27.78, not \$27.28. The answers use 27.78.

### Examiner Report

Candidates generally performed better on fully insured ACA SG HMO product pricing.

## Part f (1 point)

Recommend a product offering to Quantum. Justify your recommendation.

### Explanation

I recommend Quantum to offer fully insured ACA Small Group HMO product to the group.

The historical experience of the group indicates that they may have a few high costs members. Their overall annual claims are also much higher than the average fully insured small group HMO population. These are not the desired characteristics of the groups that Quantum wants in a level funding product.

The pricing outcomes indicate that the level funding premium is only marginally lower than the fully insured premium. In general, low risk groups get better deal on level funded product due to experience rating and no state premium tax. Quantum would offer level funded products as a retention tool to keep them on company's book of business rather than losing it to competitors. In this case however, the pricing difference would not make level funded products very attractive to the group.

### Examiner Report

The recommendation must be made from Quantum's perspective.
