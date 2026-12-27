---
id: "cas6i-an-110"
exam: "Exam 6I"
topic: "Financial Statement Presentation"
learning_objective: "Financial Reporting"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Financial+Statement+Presentation
  - Concepts/Financial+Statements
  - Concepts/Insurance+Service+Result
  - Concepts/Insurance+Finance+Income+or+Expenses
points: 1.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2c992df86191972f863b2628d4c071cc5ab0712656f7b0d9991736709a53d97d
  sources:
    - "IFRS 17 as adopted by Regulation (EU) 2021/2036, ¶80-90, sha256:c3fd00c0bff726d1886fffc0404815217cba23a84d155d681cfbf9fa631ec315 — https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-an-110.md
---

An insurer reports under IFRS 17 and has chosen to split insurance finance expenses between profit or loss and other comprehensive income (OCI). For the year, in \$ millions:

| Item | Amount |
| :--- | ---: |
| Insurance revenue | 640 |
| Insurance service expenses | 560 |
| Premiums paid to reinsurers for the year's coverage | 150 |
| Ceding commission, not contingent on claims | 30 |
| Claims recovered from reinsurers | 95 |
| Investment income | 48 |
| Total insurance finance expenses on contracts issued | 52 |
| Part of those expenses from the systematic allocation | 38 |
| Finance income from reinsurance held, all in profit or loss | 9 |

There are no other income or expenses.

## Part a (0.5 points)

Calculate the insurance service result, in \$ millions.

### Answer

55

### Explanation

A ceding commission that isn't contingent on claims reduces the premiums paid to the reinsurer:

$$
\begin{align*}
\text{Allocation of premiums paid} &= 150 - 30 = 120 \\
\text{Net expense from reinsurance held} &= 120 - 95 = 25 \\
\text{Insurance service result} &= 640 - 560 - 25 \\
&= 55
\end{align*}
$$

An answer of 25 leaves out the ceding commission, and 80 leaves out reinsurance.

## Part b (0.5 points)

Calculate profit before tax, in \$ millions.

### Answer

74

### Explanation

Only the systematic allocation of the finance expenses goes to profit or loss:

$$
\begin{align*}
\text{Net financial result} &= 48 - 38 + 9 = 19 \\
\text{Profit before tax} &= 55 + 19 = 74
\end{align*}
$$

An answer of 60 charges the full 52 to profit or loss, which is the other accounting policy choice.

## Part c (0.5 points)

Calculate the insurance finance expense shown in OCI, and explain how total comprehensive income before tax would change if the insurer had chosen not to split its finance expenses.

### Explanation

OCI shows the difference between the total and the systematic allocation, ${52} - 38 = 14$, an expense of \$14 million.

Total comprehensive income wouldn't change. It is ${74} - 14 = 60$ with the split. Without it, the full 52 goes to profit or loss, profit before tax is 60 and OCI is zero. The choice moves the \$14 million between the two statements.

Source: IFRS 17, paragraphs 80, 86, 88 and 90.
