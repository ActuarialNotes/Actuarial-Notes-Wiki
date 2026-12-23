---
id: "cp312-ilalam-2021f-q4"
exam: "Exam CP-312"
originally_exam: "Exam ILALAM"
topic: "Economic Scenario Generator"
learning_objective: "Other types of Models for Financial Business"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Economic+Scenario+Generator
  - Concepts/Model+Efficiency
  - Concepts/Market+Risk
points: 11
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7c882dd884d00a9ceae45b258b64e9e80d87eaaca5f173c778b49d43523a69b5
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 18–22, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 26–31, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
    - "SOA, CP 312 curated past exam workbook, tab F2021 ILA LAM 4b Question, sha256:626ef294abd610819944d009b1a1307d96623ea0630f9b2523ff60d432760885 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-ilalam-2021f-q4.md
---

Company QRF uses its own Economic Scenario Generator (ESG) to project real world scenarios for capital stress testing and risk-neutral scenarios to value the stochastic cost of guarantees on Universal Life products with guaranteed minimum crediting rates.

## Part a (3 points)

Critique the following statements from QRF's Model Risk Management group regarding the ESG model.

A. The real-world scenarios can provide more intuitive results than the risk-neutral scenarios

B. Correlation between modeled economic and financial market variables are set and held constant at model development.

C. Spread inputs for a real estate investment trust in our portfolio were not readily available in the market. The actuary estimated the spreads based on fixed income bond spreads from an Oil & Gas bond with the same term-to-maturity.

D. The model is calibrated using historical data from 2010 to 2019.

### Explanation

A. The candidate needs to state if they agree or disagree with the statement. No points are given if the candidate just lists out facts about real-world and risk-neutral scenarios. No points are given if the candidate simply stated agree or disagree without explanations.

If the candidate agrees that real-world is more intuitive, then they need to explain that real-world scenarios reflect market dynamics, risk and stylized facts. These scenarios are calibrated to historical experience so the model output is more realistic. Risk-neutral scenarios are less intuitive as the risk-free rate is not realistic and are calibrated to current market prices and mainly used for market consistency (it is a mathematical way to arrive a closed-form solution).

If the candidate disagrees, then they need to explain that real-world is intuitive when used for capital, risk management and produce company forward view (earnings) projections as it reflects market dynamics, risk and stylized facts. Real-world scenarios calibrate to historical experience so the model output is more realistic. Risk-neutral scenarios are more intuitive for pricing/valuation as they are calibrated to current market prices for market consistency and provide closed form solutions.

B. This is not correct. The relationship between economic and financial market variables changes over time and depends on the situation.

C. It is not appropriate to use an Oil and Gas bond as a proxy for a REIT. Corporate bond spreads are firm and industry specific and based on default probability. Also need to consider credit rating of the proxy bond

D. This is a period of sustained low interest rates and the calibration period used is not long enough. Should include a longer period and include periods of higher interest rates. Also, expert opinion is needed on future interest rate trends

### Examiner Report

This question was designed to test the candidate's basic understanding of using Economic Scenario Generators (ESGs) for market consistent (risk neutral) valuation of financial guarantees and identify limitations of the models

Company QRF has a Universal Life portfolio and uses an ESG to model the guarantees and for stress testing. The candidate is asked to comment on a number of statements.

Candidates did fairly well on this question.

## Part b (3 points)

You are given projected reserves under 10 scenarios sets, which used scenario reduction techniques:

| Scenario Set # | Reserves with minimum crediting rate guarantee | Reserves without minimum crediting rate guarantee |
|---|---|---|
| 1 | 120 | 100 |
| 2 | 150 | 135 |
| 3 | 200 | 150 |
| 4 | 170 | 150 |
| 5 | 80 | 45 |
| 6 | 95 | 60 |
| 7 | 45 | 45 |
| 8 | 250 | 200 |
| 9 | 300 | 250 |
| 10 | 350 | 300 |

The closed form solution is 32.1 for the cost of guarantee

(i) Calculate the market-consistent value of the cost of guarantee.

(ii) Using a quantitative measure, analyze the appropriateness of the scenario reduction techniques. Recommend changes if needed.

### Explanation

(i) Expected cost of the guarantee = reserves with minimum crediting rate guarantee – reserves without minimum crediting rate guarantee

| Scenario Set # | Reserves with minimum crediting rate guarantee | Reserves without minimum crediting rate guarantee | Expected cost of guarantee reserve |
|---|---|---|---|
| 1 | 120 | 100 | 20 |
| 2 | 150 | 135 | 15 |
| 3 | 200 | 150 | 50 |
| 4 | 170 | 150 | 20 |
| 5 | 80 | 45 | 35 |
| 6 | 95 | 60 | 35 |
| 7 | 45 | 45 | 0 |
| 8 | 250 | 200 | 50 |
| 9 | 300 | 250 | 50 |
| 10 | 350 | 300 | 50 |

(ii) Market consistent cost of the guarantee = average over 10 scenarios of the expected cost of the guarantee = 32.5

The technique is appropriate is appropriate if the standard deviation of the expected cost is relatively small. Standard deviation = 18.0. As a percentage of the market consistent cost, this is 55% which is fairly large

Therefore, the recommendation is to increase the number of scenarios.

### Examiner Report

The candidate is required to determine the market consistent cost of guarantee on UL products, given reserves calculated under scenarios with and without a minimum crediting rate. The candidate is also required to assess whether the scenario reduction technique is appropriate.

The majority of candidates correctly calculated the market consistent cost of the guarantee. However, only a few candidates correctly concluded that the number of scenarios was too small and more scenarios were necessary. This was determined by calculating the standard deviation of the expected cost, and was not well done by the candidates.

## Part c (5 points)

You provided your actuarial student the following charts to analyze impacts on the ESG parameters.

![Bar chart of corporate default rates by year, 2008 to 2021](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp312-ilalam-2021f-q4-4.png)

Corporate defaults are expected to decline in 2021 after a sharp rise in 2020. Forecasts project that the default rate will peak at 7.3% in March 2021, and then decline to 4.7% by December.

![Line chart of yield spreads between corporate and US Treasury bonds, 2008 to 2021](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp312-ilalam-2021f-q4-5.png)

The COVID-19 outbreak has led to significant financial market disruption that has resulted in a marked increase in corporate bond spreads. By March 2021 Corporate spreads have completely recovered and are back to pre-pandemic levels.

![US Treasury yield curve spot rates at December 2018, 2019 and 2020 and March 2021](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp312-ilalam-2021f-q4-3.png)

Your student complied the following list of observations and considerations. Assess each of the findings.

A. Probabilities of default will rise with general economic conditions as evidenced in 2009 and 2020.

B. Widening corporate spreads will always track realized default rates.

C. Corporate spreads gross of defaults fluctuated more because of 2008 and 2020 recessions.

D. Baa rated corporate spreads are much more volatile than the Aaa rated bonds as economic condition changes.

E. Based on the yield curve from different periods, it is safe to assume interest rates can be floored at 0.

F. We experienced inverted yield curve from Dec 2019 to Dec 2020 because all points on the yield curve have decreased.

G. Choosing a 10 year look back period for the study is reasonable as it would capture the COVID-19 impact, and therefore produces reasonable stylized facts.

### Explanation

A: TRUE. Probabilities of default will rise as economic conditions worsen, as evidenced by the financial tsunami in 2009 and COVID-19 in 2020

B: FALSE, as widening corporate spreads do not always track to realized default rates

C: TRUE, defaults during stressed economic environment can be volatile, which impacts spread.

D: TRUE, lower rated bonds are more exposed to change in economic conditions.

E: FALSE, since interest rates can be negative and should be considered in the ESG

F: FALSE. An inverted yield curve is when short-maturity yields are higher than longer-maturity yields. There is a period of inverted yield curve between time 0 and 1 only.

G: This is FALSE. A 10-year look back period is too short since it captures a period of very low rates. Should include a longer look back period. Also make use of expert judgement in determining the look back period. COVID-19 is a one-off event that could skew results.

### Examiner Report

The candidate is presented with a number of charts to analyze the impacts on ESG parameters:

1. Corporate default rates

2. Yield spreads between corporate and US Treasure bonds

3. Yield curve spot rates for US Treasuries

The candidate is then asked to assess a number of observations and findings based on the charts given.

The majority of candidates scored well on this section partly because the answers required either a true or false response, followed up with an explanation. In general, points were given based on whether the candidate answered true or false, and additional points were given if the explanation backing up the observation was reasonable. If the explanation cancelled out the answer, then no points were given.
