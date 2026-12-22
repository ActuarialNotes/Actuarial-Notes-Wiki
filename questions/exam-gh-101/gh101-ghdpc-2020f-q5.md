---
id: "gh101-ghdpc-2020f-q5"
exam: "Exam GH-101"
originally_exam: "Exam GHDPC"
topic: "Actuarial Assumptions"
learning_objective: "Manual Rates"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Actuarial+Assumptions
  - Concepts/Manual+Rate
  - Concepts/Adverse+Selection
points: 6
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:ea265e3035b64c2ac7681c4b8b1185c51bce0b838cc778209e74ec3792087080
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-101/gh101-ghdpc-2020f-q5.md
---

Your Eyes and Smiles Insurance Company (Your Eyes), a leading provider of dental and vision benefits, offers managed care and indemnity programs. Your Eyes plans to expand its presence in the individual dental market in 2020. As a result, Your Eyes is revising its product suite to better suit the individual market.

You are given:

- 2020 claims trend: 5%
- An expected claims cost table, providing projected allowed claims for a plan with no deductible or maximum

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh101-ghdpc-2020f-q5-1.png)

## Part a (3 points)

Calculate the value of the following deductibles in 2020:

(i) \$50

(ii) \$100

Show your work.

### Explanation

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh101-ghdpc-2020f-q5-2.png)

Value of claims with no deductible: \$162

Value of claim cost in excess of \$50 = \$157 – (\$50 x 60%) = \$127

Value of claim cost in excess of \$150 = \$136 – (\$150 x 30%) = \$91

Value of \$50 deductible = \$162 - \$127 = \$35

Value of \$150 deductible = \$162 - \$91 = \$71

Value of \$100 deductible = \$35 + 1/2 x (\$71 - \$35) = \$53

### Examiner Report

Candidates struggled with parts (a) and (b) but performed well on part (c). Parts (a) and (b) required the candidate to perform a series of calculations in order to arrive at the answer. Partial credit was given if candidates performed some of the calculations correctly, even if the final answer was incorrect.

Candidates struggled more with the \$100 deductible than the \$50 deductible. Many candidates attempted to calculate the value of the \$100 deductible directly by making assumptions about the claims within the \$50-\$150 corridor. Instead, candidates should have calculated the value of a \$150 deductible and then interpolated between the \$50 and \$150 deductible values.

## Part b (2 points)

Current provider discounts, expected cost, and utilization are provided in the following exhibits

**Provider Discount**

| Network | Discount | Penetration |
|---|---|---|
| Tight | 35% | 40% |
| Broad | 20% | 65% |
| 90th Percentile | 5% | N/A |

| Tight Network Services Class | Tight Network: 2019 Annual Services per 1,000 Members | Tight Network: 2019 Avg Cost per Service |
|---|---|---|
| Class I | 4,500 | \$75 |
| Class II | 1,500 | \$238 |
| Class III | 500 | \$2,500 |

Your Eyes is reviewing its provider contracts and benefit structures.

You are given:

- No deductible
- No benefit maximum
- The Tight Network Provider Discount increases to 40%
- The following benefit structure:

| Class I Coinsurance | Class II Coinsurance | Class III Coinsurance |
|---|---|---|
| 0% | 20% | 50% |

Calculate the 2020 net benefit cost. Show your work.

### Explanation

| | (1) Annual Services per 1k Members | (2) Avg Cost per Service | (3) New Cost Per Service= (2) \* (1 - 40%) / (1 - 35%) | (4) New Gross PMPM Benefit Cost= (1) / 1k \* (3) / 12 | (5) Preferred Provider Coins | (6) Value of Cost sharing= (4) \* (5) | (6) Net Benefit Cost PMPM= (4) - (6) |
|---|---|---|---|---|---|---|---|
| Class I | 4,500 | \$75 | \$69.23 | \$25.96 | 0% | \$0.00 | \$25.96 |
| Class II | 1,500 | \$238 | \$219.69 | \$27.46 | 20% | \$5.49 | \$21.97 |
| Class III | 500 | \$2,500 | \$2,307.69 | \$96.15 | 50% | \$48.08 | \$48.08 |
| Subtotal | | | | \$149.58 | | \$53.57 | \$96.01 |

### Examiner Report

Most candidates performed poorly on this part of the question. Many candidates did not back out the 2019 provider discount (35%) from the 2019 average costs before applying the 2020 provider discount (40%). Some candidates also struggled to correctly apply the utilization rates in calculating the net benefit cost, perhaps not realizing that utilization was provided at an annual rate per 1,000 members.

## Part c (1 point)

Recommend cost mitigation strategies to limit antiselection risk for dental insurance. Justify your response.

### Explanation

I recommend the following mitigation strategies:

- Extend waiting period. Typically 3 months, might extend it to 6-9 months to further reduce antiselection.
- Increase cost sharing for certain procedures. Introduce deductible to class II and class III to avoid patients choosing to have higher level services performed unless necessary.
- Introduce some lower cost benefits, such as oral cancer screening to have early detection and lower the overall treatment cost
- Introduce benefit max, so the increased liability will deter the patients from seeking services rendered when not medically necessary.

### Examiner Report

Most candidates performed well on this part of the question. For full credit, candidates needed to provide at least 3 strategies with definitions or explanations about how the strategies mitigate antiselection. Credit was given for strategies found in the source material beyond those listed here.
