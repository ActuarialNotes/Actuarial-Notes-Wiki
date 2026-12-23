---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:443501d9ec7a6f98b582c65b822eb99f5535531b558c23115624a038bc24972e
  sources:
    - "ASB, ASOP No. 56, Modeling, s.2.6, 2.8-2.10, 3.1, 3.6 — https://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195-1.pdf (sha256 fba1fcec717852b4ce7611104841f39659e94cbe46f4dfb7d621b2cbf8e41f33)"
    - "Understanding Actuarial Management: the actuarial control cycle, 2nd ed. (published excerpt: contents and Introduction), pp.5-6 — https://www.soa.org/globalassets/assets/files/pubs/book-understanding-act.pdf (sha256 38d894def2a563e9aab167631ce7426af6dc1020bf6909089247bd27dacc3642)"
    - "SOA, FAP Module Objectives (2020), pp.9-11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Actuarial Model.md
---

An **Actuarial Model** is a simplified representation of real events and relationships, built from statistical, financial, economic or mathematical concepts, that an actuary uses to estimate uncertain future amounts. It may forecast the cash flows of an annuity, the claims on an insurance portfolio or the contributions a pension plan will need.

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

- **Pricing** models find the premium or fee that covers the expected cost, expenses and profit.
- **Reserving** models find the present liability for future claims.
- **Funding and capital** models find what must be set aside, and how much more in case experience is worse than expected.
- **Predictive** models estimate an outcome from the characteristics of a risk.

A **deterministic** model uses one set of assumptions and gives one answer. A **stochastic** model draws many scenarios at random and gives a distribution of answers. The question being asked decides which form fits.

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

A model is built for an **intended purpose**, and it is judged against that purpose. The actuary considers whether it has enough detail, whether it captures the dependencies and volatility that matter, and whether its assumptions are reasonable one by one and together. A model fitted too closely to past data, called overfitting, describes that data well and predicts poorly.

Testing covers the inputs, which are [[Data Reconciliation|reconciled]] to their source, the formulas and logic, and the way results respond when an assumption is changed. [[Model Validation]] compares the output with something independent of it. The chance of a bad decision from a flawed or misused model is [[Model Risk|model risk]]. In the United States, Actuarial Standard of Practice No. 56 sets the requirements for work on models.

> [!trap] Reusing a model without checking its purpose
> A model that gives a good average premium may ignore volatility altogether. Used to set capital, the same model gives an answer that looks precise and leaves out the risk being measured.
