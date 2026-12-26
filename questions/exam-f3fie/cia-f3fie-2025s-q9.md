---
id: "cia-f3fie-2025s-q9"
exam: "Exam F3FIE"
topic: "Tail Weight"
learning_objective: "Economic capital modelling and aggregation of risks"
difficulty: hard
type: multi-part
no_solution: true
year: 2025
session: Spring
wiki_link:
  - Concepts/Tail+Weight
  - Concepts/Insurance+Risk
  - Concepts/Economic+Capital+Model
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-26
  last_checked_by: agent:validate-v1
  content_hash: sha256:bbfc5841abcebcf2ac77b3b141e14a2b85275ecc91c5cb63bafe1473f26b942b
  sources:
    - "CIA FCIA Exam 3-FIE, May 2025, question paper and Excel answer sheet (zip), Question 9, p.17 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819199&fid=819201 (sha256 b4923e8318829e651fdfc1ee3dbbd38cf210053ad1f77aa70206c955ea51ef2c)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3fie/cia-f3fie-2025s-q9.md
---

QRS Life is a Canadian life insurance company providing various life products to high-net-worth individuals and corporate clients. QRS Life has experienced steady growth over the years, but its senior management is increasingly concerned about the potential losses in extreme events, such as a sharp increase in mortality claims due to a pandemic or a disaster.

While these events are rare, they can have devastating financial impacts on QRS Life. The senior management realizes that the existing actuarial models, which are based on lognormal and normal distributions, are not sufficient to capture the tail risk – the potential for extremely rare but very large claims. QRS Life seeks to adopt more advanced statistical techniques, such as generalized extreme value (GEV) distribution, to better model these extreme losses and ensure sufficient capital reserves.

After meeting with the senior management to understand their concerns, you discuss the details with your team. Your associate has gathered the claims data and plans to use one of the three key GEV distributions (Fréchet, Gumbel and Weibull EV) to model the extreme losses. These distributions are commonly used in modelling the tails of probability distributions.

Your associate comments, "Compared to the other two GEV distributions, the Gumbel distribution has the fattest tail. We can adjust the shape parameter to change the shape of the Gumbel distribution and fit into the long-tailed distribution of the claim losses (extreme losses)."

## Part a (1 point)

Evaluate your associate's comments. Please use the "F3FIE 9a" tab in the Excel sheet to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part b (4 points)

You are given the following cumulative distribution function of the GEV distribution.

Cumulative distribution function

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3fie-2025s-q9-1.png)

Based on the claims data, your associate derives a few sets of parameters for the GEV distribution.

| | ξ | μ | θ |
|---|---|---|---|
| Parameter set #1 | -0.96 | -1.30 | 1.00 |
| Parameter set #2 | -0.36 | -3.91 | 1.00 |
| Parameter set #3 | 0.85 | 1.89 | 1.00 |
| Parameter set #4 | 0.28 | 4.26 | 1.00 |

Determine which GEV distribution each parameter set represents and evaluate them. Suggest which parameter set you should use. Justify your answer. Please use the textbox in Brightspace to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part c (2 points)

Use the parameter set you choose in part (b) to calculate the cumulative probability that the threshold exceeds 9 million. Please use the "F3FIE 9c" tab in the Excel sheet to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.
