---
id: "ila201u-ilalfmu-2023s-q7"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Principles-Based Reserving"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Principles-Based+Reserving
  - Concepts/Universal+Life+Insurance
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:fb3981a8ed127f4045ced7c7e6a725f1e876f5b4386ddd71e3cf543c44fbd83f
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 71-73, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 106-109, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2023s-q7.md
---

MSY Life is preparing the VM-20 valuation.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-excel.xlsx), tab *S23 Q7(b),(c)i-iv*.

## Part a (4 points)

You are given MSY Life's risk mitigation strategy for ULSG below:

MSY Life will

- Implement a hedging strategy to reduce long-term economic exposures from sustained low levels of interest rates and/or market volatility.
- Mortality and Policyholder behavior risk will be mitigated via a reinsurance strategy.
- Maintain dedicated ULSG Assets target levels in excess of the actuarially determined statutory reserves under stressed conditions (level or decreasing interest rates). This excess will be set so minor interest rate fluctuations don't require frequent adjustment of the Target Asset Levels. Assets will include general account assets and interest rate derivatives.
- Use interest rate swaps to better protect statutory capitalization in low interest rate environments. This risk mitigation strategy may negatively impact statutory and/or GAAP capitalization when interest rates are rising. It may also result in higher net income volatility due to the insensitivity of GAAP liabilities to changes in interest rates.

Evaluate whether the above satisfies the VM-20 requirements for a clearly defined hedging strategy.

### Explanation

MSY Life risk mitigation strategy satisfies the VM-20 requirements for a clearly defined hedging strategy (CDHS) in the following ways:

- The hedge objectives: To reduce interest rate and market volatility exposures
- Financial instruments used: Interest rate swaps
- The risks not being hedged: Mortality and policyholder risk mitigation through reinsurance is not in scope of CDHS
- The conditions under which hedging will not take place: minor interest rate fluctuations will not impact hedging targets, with excess assets held instead
- The circumstances under which hedging strategy will not be effective in hedging the risks: adverse impacts of the strategy on capitalization when interest rates rise

Other VM-20 requirements are not satisfied:

- The specific risks being hedged. Additional details on type of market and interest rate hedging should be mentioned
- Frequency of measuring hedge effectiveness
- The hedge trading rules including the permitted tolerances from hedging objectives
- The metrics for measuring hedge effectiveness
- The criteria used to measure hedge effectiveness
- The person(s) responsible for implementing the hedging strategy

### Examiner Report

This question tested the candidate's knowledge of VM-20 requirements for a clearly defined hedging strategy as well as the calculation and drivers of the VM-20 reserves.

Candidates received full credit by correctly identify which requirements satisfied by MSY Life's hedging strategy and partial credit if they only list the requirement and incorrectly identify if the requirement is met by the specified strategy.

## Part b (3 points)

MSY Life has a UL policy beyond the secondary guarantee period. You are given the following information:

- Issue Age: 35
- Face amount: 1,000,000
- Current fund value at the end of year 5: 5,000
- Guaranteed maturity premium (GMP): 7,500
- Guaranteed maturity fund (GMF) at the end of year 5: 34,350
- No surrender charges

| $x$ | $A_{x}$ | $\ddot{a}_{x}$ |
|---|---|---|
| 35 | 0.09653 | 18.9728 |
| 36 | 0.10101 | 18.8788 |
| 37 | 0.10569 | 18.7805 |
| 38 | 0.11059 | 18.6777 |
| 39 | 0.11571 | 18.5701 |
| 40 | 0.12106 | 18.4578 |

Calculate the Net Premium Reserve under VM-20 (ignoring expense allowance) at the end of year 5. Show all work.

### Explanation

Step 1: Determine a net level gross premium at issue = PV of future benefits at issue / PV of annuity at issue

$$= (1{,}000{,}000 \times A_{35}) \div \ddot{a}_{35} = 5{,}088$$

Step 2: Expense allowance is zero given the time is 5 years from inception

Step 3: Calculate the r-ratio of the current fund value to the Guaranteed maturity fund at the valuation date s calculated. The r-ratio cannot exceed 1

r-ratio = min(5000/34350, 1) = 0.15

Step 4: The net premium reserve at the end of fifth year = r-ratio x (PV of future benefits at age 40 – PV of net level gross premium at age 40)

$$= 0.15 \times (1{,}000{,}000 \times A_{40} - 5088 \times \ddot{a}_{40}) = 3{,}952$$

Step 5: A floor of the surrender value and cost of insurance is applied to the net premium reserve. The surrender value is the current fund value given there is no surrender charge. The cost of insurance is not mentioned in the question and therefore candidates were not penalized for not flooring at Cx.

Net premium reserve applying floor = max (3,952 , 5000) = 5000

### Examiner Report

Candidates generally did well for the first four steps. Most candidates did not floor the NPR using the CSV. The cost of insurance is not provided in the question, so candidates are given full credit even if the COI is not mentioned.

## Part c (3 points)

Describe the effect on GMF and Net Premium Reserve in the following situations:

(i) The fund value at the end of year 5 is 50,000

(ii) The policyholder has a surrender charge of 1,000 at the end of year 5

(iii) The 10-year Treasury rate goes up by 50 basis points at the end of year 5

(iv) The current credited interest rate is 1% higher than the guaranteed interest rate and fund value at the end of year 5 remains at 5,000

### Explanation

(i) The GMF remains unchanged as it is projected using policy guaranteed rates set at inception.

The NPR increases because (1) the increase in r-ratio (capped at 1) and increases in the CSV floor.

(ii) The GMF remains unchanged as it is not impacted by the surrender charge.

NPR decreases because the cash surrender value will be fund x(1- surrender charge%) or fund -\$1,000, leading to the lower floor. The new floor would be \$4,000 instead of \$5,000 which is still higher than the pre-NPR reserve (\$3,952)

(iii) Both GMF and NPR are unaffected given that the former is based on policy guaranteed rates set at issue whilst the NPR is calculated based on valuation interest rates prescribed at issue per prescribed formula by CRVM.

(iv) GMF is unaffected as it is projected using policy guaranteed rates set at inception

The NPR remains unchanged because (1) the r-ratio is unchanged as the fund value remains the same and (2) cash flows are based on guaranteed credited rates

### Examiner Report

Candidates generally did not do well on this part of the question, especially on the GMF. Candidates need to provide the rationale for their conclusion of impacts on GMF and NPR to receive full credit. Partial credit was received if the correct rationale was provided but not the conclusion.
