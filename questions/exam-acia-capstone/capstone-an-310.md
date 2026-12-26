---
id: "capstone-an-310"
exam: "Exam ACIA-CAPSTONE"
topic: "Factor Model"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Factor+Model
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:7fd8c9f5c09424a1403fda4b78df0a02419f0fa37ef8a6705947ace34a6a4c09
  sources:
    - "Kogan and Wang, 15.415x Lecture 7: Arbitrage Pricing Theory, sha256:004d570ce8bb781be23e45fa22e251ed89472f212753928d0a4e774b1d384650 — https://courses.edx.org/assets/courseware/v1/188cac18ccf077b2bc1a5a9dae8f1f46/asset-v1:MITx+15.415.1x+3T2022+type@asset+block/Lec_07.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-310.md
---

An analyst describes a bank's share with this factor equation, where $F_{GDP}$ is the surprise in economic growth and $F_{INT}$ is the surprise in interest rates:

$$R = E(R) + 0.9\,F_{GDP} - 1.4\,F_{INT} + \varepsilon$$

The risk-free rate is 3.0%. The risk premium is 4.0% for the growth factor and $-1.5\%$ for the interest rate factor.

## Part a (2 points)

Identify the factor betas and the firm-specific component. Explain what the beta of $-1.4$ says about the share.

### Explanation

- The factor betas are 0.9 on growth and $-1.4$ on interest rates.
- The firm-specific component is $\varepsilon$. It is the part of the return from events at this bank alone, has a mean of zero and is uncorrelated with the factors.
- The beta of $-1.4$ means that if interest rates turn out one point higher than expected, the share returns about 1.4 points less, other things being equal.

## Part b (2 points)

Calculate the expected return that the model requires on the share.

### Answer
8.7%

### Explanation

$$3.0\% + 0.9(4.0\%) + (-1.4)(-1.5\%) = 3.0\% + 3.6\% + 2.1\% = 8.7\%$$

A negative beta times a negative premium adds to the return. The share does badly when rates jump, and investors are paid for that.

## Part c (2 points)

The analyst's own forecast for the coming year had been an expected return of 7.0%. In that year, growth was 1.5 points above expectations and interest rates were 0.5 points below. The bank also sold a business, which added 2.0% to its return. Calculate the actual return and the part of it that a diversified investor could not have avoided through diversification.

### Answer
Actual return 11.05%; factor surprises contributed 2.05%

### Explanation

- The factors contributed ${}0.9(1.5\%) - 1.4(-0.5\%) = 1.35\% + 0.70\% = 2.05\%$.
- The return was ${}7.0\% + 2.05\% + 2.0\% = 11.05\%$.
- The 2.05% comes from factors that affect many companies, so it stays in a diversified portfolio of similar shares. The 2.0% is firm-specific, and gains and losses of that kind average out across many holdings.

Source: Kogan and Wang, *15.415x Lecture 7: Arbitrage Pricing Theory* (https://courses.edx.org/assets/courseware/v1/188cac18ccf077b2bc1a5a9dae8f1f46/asset-v1:MITx+15.415.1x+3T2022+type@asset+block/Lec_07.pdf); Actuarial Notes, *Factor Model*.
