---
id: "capstone-an-146"
exam: "Exam ACIA-CAPSTONE"
topic: "Price Inflation"
learning_objective: "A2. Financial mathematics"
difficulty: easy
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Price+Inflation
  - Concepts/Real+Rate+of+Interest
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:b9aded12083bfed3ba8164302f7ed569be1438bcba319efe4b072f5674ccbc7a
  sources:
    - "Bean, Determinants of Interest Rates (SOA study note FM-26-17), section 3.3, sha256:da8843eec15c93a271c0d75736343f17d32f71f4e80324c36b7da9a214940b90 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-146.md
---

A consumer price index rises from 160 to 164 over a year. In the same year, a savings account pays an annual effective rate of 5%.

By how much does the account increase the saver's purchasing power over the year?

- A) 1.00%
- B) 2.44%
- C) 2.50%
- D) 5.00%
- E) 7.63%

## Explanation

Inflation is ${}164/160 - 1 = 2.5\%$. The real rate of interest is

$$
\frac{1.05}{1.025} - 1 = 2.44\%
$$

The answer is **B**.

**Why not the others**

- **A** subtracts the four-point rise in the index from the interest rate. Index points aren't percentages unless the index starts at 100.
- **C** subtracts inflation from the interest rate, which is an approximation. The interest earned is also worth less after prices rise.
- **D** is the nominal rate.
- **E** multiplies by ${}1.025$ instead of dividing.

Source: Bean, [*Determinants of Interest Rates*](https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf) (Society of Actuaries study note FM-26-17, 2017), section 3.3, on interest rates with known inflation.
