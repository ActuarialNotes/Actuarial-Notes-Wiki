---
id: "ret201-retfrc-2023f-q4"
exam: "Exam RET-201"
originally_exam: "Exam RETFRC"
topic: "Asset Valuation Method"
learning_objective: "Methods"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Asset+Valuation+Method
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e6b72da79bb0cb5d62d77166ea024d4c1ff85db68077633baba9b67375ca58e1
  sources:
    - "Exam RET 201 curated past exam questions, pp. 21-22, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 41-43, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retfrc-2023f-q4.md
---

In order to mitigate the impact of market volatility on their contribution requirements, Company ABC is considering the following asset smoothing techniques:

**Method 1:**

- Linear recognition of all realized gains (losses) net of investment expenses over a period of 2 years.
- The smoothed value of assets is constrained by a corridor such that it is no less than 95% of the market value of assets, and no greater than 105%.

**Method 2:**

- Average of the market value of assets at the valuation date and the adjusted market values of assets at the end of the four preceding years projected to the valuation date.
- The adjusted market values are determined using the market values at December 31 of each of the four preceding years projected to the valuation date with the net cash flow (contributions less benefit payments less non-investment expenses) and assumed investment return equal to the going concern discount rate applicable for each year.
- The net cash flow is assumed to occur mid-year.

You are given the following asset reconciliation:

| (000's) | 2018 | 2019 | 2020 | 2021 | 2022 |
|---|---|---|---|---|---|
| Beginning market value of assets | 85,000 | 87,153 | 102,193 | 106,990 | 118,869 |
| Additions: | | | | | |
| Contributions | 5,896 | 5,931 | 2,968 | 3,054 | 3,150 |
| Realized gain/(loss) | 576 | 3,690 | 3,394 | 7,969 | 17,243 |
| Deductions: | | | | | |
| Benefit payments | 4,754 | 4,962 | 7,941 | 5,186 | 5,250 |
| Administrative expenses | 1,218 | 1,285 | 1,421 | 1,559 | 1,671 |
| Investment expenses | 758 | 762 | 846 | 894 | 1,018 |
| Unrealized gain/(loss) | 2,411 | 12,428 | 8,643 | 8,495 | (946) |
| Ending market value of assets | 87,153 | 102,193 | 106,990 | 118,869 | 130,377 |
| Beginning of year going concern discount rate | 5.75% | 5.75% | 5.25% | 5.25% | 5.25% |

## Part a (4 points)

Calculate the smoothed value of assets as at January 1, 2023 using the two asset smoothing methods under consideration.

### Explanation

| | |
|---|---|
| Net Investment gain/(loss) 2022: | 16,225 = 17,243-1,018 |
| Smoothed value of assets (pre-corridor): | 122,264.5 = 30,377-1/2\*16,225 |
| Corridor: | |
| Low – 95% | 123,858.2 = 130,377\*0.95 |
| High – 105% | 136,895.9 = 130,377\*1.05 |
| Smoothed value of assets (post-corridor): | 123,858.15 =MIN(MAX(122,264.5,123,858.15),136,895.85) |

Method 2: This solution uses simple interest, but compound interest could be used.

| | 2019 | 2020 | 2021 | 2022 | 2023 |
|---|---|---|---|---|---|
| 1/1/2019 | 87,153 | | | | |
| CF | (316) | | | | |
| Interest Rate | 5.75% | | | | |
| Interest | 5,002 | | | | |
| 12/31/2019 | 91,839 | | | | |
| 1/1/2020 | 91,839 | 102,193 | | | |
| CF | (6,394) | (6,394) | | | |
| Interest Rate | 5.25% | 5.25% | | | |
| Interest | 4,654 | 5,197 | | | |
| 12/31/2020 | 90,099 | 100,996 | | | |
| 1/1/2021 | 90,099 | 100,996 | 106,990 | | |
| CF | (3,691) | (3,691) | (3,691) | | |
| Interest Rate | 5.25% | 5.25% | 5.25% | | |
| Interest | 4,633 | 5,205 | 5,520 | | |
| 12/31/2021 | 91,041 | 102,511 | 108,819 | | |
| 1/1/2022 | 91,041 | 102,511 | 108,819 | 118,869 | |
| CF | (3,771) | (3,771) | (3,771) | (3,771) | |
| Interest Rate | 5.25% | 5.25% | 5.25% | 5.25% | |
| Interest | 4,681 | 5,283 | 5,614 | 6,142 | |
| 12/31/2022 | 91,951 | 104,023 | 110,662 | 121,240 | |
| 1/1/2023 | 91,951 | 104,023 | 110,662 | 121,240 | 130,377 |

Smoothed value of assets = AVERAGE(91,951, 104,023, 110,662, 121,240, 130,377) = 111,650

### Examiner Report

Commentary listed underneath question component.

Most candidates were familiar with Method 1 and performed well. Candidates struggled with Method 2 and many candidates did not attempt this part of the question.

## Part b (3 points)

Compare and contrast the two asset smoothing methods taking into consideration the Canadian Institute of Actuaries' guidance on asset valuation methods.

### Explanation

| | Method 1 | Method 2 |
|---|---|---|
| Achieves Objectives | Method is expected to smooth the fluctuations in assets from year to year. However the smoothed asset value will be very close to the market value and the method may not adequately mitigate the impact of market volatility on the Company's contribution requirements to the plan because: 1) the period over which realized gains/losses are recognized is short, 2) the corridor is small/tight and 3) unrealized gains/losses are not being smoothed | Method is expected to smooth the fluctuations in assets from year to year. |
| Tracks to market value | Includes current market value as a component and ensures that the asset value is expected to track to market value over time. | Includes current market value as a component and ensures that the asset value is expected to track to market value over time. |
| Does not unduly deviate from market value | Isn't expected to deviate significantly from market value. Restricts the potential for undue deviation through the use of a "corridor". | Isn't expected to deviate significantly from market value. |
| Has a logical and reasonable relationship to market value | Appears to be rational and consistent with the Standards of Practice. | Appears to be rational and consistent with the Standards of Practice. |
| Generally free of bias | Method is generally free from any bias. It uses a symmetrical corridor. | Method is generally free from any bias. Uses an expected return assumption equal to the going concern discount rate (principles underlying the determination of an appropriate expected return assumption should be similar and/or consistent to the principles underlying the determination of an appropriate going concern interest rate assumption). |
| Has no undue influence on investment decisions and vice versa | Smooths unrealized gains and losses only; May influence the decision to liquidate certain asset positions based on the impact it would have on the smoothed asset value. | Does not have influence on investment decisions |
| Is consistent with the length of typical economic cycles | Inappropriate. The smoothing period is only 2 years | Appropriate. The smoothing period is within a typical economic cycle of 5 years |

> [!note] Editor's note
> Method 1 smooths realized gains and losses over 2 years, as the question defines it, not unrealized ones.

### Examiner Report

Generally, candidates did not perform well on this part of the question. Most candidates did not provide enough answers to obtain full credit.
