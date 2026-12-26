---
id: "capstone-an-165"
exam: "Exam ACIA-CAPSTONE"
topic: "Policyholder Dividend"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Policyholder+Dividend
answer: "D"
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:4dde943fc519b7bc21a5ac8fd2455a4b291875ce1c9f8f6e58e37fa80649413c
  sources:
    - "Society of Actuaries Research Institute, Mechanics of Dividends (2022), pp. 8, 11 and 12, sha256:09bedebb06253858d6bdc703c82e2b995229c328c467a535b486edb53a0550c0 — https://www.soa.org/globalassets/assets/files/resources/research-report/2022/mechanics-dividends.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-165.md
---

A participating whole life policy pays \$100,000 on death. An insurer sets the dividend at the end of the year from three sources: interest, mortality and expenses.

| Item | Assumed in the reserve or premium | Used for the dividend |
| --- | ---: | ---: |
| Interest rate | 3.0% | 4.2% |
| Mortality rate | 0.006 | 0.005 |
| Expenses, at the end of the year | \$30 | \$22 |

The reserve was \$5,000 at the start of the year and is \$5,600 at the end. The net premium, paid at the start of the year, is \$400. Interest is earned on the opening reserve and the net premium.

What is the dividend?

- A) \$72.80
- B) \$102.40
- C) \$162.40
- D) \$167.20
- E) \$172.80

## Explanation

The answer is **D**.

- Interest: $(0.042 - 0.030)(5{,}000 + 400) = 64.80$
- Mortality: $(0.006 - 0.005)(100{,}000 - 5{,}600) = 94.40$
- Expenses: ${}30 - 22 = 8.00$

The dividend is ${}64.80 + 94.40 + 8.00 = 167.20$. The mortality part uses the amount at risk, because the insurer already holds the reserve when a claim is paid.

**Why not the others**

- **A** leaves out mortality.
- **B** leaves out interest.
- **C** leaves the premium out of the interest part.
- **E** applies the mortality saving to the whole death benefit.

Source: Society of Actuaries Research Institute, [*Mechanics of Dividends*](https://www.soa.org/globalassets/assets/files/resources/research-report/2022/mechanics-dividends.pdf) (2022), section 2.3.1, p. 8, and the three factor formula, p. 11.
