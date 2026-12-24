---
aliases:
  - Investment Policy
  - Plan Investment
  - Retirement Plan Investment
  - IPS
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:6025e417f09f2080423b0673e903c74fe33f07ed1442086b9ac3e44d4ecc6ed9
  sources:
    - "IAIS, Insurance Core Principles and ComFrame (December 2024), ICP 16.5 and 16.6 to 16.6.6, sha256:a380ef874c62e97932f4151abbb1b4f60623cb8b4171bf3769b2fcdbd32547f9 — https://www.iais.org/uploads/2025/06/IAIS-ICPs-and-ComFrame-December-2024.pdf"
    - "Insurance Companies Act, S.C. 1991, c. 47, section 165(2)(e.1) and (3.2), sha256:cbada01408adbdfa3a30b676e395f64f87ac7d5c9bd68ab7209b1eded9e077f1 — https://laws-lois.justice.gc.ca/eng/acts/I-11.8/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Investment Policy Statement.md
---

An **Investment Policy Statement** (IPS) is the written policy under which a [[Pension Plan|pension plan's]] assets are invested. In Canada the pension standards legislation requires a written statement of investment policies and procedures (SIP&P) for a registered plan, and in the U.S. an IPS is the usual way a fiduciary documents a prudent investment process.

An IPS states:

1. The fund's objectives and constraints.
2. The strategic [[Asset Allocation|asset allocation]], with a permitted range around each target weight.
3. The rules for [[Portfolio Rebalancing|rebalancing]].
4. Who decides, monitors and reports on what.

Liability-hedging assets, the hedge ratio and de-risking glide paths are also written into the IPS, which is where [[Asset-Liability Management|asset-liability management]] becomes policy.

## Objectives and constraints

The objectives state the return the plan needs and the risk it can bear. For a [[Defined Benefit Plan|DB plan]], that risk is measured against the liability, not against cash. The constraints are liquidity for benefit payments, the time horizon, legal limits (such as quantitative limits on holdings of one issuer), tax, and anything unique to the plan.

## Strategic asset allocation and ranges

The target mix is the decision that drives most of the fund's risk and return, so the IPS fixes it and gives managers room only within the ranges. The expected return of the policy portfolio is

> $$E[R_A] = \sum_j w_j^{*}\,E[R_j]$$

- $w_j^{*}$ is the policy (target) weight of asset class $j$.
- $E[R_j]$ is the expected return of class $j$.

The actual weight $w_j$ of each class must stay within its range, which is

> $$w_j^{*} - \delta_j \le w_j \le w_j^{*} + \delta_j$$

- $\delta_j$ is the half-width of the range the IPS allows before a rebalancing is required.

Rebalancing rules say how often weights are checked and whether a breach is corrected to the target or to the edge of the range. An IPS that sets ranges but no rebalancing rule leaves the asset mix to drift.

## Interaction with valuation

A going-concern discount rate is often built from the expected return on the policy mix, so changing the IPS changes the [[Going-Concern Valuation|going-concern liability]] and the [[Normal Cost|normal cost]]. A solvency or accounting liability is discounted at market bond yields, so there the IPS changes the volatility of the funded ratio rather than the liability itself.

> [!example]- What is the going-concern liability under the proposed IPS? {Example}
> The actuary sets the going-concern discount rate as the expected return on the policy mix less $0.30\%$ for investment expenses. The illustrative expected returns are $7.0\%$ for equities and $4.0\%$ for bonds. The current IPS holds $60\%$ equities and $40\%$ bonds, and the liability is $\$100{,}000{,}000$ with a duration of 12. The proposed IPS holds $30\%$ equities and $70\%$ bonds.
>
> > [!answer]-
> > - The current expected return is $0.6(7.0\%) + 0.4(4.0\%) = 5.8\%$, a discount rate of $5.5\%$.
> > - The proposed expected return is $0.3(7.0\%) + 0.7(4.0\%) = 4.9\%$, a discount rate of $4.6\%$.
> > - Approximating the liability's sensitivity by its duration, the new liability is $100{,}000{,}000\,(1.055/1.046)^{12} = \$110{,}827{,}950$.
> > - De-risking raises the going-concern liability by about $10.8\%$ and the normal cost with it. In return, the funded ratio moves far less with interest rates.

## Surplus risk

Measured against a market-value liability, the change in surplus as a fraction of the liability is

> $$R_S = \frac{A_0}{L_0}\,R_A - R_L$$

- $R_A$ and $R_L$ are the returns on the assets and on the liability over the period.
- $A_0/L_0$ is the funded ratio at the start of the period.

A plan with $40\%$ in bonds is not $40\%$ hedged. The hedge depends on the bonds' duration relative to the liability's, so short bonds hedge little of a long liability.

> [!example]- What are the surplus return and the new funded ratio under each policy? {Example}
> A plan has assets of $\$90{,}000{,}000$ against a liability of $\$100{,}000{,}000$ measured at market bond yields, with a duration of 14. Bond yields fall $1\%$ and equities fall $5\%$. Use durations to approximate the price changes.
>
> | Policy | Equities | Bonds | Bond duration |
> | :--- | ---: | ---: | ---: |
> | A | 60% | 40% | 6 |
> | B | 30% | 70% | 16 |
>
> > [!answer]-
> > - The liability rises by about $14 \times 1\% = 14\%$, to $\$114{,}000{,}000$.
> > - Under A, $R_A = 0.6(-5\%) + 0.4(6\%) = -0.6\%$ and $R_S = 0.9(-0.6\%) - 14\% = -14.54\%$.
> > - Under B, $R_A = 0.3(-5\%) + 0.7(16\%) = 9.7\%$ and $R_S = 0.9(9.7\%) - 14\% = -5.27\%$.
> > - Under A the assets fall to $\$89{,}460{,}000$ and the funded ratio to $78.5\%$.
> > - Under B the assets rise to $\$98{,}730{,}000$ and the funded ratio falls only to $86.6\%$.
> > - Policy B still loses surplus because it hedges less than the whole liability, but it loses about a third as much.

## A life insurer's investment policy

An insurer has an investment policy too, and it starts from the insurance liabilities. The core principles of the International Association of Insurance Supervisors (IAIS) ask for an explicit policy that:

- fits the insurer's [[Risk Appetite|risk appetite]] and limits
- sets out the nature and extent of its investment activities, and how it meets the regulator's investment requirements
- has procedures for complex or less transparent assets
- states how much counterparty risk is accepted, where needed.

The IAIS also expects assets to suit the **nature and duration of the liabilities**, in timing, amount and currency. The policy should look for excessive concentration by type of asset, rating, issuer, market, sector and area.

| Restriction | Purpose at a life insurer |
| --- | --- |
| Limit on the difference in dollar duration between assets and liabilities | Interest rate risk |
| Minimum rating, and a limit on lower-rated bonds | [[Credit Risk|Credit risk]] |
| Limit for each issuer and sector | [[Concentration Risk|Concentration risk]] |
| Minimum share in assets that can be sold quickly | Surrenders and collateral calls |
| Derivatives for hedging only | Speculation and counterparty risk |

A life insurer often keeps separate segments, each with its own targets. Annuities need long bonds that pay as the benefits fall due, and participating business can hold more equities, because its results are shared through dividends. In Canada, the directors must have a policy for managing each participating account, and the [[Appointed Actuary|appointed actuary]] reports to them on its fairness.

Restrictions also have a cost. A limit can stop the insurer from buying the asset that would match its liabilities best.

> [!example]- Does this annuity segment meet its investment policy? {Example}
> The policy limits the difference in value between assets and liabilities, for a change of 1 percentage point in interest rates, to $\$10$ million. The assets are $\$2{,}000$ million with a duration of 11.2. The liabilities are $\$1{,}900$ million with a duration of 12.4.
>
> > [!answer]-
> > - Assets change by $2{,}000(11.2)(0.01) = \$224.0$ million.
> > - Liabilities change by $1{,}900(12.4)(0.01) = \$235.6$ million.
> > - The difference is $\$11.6$ million, above the limit. A fall in rates would hurt the insurer.
> > - The duration of the assets has to rise to at least $(235.6 - 10)/20 = 11.28$, for example by exchanging some medium-term bonds for long ones.

## Governance and monitoring

The IPS assigns roles to the board or committee, staff, managers, custodian and consultant. It sets each manager's benchmark and mandate, and says how performance is measured and how often the policy is reviewed. It also covers conflicts of interest, the voting of proxies, securities lending and the valuation of assets with no market price.

## Stakeholders and tax

In a DB plan, returns above the assumption lower the [[Plan Sponsor|sponsor's]] contributions and shortfalls raise them. Members bear the risk only if the sponsor fails or benefits can be cut. In a [[Defined Contribution Plan|DC plan]] the members bear all of it, so the IPS governs the menu of options and the default fund.

Pension trusts are generally exempt from income tax. Investments whose appeal is a tax advantage, such as U.S. municipal bonds, give up yield for a benefit the fund cannot use.

> [!trap] Adding equities to reduce the liability
> A mix with a higher expected return lowers a going-concern liability on paper, but it does nothing to reduce surplus volatility. Against a market-value liability, hedging assets are what reduce the risk.
