---
id: "cia-f3fie-2025s-q1"
exam: "Exam F3FIE"
topic: "Credit Risk"
learning_objective: "Risk measurement and assessment"
difficulty: hard
type: multi-part
no_solution: true
year: 2025
session: Spring
wiki_link:
  - Concepts/Credit+Risk
  - Concepts/Economic+Capital+Model
  - Concepts/Risk+Measure
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-26
  last_checked_by: agent:validate-v1
  content_hash: sha256:2ec5b9f54904c956b4d60d10016347ba9c475a0e5a0803d14af232c8b02010b0
  sources:
    - "CIA FCIA Exam 3-FIE, May 2025, question paper and Excel answer sheet (zip), Question 1, pp.2–3 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819199&fid=819201 (sha256 b4923e8318829e651fdfc1ee3dbbd38cf210053ad1f77aa70206c955ea51ef2c)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3fie/cia-f3fie-2025s-q1.md
---

As of the end of the reporting year, your team is updating the calculation of economic capital for credit risk within FIE Life's portfolio. Your team has extracted the one-year migration rates of Canadian bonds from ABC Rating Agency.

| Initial rating | Rating at year-end | | | | | | | |
|---|---|---|---|---|---|---|---|---|
| | AAA | AA | A | BBB | BB | B | CCC | Default |
| AAA | 91.21% | 8.14% | 0.54% | 0.06% | 0.05% | 0.00% | 0.00% | 0.00% |
| AA | 0.59% | 90.74% | 7.98% | 0.59% | 0.05% | 0.03% | 0.02% | 0.00% |
| A | 0.08% | 2.16% | 91.25% | 5.59% | 0.63% | 0.15% | 0.08% | 0.06% |
| BBB | 0.06% | 0.22% | 5.84% | 86.91% | 5.19% | 1.06% | 0.65% | 0.07% |
| BB | 0.01% | 0.03% | 0.56% | 7.62% | 81.02% | 8.93% | 0.96% | 0.87% |
| B | 0.00% | 0.00% | 0.13% | 0.72% | 8.37% | 80.05% | 6.64% | 4.09% |
| CCC | 0.00% | 0.00% | 0.00% | 1.19% | 2.27% | 11.13% | 65.73% | 19.68% |

FIE Life's portfolio consists of a total of 20 bonds. This year, your manager replaced one matured AA-rating bond with a BBB-rating bond in the portfolio. You have calculated the one-year forward value of this BBB-rating bond given various ratings as follows:

| Year-end rating | Value given rating |
|---|---|
| AAA | \$109.35 |
| AA | \$109.17 |
| A | \$108.64 |
| BBB | \$107.53 |
| BB | \$102.01 |
| B | \$98.09 |
| CCC | \$83.63 |

Additional data

- The default recovery rate of this BBB-rating bond is 30%.
- The face value of this bond is \$100 million.

## Part a (2 points)

Calculate the expected value and the standard deviation of the one-year forward value of this BBB-rating bond. Show all work. Please use the "F3FIE 1a" tab in the Excel sheet to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part b (2 points)

After that, you iterate through the calculation process for the remaining 19 bonds. Next, you use your internal bond value model to generate 10,000 simulation scenarios in the following manner:

1. Establish bond return thresholds for the obligors in the portfolio.

2. Generate scenarios of bond returns.

3. Map the bond return scenarios to credit rating scenarios.

4. Calculate the one-year forward value of each bond based on the credit rating scenarios.

5. Combine the forward value to get the portfolio value for each scenario.

6. Estimate the portfolio loss for each scenario.

The 10,000 simulated portfolio losses are included in the spreadsheet. The statistics of these simulations are summarized below:

| | |
|---|---|
| Expected portfolio loss | \$0 million |
| Standard deviation of portfolio loss | \$2,496 million |

You are also given the following table:

| | Actual distribution | Normal distribution |
|---|---|---|
| Percentile | Portfolio loss | Portfolio loss |
| 99.5% | | |
| 99.0% | | |
| 97.5% | | |
| 95.0% | | |
| 90.0% | | |

The economic capital of credit risk is set as value at risk (VaR) at 99.5% confidence level.

Update the numbers in the above table. Show all work. Please use the "F3FIE 1b" tab in the Excel sheet to provide your answer.

| Scenario | Portfolio Loss |
|---|---|
| 1 | 53 |
| 2 | -501 |
| 3 | -2476 |
| 4 | -1350 |
| 5 | 3441 |
| 6 | 2651 |
| 7 | 3844 |
| 8 | -2855 |
| 9 | -529 |
| 10 | 6 |

*The first 10 of the 10,000 rows on the CIA's worksheet.*

The positive numbers are losses.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part c (2 points)

Your associate makes the following statements:

Statement #1: Generating 10,000 simulations to obtain the actual distribution can be demanding. By assuming that the loss random variables follow the normal distribution, we can derive the VaR (99.5%) for the economic capital of credit risk by using a formula. This will simplify the calculation process and reflect the credit risk more accurately.

Statement #2: We can use the conditional tail expectation (CTE) at 99.5% confidence level. This risk metric is coherent and offers insight into the risk of the whole loss distribution.

Evaluate your associate's statements. Please use the textbox in Brightspace to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.
