---
id: "gi301-giadv-2022s-q3"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Growth Curve"
learning_objective: "Stochastic Reserving"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Growth+Curve
  - Concepts/Loss+Development
  - Concepts/Unpaid+Claims
  - Concepts/Maximum+Likelihood+Estimation
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ffb1926942dec4429f89dbe1fc9bcae81533556ac5b00237a94e9acda8429442
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2022, Q3, pp. 14-15, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2022, Q3, pp. 17-18, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S22ADVQ3, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S22ADVQ3, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2022s-q3.md
---

You are given the following data extracted from a triangle of cumulative paid losses. Note that the final development period covers only nine months.

| Accident Year | From (months) | To (months) | Increment | Diagonal Age | Accident Year Total |
|---|---|---|---|---|---|
| 2018 | 0 | 12 | 2500 | 45 | 5000 |
| 2018 | 12 | 24 | 1800 | 45 | 5000 |
| 2018 | 24 | 36 | 500 | 45 | 5000 |
| 2018 | 36 | 45 | 200 | 45 | 5000 |
| 2019 | 0 | 12 | 4100 | 33 | 7000 |
| 2019 | 12 | 24 | 2000 | 33 | 7000 |
| 2019 | 24 | 33 | 900 | 33 | 7000 |
| 2020 | 0 | 12 | 4600 | 21 | 6800 |
| 2020 | 12 | 21 | 2200 | 21 | 6800 |
| 2021 | 0 | 9 | 5300 | 9 | 5300 |

You are also given the following onlevel premiums:

| Accident Year | Onlevel Premium |
|---|---|
| 2018 | 10,000 |
| 2019 | 12,000 |
| 2020 | 15,000 |
| 2021 | 18,000 |

You apply Clark's stochastic reserving model using the Cape Cod method and a Weibull

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2022s-q3-1.png)

months.

## Part a (1 point)

State three advantages of using a parametric curve to model development.

### Explanation

- It only requires estimation of a limited number of parameters.
- It does not require evenly spaced dates.
- It provides a smooth development curve.

### Examiner Report

This question required the candidate to respond in Excel for parts (c), (d) and (e). An example of a full credit solution for these parts is in the Excel solutions spreadsheet. The solution in this file for parts (c), (d) and (e) is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S22ADVQ3*.

## Part b (0.5 points)

State one reason the Cape Cod method is generally preferred over the LDF method.

### Explanation

There are fewer parameters to estimate.

## Part c (1.5 points)

Maximum likelihood estimates can be obtained by maximizing the function

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2022s-q3-2.png)

θ is 9.823.

Calculate the MLE of ELR.

### Explanation

- MLE of ELR is the sum of the incremental payments divided by the sum of Onlevel Premium (OLP) times [G(at the end of the interval) minus G(at the beginning of the interval)].
- The end of the interval is "To" months minus 6 if "To" months >=12; otherwise it is "To" months / 2.
- The beginning of the interval is "From" months minus 6 if "From" months >=12; otherwise it is "From" months / 2.

MLE of ELR

= [2,500 + 1,800 + ... + 5,300] / [10,000 × (0.50568 – 0) + 10,000 × (0.78509 – 0.50568) + ... + 18,000 × (0.43694 – 0)] = 24,100 / 38,738.09

= 0.622127

## Part d (1 point)

Calculate the value of the loglikelihood function at its maximum.

### Explanation

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2022s-q3-3.png)

- $c_{i}$ is the incremental payment.
- $\mu _{i}$ is the expected increment, which is the MLE of ELR times OLP times [G(at the end of the interval) minus G(at the beginning of the interval)].

The value of the loglikelihood function at its maximum is 169,550.97.

## Part e (1 point)

Calculate the total reserve for the four accident years combined.

### Explanation

- The total reserve is the total estimated ultimate minus the total payments.
- The total estimated ultimate is the total OLP times the MLE of ELR.

Total reserve = 0.622127 × (10,000 + 12,000 + 15,000 + 18,000) – 24,100

= 10,116.97
