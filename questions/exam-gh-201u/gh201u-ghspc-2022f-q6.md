---
id: "gh201u-ghspc-2022f-q6"
exam: "Exam GH-201U"
originally_exam: "Exam GHSPC"
topic: "Risk-Based Capital"
learning_objective: "Financial Statements"
difficulty: medium
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Risk-Based+Capital
  - Concepts/Regulatory+Capital
  - Concepts/State+and+Federal+Insurance+Regulation
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9d2bc09f3587b1149e8b29c075cb80b8f17c874544a0d899ea66c296cc073dd2
  sources:
    - "Exam GH 201-U curated past exam questions, pp. 108-109, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 157-159, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
    - "Exam GH 201-U curated past exam workbook, tabs LO3 Q14 and A14, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghspc-2022f-q6.md
---

## Part a (1 point)

Describe regulatory actions based on Total Adjusted Capital to Authorized Control Level (TAC-to-ACL) ratios.

### Explanation

150-200% Company Action Level – Company suggests changes to TAC/ACL. No regulator impact.

100-150% Regulatory Action Level – Regulator suggests changes, no potential for takeover.

70 -100% Authorized Control Level – Regulator suggests changes and may take control of the company.

&lt;70% Mandatory Control Level – Regulator must take control of the company.

### Examiner Report

Candidates performed very well on this part of the question.

## Part b (2 points)

You are given the following:

| Risk Category | $H_{0}$ | $H_{1}$ | $H_{2}$ | $H_{3}$ | $H_{4}$ | TAC |
|---|---|---|---|---|---|---|
| Company 1 | 10 | 60 | 200 | 16 | 30 | 75 |
| Company 2 | 5 | 40 | 175 | 12 | 22 | 85 |
| Company 3 | 15 | 32 | 100 | 6 | 10 | 250 |
| Company 4 | 8 | 21 | 75 | 6 | 8 | 50 |

(i) Calculate the TAC-to-ACL ratio for each company. Show your work.

(ii) Identify for each company what, if any, regulatory action needs to be implemented based on the TAC-to-ACL ratio.

### Explanation

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201u-ghspc-2022f-q6-1.png)

Company 1 had a ratio of 66%, this falls under mandatory control. The regulators take control of the company.

Company 2 had a ratio of 89%, this falls under regulatory action. Regulators will make suggestions and the company will implement them,

Company 3 had a ratio of 402%. This is above the company action level and will not result in regulator action.

Company 4 had a ratio of 112%. This falls under regulatory actions. Regulators will make suggestions and the company will implement them,

> [!note] Editor's note
> In (ii), Company 2's ratio of 89% is between 70% and 100%, which part (a) puts at the Authorized Control Level, not the Regulatory Action Level. The SOA's workbook also gives the Authorized Control Level.

### Examiner Report

Most candidates did well on this part of the question. If candidates missed points, it was usually because they made a mistake on the calculation. A common error was forgetting the 3% load or transposing the ratio.

## Part c (1 point)

The state in which you are currently employed has not adopted the Risk-Based Capital (RBC) Model Act. Previously, you were employed in a state that had adopted the RBC Model Act.

Recommend to your manager why your company should follow the RBC Model Act. Justify your response.

### Explanation

- If the company is a health insurance company, they file the orange blank and must file the RBC in the annual statement.
- Regulators like the RBC model act and like to know if the RBC is below 200%.
- Quasi-regulators like BCBS like the model act and may require the company to follow it if the company is affiliated with it.
- Also, it can be beneficial to know if your RBC is very high and outweighs your TAC. It can also indicate if a company is hoarding reserves/capital instead of improving products. This would be the case if the TAC is much higher than the RBC, resulting in very high ratio.

## Part d (2 points)

Describe differences in insurance risk factors between the Life and Health RBC formulas.

### Explanation

- Individual medical products – life RBC formulas have a 20% higher load for individual medical products due to the extra work needed to get regulatory approval for these products.
- Reserves-
  - Life RBC formula gets a 5% factor for all health related reserves whereas Health RBC formulas only get a 5% for LTC and disability reserves.
- Higher charges in life RBC formulas for life products than health formula.
- Higher charges in life RBC for LTC and disability products than health formula but similar after-tax consideration.
- Work Compensation is carved out for Health RBC formula.
- General formula differences:
  - In the life insurance formula, there are many more asset class risks
  - The biggest component of health is H2 or underwriting risk. For Life insurance it's interest rate and credit risks. This is because the nature of health is much more short term while life is long term so they face different risks.
  - Life insurance risk formula includes a catastrophic risk component
  - Health formula doesn't include reserves for the most part and assumes they are estimated properly
  - Life formula groups together some of the risks in the covariance portion of the formula (squares the sum of them)
  - Insurance risk is much bigger for health than life and includes management risk adjustment since risk can be reduced

### Examiner Report

Fewer candidates performed well on this part of the question. Most candidates described differences between the RBC formulas. Additional differences outlined in the text were needed to receive full credit.
