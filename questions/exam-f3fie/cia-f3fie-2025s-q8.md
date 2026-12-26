---
id: "cia-f3fie-2025s-q8"
exam: "Exam F3FIE"
topic: "Copula"
learning_objective: "Economic capital modelling and aggregation of risks"
difficulty: hard
type: multi-part
no_solution: true
year: 2025
session: Spring
wiki_link:
  - Concepts/Copula
  - Concepts/Correlation
  - Concepts/Market+Risk
  - Concepts/Credit+Risk
points: 6
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:7bbb75da95ae70c2da329bbab115db16ea3d295a94f6c71f05cb9640b85363ef
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3fie/cia-f3fie-2025s-q8.md
---

HIJ Life is concerned with two major financial risks: market risk and credit risk. Both market risk and credit risk are key factors influencing HIJ Life's capital requirements. As part of its risk management framework, HIJ Life is required by regulators to calculate the economic capital necessary to cover potential losses from both risks.

The challenge encountered by HIJ Life is how to aggregate these risks, given that both market risk and credit risk are interdependent to some extent. Since market movements can impact credit defaults, understanding the correlation between market risk losses and credit risk losses is essential for calculating an appropriate economic capital that reflects the combined risk exposures. To achieve this, HIJ Life intends to use two statistical techniques – Spearman correlation and Pearson correlation – to model the relationship between market and credit risk losses. These correlations will help construct a correlation matrix to be used for risk aggregation. Once the correlation matrix is built, HIJ will calculate the overall economic capital required to cover the two risks and other risks.

The modelling team has used an internal model to generate 1,000 simulations on losses of both market risk and credit risk and then convert them into uniform marginals. The simulation scenarios are available in the "F3FIE Q8" answer sheets. (Note: A lower value of the uniform marginal means the loss variable is in the lower part [extreme loss] of its distribution.)

| Scenario | Uniform marginal (market risk) (MR) | Uniform marginal (credit risk) (CR) |
|---|---|---|
| 1 | 0.119798 | 0.119378 |
| 2 | 0.304951 | 0.359176 |
| 3 | 0.850241 | 0.824696 |
| 4 | 0.918491 | 0.764825 |
| 5 | 0.613599 | 0.383800 |
| 6 | 0.927206 | 0.888058 |
| 7 | 0.650267 | 0.518592 |
| 8 | 0.354376 | 0.299015 |
| 9 | 0.029888 | 0.024056 |
| 10 | 0.700456 | 0.447095 |
| ... | ... | ... |
| 991 | 0.468020 | 0.522716 |
| 992 | 0.652838 | 0.405498 |
| 993 | 0.439279 | 0.322634 |
| 994 | 0.265751 | 0.244263 |
| 995 | 0.058216 | 0.035273 |
| 996 | 0.066109 | 0.058069 |
| 997 | 0.274866 | 0.278261 |
| 998 | 0.983421 | 0.766541 |
| 999 | 0.669339 | 0.795216 |
| 1,000 | 0.102684 | 0.072015 |

## Part a (2 points)

Based on the data, calculate the Pearson correlation and the Spearman correlation. Show all work. Please use the "F3FIE 8a" tab in the Excel sheet to provide your answer.

| Scenario | Uniform Marginal (Market Risk) (MR) | Uniform Marginal (Credit Risk) (CR) |
|---|---|---|
| 1 | 0.119798 | 0.119378 |
| 2 | 0.304951 | 0.359176 |
| 3 | 0.850241 | 0.824696 |
| 4 | 0.918491 | 0.764825 |
| 5 | 0.613599 | 0.383800 |
| 6 | 0.927206 | 0.888058 |
| 7 | 0.650267 | 0.518592 |
| 8 | 0.354376 | 0.299015 |
| 9 | 0.029888 | 0.024056 |
| 10 | 0.700456 | 0.447095 |

*The first 10 of the 1,000 rows on the CIA's worksheet.*

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part b (1 point)

Your manager comments, "The Pearson Correlation is easy to calculate and understand. However, it cannot model the dependence between market risk and credit risk, especially the tail dependence."

Evaluate your manager's comment. Please use the textbox in Brightspace to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part c (1 point)

Create a graph to plot these two uniform marginals. Label the axis. Please use the "F3FIE 8c" tab in the Excel sheet to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part d (2 points)

Suggest a copula function to model the tail dependence between these two risks. Justify your answer. Please use the textbox in Brightspace to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.
