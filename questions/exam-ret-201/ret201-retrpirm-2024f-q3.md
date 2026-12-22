---
id: "ret201-retrpirm-2024f-q3"
exam: "Exam RET-201"
originally_exam: "Exam RETRPIRM"
topic: "Pension Accounting"
learning_objective: "Accounting Standards"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Pension+Accounting
  - Concepts/Financial+Economics
points: 8
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:3292657c62e9bd79fd0f7d68760cb9e3fa5508492f8605e0f897c21f6779c7bb
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retrpirm-2024f-q3.md
---

XYZ Company is a publicly traded company that sponsors a defined benefit pension plan.

You are given:

| Total Corporate Assets (\$ millions) | \$6,000 |
|---|---|
| Total Corporate Debt (\$ millions) | \$3,500 |
| Shareholder Equity (\$ millions) | \$2,500 |
| Long-term Corporate Debt (\$ millions) | \$1,000 |
| CAPM Beta for XYZ Stock | 1.50 |
| Pension Benefit Obligation (PBO) (\$ millions) | \$2,000 |
| Pension Liability Adjusted for Holistic Balance Sheet (\$ millions) | \$2,250 |
| Pension Assets (\$ millions) | \$1,500 |
| Asset Allocation | 60% in equities; 40% in bonds |
| Risk-free Rate of Return | 3.00% |
| Market Return | 7.00% |

Note that the Net Pension Obligation is included in the Total Corporate Debt.

## Part a (2 points)

Describe four adjustments that can be made to the PBO to account for the pension liability under a holistic balance sheet approach.

### Explanation

- PBO can be adjusted to represent an economic liability and reflect the real cost of the plan
- If the accounting mortality assumption is inadequate, the mortality and the mortality improvement assumptions should be adjusted
- Reflect the value of embedded options—specifically, options available to participants when interest rates change, such as adjustable cash balance crediting rate for a plan with a hybrid design formula, or interest rate used for lump-sum form of payment options
- Reflect the value of contingent liabilities based on the funded status of the pension plan—for example, additional insurance PBGC premiums or taxes on pension surpluses

### Examiner Report

Commentary listed underneath question component.

Many candidates did not respond with enough information to earn full points. The solution below is not exhaustive, points were given for any acceptable answer.

## Part b (1 point)

Describe the shortcomings of including the Net Pension Obligation instead of separating the pension asset and pension liability in the corporate balance sheet.

### Explanation

- The risk of pension plan investments is not reflected. The net pension obligation can be the same even if the portfolios of the pension plans are completely different (more risky or less risky)
- It does not adequately account for the size of the pension plan relative to the operating part of the business. The larger the size of the pension plan relative to the operating part of the business, the more leveraged the corporation is, and the larger the impact of pension plans on the corporation.
- There would be an impact to ratios such as Debt-to-equity, Long-term debt to equity, Asset-to-equity and WACC if using the holistic approach.

### Examiner Report

Candidates generally performed relatively well on this question.

## Part c (2 points)

Calculate the Weight Adjusted Cost of Capital (WACC) using:

(i) the accounting balance sheet; and

(ii) the holistic balance sheet

### Explanation

From the SOA's solutions workbook, tab *RPIRM-Fall24-Q3Ans*:

Rubric solution for Excel portion items (c) and (e)

(c) Calculate the Weight Adjusted Cost of Capital (WACC) using:

i. The accounting balance sheet and

ii. The holistic balance sheet

Under the accouting balance sheet:

β(Assets) = (β(Debt) x Debt + β(Equity) x Equity) / Assets

= (0 x 3,500 + 1.50 x 2,500) / 6000

0.625

WACC = Risk free rate + β (Assets) x (Market return - Risk free rate)

= 3% + 0.625 * (7%-3%)

5.50%

Under the holistic balance sheet:

Debt excluding net pension liability = Total Corporate Debt - (PBO - Pension Assets)

= 3,500 - (2,000 - 1,500)

3000

β(Assets) = (β(Debt) x Debt + β(Equity) x Equity + β(Pension Liab.) x Pension Liab. - β(Pension Assets) x Pension Assets) / Assets

= (0 x 3,000 + 1.50 x 2,500 + 0 x 2,250 - 0.60 x 1,500) / 6000

0.475

WACC = Risk free rate + β (Assets) x (Market return - Risk free rate)

= 3% + 0.475 * (7%-3%)

4.90%

e) Calculate how much equity capital is needed by XYZ Company to maintain the same equity beta if the plan no longer invests in equities.

Equity = (β(Pension Assets) x Pension Assets + β(Corporate Assets) x Corporate Assets – β(Debt) x Debt – β(Pension Liability) x Pension Liability) / β(Equity)

If Pension Assets, Assets, Debt, Pension Liability, β(Corporate Assets), β(Equity and β(Debt) stay fixed:

ΔEquity = Pension Assets x (Δβ(Pension Assets) / β(Equity) – Δβ(Pension liab.) / β(Equity) x (Pension Liab./Pension Assets))

ΔEquity = Pension Assets x Δβ(Pension Assets) / β(Equity)

=1,800 x (0%-60%) / 1.5

-720

Equity needed = Equity initial + ΔEquity

= 2,200 - 720

1480

### Examiner Report

In general, candidates did not perform well on this question. Several candidates knew how to calculate the WACC, but not the asset beta under the accounting and holistic balance sheets. The most common mistake for part i) was to use the equity beta given in the question instead of calculating an asset beta.

The response for this part is to be provided in the Excel spreadsheet.

## Part d (2 points)

Explain how the long-term debt-to-equity ratio would be impacted if the pension liability were perfectly hedged, using the holistic balance sheet.

### Explanation

Using the holistic balance sheet, the long-term debt-to-equity ratio is defined as (long-term debt + pension liability) / equity. If the hedging is 100% effective, the pension liabilities can be removed from the formula and therefore, the long-term debt to equity ratio would decrease if perfectly hedged.

### Examiner Report

Partial points were given when candidates defined the ratio or mentioned that the pension liability is included in the long-term debt numerator under the holistic balance sheet.

## Part e (1 point)

The following year, Company XYZ's financial situation changes as noted in the following table:

| Shareholder Equity (\$ millions) | \$2,200 |
|---|---|
| CAPM beta for XYZ stock | 1.50 |
| Pension Assets (\$ millions) | \$1,800 |
| Pension funded ratio | 100% |

Calculate how much equity capital is needed by XYZ Company to maintain the same equity beta if the plan no longer invests in equities.

### Explanation

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-excel.xlsx), tab *RPIRM-Fall24-Q3Ans*.

### Examiner Report

This question was poorly answered.

The response for this part is to be provided in the Excel spreadsheet.
