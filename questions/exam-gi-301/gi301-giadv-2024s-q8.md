---
id: "gi301-giadv-2024s-q8"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Risk Margin"
learning_objective: "Risk Margins for Unpaid Claims"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Risk+Margin
  - Concepts/Internal+Systemic+Risk
  - Concepts/External+Systemic+Risk
points: 4
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:cc7a390d2a87005eb76831842eccc5aa9c1f232be6131329f8160755503b1902
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2024s-q8.md
---

You are calculating a risk margin for an insurance company with two lines of business using the method set out in "A Framework for Assessing Risk Margins."

| Line of Business | Central Estimate (in millions) Outstanding claims (OSC) | Premium liabilities (PL) |
|---|---|---|
| Auto | 24 | 50 |
| Home | 16 | 30 |

| Line of Business | Coefficient of Variation (CoV) Internal Systemic Risk OSC | PL | External Systemic Risk OSC | PL |
|---|---|---|---|---|
| Auto | 4.0% | 6.0% | 8.0% | 5.0% |
| Home | 10.0% | 12.5% | 6.0% | 10.0% |

| | Internal systemic risk correlation matrix | | | |
|---|---|---|---|---|
| | Auto OSC | Auto PL | Home OSC | Home PL |
| Auto OSC | 100% | 50% | 25% | 0% |
| Auto PL | 50% | 100% | 25% | 0% |
| Home OSC | 25% | 25% | 100% | 0% |
| Home PL | 0% | 0% | 0% | 100% |

- The total independent risk CoV for the company's insurance liabilities is 4.5%.
- For external systemic risk, assume there is no correlation between lines of business and between the components of insurance liabilities (OSC and PL).
- The three sources of uncertainty (independent risk, internal systemic risk, and external systemic risk) are assumed to be mutually independent.
- Assume that the underlying distribution of insurance liabilities for this company is the Normal distribution.
- The z-value of the 80th percentile of the Normal distribution is 0.8416.

## Part a (1 point)

Describe two considerations why correlation effects exist within internal systemic risk.

### Explanation

The correlation between valuation classes may be caused by the "same actuary effect" and the use of the same template or valuation models across different valuation classes.

There may be linkages between the premium liability methodology and outcomes from the outstanding claim valuation, which contributes to the correlation effects between outstanding claim and premium liabilities.

### Examiner Report

This question tested a candidate's understanding of risk margins as set out in Marshall. This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The model solution is an example of a full credit solution.

## Part b (3 points)

Calculate the following for the company:

(i) Total internal systemic risk CoV

(ii) Total external systemic risk CoV

(iii) Total consolidated CoV for all sources of risk

(iv) Risk margin at the 80% adequacy level

### Explanation

(i) Calculate the ISR variances for both OSC and PL, for both Auto and Home as (CE × ISR CoV$)^{2}$

ISR covariance for (Auto OSC, Auto PL) is calculated as follows

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024s-q8-1.png)

× CE(Auto OSC) × CE(Auto PL)

ISR covariances for (Auto OSC, Home OSC) and (Auto PL, Home OSC) are calculated similarly. Note that Home PL has no correlation with the other Line-Liability combinations, so it may be excluded from the ISR covariance calculations.

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024s-q8-2.png)

(ii)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024s-q8-3.png)

(iii) Total Consolidated CoV

= [Independent risk $\mathrm{CoV}^{2}$ + Total ISR $\mathrm{CoV}^{2}$ + Total ESR $\mathrm{CoV}^{2}$]${}^{1/2}$

(iv)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024s-q8-4.png)

### Examiner Report

ISR = Internal Systemic Risk, ESR = External Systemic Risk,

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024s-q8-5.png)
