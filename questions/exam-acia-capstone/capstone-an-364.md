---
id: "capstone-an-364"
exam: "Exam ACIA-CAPSTONE"
topic: "Simulation Modeling"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: fill-in
bloom: apply
wiki_link:
  - Concepts/Simulation+Modeling
answer: "2|145000"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:6bab08f6a827f9e3ef6bfb3f0f690236e3f00980dd49cd95c830967d36daf1e8
  sources:
    - "White, SOA IFM-21-18, sha256:73b1e08232bea036a194edc8d09e5d758c99a84fa0c8756e2cc9637ebff9f277 — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-21-18-study-note.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-364.md
---

A spreadsheet simulates a year's profit on a small insurance product. Premiums less expenses are fixed at \$900,000. The number of claims has this distribution:

| Claims | Probability |
| ---: | ---: |
| 0 | 0.15 |
| 1 | 0.35 |
| 2 | 0.30 |
| 3 | 0.20 |

Each claim costs a normal amount with a mean of \$400,000 and a standard deviation of \$60,000. For each input, the simulation takes the first value whose cumulative probability is at least the random number.

In one trial the random number for the claim count is 0.62, and the standard normal values for the claim costs, used in order as needed, are 0.50, -1.25 and 0.80. The number of claims is {{1}} and the profit is \${{2}}.

## Explanation

**Blank 1: 2.** The cumulative probabilities are 0.15, 0.50, 0.80 and 1.00. The first one that is at least 0.62 is 0.80, for two claims.

**Blank 2: 145000.** The first two normal values are needed:

- The first claim costs ${}400{,}000 + 0.50(60{,}000) = \$430{,}000$.
- The second costs ${}400{,}000 - 1.25(60{,}000) = \$325{,}000$.
- The profit is ${}900{,}000 - 755{,}000 = \$145{,}000$.

Using all three normal values is a mistake, because there are only two claims in this trial. So is using the average claim of \$400,000, which would leave the variation in claim size out of the simulation.

Source: White, *Measures of Investment Risk, Monte Carlo Simulation, and Empirical Evidence on the Efficient Markets Hypothesis* (SOA IFM-21-18) (https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-21-18-study-note.pdf); Actuarial Notes, *Simulation Modeling*.
