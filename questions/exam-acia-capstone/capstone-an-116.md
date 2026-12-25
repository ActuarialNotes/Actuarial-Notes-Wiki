---
id: "capstone-an-116"
exam: "Exam ACIA-CAPSTONE"
topic: "Interest Rate Component"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Interest+Rate+Component
answer: "1.76"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:879f456c095f462501bd564f25223fe05d613e68226b7a1959cddf126bb8e281
  sources:
    - "Bean, Determinants of Interest Rates (SOA study note FM-26-17), section 3, sha256:da8843eec15c93a271c0d75736343f17d32f71f4e80324c36b7da9a214940b90 — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-116.md
---

A lender makes one-year loans to small businesses. Each year, 3% of the borrowers default at the end of the year. The lender then recovers 45% of the principal and interest owed. The one-year rate on a loan with no default risk is 5%.

Calculate the default risk premium at which the lender's expected return is 5%. Give your answer in percentage points, to two decimal places.

## Explanation

For each dollar owed, the lender expects ${}1 - 0.03(1 - 0.45) = 0.9835$. The loan rate $i$ has to satisfy

$$
(1 + i)(0.9835) = 1.05
$$

- ${}i = 1.05/0.9835 - 1 = 6.76\%$.
- The premium is ${}6.76\% - 5.00\% = 1.76$ percentage points.

**Common wrong entries**

- **1.65** is ${}0.03 \times 0.55$. It leaves out the interest that is lost along with the principal.
- **3.25** assumes nothing is recovered: ${}1.05/0.97 - 1 = 8.25\%$.
- **6.76** is the loan rate, not the premium.

Source: Bean, [*Determinants of Interest Rates*](https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-determinants-interest-rates.pdf) (Society of Actuaries study note FM-26-17, 2017), section 3, on compensation for default risk.
