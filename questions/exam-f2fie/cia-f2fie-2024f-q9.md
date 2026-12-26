---
id: "cia-f2fie-2024f-q9"
exam: "Exam F2FIE"
topic: "Interest Rate Model"
learning_objective: "Advanced option pricing"
difficulty: hard
type: multi-part
no_solution: true
year: 2024
session: Fall
wiki_link:
  - Concepts/Interest+Rate+Model
  - Concepts/Affine+Term+Structure+Model
  - Concepts/Hull-White+Model
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-26
  last_checked_by: agent:validate-v1
  content_hash: sha256:ee06a11c4c85c10053fd4e10305adc2347564934d7acc52edf772a5050a61a6a
  sources:
    - "CIA FCIA Exam 2-FIE, December 2024, question paper, Question 9, pp.21–22 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617050&fid=617051 (sha256 b816daf305d6d05f4f64cb41d11432dffb18fa12a036154e366bac53ae815d17)"
    - "CIA FCIA Exam 2-FIE, December 2024, Excel files, Question 9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628807&fid=628808 (sha256 4927af6a7f6682175061ad7aabe5476ff02551bf9e5a3960e2494b9d1c4622ca)"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/cia-f2fie-2024f-q9.md
---

You are in a new position, stepping in for your predecessor who recently left Theta Bank. Your current position involves working on the interest rate model to forecast the values of bond portfolios and determine the prices of bond derivatives. Before leaving, your predecessor developed an interest rate model and presented it to your manager.

Your manager seeks your opinion on the interest rate model and whether any changes are needed before presenting it to the chief actuary later this week. While going through your predecessor's files you find this graph, along with corresponding random numbers (included in the attached Excel spreadsheet). After careful consideration, your manager concludes that the interest rate model could potentially be either the Vasicek model or the Cox-Ingersoll-Ross (CIR) model.

![Exhibit, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2fie-2024f-q9-1.png)

You are given the following two interest rate models:

Vasicek model

dr(t)=k(θ-r(t))dt+σdW(t)

CIR model

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2fie-2024f-q9-2.png)

where r(0) = $r_{0}$, $r_{0}$, k, θ, σ are positive constants, and W(t) is a standard Brownian motion.

## Part a (1 point)

In the Brightspace textbox, identify which model the graph presents. Explain your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part b (4 points)

Your manager would like to obtain the result of the other interest rate model by using the same set of random numbers. Suppose the starting short rate is 4%, the long-term average (annualized) rate is 3%, the mean-reversion (annualized) rate is 5%, and the (annualized) volatility is 20%.

Using the random numbers provided in the attached Excel file, apply the same set of random numbers to the other model to generate the short rates and create the graph. Use the Excel file to provide your response.

| Week | Random Number (Normalized) |
|---|---|
| 1 | -1.17304555589336 |
| 2 | 0.60193631216334 |
| 3 | -0.26895946596536 |
| 4 | -0.58613475166015 |
| 5 | -0.53640565572063 |
| 6 | -1.83352844318718 |
| 7 | 1.38242465306912 |
| 8 | -0.86130318696297 |
| 9 | 0.60691999284269 |
| 10 | -0.30326481228852 |

*The first 10 of the 260 rows on the CIA's worksheet.*

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part c (1 point)

Your manager states: "It is important to have an affine term structure because it captures the mean reversion. Both Vasicek and CIR models have this structure."

In the Brightspace textbox, evaluate your manager's statement.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part d (1 point)

Your manager would like to use the interest rate model to price the bond options. You suggest using the Hull-White (extended Vasicek) model instead.

In the Brightspace textbox, explain why Hull-White (extended Vasicek) model is better than the other two models in this case.

### Explanation

No answer yet. The CIA published this paper without solutions.
