---
id: "gi301-giadv-2024s-q3"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Model Diagnostics"
learning_objective: "Stochastic Reserving"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Model+Diagnostics
  - Concepts/Growth+Curve
  - Concepts/Stochastic+Reserving
  - Concepts/Unpaid+Claims
  - Concepts/Maximum+Likelihood+Estimation
points: 5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b31a7aca61f0fd8006a77f6acc1a0680746b98d6af1a20a2eed33a8506b6e361
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2024s-q3.md
---

You are reviewing your assistant's report on reserves (the full report is not provided here). Your assistant has applied Clark's stochastic reserving model using the

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024s-q3-1.png)

Your assistant provided an Excel worksheet with all their calculations. You will find them on the "Q03" tab in the supplied Excel file.

You are to critique the extracts below from the report.

- In some cases, the report extracts and supporting calculations may be accurate and all you need to do is note that.
- However, if there are errors, you are to identify them and provide an explanation of why the report extract or calculation is incorrect.
- If the error is wording or an explanation, provide the correct wording along with an explanation of why the report is incorrect.
- If the error is in a calculation, you need only identify the error. You do not need to modify the spreadsheet or calculate the correct number(s).
- Assume that your assistant successfully maximized their version of the likelihood function.
- Assume any formulas that apply to multiple cells are either correct for all such cells or have the same error in all such cells.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx), tab *S24ADVQ3*.

## Part a (1 point)

Critique Part 1.

Part 1: I have been provided with a loss triangle representing accident years 2016-2023. All possible twelve-month development periods are represented. I noticed that one of the increments is negative. While the algorithm provides results for this case, Clark's procedure should not be used when there are negative increments.

### Explanation

The model will still work if some actual points show decreasing losses. However, if there is real expected negative development then a different model should be used.

The report is thus incorrect. Negative increments are acceptable, though not in all situations. It should have said that the procedure can be used with negative observed increments provided expected increments are positive.

### Examiner Report

This question tested a candidate's understanding of the Clark's stochastic LDF model. This question included data and results from a completed analysis (using Clark's stochastic reserving model) in Excel. Candidates were not required to perform any calculations. Candidates were to respond in Word. Each question part presented a report excerpt. Candidates were expected to critique the excerpt based on the data and analysis in Excel. The model solution for each part provides an example of a full credit solution but does not represent the only acceptable full credit response.

## Part b (1 point)

Critique Part 2.

Part 2: I have performed maximum likelihood estimation of the two parameters. The calculations are in cells G7:K43 and the maximizing values are in cells H44 and H45. The values that maximize the likelihood function are θ = 37.44 and

ELR = 0.5506.

### Explanation

The calculations are incorrect. When obtaining the likelihood value, the increments to be used should be 0, 6, 18, 30, and so on. The report used 0, 12, 24, 36, and so on.

## Part c (1 point)

Critique Part 3.

Part 3: I have calculated the estimate of the scale factor in cells M7:M44 as σˆ${}^{2}$ = 309.1.

### Explanation

The individual numbers are correct as is the sum. However, the sum should be divided by 34 not 33. This is because the number of observations(36) minus the number of estimated parameters (2) is 34.

## Part d (1 point)

Critique Part 4.

Part 4: I have calculated the loss reserve estimate for all years in cell F60 as 31,103. I have further calculated the process standard deviation of the loss reserve in cell F62 as 3,101. Assuming a normal distribution, two standard deviations provide 95% confidence. Therefore, we can be 95% confident that the actual development will be between 24,901 and 37,304.

### Explanation

The calculations in the report are correct, as is the assumption. However, the process standard deviation only accounts for one aspect of the potential error. An additional source is the estimation error (parameter variance). Hence, the 95% confidence interval should be wider than the one indicated.

## Part e (1 point)

Critique Part 5.

Part 5: Clark recommends several graphs that can be used to verify if the assumptions of the model hold. Two such graphs are on the worksheet. One graph plots normalized residuals against increment age and the other plots them against the expected increments. The second graph shows a curved, rather than horizontal pattern. Hence the underlying assumptions may not hold.

### Explanation

This part of the report is correct.
