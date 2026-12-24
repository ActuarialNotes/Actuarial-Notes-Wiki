---
id: "cp311-cfesdm-2023f-q2"
exam: "Exam CP-311"
originally_exam: "Exam CFESDM"
topic: "Value Measure"
learning_objective: "Strategic Budgeting, Forecasting, and Value Measures"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Value+Measure
  - Concepts/Mergers+and+Acquisitions
  - Concepts/Value+Creation
points: 10.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:0379bfc8dd0f7ced29d2aea1fcca293a22354068b982c3b0449dfd5e082d34b0
  sources:
    - "SOA, CP 311 Curated Past Exam Questions, p. 20, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf"
    - "SOA, CP 311 Curated Past Exam Solutions, pp. 33-35 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf"
    - "SOA, CP 311 curated past exam workbook, tabs F23 Q2 (a)(b) and F23 - 2(a)(b) Sol - calcs, sha256:971627d931c22476a8f4262e3e7c1327f355c87ce5861b4bf84dcf955a975aa2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-311/cp311-cfesdm-2023f-q2.md
---

2023 Fall Case Study:

[The SOA's case study for this sitting](https://www.soa.org/globalassets/assets/files/edu/2023/fall/exams/fall-2023-cfesdm-exam-case-study.pdf)

Information on Snappy Life Insurance (Snappy) can be found in Section 7 of the Case Study.

Snappy is struggling to hire staff to produce financial projections. To solve this problem, Snappy is considering acquiring Snarky Solutions (Snarky). Snarky produces robust financial projections as a service for other life insurance companies, the same as what are desired by Snappy.

Select assumptions are in the table below.

| | Snappy | Snarky | Combined |
|---|---|---|---|
| EBIT (000s) | 3,781 | 500 | 4,581 |
| Tax rate | 25% | 25% | 25% |
| Total Capital Invested (000s) | 15,000 | 1,500 | 16,500 |
| Pre-tax Return on Capital | 25.2% | 33.3% | 27.8% |
| Debt to Capital Ratio | 10% | 10% | 10% |
| Cost of Capital | 7.98% | 8.34% | |
| Reinvestment Rate | 40% | 50% | 41.2% |
| Growth Rate | 7.56% | 12.5% | |
| Terminal Growth Rate | 4.25% | 4.25% | 4.25% |
| Terminal Reinvestment Rate | 53.54% | 51.21% | 53.23% |

## Part a (4 points)

(i) Calculate the value of Snappy using Discounted Cashflows for the next 5 years. Show your work.

(ii) Calculate the value of Snarky using Discounted Cashflows for the next 5 years. Show your work.

### Explanation

From [the SOA's workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-excel.xlsx), tab *F23 - 2(a)(b) Sol - calcs*, in \$000s:

(i) Snappy

| Year | EBIT(1 - T) | Reinvestment (40%) | FCFF | Present value |
|---|---|---|---|---|
| 1 | 3,050.2 | 1,220.1 | 1,830.1 | 1,694.9 |
| 2 | 3,280.8 | 1,312.3 | 1,968.5 | 1,688.3 |
| 3 | 3,528.9 | 1,411.6 | 2,117.4 | 1,681.8 |
| 4 | 3,795.8 | 1,518.3 | 2,277.5 | 1,675.3 |
| 5 | 4,082.8 | 1,633.1 | 2,449.7 | 1,668.8 |

- Terminal year: EBIT(1 - T) 4,256.4, reinvestment 53.54%, FCFF 1,977.5
- Terminal value: 1,977.5 / (7.98% - 4.25%) = 53,016.2, with a present value of 36,115.4
- Value of Snappy: 44,524.3

(ii) Snarky

| Year | EBIT(1 - T) | Reinvestment (50%) | FCFF | Present value |
|---|---|---|---|---|
| 1 | 421.9 | 210.9 | 210.9 | 194.7 |
| 2 | 474.6 | 237.3 | 237.3 | 202.2 |
| 3 | 533.9 | 267.0 | 267.0 | 209.9 |
| 4 | 600.7 | 300.3 | 300.3 | 218.0 |
| 5 | 675.8 | 337.9 | 337.9 | 226.4 |

- Terminal year: EBIT(1 - T) 704.5, reinvestment 51.21%, FCFF 343.7
- Terminal value: 343.7 / (8.34% - 4.25%) = 8,403.8, with a present value of 5,630.3
- Value of Snarky: 6,681.5

### Examiner Report

The question tested candidates' ability to quantify synergy and evaluate a company's ability to move up the power curve. Candidates who performed well on this question accurately calculated the value of firm's synergy and thoroughly evaluated the acquisition's effectiveness in helping Snappy move up the power curve.

Candidates generally performed poorly on this question. To receive full marks, candidates needed to show each step in calculating the value of each firm. Many candidates left out the terminal value calculation and/or did not discount the terminal value back to valuation date.

Values provided in Excel workbook are rounded. No mark is deducted for using either rounded or unrounded numbers.

## Part b (4.5 points)

The CEO of Snappy life, Veltro, believes that as a result of the acquisition annual EBIT will increase by \$300,000, starting in the first year.

Assume the following.

- The beta of the combined firm is 0.81.
- The Reinvestment Rate for 5 years is 41.2%.
- Snarky will not agree to be acquired for less than \$10 million.

The exam workbook, tab *F23 Q2 (a)(b)*, adds:

- Pre-tax cost of debt: 5%
- Risk-free rate: 4.5%
- Risk premium: 4%

(i) Calculate the value of the synergy. Show your work.

(ii) Calculate an additional financial metric to evaluate Snappy's acquisition of Snarky. Justify your answer.

(iii) Discuss whether or not Snappy should pursue an acquisition of Snarky based on your answers in (i) and (ii).

### Explanation

(i) From [the SOA's workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-excel.xlsx), tab *F23 - 2(a)(b) Sol - calcs*, in \$000s:

- Combined firm with synergy, valued on the cash flows of the combined EBIT of 4,581: 64,273.4
- Combined firm without synergy: 44,524.3 + 6,681.5 = 51,205.8
- Value of synergy: 64,273.4 - 51,205.8 = 13,067.6

(ii) Additional metric: Return On Capital. ROC is a good metric for executive performance as it is an useful measure of how efficiently a company is using its capital to generate profits

In the acquisition of Snarky, ROC increases with the combined firm.

- Snappy ROC: 7.31%
- Combined ROC: 7.35%

(iii) Recommendation: Acquire Snarky

The synergy calculated in part (i) is positive, however Snappy needs to ensure that not all of the synergy value will be given to Snarky (i.e. needs to retain some synergy value by reducing the purchase price). The increased ROC reaffirms the recommendation.

> [!note] Editor's note
> In (i), the SOA discounts the combined firm's cash flows at 8.34%, Snarky's cost of capital, but uses the combined firm's 7.35% in the terminal value. Using 7.35% throughout makes the synergy about \$15.9 million instead of \$13.1 million. In (ii), 7.31% and 7.35% are costs of capital, not returns on capital. After tax, the return on capital is 3,781(0.75) / 15,000 = 18.9% for Snappy and 4,581(0.75) / 16,500 = 20.8% for the combined firm. The recommendation in (iii) still holds.

### Examiner Report

Candidates generally performed well on this question. To receive full marks, candidates needed to calculate the synergy generated by the acquisition and identify an appropriate financial metric such as ROC. Either conclusion (to or not to acquire) was accepted, but the justification needed to correspond to the calculated synergy and metric values.

## Part c (2 points)

Snappy life has the option to use Snarky services instead of acquiring the company. The annual cost is expected to be \$500,000.

Explain how Snappy can compare acquiring Snarky versus paying Snarky to produce projections as a service.

### Explanation

1. What is the market premium Snappy will pay?

2. Will the value of the synergy be immediately realized, or will there be a time horizon?

3. What is the difference between the market premium and the [PV] of the synergy?

4. What is the present value of the services rendered over a similar time horizon as 2.?

5. Is there a control premium earned by Snappy in addition to the value of synergy?

6. What is the cost of transaction vs other opportunities in the market? How do the benefits compare on a relative basis over the cost?

7. Is the annual fee of using the service cheaper or more expensive than pursuing acquisition on a PV basis?

8. Are Snarky's services accretive or dilutive of current Snappy sales?

### Examiner Report

Candidates generally performed poorly on this question. To receive full marks, candidates needed to provide an approach such as a cost-benefit analysis on the acquisition (what is paid and what is gained). The question only asked what questions/decisions should be considered to perform the analysis.
