---
id: "inv201-qfiqf-2021s-q12"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Option Greeks"
learning_objective: "Applications and Risks of Derivatives"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Option+Greeks
  - Concepts/Put+Option
  - Concepts/Call+Option
  - Concepts/Black-Scholes+Model
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:12c60d2236d2ecdb6ee4292b8139bacf4d443b43fe385c199e7818d504226952
  sources:
    - "SOA INV 201 curated past questions, Spring 2021, Question 12, PDF pp. 50-51, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Spring 2021, Question 12, PDF pp. 105-108, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2021s-q12.md
---

Exhibit I below shows the Greek of a European call option on a non-dividend-paying stock based on the Black-Scholes-Merton (BSM) model.

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q12-1.png)

## Part a (0.5 points)

Determine which Greek (Delta, Gamma, Vega, Rho, or Theta) Exhibit I represents. Justify your answer. (Here Theta is defined as the derivative of the option value with respect to the passage of time.)

### Explanation

Exhibit I shows Rho because:

i. Delta is bounded by 1;

ii. Gamma and Vega exhibit bell-shape around at-the-money stock price of \$100;

iii. Theta is negative;

Since none of the above pattern fits Exhibit I, it is Rho.

### Examiner Report

This question tests candidates' understanding of option Greeks.

Candidates performed as expected.

## Part b (2 points)

Draw "Line A" in Exhibit I to show the same Greek of a European put option that has the same parameters as the one in Exhibit I. Indicate the Greek value in "Line A" at stock price = 100. You need not show other values in "Line A" but comment on the slope of this line.

### Explanation

Line A (blue line)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q12-2.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q12-3.png)

### Examiner Report

Candidates performed below expectations on this part. Partial credit was given when a candidate's answer to part (b) is consistent with the answer to part (a), even though the answer to part (a) is incorrect.

## Part c (2 points)

Draw "Line B" in Exhibit I to show the same greek of a European put option that has the same parameters as in Exhibit I, except that the time-to-maturity is 1 month. Indicate the Greek value in "Line B" at stock price = 85. You need not show other values in "Line B" but comment on the slope of this line.

### Explanation

Line B (red line)

For 1 month maturity, at stock price =85:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q12-4.png)

> [!note] Editor's note
> For the put struck at 100 with the stock at 85, $d_2$ is -2.815 and $N(-d_2)$ is 0.9976, not -0.8126 and 0.7918. The value printed, 8.30, uses the right figures. In the chart in part b, line B should be labelled one month, not three.

### Examiner Report

Candidates performed below expectations on this part. Partial credit was given when a candidate's answer to part (b) is consistent with the answer to part (a), even though the answer to part (a) is incorrect.

## Part d (1.5 points)

Exhibit II below shows Vega and Gamma for a European option on a non-dividend-paying stock. These Greek values are derived from the BSM model with the same strike price, volatility, interest rate, and time-to-maturity as in Exhibit I.

Exhibit II: Vega and Gamma with respect to the underlying stock price

| Stock price | 60 | X |
|---|---|---|
| Vega (shown as the change in the option value to 1 percentage point change of the volatility, e.g., from 25% to 26%) | 0.2401 | 0.2548 |
| Gamma | 0.0267 | 0.0159 |

Determine the stock price X in Exhibit II.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2021s-q12-5.png)

### Examiner Report

Candidates performed below expectations on this part.

Note: The Vega and Gamma values in Exhibit II are derived in the same manner as the Rho in Exhibit I, but they are not based on the option parameters in Exhibit I. Nevertheless, credit was given if X was solved correctly by using the option parameters in Exhibit I.
