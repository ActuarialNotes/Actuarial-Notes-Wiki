---
id: "capstone-an-308"
exam: "Exam ACIA-CAPSTONE"
topic: "Capital Asset Pricing Model"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Capital+Asset+Pricing+Model
  - Concepts/Correlation
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:9bd626dd2cb6528ab98e557ef5ff11ca57fa7cfbcfad075f23dde9f696936da5
  sources:
    - "https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-308.md
---

A share's return has a standard deviation of 32% and a correlation of 0.45 with the market. The market's return has a standard deviation of 18%. The risk-free rate is 2.5% and the market risk premium is 5.5%. What return does the capital asset pricing model require on the share?

- A) 5.0%
- B) 6.9%
- C) 8.0%
- D) 8.9%
- E) 12.3%

## Explanation

**B is correct.** The beta is ${}0.45 \times 32/18 = 0.80$, and the required return is ${}2.5\% + 0.80(5.5\%) = 6.9\%$.

**Why not the others:**

- **A**: This uses the correlation of 0.45 as the beta. Beta also depends on how volatile the share is relative to the market.
- **C**: This is the expected return on the market, whose beta is 1. The share is more volatile than the market but has less market risk.
- **D**: This multiplies the beta by 8.0%, the market's whole return, and not by the premium.
- **E**: This uses the ratio of standard deviations, ${}32/18$, as the beta. It counts the share's total risk, including the part that can be diversified away.

Source: The Nobel Prize, *Press release, Economic Sciences 1990* (https://www.nobelprize.org/prizes/economic-sciences/1990/press-release/); Actuarial Notes, *Capital Asset Pricing Model*.
