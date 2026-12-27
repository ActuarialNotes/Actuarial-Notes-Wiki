---
id: "capstone-an-102"
exam: "Exam ACIA-CAPSTONE"
topic: "Sinking Fund"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Sinking+Fund
answer: "75209"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:7f00761bc879c0d9c7bd95d369d23062965688077b876af35d9f194f0e312afd
  sources:
    - "Olivier, Business Math (LibreTexts), 14.4 Debt Retirement and Amortization, sha256:c557c2552d31b26baea9fbbf20e20d9d90c0e5020f25f4de469a91658f370045 — https://math.libretexts.org/Bookshelves/Applied_Mathematics/Business_Math_%28Olivier%29/14%3A_Bonds_and_Sinking_Funds/14.04%3A__Debt_Retirement_and_Amortization"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-102.md
---

A borrower can afford to pay \$9,000 at the end of each year for 12 years. Each payment covers interest on a loan at 5.5% and a level deposit into a sinking fund that earns 4.5%. The fund repays the whole loan after 12 years.

Calculate the largest loan the borrower can take. Give your answer in dollars, rounded to the nearest dollar.

## Explanation

If the loan is $L$, each payment is

$$
0.055L + \frac{L}{s_{\overline{12}|0.045}} = 9{,}000
$$

- ${}s_{\overline{12}|0.045} = 15.464032$, so its reciprocal is ${}0.064666$.
- ${}L = 9{,}000/(0.055 + 0.064666) = 75{,}209.21$.

The loan is **\$75,209**.

**Common wrong entries**

- **77,567** is ${}9{,}000\,a_{\overline{12}|0.055}$, the loan that level payments at 5.5% would repay. It treats the deposits as if they earned the loan rate.
- **82,067** is ${}9{,}000\,a_{\overline{12}|0.045}$, which charges the loan at the fund rate.

Source: Olivier, [*Business Math: A Step-by-Step Handbook*](https://math.libretexts.org/Bookshelves/Applied_Mathematics/Business_Math_%28Olivier%29/14%3A_Bonds_and_Sinking_Funds/14.04%3A__Debt_Retirement_and_Amortization), section 14.4, on the annual cost and book value of a debt.
