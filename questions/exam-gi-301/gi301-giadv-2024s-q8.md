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
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:626444fbb0bf31ccec4c758bbee16a6b0947b24518cc54b412374d97df0e1a5d
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2024, Q8, pp. 62-63, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2024, Q8, pp. 75-76, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S24ADVQ08, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S24ADVQ08, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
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

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S24ADVQ08*.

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

> [!note] Editor's note
> In (ii), each term is squared before the terms are added, as in (i). The coefficient of variation is $\frac{\sqrt{\sum (CE(i) \times CoV(i))^2}}{\sum CE(i)}$, using each class's external systemic risk $CoV(i)$.

### Examiner Report

ISR = Internal Systemic Risk, ESR = External Systemic Risk,

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024s-q8-5.png)
