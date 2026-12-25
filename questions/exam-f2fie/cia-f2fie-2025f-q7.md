---
id: "cia-f2fie-2025f-q7"
exam: "Exam F2FIE"
topic: "Interest Rate Model"
learning_objective: "Advanced option pricing"
difficulty: hard
type: multi-part
year: 2025
session: Fall
wiki_link:
  - Concepts/Interest+Rate+Model
  - Concepts/Affine+Term+Structure+Model
  - Concepts/Deterministic-Shift+Extension
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:e00fa4d2b7b41c5e893dc595f10d4d3cf6cd9b13403ab45cbc13641ce48d9a35
  sources:
    - "CIA, Exam F2FIE, Fall 2025: exam paper p.12-13; sample solutions p.12; sample solutions workbook, sha256:f1c3f0c544d147c2e64ca20247bf091aa5833eb51084bac81ec8f069178e2afb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837781&fid=837782"
    - "Brigo and Mercurio, On deterministic-shift extensions of short-rate models, introduction and section 3, sha256:1f7cb1cd323efd44ce54b08326e9ed02a6e291476d3243c11599aebf8718c4f4 — https://www.ma.imperial.ac.uk/~dbrigo/detshiftrep.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/cia-f2fie-2025f-q7.md
---

ABC Life (ABC) seeks to develop a stochastic interest rate model for its comprehensive valuation purposes, focusing on accurate pricing of bonds within its asset portfolio and market-consistent pricing of complex embedded options embedded within its insurance liabilities.

Characteristics of asset side

ABC manages a \$50-billion investment portfolio, mainly in fixed-income securities:

- Government of Canada bonds: These bonds provide steady coupon payments (2-30 years maturity) and form the base for liability matching.
- Provincial and corporate bonds: These bonds offer higher yields but add credit spread risk, making valuations more sensitive to interest rate changes.
- Mortgage-backed securities: These bonds have uncertain cash flows due to prepayment risk (low rates speed up repayments, while high rates extend duration).
- Bond prices move with interest rates through duration and convexity, directly affecting surplus and capital ratios.

Characteristics of liability side

ABC has liabilities with long-term and uncertain cash flows, heavily influenced by interest rates.

- Traditional whole life insurance: This product pays death benefits with uncertain timing.
- Individual annuities: These products require monthly payments for life, creating longevity and interest rate risks.
- Universal life insurance: This product allows flexible premiums with a 3% interest rate crediting minimum guarantee.
- Variable annuities: These products include embedded options such as guaranteed minimum death benefits (GMDBs) and guaranteed minimum withdrawal benefits (GMWBs) that rise in value with higher volatility and lower interest rates, requiring stochastic interest rate modelling.

Criteria of model selection

ABC has established four critical criteria for interest rate model selection:

- The model must guarantee positive interest rates under all scenarios, preventing inconsistencies in long-term liability valuations.
- The model should have an affine term structure and a closed-form solution for bond prices and basic option valuations to ensure computational efficiency for daily operations and transparent audit trails.
- The model should have an exact reproduction of the current Government of Canada yield curve, eliminating basis risk between market prices and model valuations.
- The model should contain mean-reverting behaviour that provides realistic long-term projections essential for 30-plus-year annuity obligations and regulatory reserving requirements.

Your associate proposes using one of the following three interest rate models for ABC's comprehensive valuation purposes:

Cox-Ingersoll-Ross (CIR) model

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2fie-2025f-q7-1.png)

Dothan model

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2fie-2025f-q7-2.png)

Vasicek model

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2fie-2025f-q7-3.png)

Where:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2fie-2025f-q7-4.png)

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2fie-2025f-q7-5.png)

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2fie-2025f-q7-6.png)

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2fie-2025f-q7-7.png)

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2fie-2025f-q7-8.png)

## Part a (3 points)

Critique the three interest rate models above in terms of the criteria for model selection. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The vasicek model does not guarantee positive interest rates under all scenarios. Remember that the vasicek model assumes that instantaneous rates evolve as an ornstein Uhlenbeck process. Rates under the vasicek model DO have an affine term structure (and therefore obviously has a closed-form solution for bond prices), and also has formulas for basic option valuations. The model cannot reproduce the current government of canada yield curve as it has no time-varying parameter to fit our model to the exact term structure of rates that's observed in the market. The model does contain mean reverting behaviour, where its speed of mean reversion is k, and its long run mean is theta.

The dothan model does guarantee that instantaneous short rates are always positive. The Dothan model is not an affine model. The model technically has a closed-fork solution for zero coupon bond prices, but it is extremely difficult to use this formula for computational purposes in practice. There are no analytical formulas available for something such as a zero-coupon bond option when using the Dothan model. The model does not have a time-varying parameter and therefore cannot produce the current Government of Canada yield curve. The model is mean reverting if and only if a is less than 0 with a mean reversion level that needs to be equal to 0, and therefore it doesn't provide mean reverting behaviour that provides realistic long-term projections that are essential for 30 plus year annuity obligations.

The CIR model does guarantee positive rates as long as Feller's condition is met. The CIR model does have an affine term structure. The CIR model does have a closed form solution for bond prices. With regards to pricing bond options, this model maintains a certain degree of analytical tractability. However, the model is less tractable than the Vasicek model. This model cannot reproduce the government of Canada yield curve as it has no time varying parameter. The model does contain mean reverting behaviour, where its speed of mean reversion is k, and its long run mean is theta.

## Part b (2 points)

Your associate states, "The CIR, Dothan and Vasicek models are time-homogenous models and can be used for bond pricing and product pricing in ABC."

Critique your associate's statement, incorporating an explanation of what time-homogenous short-rate models are. Please use the textbox in Brightspace to provide your answer.

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part.*

**What time-homogeneous means.** In a time-homogeneous short-rate model the drift and volatility depend on the rate itself and on constant parameters, and not on the calendar date. The chance of moving from one rate to another over a period depends only on the length of the period. In the Vasicek model, for example, $k$, $\theta$ and $\sigma$ are the same today and in 30 years. The statement is right that all three models are of this kind.

**Where the statement goes too far.** The models can produce bond prices, but that doesn't make them fit for pricing at ABC.

- **They don't reproduce today's yield curve.** With a few constants to choose, the model's curve comes out of the parameters and has only certain shapes. Fitting it to the Government of Canada curve leaves an error at most maturities. ABC would misprice the bonds it holds, and every product valued from the same curve would carry the error. This fails ABC's third criterion.
- **They fit option prices poorly.** One constant volatility can't match the market prices of caps and swaptions at many maturities. The GMDB and GMWB guarantees and the universal life minimum rate are options, so they would be mispriced too.
- **All rates move together.** Each model has one random factor, so changes in short and long rates are perfectly correlated. Products that depend on the shape of the curve need more.
- **The three aren't equally usable.** Vasicek allows negative rates. Dothan has no practical formula for bond prices or bond options. CIR keeps rates positive and has formulas for both.

**What they are good for.** They are simple, quick and stable. ABC can use them to teach, to test other models and to study how rates might behave over a long period.

**Recommendation.** For valuation and pricing, use a time-inhomogeneous model, which adds a function of time chosen to match today's curve exactly. Adding a deterministic shift to CIR gives CIR++, and letting Vasicek's mean level vary with time gives the Hull-White model.

Sources: [Brigo and Mercurio, On Deterministic-Shift Extensions of Short-Rate Models](https://www.ma.imperial.ac.uk/~dbrigo/detshiftrep.pdf), introduction and section 3, on fitting the initial term structure.

## Part c (2 points)

Propose one interest rate model that can pass all the criteria of model selection and fit ABC's needs. Justify your answer. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

A model that could pass all of the requirements of positive rates, closed form/affine structure for pricing, fit entire yield curve and mean reverting is the CIR++ model (one should be careful restricting the constants to the required ratio to satisfy non negative rates.
