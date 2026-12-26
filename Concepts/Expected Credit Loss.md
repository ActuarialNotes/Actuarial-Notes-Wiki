---
aliases:
  - Expected Loss (Credit)
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:ee60674bdce532464da6f5ba40f5d903037dfec923bb4896b7098c4def7be171
  sources:
    - "IFRS 9 and expected loss provisioning - Executive Summary, three stages of impairment, sha256:ed8ad2c489013fee98524685b68545ca6604ec168f488600fbe9994985bb3a8a — https://www.bis.org/fsi/fsisummaries/ifrs9.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Expected Credit Loss.md
---
An **expected credit loss** is the average amount a lender or investor will lose because a borrower defaults. Over one period it is

> $$EL = PD \times LGD \times EAD$$

- $PD$ is the probability of default in the period.
- $LGD$ is the loss given default, the fraction of the exposure that is not recovered.
- $EAD$ is the exposure at default, the amount owed when default happens.

The formula multiplies averages, so it assumes that the three do not move together. The expected loss is a cost of lending, covered by the [[Credit Spread|spread]] charged and by provisions. Capital covers the unexpected loss above it, which a [[Credit Risk Modeling|credit risk model]] estimates.

> [!example]- What is the expected loss on a partly drawn loan? {Example}
> A borrower has drawn $\$12$ million of a $\$20$ million credit line. The lender expects half of the undrawn amount to be drawn before a default. The one-year probability of default is 2%, and the recovery rate is 55%.
>
> > [!answer]-
> > - $EAD = 12 + 0.50(8) = \$16$ million.
> > - $LGD = 1 - 0.55 = 0.45$.
> > - $EL = 0.02 \times 0.45 \times 16 = \$0.144$ million, which is 0.90% of the exposure at default.

## Probability of default

The probability of default always belongs to a horizon. If default arrives at a constant hazard rate $\lambda$, the probability of default by time $t$ is

> $$PD(t) = 1 - e^{-\lambda t}$$

The probability of default within year $t$, seen from today, is the **marginal** probability $PD(t) - PD(t-1)$. Dividing it by the chance of surviving to the start of the year gives the **conditional** probability.

It can be estimated in several ways:

- **From experience**, by counting the defaults among borrowers of the same rating or score.
- **From the balance sheet and share price**, with a [[Credit Risk Modeling#Structural models|structural model]].
- **From market prices**, by dividing a credit spread by the loss given default. This is a risk-neutral probability, and it includes the premium investors ask for bearing the risk, so it is usually higher than the default rate experienced.

## Loss given default

Loss given default is one minus the recovery rate. It depends on seniority, on the collateral and on the state of the economy. Recoveries should be discounted from the date they arrive and reduced by the costs of collecting them.

> [!example]- What is the loss given default when the recovery takes two years? {Example}
> After a default on an exposure of 100, a lender expects to recover 60 in two years and to spend 5 at the same time on collecting it. The discount rate is 6%.
>
> > [!answer]-
> > - The recovery has a present value of $(60 - 5)/1.06^2 = 48.95$.
> > - The loss given default is $1 - 0.4895 = 51.05\%$, compared with 40% if the delay and the cost are ignored.

Default rates and loss severities tend to rise together in a recession. Multiplying two long-run averages then understates the expected loss, so lenders also estimate a **downturn** loss given default.

## Exposure at default

For a bond or a term loan the exposure at default is close to the balance outstanding. For a credit line it includes what the borrower is likely to draw before default, as in the first example. For a derivative it is the replacement cost if that is positive, which changes with the market. That case is covered in [[Counterparty Risk]].

## Losses over several years

The expected loss over the life of a loan adds the marginal losses, each discounted from its own year. In total it is

> $$EL = \sum_{t=1}^{T} v^t \left[PD(t) - PD(t-1)\right] LGD_t\,EAD_t$$

- $v^t$ is the discount factor for year $t$.

> [!example]- What is the lifetime expected loss on an amortizing loan? {Example}
> The hazard rate is 2% a year and the loss given default is 45%. The exposure in years 1 to 3 is $\$16$, $\$11$ and $\$6$ million, and the annual discount rate is 4%. Losses fall at the end of the year.
>
> > [!answer]-
> > - The probabilities of survival are 0.98020, 0.96079 and 0.94176, so the marginal probabilities of default are 0.01980, 0.01941 and 0.01902.
> > - The discounted losses are $\$0.1371$, $\$0.0888$ and $\$0.0457$ million.
> > - The lifetime expected loss is $\$0.272$ million, about twice the loss for the first year.

[IFRS 9](https://www.bis.org/fsi/fsisummaries/ifrs9.pdf) uses both measures. A loan carries an allowance for defaults possible in the next 12 months, and moves to an allowance for lifetime expected losses once its credit risk has increased significantly since it was first recognized.

> [!trap] Mixing horizons
> A five-year cumulative probability of default is not five times an annual one that applies only to survivors, and it cannot be multiplied by today's balance if the loan amortizes. Keep each probability, exposure and discount factor for the same year.
