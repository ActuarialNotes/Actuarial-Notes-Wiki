---
id: "cp311-cfesdm-2024s-q3"
exam: "Exam CP-311"
originally_exam: "Exam CFESDM"
topic: "Simulation Modeling"
learning_objective: "Decision Modeling and Optimization"
difficulty: medium
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Simulation+Modeling
  - Concepts/Decision+Analysis
points: 20
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:25af8b069bcf2eec99fe3900b776dc914ffdc43e89ca929376609317df8e45ed
  sources:
    - "SOA, CP 311 Curated Past Exam Questions, p. 15, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf"
    - "SOA, CP 311 Curated Past Exam Solutions, pp. 26-29 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf"
    - "SOA, CP 311 curated past exam workbook, tabs S24 Q3(a) and S24 - 3(a) Solution, sha256:971627d931c22476a8f4262e3e7c1327f355c87ce5861b4bf84dcf955a975aa2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-311/cp311-cfesdm-2024s-q3.md
---

Case Study Spring 2024:

[The SOA's case study for this sitting](https://www.soa.org/globalassets/assets/files/edu/2024/spring/case-study/spring-2024-cfesdm-case-study.pdf)

Information about Seaplane Expeditions and Aviation Company (SEA) can be found in Section 7 of the Case Study.

SEA is evaluating whether to make a change to a scheduled service route. The original route has constant economics with one flight per day. The new route will have variable economics described in the table below, with 0 to 3 flights per day.

A 100-day simulation model will be constructed using the following information. A template can be found in the exam Excel File.

| | Input | Original | New |
|---|---|---|---|
| N | Flights (per day) | 1 | 0, 1, 2, or 3. N (Flights) is binomial: probability 50%, number 3.0 |
| P | Price per flight | \$1,000 | P (Price) is normal: μ \$1010, σ 200 |
| R | Total revenues (per day) | \$1,000 | N x P |
| C | Cost (per day) | \$800 | Depends on N, as in the table below |
| I | Income (per day) | \$200 | R - C |

| N (flights) | C (cost) |
|---|---|
| 0 | \$800 |
| 1 | \$800 |
| 2 | \$1,550 |
| 3 | \$2,300 |

It is assumed that each variable is independent with no additional impacts on supply and demand.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-excel.xlsx), tab *S24 Q3(a)*.

## Part a (12 points)

Complete the 100-day simulation model template provided in the exam Excel File to answer the following items.

(i) Calculate the expected income for the 100-day simulation of the original route and the new route. Show your work.

(ii) Calculate the probability that the new route earns more than the original route on any given day. Show your work.

(iii) Calculate the probability that SEA will lose money on the new route on any given day. Show your work.

### Explanation

(i) Expected income over 100 days: original route 20,000; new route 25,000.70.

(ii) Probability that the new route earns more than the original route on a given day: 53%.

(iii) Probability that SEA loses money on the new route on a given day: 20%.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-excel.xlsx), tab *S24 - 3(a) Solution*.

### Examiner Report

Candidates generally performed well on this question, in particular the Excel calculations. Although most candidates were able to come up with one or two model limitations and recommendations, few candidates were able to come up with four distinct limitations. Many candidates did not link their recommendations to the case study.

Most candidates were able to calculate the correct answer in excel and got full marks. Partial marks have been awarded for the remaining candidates.

## Part b (4 points)

(i) Identify four limitations of the current model architecture. Justify your answers.

(ii) Recommend how to address each limitation identified in part (i).

(iii) Describe the expected impacts on the model results if the recommendations in part (ii) are adopted.

### Explanation

(i)

1- 100-day time horizon: The model only looks at a simulation for 100 days which may not be large enough to have a credible conclusion.

2- Oversimplification of model factors: The total cost is only a factor of number of flights. Fixed and variable costs can be factored in in a more robust way.

3- Lack of seasonality: The model doesn't take seasonality into consideration. According to the case study, seasonality is an important factor for SEA.

4- Independent variables: In the current model, variables are independent of each other, however, in reality, the cost, number of flights, supply of pilots, and price may all be dependent on each other.

(ii)

1- 100-day time horizon: Higher number of simulations would add credibility to the results. Either the number of days in one simulation or the number of simulations can be increased.

2- Oversimplification of model factors: Variables can be added to improve the model. From the cost perspective, fixed and variable cost factors can be introduced, or the distribution model can be made more inclusive rather than a limited 4-point model.

3- Lack of seasonality: Different sets of model results can be driven depending on the model. Parameters and variables need to be added to allow seasonality.

4- Independent variables: Covariance function can be introduced to have dependence between variables (i.e., price dependent on number flights per day).

(iii)

1- With more simulations, the result is going to be more credible. It might even lead to a different conclusion from the one we draw from the current simulation and model.

2- The cost over 100 days should be relatively close to the 100-day view that we get from the current model as we use a normal distribution. However, we might be able to draw a different conclusion on the profitability of any given day because there is more variability of profitability on any given day after we make cost a variable.

3- We are going to have different sets of model results as we have different sets of parameters for the variables for the routes. And with different sets of model results, we might also draw a different conclusion for busy season vs. non-busy season such as implementing the new route for busy season but not implementing the new route for non-busy season.

4- Covariance will add a more realistic perspective to the model. The results can be significantly different than the current model especially if tail risk is introduced into the model.

### Examiner Report

Candidates were generally able to come up with two to four limitations of the model. Different variations of the same type of limitation were not awarded points.

## Part c (4 points)

Recommend whether SEA should implement the new route. Justify your answer.

### Explanation

I would recommend SEA to implement the new route.

1- As shown in model results, the total expected income over 100 days of the new route (25,001) is higher than the original route (20,000) which means the new route is more profitable for SEA over a 100-day period.

2- On any given day, it is more likely (53%) that the new route would earn more than the original route.

3- There is about 20% probability that SEA will lose money on the new route on any given day, however this may be an acceptable risk to take given the potential cumulative earnings in the long run.

4- From a strategy perspective, a new route with multiple number of flights depending on the demand would provide diversification and could better meet the needs of the customers. This aligns with SEA's objectives to prioritize customer needs. They compete against ferries and other alternatives, so flexible fares and schedules align with SEA's competitive strategy.

### Examiner Report

Most candidates concluded that SEA should implement the new route. Reasonable conclusions were awarded points even if the model calculations were incorrect, but the candidates interpreted them appropriately. The recommendation needed to link to the case study for full marks.
