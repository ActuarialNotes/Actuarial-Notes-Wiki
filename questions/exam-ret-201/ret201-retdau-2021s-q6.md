---
id: "ret201-retdau-2021s-q6"
exam: "Exam RET-201"
originally_exam: "Exam RETDAU"
topic: "Actuarial Assumptions"
learning_objective: "Actuarial Assumptions"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Actuarial+Assumptions
  - Concepts/Pension+Accounting
  - Concepts/Pension+Fund+Investment
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:99b2adc198d1d488a136e8dfa59fd38c802f6dd4a4cc6ffd3b5a48416bcca332
  sources:
    - "Exam RET 201 curated past exam questions, pp. 39-40, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 65-69, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
    - "Exam RET 201 curated past exam workbook, tab DAU-Spring21-Q6Ans, sha256:411dc08ecbc2d59120e6f492a54092f7eb1a8436029234458c8395a128c731a0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retdau-2021s-q6.md
---

Company ABC sponsors a defined benefit pension plan. The assets of the pension plan are invested according to the following investment strategy:

| Asset Class | Portfolio Allocation | Arithmetic Return | Geometric Return | Standard Deviation |
|---|---|---|---|---|
| Bond | 40% | 3.2% | 3.0% | 5.5% |
| Equity | 60% | 7.7% | 6.6% | 18.0% |

The correlation between bonds and equities is 25%.

*Part (g) is no longer on this exam and left out.*

## Part e (2 points)

Calculate the following for the pension plan portfolio:

(i) Arithmetic return

(ii) Geometric return

Show all work.

### Explanation

From the SOA's solutions workbook, tab *DAU-Spring21-Q6Ans*:

(i) Arithmetic Return

= r(b) * w(b) + r(e) * w(e)

= 3.2% * 0.4 + 7.7% * 0.6

= 5.9%

Formula =: 5.900%

(i) Geometric Return

Standard deviation = [ sd(b)^2 * w(b)^2 + sd(e)^2 * w(e)^2 + 2*w(b)*w(e)*sd(b)*sd(e)*correlation(b,e)]^.5

= [.055^2 * .40^2 + .18^2 * .6^2 + 2*.4*.6*.055*.18*.25]^.5

= 11.55%

Formula =: 11.55%

Expected Return = e ^ (ln(1+AR) – ln(1+(sd^2)/((1+AR)^2))/2)-1

= e ^ (ln(1.059)-ln(1+(.1155^2)/(1.059^2))/2-1

= 5.27%

Formula =: 5.27%

Full credit also provided if candidate calculated the expected geometric return using the approximation method.

= (AR – (sd^2)/2)

= (.059 – (.1155^2)/2)

= 5.23%

Formula =: 5.23%

### Examiner Report

Commentary listed underneath question component.

Successful candidates identified formulas and showed all calculations.

Many candidates struggled with the geometric return in part (ii). Candidates who successfully used the approximation method to calculate the expected geometric return were given full credit. Partial credit was given if candidates only identified the appropriate formulae and attempted the calculation of either the standard deviation (variance) or expected geometric return.

## Part f (4 points)

Company ABC used the following assumptions to determine financial disclosure information under U.S. Accounting Standard ASC 715.

| Expected Return on Plan Assets | 6.00% |
|---|---|
| Discount Rate | 6.00% |
| Salary Scale | 1.00% |
| Inflation | 2.00% |
| Retirement Age | 60 |
| Termination Assumption | none |
| Mortality Table | 90% of the Pri-2012 Private Retirement Plans Mortality Table |
| Mortality Improvement Scale | none |

The pension plan provides an unreduced benefit at age 60.

Critique each of the assumptions used to calculate the financial disclosure information.

### Explanation

Expected Return on Plan Assets

- The Expected Return on Plan Assets determined in part A is 5.28%, therefore a 6.00% assumption appears too high based on the information available.
- Should reflect the average rate of earnings expected on the funds invested or to be invested to provide for benefits.

Discount Rate

- Based on the rate at which the benefit obligation could be effectively settled (rate of return on high-quality fixed-income investment with similar durations to those of the benefit obligation). i.e. based on marked-to-market bond rates
- Setting the discount rate equal to the Expected Return on Assets is not compliant with ASC 715 accounting standards. In this case, we know the Expected Return on Plan Assets value includes expectations related to equities

Salary Scale

- When compared to the expected long-term inflation assumption of 2.0%, the salary assumption appears insufficient to provide for future increases in salary.
- Salary assumption is typically set using a building block approach (inflation + productivity growth + merit). In this case, the assumption does not even provide for inflation.

Inflation

- An appropriate inflation assumption may include consumer price indices, the implicit price deflator, forecasts of inflation, yields on government securities or various maturities and yields on nominal and inflation-indexed debt.

Retirement Age

- A single retirement age may be appropriate in different circumstances, especially if the plan has a small membership with limited credibility, but it would generally not be appropriate for larger plans.
- Given the plan is unreduced at age 60, assuming members retire once their benefit is unreduced is reasonable. This is taking the plan design into consideration when setting the assumption.
- Other factors the actuary may consider are: employer-specific or job-related factors (occupation, employment policies, etc.), design of social insurance programs, and availability of other employer-sponsored postretirement programs.

Termination Assumption

- The actuary should consider employer-specific or job-related factors such as occupation, employment policies, etc and plan provisions when setting the termination assumption.
- In the case of a small active membership, not having a termination scale may be reasonable, but it would generally not be appropriate for larger plans.

Mortality Table

- It is only reasonable to adjust mortality base rates when credible plan experience is available.
- Depending on the size of the plan, the 90% adjustment of standard mortality base rates may or may not be reasonable.

Mortality Improvement Scale

- Actuaries should reflect mortality improvement scales.
- Actuaries should use a recent MP scale (example MP-2020)

### Examiner Report

To receive full credit, candidates needed to address each of the 8 listed assumptions.

Successful candidates provided explanations in critiquing the appropriateness of each assumption. A number of candidates failed to recognize significance of the unreduced benefit at age 60 and how that should impact retirement age assumption.

The model solution below is a sample of an answer that would receive full credit and is not intended to be an exhaustive list of possible explanations.

## Part h (2 points)

Company ABC has decided to adopt a new investment strategy and will phase it in over three years.

Explain three approaches to determine the expected return on plan assets.

### Explanation

Development of a blended expected return assumption

- Consisting of a single rate that reflects both the current and future expected asset allocations.
- This method would determine the blended rate based on the effective date of the new investment strategy.
- The weighting of the two end points depends on how quickly the asset allocation is expected to change and the timing of projected plan cash flows.

Use a select-and-ultimate expected return assumption

- Anticipates different levels of investment returns for different future time periods.
- One expected return on assets for the current investment strategy and a new expected return on assets once the new investment strategy becomes effective (in this case, 2 different rates would be used).

Base the expected return assumption on new investment strategy

- Only the anticipated future asset allocation would be used for the expected return on assets; no weight would be given to the current allocation.

### Examiner Report

To receive full credit, candidates needed to reflect the implementation of the new investment strategy, which will phase in over three years, in explaining three approaches to determine the assumption. Many candidates provided generic investment strategy answers which ignored Company ABC's three year investment strategy. Candidates were granted partial marks for describing the assumption setting methodology based on current or future investment strategy.
