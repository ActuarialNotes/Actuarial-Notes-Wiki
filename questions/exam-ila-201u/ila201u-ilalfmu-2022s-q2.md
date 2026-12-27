---
id: "ila201u-ilalfmu-2022s-q2"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Principles-Based Reserving"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Principles-Based+Reserving
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:17145456e3c11a3645c5bb3b442bbfe58b9b8eb0e05d3c7a919ee72302631be6
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 101-102, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 148-151, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
    - "NAIC, Valuation Manual, 2022 Edition, VM-20 Section 6 (pp. 20-21 to 20-26) and VM-21 Sections 6 and 12 (pp. 21-30 to 21-39, 21-76 and 21-77), sha256:803e9c23ae8a26abf8bdfda8452cb7bedbd223bc6ad90454d6cff7bea19e0023 — https://content.naic.org/sites/default/files/pbr_data_valuation_manual_2022_edition.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2022s-q2.md
---

ALF Life is transitioning its term and ULSG blocks of business to calculate reserves using VM-20. ALF does not have a clearly defined hedging strategy on these products.

## Part a (2 points)

Regarding starting assets and the use of a discount rate, describe 2 approaches that can be used to calculate deterministic reserve.

### Explanation

Two approaches- PV of cashflows and direct iteration

PV of cashflows:

DR is APV of benefits, expenses - APV of premiums, less PIMR (pre-tax interest maintenance reserve). Cashflows should also include policy loan, separate accounts, reinsurance, etc. using the path of discount rates for the corresponding model segment.

Direct iteration:

Assigns an amount of starting assets which, when projected along with all premiums and investment income, results in the liquidation of all projected future benefits and expenses by the end of the projection horizon.

### Examiner Report

This question tested the candidates' knowledge of principle-based reserves and the rationale behind the regulations and other professional guidance.

To receive full credit, candidates had to include an accurate description of the scope of cash flows used in each approach, a description of the discount rate used for the PV of cash flows approach, and an indication that all projected benefits and expenses must be liquidated by the end of the projection horizon in the direct iteration method.

Most candidates received at least partial credit by correctly naming each approach. The model solution reflects the approach names used in LFM-143-20, but names from other source material were treated as equivalent such as "Gross Premium Valuation method" and "Prospective method" in lieu of "PV of cashflows," and "Retrospective method" in lieu of "Direct iteration." Describing the discount rate for the PV of cash flows approach as the net asset earned rate (or NAER for short) was seen as equivalent to the description in the model solution.

Common errors for the PV of cash flows approach included describing the cash flows as either liability only or including inflows from investment income only (i.e., not including premium cash flows). Many candidates also mistakenly described the discount rate as prescribed. Most candidates failed to mention that all policy obligations must be liquidated by the end of the projection period for the direct iteration method, which is a fundamental component of the calculation.

## Part b (2 points)

Describe the purpose of the following exclusion tests:

(i) Deterministic Exclusion Test (DET)

(ii) Stochastic Exclusion Test (SET)

### Explanation

(i) The deterministic exclusion test (DET) is designed to identify those groups of policies that have anticipated premium revenue that is adequate to fund the future obligations of the policy group and likely to produce a deterministic reserve that, if calculated, would not provide the basis for the minimum reserve (i.e. would not exceed the net premium reserve).

(ii) The stochastic exclusion test (SET) is intended to identify those groups of policies that are insensitive to interest rate and asset return volatility risk and are likely to produce a stochastic reserve that, if calculated, would not provide the basis for the minimum reserve (i.e. would not be the greatest of the three reserve components).

### Examiner Report

Most candidates received partial credit by explaining that passing each test allows the insurer to avoid calculating the corresponding reserve. Few candidates explained the purpose of the tests, which is to identify cases where the deterministic/stochastic reserves are highly unlikely to exceed the net premium reserve.

Full credit responses also described the property that each test identifies – the sufficiency of premium revenue to fund liabilities in the case of the DET, and the lack of interest rate and asset return volatility sensitivity in the case of the SET. Another acceptable description of the DET is that it is used to demonstrate that the sum of valuation net premiums for all future years is less than the sum of the corresponding guaranteed gross premiums.

## Part c (2 points)

Critique the following statements:

A. Term products are eligible for DET while ULSG is not. While premiums are low during the level period, there will always be more than enough premium post level period to fund the policy so that there's no need to calculate a deterministic reserve.

B. ALF's term and ULSG products are eligible for SET.

### Explanation

A. Without the consideration of PLT shock lapses and adverse selection, term policies will be able to fund future obligations because the PLT (Post Level Term) premium is much higher than the level term premium. However, a lot of policyholders surrender their policies at renewal due to sharp increase in PLT premium rates, leaving a lot of term products underfunded in later years. In other words, the anticipated premium revenue is inadequate to fund the future obligations. Therefore, it is not eligible for the DET. It is also true that ULSG is ineligible for the DET.

B. True – both products are eligible for SET because there is no Clearly Defined Hedging Strategy.

### Examiner Report

No partial credit was received for suggesting that Term or ULSG policies are sometimes eligible for the DET.

Candidates generally did well critiquing statement B. Candidates who confirmed that each product was eligible for the SET but failed to mention that this is due to the lack of a clearly defined hedging strategy received partial credit.

Most candidates correctly identified that both Term and ULSG products are eligible for DET. The key issue with the statement regarding the post level period is the impact of shock lapse in the post level period. Some candidates attempted to refute the statement by discussing prescribed assumptions and limits from actuarial guideline XXX and/or the net premium reserve rules for VM-20, neither of which are relevant to the accuracy of the statement or the calculation of the deterministic reserve.

> [!note] Editor's note
> The examiner report says both products are eligible for the deterministic exclusion test. Under VM-20, section 6.B, term insurance can't use the test, and a material block of ULSG policies is taken not to pass it, as the answer above says.

## Part d (2 points)

You are given one of the projected scenarios from ALF's cash flow model.

| Projection period | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Statement value of assets | 2,000 | 400 | -200 | -650 | 1,000 |
| One – Year Treasury Rate | N/A | 1.00% | 1.20% | 1.50% | 2.00% |

Calculate the scenario reserve. Show all work.

### Explanation

| Period | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 1. Statement value of assets | 2,000 | 400 | -200 | -650 | 1,000 |
| 2. One - Year Treasury Rate | | 1.00% | 1.20% | 1.50% | 2.00% |
| 3. Negative of the Statement of value of assets | -2,000 | -400 | 200 | 650 | -1,000 |
| 4. 105% of 1 year treasury | | 1.05% | 1.26% | 1.58% | 2.10% |
| 5. Accumulative Discount Factor | 1 | 0.9896 | 0.977 | 0.962 | 0.942 |
| 6. Discounted negative accumulated deficiencies | -2,000 | -395.84 | 195.46 | 625 | -942 |
| 7. Greatest present value of accumulated deficiency (GPVAD) | 625 | | | | |
| Starting Reserve (Time 0 Asset + GPVAD) | 2,625.39 | | | | |

### Examiner Report

To receive full credit, the candidate must calculate the greatest present value of accumulated deficiency (GPVAD) and demonstrate understanding that the reserve is the sum of time 0 asset and the GPVAD. Most candidates successfully calculated the scenario reserve. Some candidates ignored multiplying the treasury rate by the 1.05 factor. Some candidates failed to include the statement value of assets at time 0.
