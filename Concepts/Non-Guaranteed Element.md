---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:fc0c8e8e9a180377ff8cb29878d4fc7c31dc55f34e944403abdb7a709442e6f6
  sources:
    - "Actuarial Standards Board, ASOP No. 2, sections 1.2, 2.3, 2.4, 3.2 and 3.4, sha256:f478693b0762522003a4e60abe3cade703c28387c7a9b9da6dd042ec72b0560c — https://www.actuarialstandardsboard.org/asops/asop-no-2-nonguaranteed-elements-for-life-insurance-and-annuity-products/"
    - "SOA Research Institute, Overview of Nonguaranteed Elements, November 2022, pp. 5–15, sha256:dc0ffed493365b83444eca4c642f5db7ccf2a58b664f474f66b0a52b7311be75 — https://www.soa.org/globalassets/assets/files/resources/research-report/2022/overview-nges.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Non-Guaranteed Element.md
---

A **Non-Guaranteed Element (NGE)** is a premium, charge or benefit in an insurance policy that affects its cost or value, isn't guaranteed, and can be changed by the insurer. Most have a guaranteed limit, a maximum for a charge or a minimum for a benefit. For a credited interest rate, the usual rule is

> $$i^{\text{cred}} = \max\left(i^{\text{earned}} - s,\ i^{\text{guar}}\right)$$

- $i^{\text{earned}}$ is the rate earned on the assets behind the policies.
- $s$ is the target spread, which pays for expenses and profit.
- $i^{\text{guar}}$ is the guaranteed minimum rate.

> [!example]- What does the insurer credit as its earned rate falls? {Example}
> A [[Universal Life Insurance|universal life]] block has a target spread of $1.60\%$ and a guaranteed rate of $2.50\%$. The earned rate falls from $4.90\%$ to $3.70\%$.
>
> - At $4.90\%$ the credited rate is $4.90\% - 1.60\% = 3.30\%$.
> - At $3.70\%$ the formula gives $2.10\%$, so the insurer credits the guaranteed $2.50\%$.
> - The spread it keeps is then $3.70\% - 2.50\% = 1.20\%$, below its target.

## Common types

| Element | Products | Guaranteed limit |
| --- | --- | --- |
| Cost of insurance (COI) charge | Universal life | Maximum rates |
| Expense charge | Universal life, annuities | Maximum charge |
| Credited interest rate | Universal life, deferred annuities | Minimum rate |
| Index cap or participation rate | Indexed life and annuities | Minimum cap or rate |
| Indeterminate premium | Term, whole life | Maximum premium |

A [[Policyholder Dividend|policyholder dividend]] is also not guaranteed, but it is treated separately. A dividend shares in past experience. An NGE reflects expected future experience.

> [!example]- Which of these can the insurer change on an in-force policy? {Example}
> A universal life policy has a face amount of $\$250{,}000$, a current COI scale, a table of maximum COI rates and a surrender charge schedule fixed in the contract.
>
> - The current COI scale is an NGE, and it can be raised up to the maximum rates.
> - The maximum rates are a guaranteed element, because they limit an NGE.
> - The face amount and the surrender charges are fixed by the contract.

## Setting and revising a scale

In the United States, ASOP No. 2 guides the actuary. The insurer has a **determination policy**, which states its principles for setting NGEs, and it groups policies into **policy classes** that share an NGE scale. The review of an in-force block has four steps:

1. Review the last determination, including the experience it assumed. If it can't be found, reconstruct it.
2. Compare emerging experience with what was assumed.
3. Decide whether to recommend a change.
4. If so, set the new scale.

A scale is set on the expectation that it will be revised only if the anticipated experience changes. The new scale looks forward. It doesn't try to recover past losses or to pass on past gains. One test is that expected future profit under the new scale and new experience shouldn't be materially greater than it was under the original scale and original experience:

> $$\text{PV}_t(\text{profit})^{\text{new}} \lesssim \text{PV}_t(\text{profit})^{\text{original}}$$

- $\text{PV}_t$ is the present value at the revision date $t$ of profits after that date.

> [!example]- Which COI increase does this test support? {Example}
> At the last determination, future profit on a block was expected to have a present value of $\$24$ million from today. Expected mortality has worsened, and with the current COI scale the value is now $\$9$ million. Losses over the past five years were $\$7$ million.
>
> > [!answer]-
> > - The change in expected mortality costs $24 - 9 = \$15$ million of future profit.
> > - An increase worth up to about $\$15$ million restores the original expectation.
> > - An increase worth $\$22$ million would also recover the past losses of $\$7$ million, so it isn't supported.
> > - The higher charges must stay within the maximum COI rates.

## Deciding whether to change

The calculation is only one part of the decision. The insurer also considers

- the policy wording, which may name the factors on which a charge can be based,
- the guaranteed limits,
- whether the experience is credible, and whether the change is expected to last,
- fair treatment of the policy classes,
- how policyholders will react,
- the risk of lawsuits, regulatory action and harm to its reputation.

A higher charge or a lower credited rate leads some policyholders to [[Lapse|lapse]]. Those in good health can buy cover elsewhere, so the ones who stay tend to have higher mortality. This [[Adverse Selection|adverse selection]] can take back part of the expected gain, so the projection should include it.

> [!example]- Should the insurer raise COI charges after one bad year? {Example}
> Claims on a small block were $130\%$ of expected last year, after three years close to $100\%$. Management proposes a $20\%$ increase.
>
> - One year on a small block has low [[Credibility|credibility]], and the average over the four years is only modestly above expected.
> - Nothing yet shows that expected future mortality has changed, so a change isn't supported.
> - The insurer should document the review and its reasons, and study the claims by cause and class before the next one.

## New money and portfolio crediting

An insurer needs a rule for which assets' yield is passed to which policies.

1. The **portfolio method** credits every policy with one rate, based on the average yield of all the assets.
2. The **new money** or investment year method credits each year's deposits with a rate based on the yields available when they were invested.

When market rates rise, the portfolio rate lags behind, so new sales are less competitive and existing policyholders have a reason to surrender. When rates fall, the portfolio rate stays higher for a time.

> [!example]- What does each method credit on new and old deposits? {Example}
> An insurer has $\$800$ million of assets earning $3.5\%$ and invests $\$200$ million of new deposits at $6.0\%$. The spread is $1.5\%$.
>
> - The portfolio earns $(800 \times 3.5\% + 200 \times 6.0\%)/1{,}000 = 4.0\%$, so every policy is credited $2.5\%$.
> - Under the new money method, old deposits are credited $2.0\%$ and new ones $4.5\%$.
> - The portfolio method shares the new yield with existing policyholders, but its $2.5\%$ is hard to sell when the market offers more.

## Illustrations

A U.S. sales illustration under the NAIC model regulation shows the guaranteed values, the insurer's illustrated scale, and a scale midway between them. The illustrated scale can't be better for the policyholder than either the scale currently paid or the **disciplined current scale**, which rests on the insurer's recent experience and assumes no future improvement.

In Canada, the board of directors must set criteria for changes to adjustable policies, and the actuary reports to it at least once a year on their fairness to policyholders.

> [!example]- Which credited rate can this illustration use? {Example}
> The insurer pays $4.2\%$. Its recent experience supports a disciplined current scale of $3.9\%$, and it expects to pay $4.5\%$ in three years.
>
> - The illustrated rate can't exceed the lower of $4.2\%$ and $3.9\%$, so the limit is $3.9\%$.
> - The $4.5\%$ can't be shown, because it relies on improvement that hasn't happened.

> [!trap] Raising charges to recover past losses
> Past losses may show that the assumptions were wrong. The new scale can correct what is expected from now on, but not what has already been lost.
