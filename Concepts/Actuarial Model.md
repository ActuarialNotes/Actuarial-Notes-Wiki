---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4ca096daad14619759d9e40734fa9da4d6100e66663361aa1c84af5d17530648
  sources:
    - "ASB, ASOP No. 56, Modeling, s.2.6, 2.8-2.10, 3.1, 3.6 — https://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195-1.pdf (sha256 fba1fcec717852b4ce7611104841f39659e94cbe46f4dfb7d621b2cbf8e41f33)"
    - "Understanding Actuarial Management: the actuarial control cycle, 2nd ed. (published excerpt: contents and Introduction), pp.5-6 — https://www.soa.org/globalassets/assets/files/pubs/book-understanding-act.pdf (sha256 38d894def2a563e9aab167631ce7426af6dc1020bf6909089247bd27dacc3642)"
    - "SOA, FAP Module Objectives (2020), pp.9-11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11)"
    - "CAPSA Guideline No. 7, Pension Plan Funding Policy, footnotes 2-3 on deterministic and stochastic projections — https://www.capsa-acor.org/Documents/View/1846 (sha256 5927bba0abd82213c1d18b9f00e6e62f7b87c7f22dd3e08a15b6ce15462ea33f)"
    - "SOA, Pension Risk Transfer (June 2021), passage on stochastic forecasting — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf (sha256 e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f)"
    - "SOA, Career Paths, table of examples — https://www.soa.org/future-actuaries/career-paths/ (sha256 8af4e3fe023513112c72173ec1704cfb34656fb0801af187501abc4a5573fa49)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Actuarial Model.md
---

An **Actuarial Model** is a simplified representation of real events and relationships, built from statistical, financial, economic or mathematical concepts, that an actuary uses in solving a problem. It may forecast the cash flows of an annuity, the claims on an insurance portfolio or the contributions a pension plan will need.

Every model has three parts:

1. **Information input** delivers the data and the [[Actuarial Assumptions|assumptions]].
2. **Processing** turns the input into output through formulas, logic and algorithms.
3. **Results** present the output in a form the user can act on.

Many actuarial models project cash flows and discount them. The expected present value of the payments is then

> $$PV = \sum_{t=1}^{n} \frac{CF_t \times {}_tp}{(1+i)^t}$$

- $CF_t$ is the payment due at time $t$.
- ${}_tp$ is the probability that it is payable, such as the probability that the annuitant is alive.
- $i$ is the yearly discount rate.

> [!example]- What does this model say about an annuity that rises with inflation? {Example}
> An insurer promises three yearly payments, each made only if the annuitant is alive. The base amount is $\$10{,}000$, increased by inflation from the start. The survival probabilities are 0.98, 0.95 and 0.91, and the discount rate is 5%. Inflation is assumed to be 2% a year.
>
> > [!answer]-
> > - The inputs are the amount, the survival probabilities, the discount rate and inflation.
> > - The expected payments are $10{,}000(1.02)(0.98) = \$9{,}996$, $10{,}000(1.02)^2(0.95) = \$9{,}883.80$ and $10{,}000(1.02)^3(0.91) = \$9{,}656.99$.
> > - Discounted at 5%, they are worth $9{,}520.00 + 8{,}964.90 + 8{,}342.07 = \$26{,}826.97$.
> > - With inflation at 4% the value is $\$27{,}869.04$, or 3.9% more, so the model also shows how much inflation risk the promise carries.

## Uses and forms

The same framework serves several purposes:

- **Pricing** models help decide the premium to charge.
- **Reserving** models find the current liability for future claims.
- **Funding and capital** models find what must be built up for future needs, and what more to hold in case experience is worse than expected.
- **Predictive** models find patterns and relationships in large data sets.

A **deterministic** projection uses one predetermined set of assumptions. A **stochastic** projection runs many scenarios and gives a probability distribution of outcomes. The question being asked decides which form fits.

> [!example]- Which form of model fits each of these questions? {Example}
> 1. What premium covers the average cost of a term policy?
> 2. How much capital covers losses on an equity guarantee in all but the worst 1% of cases?
> 3. Which policyholders are most likely to lapse next year?
>
> > [!answer]-
> > - Question 1 asks for an average, so a deterministic pricing model with best estimate assumptions can answer it.
> > - Question 2 asks about the tail of a distribution, so it needs a stochastic model.
> > - Question 3 asks about individuals, so it needs a predictive model fitted to policy data.

## Is the model fit for its purpose?

A model is built for an **intended purpose**, and it is judged against that purpose. The actuary considers whether it has enough detail, whether it captures the dependencies and volatility that matter, and whether its assumptions are appropriate and consistent with one another. A model fitted too closely to past data, called overfitting, describes that data well and predicts poorly.

Testing covers the inputs, which are [[Data Reconciliation|reconciled]] to their source, the formulas and logic, and the way results respond when an assumption is changed. [[Model Validation]] may compare the output with past results, with hold-out data or with another model. The risk of harm from relying on a model that represents its subject poorly, or from misusing or misreading it, is [[Model Risk|model risk]]. In the United States, Actuarial Standard of Practice No. 56 sets the requirements for work on models.

> [!trap] Reusing a model without checking its purpose
> A model's capability must be consistent with its intended purpose. One that gives only an expected value can't show volatility around it, so it can't answer a question about bad outcomes.
