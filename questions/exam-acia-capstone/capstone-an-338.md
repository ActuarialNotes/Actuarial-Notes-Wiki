---
id: "capstone-an-338"
exam: "Exam ACIA-CAPSTONE"
topic: "Short Selling"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: matching
bloom: analyze
wiki_link:
  - Concepts/Short+Selling
  - Concepts/Derivative+Instrument
  - Concepts/Payoff
answer: "1C 2E 3A 4D"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:53d23866ca91e8595d41a0cf0dbad4c3fa0e14732397a0915164e3a8aedc58d1
  sources:
    - "SOA, Exam IFM Derivatives Sample Questions and Solutions, sha256:cc7a79d610e7057202ab0ac5c7164f6ff997459341fdcdbefbd9f81cff13f29b — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-derivatives-questions-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-338.md
---

Match each position on a share to its payoff at expiry, before any premiums. $S$ is the share price at expiry and $K = 40$. One payoff is not used.

## Items
1. The short party of a forward contract with a forward price of \$40
2. The writer of a put option with a strike of \$40
3. The holder of a put option with a strike of \$40
4. The writer of a call option with a strike of \$40

## Matches
- A) Gains when $S$ falls below 40, and never pays anything
- B) Gains when $S$ rises above 40, and never pays anything
- C) Gains when $S$ falls below 40, and pays when it rises above 40
- D) Pays when $S$ rises above 40, and never receives anything
- E) Pays when $S$ falls below 40, and never receives anything

## Explanation

**Item 1: C.** The short party sells at \$40 whatever the price, so its payoff is ${}40 - S$, which can have either sign.

**Item 2: E.** The writer has to buy at \$40 when the share is worth less. The payoff is $-\max(40 - S, 0)$. The writer is short the option but gains when the share rises, so the position is long the share in effect.

**Item 3: A.** The payoff is $\max(40 - S, 0)$. The holder is long the option and short the share in effect.

**Item 4: D.** The payoff is $-\max(S - 40, 0)$.

Payoff B belongs to the holder of a call. The premium that each writer received isn't part of the payoff.

Source: SOA, *Exam IFM Derivatives Sample Questions and Solutions* (https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-derivatives-questions-solutions.pdf); Actuarial Notes, *Short Selling* and *Payoff*.
