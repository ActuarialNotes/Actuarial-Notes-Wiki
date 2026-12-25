---
id: "f2fie-an-221"
exam: "Exam F2FIE"
topic: "Two-Factor Gaussian Model"
learning_objective: "Advanced option pricing"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Two-Factor+Gaussian+Model
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:a13403da1adbcb895278527506163add449af903bd3fc900f69601f4a8fad9fe
  sources:
    - "The Gauss2++ Model, sha256:ff9b2c04ea51f4ee4c4334e4d1ba99602ee001b5b13bddb5c8fd956b6760ec7b — https://arxiv.org/pdf/2006.08004"
    - "Sabbioni, Restelli and Prampolini, Fast Direct Calibration of Interest Rate Derivatives Pricing Models, sections 1 and 5, sha256:c0e93baf05652c77f996ecae303e97d7278a11879429aaa2e178cc5d49535a69 — https://re.public.polimi.it/retrieve/e0c31c12-a0b7-4599-e053-1705fe0aef77/3383455.3422534.pdf"
    - "Choi and Kang, How to calibrate Gaussian two-factor model using swaption, PLoS ONE 18(2) (2023), abstract and conclusion, sha256:e08c7436eccb2e7f178499c12d8849df3b00e86b7ac40e92cdc36e16ed236afa — https://scholarworks.bwise.kr/hanyang/bitstream/2021.sw.hanyang/184963/1/journal.pone.0280829.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-221.md
---

A quantitative team fits a G2++ model each week to at-the-money swaptions. The parameters from three weeks in a row are below. The yield curve and the swaption volatilities hardly changed.

| Week | $a$ | $b$ | $\sigma$ | $\eta$ | $\rho$ | Average pricing error |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 0.52 | 0.041 | 1.21% | 0.94% | -0.71 | 0.9% |
| 2 | 0.33 | 0.052 | 1.21% | 1.13% | -0.80 | 0.9% |
| 3 | 0.61 | 0.038 | 1.15% | 0.90% | -0.68 | 1.0% |

## Part a (2 points)

Explain what the table shows about the calibration.

### Explanation

**Sample answer**

Very different parameters give nearly the same error, so the swaptions used don't pin the parameters down. The error function is flat in some directions, or has several low points. In week 2 a slower $a$ and a larger $\eta$ are offset by a correlation nearer to -1, so the swaption prices are nearly the same as in the other weeks.

**What earns credit:** equal fits from different parameters, and offsetting between $a$, $\eta$ and $\rho$.

## Part b (2 points)

Explain why this matters to a dealer who hedges with the model, although the swaptions are priced well every week.

### Explanation

**Sample answer**

Hedge ratios come from how the model says rates move, which depends on the parameters. A jump from week 1 to week 2 changes the hedges when the market hasn't moved, and the trades cost money. Prices of products that weren't in the fit, such as options on the slope of the curve, depend heavily on $\rho$. They would also jump.

**What earns credit:** unstable hedges, and unstable prices for products outside the fitted set.

## Part c (3 points)

Recommend three ways to improve the calibration.

### Explanation

**Sample answer**

1. Add instruments that carry information on correlation, such as caps as well as swaptions, or options on the slope.
2. Limit the parameters to reasonable ranges, or set the two speeds of mean reversion first and fit only the volatilities and $\rho$.
3. Start each week from last week's values and add a penalty for moving away from them. From time to time, run a global search from many starting points to see if a much better fit exists.

**What earns credit:** three distinct steps, each with a reason.

Source: Sabbioni, Restelli and Prampolini, [*Fast Direct Calibration of Interest Rate Derivatives Pricing Models*](https://re.public.polimi.it/retrieve/e0c31c12-a0b7-4599-e053-1705fe0aef77/3383455.3422534.pdf), on local minima and global search, for Parts a and c; Choi and Kang, [*How to calibrate Gaussian two-factor model using swaption*](https://doi.org/10.1371/journal.pone.0280829) (2023), on setting the speeds first, for Parts a and c. The hedging argument in Part b and the figures are the solution's own.
