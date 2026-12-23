---
id: "ila101-ilalpm-2021s-q2"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Profit Testing"
learning_objective: "Individual Life and Annuity Product Design and Pricing"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Profit+Testing
  - Concepts/Principles-Based+Reserving
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e7cd33fdada44b5578561c5ed88fdb8de1c6e20f88afe14a05eba84ea1db779a
  sources:
    - "ILA101 Questions, Spring 2021 LPM Question 2, p.25-27, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Spring 2021 LPM Question 2, p.45-49, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
    - "https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-excel.xlsx, tab S21 2(a) Sol, sha256:96c2a613217a6f01451009891dbc616898ad5c3ea08ae869b35625dfcc36833c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2021s-q2.md
---

AAJ Life Insurance Company is developing "New Term", a 5-year level premium with increasing renewable rates to age 95, term insurance product for sale in addition to the 10-year and 20-year term products they already sell. AAJ uses profit margin and IRR as profitability metrics for this product.

You are given the following illustration for the new product:

| Year | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Premiums | 2,000 | 2,000 | 2,000 | 2,000 | 2,000 |
| Benefits | 1,200 | 1,400 | 1,700 | 2,000 | 2,400 |
| Expenses | 100 | 100 | 100 | 100 | 100 |
| Statutory Reserve | 1,000 | 2,000 | 4,000 | 1,500 | 0 |
| Investment Income | 20 | 50 | 80 | 140 | 40 |
| Tax Reserve | 920 | 1,840 | 3,680 | 1,380 | 0 |
| Tax Rate | 21% | 21% | 21% | 21% | 21% |
| Discount Rate | 3% | 3% | 3% | 3% | 3% |

Assume:

- There are no permanent differences between the statutory reserve and tax reserve.
- There is immediate deductibility of losses.
- All cashflows are in the middle of the year.
- 100% Shock lapse at year 5

*Parts (b)(ii) and (c) are no longer on this exam and left out.*

## Part a (3 points)

Calculate the after-tax profit margin. Show all work.

### Explanation

- Product Cash Flows = Premiums – Benefits – Expenses
- Pre-Tax Solvency Earnings = Product Cash Flows + Investment Income – Increase In Solvency Reserve
- Taxable Earnings = Product Cash Flows + Investment Income – Increase in Tax Reserve
- Taxes = Tax Rate \* Taxable Earnings
- After-Tax Solvency Earnings = Pre-Tax Solvency Earnings – Tax
- Premium Margin = PV(After-Tax Solvency Earnings)/PV(Premiums)

| ProdCashFlow | 700 | 500 | 200 | (100) | (500) |
|---|---|---|---|---|---|
| StatResIncr | 1,000 | 1,000 | 2,000 | (2,500) | (1,500) |
| Inv Income | 20 | 50 | 80 | 140 | 40 |
| Pre-Tax Solvency Earnings | (280) | (450) | (1,720) | 2,540 | 1,040 |
| TaxResIncr | 920 | 920 | 1,840 | (2,300) | (1,380) |
| Taxable Income | (200) | (370) | (1,560) | 2,340 | 920 |
| Tax | (42) | (77.7) | (328) | 491 | 193 |
| AT Solvency Earnings | (238) | (372) | (1,392) | 2,049 | 847 |

- PV(AT Solvency Earnings) = 705
- PV(Premiums) = 9,296
- Premium Margin = 7.58%

### Examiner Report

Commentary listed underneath question component.

Candidates were generally able to solve for the pre-tax solvency earnings correctly. Most candidates had the correct formula for profit margin. However, many candidates incorrectly calculated after-tax solvency earnings. Two errors were common: using the increase in statutory reserve to calculate taxable income (rather than the increase in tax reserve),or deducting tax from taxable income rather than pre-tax solvency income. Another common error was assuming premiums were paid at the beginning of the year; the question clearly stated that all cashflows occurred mid-year. Partial credit was awarded in these cases.

## Part b (3 points)

New Term is AAJ's first new term product since the inception of VM-20. Their existing term products use Regulation 830 (XXX) for reserves, and they have AG48 financing structures in place.

Evaluate term insurance pricing considerations under VM-20 with respect to:

(i) (LO 1a, 1b) Product design changes.

(iii) (LO 4a) Profitability impacts of assuming no mortality improvement to future reserve nodes in the deterministic reserve.

### Explanation

(i)

- Level term premiums will still be followed by some sort of annual renewable term (ART) scale. The importance of having very high guaranteed ultimate rates to achieve the desired segmentation may subside somewhat.
- Product design will evolve around encouraging favourable product cash flows and managing risks, rather than focusing on formulaic reserve requirements.

(iii)

- Pre-tax profit is unchanged but tax inefficiency is introduced, lowering post-tax profitability and increasing the overall reserve requirement.
- If there is no future mortality improvement, the DR prevails in some early and late durations where the NPR was prevailing previously. This produces a small decline in after-tax profit measures due to tax inefficiency, as when the NPR prevails tax efficiency is maximized.

### Examiner Report

In general, candidates performed poorly on this section.

For part (i), most candidates focused on the differences between AG48 and VM20 reserves. The question was asking them to discuss product design.

Most candidates received partial credit on part (ii). To receive full credit on part (ii), candidates had to specify impacts with and without financing under AG48. Very few candidates performed well on part (iii). Partial credit was awarding for recognizing that the deterministic reserve would increase. To receive full credit, candidates had to discuss the resulting tax inefficiency.
