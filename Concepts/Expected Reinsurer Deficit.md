---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:c86d96d333d058fb72e11ad67b670bd4756e3991bd4deb209a569c5164f22451
  sources:
    - "Ruhm & Brehm, Risk Transfer Testing of Reinsurance Contracts (Variance 1:1, 2007), pp.11-16, sha256:22459e1588799a2ac9dd8ad1a9ef36b33e54453a97b83f7040b60916c7436da7 — https://www.casact.org/sites/default/files/2021-07/Risk-Transfer-Ruhm-Brehm.pdf"
    - "CAS Research Working Party on Risk Transfer Testing (CAS Forum, Winter 2006), pp.280-281, 306-308, 331-334, sha256:4498cd5a1d569c2053bbd9a37154049b31b9770dfb58274f827b9e48ad89a41e — https://www.casact.org/sites/default/files/database/forum_06wforum_06w281.pdf"
    - "NAIC, Accounting Practices and Procedures Manual, March 2025, Part 1 (Indiana DOI copy), SSAP 62R Exhibit A Q&A 13-14 (PDF p.469), sha256:a29e7223b53854eff1beb79c3fd6a969c54529d2dacc74510ea122a5c7b4ad13 — https://www.in.gov/idoi/files/INDAP25-Pt-1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Expected Reinsurer Deficit.md
---

An **Expected Reinsurer Deficit (ERD)** is the present value of a reinsurer's expected net loss on a contract, counting only the outcomes in which it loses money, as a percentage of the premium. It is used in [[Risk Transfer Testing|risk transfer testing]] to decide whether a contract transfers enough risk to be accounted for as [[Reinsurance|reinsurance]]. It is

> $$\text{ERD} = \frac{p\,T}{P}$$

- $p = \Pr(G < 0)$ is the probability that the reinsurer has a net loss, where $G$ is its gain in [[Present Value|present value]].
- $T = E[-G \mid G < 0]$ is the average size of that loss.
- $P$ is the expected present value of the premium, before any ceding commission is deducted. Ruhm and Brehm call it the *expected premium*.

The numerator $pT$ is the same as $E[\max(-G,\,0)]$, so it can be found by adding probability times loss over the losing scenarios.

> [!example]- What is the ERD of this catastrophe cover? {Example}
> The premium is $\$2.4$ million, paid at inception. The reinsurer pays nothing with probability 94%, $\$10$ million with probability 3%, and $\$20$ million with probability 3%. Losses are paid one year after inception, and the risk-free rate is 4%.
>
> > [!answer]-
> > - The present values of the losses are $10/1.04 = 9.615$ and $20/1.04 = 19.231$.
> > - The gains are $2.4$, $2.4 - 9.615 = -7.215$ and $2.4 - 19.231 = -16.831$.
> > - The probability of a net loss is $p = 0.03 + 0.03 = 6\%$.
> > - $pT = 0.03(7.215) + 0.03(16.831) = \$0.721$ million, so $T = 0.721/0.06 = \$12.0$ million.
> > - The ERD is $0.721/2.4 = 30\%$, far above a 1% threshold.

## Cash flows and discount rate

The deficit is measured on present values. $G$ is the premium less commissions and losses, each discounted to inception for the time until it is paid. Only cash flows between the cedant and the reinsurer count, so brokerage and the reinsurer's own expenses are left out.

Ruhm and Brehm (2007) discount at the **risk-free rate** for the maturity of the cash flows. The scenarios already contain the risk, and a lower, risk-adjusted rate would count it twice and overstate the risk transferred.

> [!example]- How does the discount rate change the ERD of this contract? {Example}
> The premium is 100, paid at inception. Losses are paid three years later. They are 100 with probability 70%, 112 with probability 20%, and 130 with probability 10%. The risk-free rate is 4%.
>
> > [!answer]-
> > - At 4%, the discount factor is $1.04^{-3} = 0.8890$, and the present values of the losses are $88.9$, $99.6$ and $115.6$.
> > - Only the last is above the premium, so $\text{ERD} = 0.10(15.6)/100 = 1.6\%$.
> > - Without discounting, both larger losses are above the premium, and $\text{ERD} = [0.20(12) + 0.10(30)]/100 = 5.4\%$.
> > - At a risk-adjusted rate of 1%, the ERD is 4.4%, because the 112 loss is again a net loss.
> > - Two of the three figures overstate the risk. The reinsurer's investment income on the premium is part of its economic result.

## The 1% threshold

A contract passes when its ERD is **at least 1%**. The figure comes from the [[10-10 Rule]]: a 10% chance of a 10% loss is $10\% \times 10\% = 1\%$, so any contract that passes the 10-10 rule on present values has an ERD of at least 1%.

The threshold isn't an accounting rule. The CAS Working Party used 1% to illustrate the test and said the right level needs more research. An ERD just above or below 1% is a reason to look harder at the contract.

## Comparison with the 10-10 rule

The ERD uses the whole of the losing tail, so it accepts two kinds of contract the 10-10 rule fails:

| Contract | Chance of a net loss | Average net loss | ERD |
| :--- | ---: | ---: | ---: |
| Catastrophe cover in the example above | 6% | 501% of premium | 30% |
| Stable quota share | 40% | 4.3% of premium | 1.7% |

It also starts at breakeven, where the 10-10 rule starts at a loss of 10% of premium.

## Limitations

- One number combines frequency and severity. A 40% chance of a small loss and a 1% chance of a very large one can have the same ERD.
- A contract with a low cap on losses can pass on many small losses. The Working Party suggested an extra condition, that the reinsurer could lose at least some minimum such as 15% or 20% of premium.
- The result depends on the tail of the loss model. Leaving out uncertainty in the parameters makes the tail too thin and the ERD too low.
- Premium that is paid in and expected to come back, for example through a [[Profit Commission|profit commission]], raises $P$ and lowers the ERD without changing the risk.

> [!trap] Treating the ERD as the reinsurer's expected loss
> The ERD leaves out the profitable scenarios. The catastrophe cover has an ERD of 30%, and the reinsurer still expects to gain $0.94(2.4) - 0.721 = \$1.53$ million on it.
