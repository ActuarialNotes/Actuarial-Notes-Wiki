---
id: "inv101-qfipm-2020f-q2"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Mortgage-Backed Security"
learning_objective: "Asset Classes"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Mortgage-Backed+Security
  - Concepts/Mortgage+Loan
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8284add0c9f77f50b7f1b519c853b8167fcff6515c33aaab2cb0ebdda707ca30
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 1, pp. 8-10, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 1, pp. 8-12, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2020f-q2.md
---

You are an actuary working for the CFO of XYZ Insurance Company. XYZ has substantial liability payments in 6 years and is interested in commercial real estate investments.

The CFO told you that within the commercial mortgage industry an important division occurs between two types of mortgage loans from the point of view of the loan's purpose.

(part b is no longer covered by the syllabus)

## Part a

Compare and contrast the default and interest rate risks of these two main types of mortgage loans.

### Explanation

Permanent loans and construction loans are the two main types of commercial mortgages.

- Permanent loans have higher interest rate risk than construction loans.
- Construction loans have higher default risk than permanent loans.
- Construction loans are short-term loans, while permanent loans are long-term loans.

### Examiner Report

The candidates performed as expected on this section. A few candidates identified permanent and construction loans and correctly listed out the differences in terms of duration, default risk, and interest rate risk. Some candidates received the partial credits, as they were able to describe the loan types and compared the differences without correctly identifying the loan types.

## Part c

XYZ is considering allocating a significant portion of its portfolio into one of the following two CMBS: CMBS-I and CMBS-II.

| | CMBS-I | CMBS-II |
|---|---|---|
| Tranche A (investment grade) | \$200M par value 5% coupon rate | \$220M par value 5% coupon rate |
| Tranche B (below-investment grade) | \$50M par value 8% coupon rate | \$80M par value 8% coupon rate |
| Tranche X (interest only) | \$250M notional par 1.4% coupon rate first 4 years, 1.0% coupon rate thereafter | \$300M notional par 1.5% coupon rate first 7 years, 1.1% thereafter |
| Frequency of coupon payments | Annual, payable in arrears | Annual, payable in arrears |

| Mortgages backing the CMBS | A pool of 5 mortgages, with 2 maturing in 4 years, and 3 maturing in 6 years: - Each with \$50M loan balance and the same coupon rate - Mortgages are Interest- Only with all principal payable on maturity | A pool of 3 mortgages, with 1 maturing in 7 years, and 2 maturing in 10 years: - Each with \$100M loan balance and the same coupon rate - Mortgages are Interest- Only, with all principal payable on maturity |
| Total market value of the underlying properties | \$400M | \$450M |

XYZ decided to purchase a 50% share in Tranche A of CMBS-I for \$100M. There was no default in the first 4 years.

Calculate the subordination of Tranche A at the beginning of Year 5.

### Explanation

At the beginning of Year 5:

- Mortgage pool par value = \$250M – 2 \* \$50M = \$150M
- Tranche A par value = \$200M – 2 \* \$50M = \$100M
- Subordination = (\$150M – \$100M) / \$150M = 0.33 or

Subordination = \$150M – \$100M = \$50M

### Examiner Report

The candidates performed as expected on this section. A few candidates correctly calculated the par value of both mortgage pool and tranche A and then derived the subordination in either percentage or dollar value term. Some candidates received partial credit by describing or showing the formula for subordination.

## Part d

At the beginning of Year 6 the 3 remaining mortgages have not defaulted, the market value of XYZ's remaining holding in CMBS-I is \$48M. You believe there are two possible scenarios regarding the underlying mortgages of CMBS-I:

- Scenario 1 (60% probability): Two mortgages default during the year, with the CMBS servicer being able to recover a total amount of \$45M in respect of these two mortgages at the end of Year 6. The remaining mortgage is paid off as expected at the end of Year 6.
- Scenario 2 (40% probability): All mortgages are paid off on schedule.

The CFO is considering two action plans at the beginning of Year 6:

- Plan A: Hold CMBS-I to maturity. Assume all principal and interest payments collected on the mortgages are fully distributed to CMBS holders, i.e. there are no fees, servicing costs or other expenses.
- Plan B: Sell all CMBS-I at market value and reinvest the proceeds in a 1 Year Treasury Bill with 2.5% annual return. Assume there are no additional expenses and no default or tax impact.

Recommend which action plan to take based on the expected Holding Period Return in Year 6.

### Explanation

Plan A

Scenario 1:

Interest rate on underlying mortgages = (5% \* \$200M + 8% \* \$50M + 1.4% \* \$250M) / \$250M = 7%

or

(5% \* \$100M + 8% \* \$50M + 1% \* \$150M) / \$150M = 7%

Cash flow received by servicer = Principal + Interest on non-defaulted loan + Recovered amount on defaulted loans

= \$50M \* 1.07 + \$45M = \$98.5M

Cash flow received is first used to pay interest, then to Tranche A and finally to Tranche B.

- Cash flow received by Tranche A = \$98.5M – 8% \* \$50M – 1% \* \$150M = \$93M
- Cash flow received by XYZ = 50% \* \$93M = \$46.5M

Scenario 2:

Coupon payment = \$50M \* 5% = \$2.5M

Principal payment = \$50M

Total cash flow = \$2.5M + \$50M = \$52.5M

Expected cash flow = \$46.5M \* 60% + \$52.5M \* 40% = \$48.9M

Calculate XYZ's expected Holding Period Return in Year 6 under Plan A.

$r_{\mathrm{EOY}}$ = ($\mathrm{CF}_{\mathrm{EOY}}$ + $V_{\mathrm{EOY}}$ – $V_{\mathrm{BOY}}$) / $V_{\mathrm{BOY}}$

EOY stands of End of Year, and BOY stands for Beginning of Year.

= (\$48.9M + 0 – \$48M) / \$48M

= 1.88%

Plan B

The expected Holding Period Return is 2.5%.

Recommendation:

Plan B is recommended as it has a higher Holding Period Return in Year 6.

### Examiner Report

Candidates performed below average on this section. Many candidates only received small partial credits by identifying the holding period return for plan B and recommending the plan with the higher return based on their calculation. Most of them didn't calculate the holding period return of plan A and compared the dollar returns for their recommendation. A few candidates were able to describe how the cash flows through the tranche structure under scenario 1 and recognized that XYZ receives 50% of cash flow received by tranche A. But they failed to calculate the correct interest rate on underlying mortgages, nor the final cash received by the tranche A.
