---
id: "capstone-an-341"
exam: "Exam ACIA-CAPSTONE"
topic: "Efficient Frontier"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Efficient+Frontier
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:695e6d47013c8411703b84c5c7c54b770e27cd9c1fb88f48151963915450e590
  sources:
    - "https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-341.md
---

The risk-free rate is 2.5%. The market portfolio has an expected return of 8.5% and a standard deviation of 15%. An investor can lend and borrow at the risk-free rate and accepts a standard deviation of 21%. Which portfolio is best, and what is its expected return?

- A) 100% in the market portfolio, for 8.5%
- B) 71% in the market portfolio and 29% lent, for 6.8%
- C) 140% in the market portfolio with 40% borrowed, for 10.9%
- D) 140% in the market portfolio with 40% borrowed, for 11.9%
- E) Only the riskiest shares, chosen to reach 21%, for 8.5%

## Explanation

**C is correct.** A mix with weight $w$ in the market has a standard deviation of ${}15\% \times w$, so $w = 21/15 = 1.4$. The expected return is ${}2.5\% + 1.4(8.5\% - 2.5\%) = 10.9\%$, which lies on the capital market line.

**Why not the others:**

- **A**: This uses less risk than the investor accepts.
- **B**: This turns the ratio upside down: ${}15/21 = 71\%$. Its standard deviation is only 10.7%.
- **D**: This is ${}1.4 \times 8.5\%$ and leaves out the interest of ${}0.4(2.5\%) = 1.0\%$ on the loan.
- **E**: A portfolio of only the riskiest shares lies below the capital market line. It has risk that could be diversified away.

Source: The Nobel Prize, *Press release, Economic Sciences 1990* (https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/); Actuarial Notes, *Efficient Frontier*.
