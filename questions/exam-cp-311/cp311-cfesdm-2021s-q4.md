---
id: "cp311-cfesdm-2021s-q4"
exam: "Exam CP-311"
originally_exam: "Exam CFESDM"
topic: "Simulation Modeling"
learning_objective: "Decision Modeling and Optimization"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Simulation+Modeling
  - Concepts/Business+Strategy
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f0c2f054c239b5091e89eb4bdae3af48414349342fc25adbab73448d55afd9b7
  sources:
    - "SOA, CP 311 Curated Past Exam Questions, p. 70, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf"
    - "SOA, CP 311 Curated Past Exam Solutions, pp. 111-113 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-311/cp311-cfesdm-2021s-q4.md
---

Information on Frenz can be found in Section 4 of the Case Study.

Some of the parts of this question require calculations and require you to show your work. If you are completing this work in a Microsoft Excel workbook, please include it as part of your submission.

Frenz would like to enter into a vertical complementary alliance with a popular coffee bean producer as its primary bean supplier. The alliance would require the supplier to have a dedicated facility for Frenz's beans.

The supplier's preliminary analysis indicates the following:

- The supplier's marginal monthly production costs for a dedicated facility is \$25,000.
- The supplier will produce 1,000 units of coffee beans per month.
- Frenz's demand for beans is 750 units per month. They have negotiated a discounted fixed price of \$30/unit with the supplier. The supplier will sell surplus coffee bean production to other commodity markets.
- The monthly demand for coffee beans by other commodity markets is uncertain and follows the discrete probability distribution in the table below:

| Demand for Surplus Coffee Beans (units per month) | Probability |
|---|---|
| 0 | 0.5 |
| 250 | 0.3 |
| 500 | 0.2 |

- The supplier is able to vacuum pack any unsold beans so they can be sold in a future period. There is no additional inventory cost for storing unsold beans.
- The market price for coffee beans for any given month follows a Normal distribution with mean of \$35/unit and standard deviation of \$10/unit.

The supplier wants to simulate earnings projections over the next 10 months. You are given one set of random uniform numbers and one set of Standard Normal random variables (Z):

| Month | Random Number Set 1 (Market Demand for Coffee Beans) | Z, Standard Normal random variable (Market Price of Coffee Beans) |
|---|---|---|
| 1 | 0.65 | -1.00 |
| 2 | 0.25 | 0.75 |
| 3 | 0.15 | 0.00 |
| 4 | 0.85 | -1.50 |
| 5 | 0.75 | 1.00 |
| 6 | 0.95 | 2.00 |
| 7 | 0.55 | -1.75 |
| 8 | 0.45 | 0.25 |
| 9 | 0.05 | -0.75 |
| 10 | 0.35 | -0.50 |

The SOA has taken this sitting's case study off its site. Its [current one](https://www.soa.org/globalassets/assets/files/edu/2026/cp-311/2026-fall-cp-311-case-study.pdf) covers the same companies, but its figures may differ.

## Part a (6 points)

(i) Design a model to project the supplier's earnings from the dedicated facility.

(ii) Calculate projected earnings over the next 10 months using the random numbers provided. Show your work.

### Explanation

| Month | Opening Inventory | Beans Produced | Available for Open Market Sale | Market Demand | Sold in Open Market | Closing Inventory | Market Price | Revenue from Frenz | Revenue from Open Market | Earnings | Gross Margin |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0 | 1000 | 250 | 250 | -250 | 0 | \$25.00 | \$22,500 | \$6,250 | \$3,750 | 15% |
| 2 | 0 | 1000 | 250 | 0 | 0 | 250 | \$42.50 | \$22,500 | \$0 | (\$2,500) | -10% |
| 3 | 250 | 1000 | 500 | 0 | 0 | 500 | \$35.00 | \$22,500 | \$0 | (\$2,500) | -10% |
| 4 | 500 | 1000 | 750 | 500 | -500 | 250 | \$20.00 | \$22,500 | \$10,000 | \$7,500 | 30% |
| 5 | 250 | 1000 | 500 | 250 | -250 | 250 | \$45.00 | \$22,500 | \$11,250 | \$8,750 | 35% |
| 6 | 250 | 1000 | 500 | 500 | -500 | 0 | \$55.00 | \$22,500 | \$27,500 | \$25,000 | 100% |
| 7 | 0 | 1000 | 250 | 250 | -250 | 0 | \$17.50 | \$22,500 | \$4,375 | \$1,875 | 8% |
| 8 | 0 | 1000 | 250 | 0 | 0 | 250 | \$37.50 | \$22,500 | \$0 | (\$2,500) | -10% |
| 9 | 250 | 1000 | 500 | 0 | 0 | 500 | \$27.50 | \$22,500 | \$0 | (\$2,500) | -10% |
| 10 | 500 | 1000 | 750 | 0 | 0 | 750 | \$30.00 | \$22,500 | \$0 | (\$2,500) | -10% |

### Examiner Report

The calculation and modelling components of this question were generally done well. Nearly all candidates took advantage of using tools in MS Excel to efficiently and accurately solve the problem.

In general, this part was done well. The most common mistake was in part (ii): inventory was not properly incorporated into the solution. Some candidates ignored it entirely (i.e., whatever the market demands would be provided) others only considered the remaining surplus in the month.

Full marks for (i) were awarded if price and market demand for coffee beans were identified as the random variables to model and each modelled correctly using the information in the question.

Revenue from Frenz is included in the calculation below, but not explicitly called out in separate columns due to size.

## Part b (2 points)

Recommend two metrics the bean producer could use to evaluate earnings risk from the dedicated facility. Justify your answer.

### Explanation

1. Probability [Earnings &lt;= 0] = 5/10 = 50% by counting the number of simulations that resulted in losses. Supplier can expect to make a profit 50% of the time. This is a good metric to understand the propensity of loss-making months and can be used to inform a risk appetite around earnings volatility.

2. Sample standard deviation of earnings = 8k. This is a large number so there is substantial variability in the earnings. Tells us how much variability there is around the mean.

### Examiner Report

The most common error in this part was recommending a measure that did not actually measure risk or uncertainty (e.g., ROI). No marks were awarded for these answers.

## Part c (2 points)

Describe two considerations as to whether or not Frenz should proceed with the alliance. Justify your answer.

### Explanation

1. Control of supplier can improve product quality. Frenz's business strategy is differentiation. It distinguishes itself from competitors by offering high quality coffee and experience. They currently have several supplier relationships and strive to ensure customer satisfaction of the product. By acquiring a supplier and having a dedicated facility, they would be able to control the quality of product with suitable investment and oversight.

2. Sale of surplus inventory in secondary markets can dilute brand value. Frenz's competitive advantage is that their coffee quality and café experience is costly to imitate and non-substitutable. Having the same beans used by other competitors may undermine this competitive advantage; however the current economics for the supplier requires secondary market sales to turn a profit.

### Examiner Report

The majority of marks lost on this question were in this part. To receive full marks, candidates needed to consider both material from the case study on Frenz and the syllabus material applicable to Frenz entering into an alliance with the coffee producer.

Many candidates simply re-stated the premise of the question (e.g., achieve price certainty). No marks were awarded for these answers.
