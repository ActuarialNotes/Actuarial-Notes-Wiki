---
id: "f3ret-an-004"
exam: "Exam F3RET"
topic: "Concentration Risk"
learning_objective: "Risk categories and risk identification"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Concentration+Risk
  - Concepts/Specific+Risk
  - Concepts/Systemic+Risk
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:3664affc29d9ed519c228987169eb6ea06490fc77298ef7ec4b74028863668f1
  sources:
    - "CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), Appendix A, p. 37 (concentration, market risk), sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-004.md
---

A pension fund's share portfolio is described by a simple model. Every share has the same exposure to the market, with a standard deviation of 16% a year. Each share also has its own independent risk, with a standard deviation of 30%.

## Part a (2 points)

Calculate the standard deviation of a portfolio of 60 shares held in equal amounts, as a percentage to one decimal place.

### Answer

16.5

### Explanation

Equal holdings leave ${}1/60$ of the variance that is specific to each share:

$$\sqrt{0.16^2 + \frac{0.30^2}{60}} = \sqrt{0.0256 + 0.0015} = 16.5\%$$

The specific part has almost disappeared. Adding more shares can't take the result below 16%.

## Part b (2 points)

One holding now makes up 25% of the portfolio, and the other 59 shares make up the rest in equal amounts. Calculate the standard deviation, and the number of equal holdings that would give the same result.

### Explanation

With weights $w_k$, the specific variance is ${}0.30^2 \sum w_k^2$:

$$\sum w_k^2 = 0.25^2 + \frac{0.75^2}{59} = 0.0720$$

$$\sqrt{0.0256 + 0.09 \times 0.0720} = 17.9\%$$

The equivalent number of equal holdings is ${}1/0.0720 = 13.9$, or about 14. The portfolio has 60 names and the diversification of 14.

## Part c (3 points)

The investment manager says, "We hold 60 shares, so the only risk left is the market." Assess the statement. In your answer, say what the model leaves out about a crisis in the financial system.

### Explanation

Points to make:

- The statement is true only when no holding is large. A count of names doesn't measure concentration.
- Diversification removes specific risk, and no number of holdings removes the shared risk.
- In a systemic crisis, institutions fail or sell together. Losses that the model treats as independent become shared.

**Sample answer.** The statement would be close to true for equal holdings, where the total is 16.5% and the market alone is 16%. With 25% in one share it's wrong. The specific risk of that company alone is ${}0.25 \times 30\% = 7.5\%$ of the portfolio. The model also assumes that each share's own risk is independent of the others. In a systemic crisis, banks and other firms that are linked can fall together, and forced sales push down prices across the market. The benefit of holding 60 shares is then smaller than the model says, at the time when the plan needs it most. I would set a limit on any single holding and test a scenario in which several holdings fail together.

Source: Actuarial Notes, *Specific Risk*, *Concentration Risk* and *Systemic Risk*.
