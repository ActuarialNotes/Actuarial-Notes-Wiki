---
id: "ila201i-ilalfmc-2021f-q10"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "Regulatory Capital"
learning_objective: "Capital Management"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Regulatory+Capital
  - Concepts/Mortality+Risk
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:bcc6b268c8ec444cf4511f36c63de378022c394aa1899752848bdcda13d9299c
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 59–60, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 107–111, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs F21 Q10(b)(ii)(e) Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2021f-q10.md
---

LHW Insurance is a Canadian-based company subject to the LICAT framework. The Company writes Universal Life (UL) business. You are an actuarial student being asked to help prepare the LICAT return.

## Part a (1 point)

Describe the margins which are to be included in the Surplus Allowance.

### Explanation

The specific PfADs included in the Surplus Allowance used to calculate the LICAT ratios are:

- PfADs relating to scenario assumptions for risk-free interest rates associated with insurance contracts other than segregated fund contracts, calculated net of all reinsurance; and
- PfADs for the following non-economic assumptions associated with insurance contracts other than segregated fund contracts, calculated net of registered reinsurance only: insured life mortality, annuitant mortality, morbidity, withdrawal and partial withdrawal, anti-selective lapse, expense and policy owner options.

### Examiner Report

This question tested the candidates' knowledge of the Life Insurance Capital Adequacy Test (LICAT), including the calculation of required capital for two of the components.

Candidates were generally able to identify the appropriate PfADs to be included but did not identify that PfADs related to non-economic assumptions are to be calculated net of registered reinsurance and that PfADs related to risk-free interest rates are to be calculated net of all reinsurance.

## Part b (3 points)

You have split the UL block into two portfolios and calculated the following required capital components for mortality risk:

| | Designation | Level | Trend | Volatility | Catastrophe |
|---|---|---|---|---|---|
| Portfolio A | Life-supported | 100 | 50 | 20 | 5 |
| Portfolio B | Death-supported | 75 | 25 | 10 | 5 |
| Total UL | | 175 | 75 | 30 | 10 |

(i) Explain the steps for designating portfolios as either life-supported or death-supported.

(ii) Calculate the required mortality risk capital for the total UL block using the information in the table above.

### Explanation

(i) The present value of cash flows for each portfolio is calculated using a -15% mortality level shock applied to the best estimate assumption for the mortality rate and a +75% mortality trend shock applied to the best estimate assumption for mortality improvement, discounted using either CALM valuation rates, or the discount rates specified in the LICAT Guideline. The result of this calculation is compared to the present value of best estimate cash flows using the same discount rates. If the present value of the shocked cash flows is greater than the present value of the best estimate cash flows, the portfolio is designated as death supported business; otherwise, the portfolio is designated as life supported.

(ii) Undiversified Mortality Risk Required Capital =

$$\text{Level}+\text{Trend}+\sqrt{\text{Volatility}^2+\text{Catastrophe}^2}=175+75+\sqrt{30^2+10^2}=281.62$$

There is a within-risk diversification credit between life supported and death supported level and trend mortality risk.

Diversified Level and Trend Required Capital =

$$\sqrt{\text{Life}^2+\text{Death}^2-1.5\times\text{Life}\times\text{Death}}=\sqrt{150^2+100^2-1.5\times150\times100}=100$$

where Life and Death are the Required Capital Life Supported Level and Trend and the Required Capital Death Supported Level and Trend.

Diversification Credit =

+ Undiversified Level and Trend Required Capital

– Diversified Level and Trend Required Capital

= 250 – 100

= 150

Diversified Mortality Risk Required Capital =

+ Undiversified Mortality Risk Required Capital

– Diversification Credit

= 281.72 – 150

= 131.62

> [!note] Editor's note
> The 281.72 should be 281.62. The 131.62 is right.

### Examiner Report

For part (i), candidates were generally able to correctly explain the steps. Some candidates mixed up life-supported and death-supported.

For part (ii), candidates generally did not calculate the diversification credit properly, applying it to the total mortality risk capital for each block instead of just the level and trend components.

## Part c (1 point)

Assume that the death benefit for a UL policy is equal to a level amount of 100 plus an accumulated account value of 50.

Explain how the net cash flows for the LICAT interest rate risk calculation would be projected.

### Explanation

For the interest rate risk net cash flows projection, two approaches are possible:

- Net cash flow includes a liability cash flow on death of 150 and an offsetting asset cash flow of -50 for the release of the investment account value.
- Net cash flow includes a liability cash flow on death of 100, with no release of investment account value in the asset cash flows.

### Examiner Report

Candidates generally did not do well on this part of the question. Most candidates discussed the LICAT interest rate shocks and not how the net cash flows are determined. To receive full credit, candidates were required to explain one of the two approaches below.

## Part d (2 points)

Describe the characteristics of the index-linked products which are subject to the correlation factor calculation.

### Explanation

The correlation factor calculation may be used for index-linked products having the following characteristics:

1. Both assets and liabilities for these contracts are held in the general fund of the life insurer;

2. The policyholder is promised a particular return in the contract, based on an index, possibly subject to a floor. The following are examples of such returns:

(a) The same return as a specified public index. This includes, but is not limited to a public stock index, a bond index, or an index maintained by a financial institution.

(b) The same return as is earned by one of the insurer's segregated funds or mutual funds.

(c) The same return as is earned by another company's mutual funds; and

3. The insurer may invest in assets that are not the same as those that constitute the indices.

### Examiner Report

In general, candidates described the second and third characteristics below, but few candidates included the first characteristic.

## Part e (3 points)

You have the following information for an index-linked UL policy:

| | Q3 2020 | Q4 2020 | Q1 2021 | Q2 2021 | Q3 2021 |
|---|---|---|---|---|---|
| Asset Value (millions) | 10 | 10.2 | 9.8 | 9.9 | 9.7 |
| Historical Correlation between returns credited to policyholder funds and returns on asset for past 52 weeks | 0.7 | 0.72 | 0.69 | 0.57 | 0.82 |
| standard deviation of return on assets for past 52 weeks | 3.2 | 3.4 | 3.6 | 3.9 | 3.1 |
| standard deviation of return on policyholder funds for past 52 weeks | 3.8 | 3.4 | 3.1 | 3.7 | 3.9 |

Calculate the required capital for market risk for this product for Q3 2021.

### Explanation

Firstly, the factor F is determined as follows, for each of prior 4 quarters:

$$F=20\times\left(C-B+B\times\sqrt{2-2A}\right)$$

Where:

- A is the historical correlation between the returns credited to the policyholder funds and the returns on the subgroup's assets;
- B is the minimum of [standard deviation of asset returns, standard deviation of returns credited to policyholder funds]; and
- C is the maximum of [standard deviation of asset returns, standard deviation of returns credited to policyholder funds].

Q4 2020: A = 0.72, B = 3.4, C = 3.4, F = 50.89

Q1 2021: A = 0.69, B = 3.1, C = 3.6, F = 58.82

Q2 2021: A = 0.57, B = 3.7, C = 3.9, F = 72.62

Q3 2021: A = 0.82, B = 3.1, C = 3.9, F = 53.20

Index-linked required capital

= Max F in the prior 4 quarters \* Account Value at Quarter-End

= 72.62 \* 9.7 = 704.46

> [!note] Editor's note
> $F$ is a percentage and the account value is in millions, so the required capital is $72.62\% \times 9.7 = 7.04$ million, not 704.46.

### Examiner Report

Candidates generally did not do well on this part of the question. Common errors include omitting the "20" in the factor formula below; and identifying F as the required capital.
