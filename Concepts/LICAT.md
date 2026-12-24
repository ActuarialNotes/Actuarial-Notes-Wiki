---
aliases:
  - Life Insurance Capital Adequacy Test
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:c2829dbdc0cc82aa4cbf15ff8f398919ea16c3ed6caca2b0f589ceabaa80141f
  sources:
    - "OSFI, Life Insurance Capital Adequacy Test (2025), sections 1.1 to 1.1.5 and 10.4 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/LICAT.md
---
The **Life Insurance Capital Adequacy Test** (LICAT) is the guideline of the Office of the Superintendent of Financial Institutions ([[OSFI]]) that sets how much capital a federally regulated life insurer in Canada must hold against its risks. It has two ratios. The Total Ratio measures the protection of policyholders and creditors, and the Core Ratio measures financial strength:

> $$\text{Total Ratio} = \frac{AC + SA + ED}{BSB}$$

> $$\text{Core Ratio} = \frac{T_1 + 0.7\,SA + 0.7\,ED}{BSB}$$

- $AC$ is Available Capital, which is Tier 1 plus Tier 2 capital after deductions and limits.
- $T_1$ is Tier 1 capital, the highest quality.
- $SA$ is the Surplus Allowance, equal to the [[Risk Adjustment for Non-Financial Risk|risk adjustment]] net of reinsurance.
- $ED$ is Eligible Deposits, such as collateral from unregistered reinsurers.
- $BSB$ is the [[Base Solvency Buffer]], the capital required.

| Level | Total Ratio | Core Ratio |
| :--- | :---: | :---: |
| Supervisory target | 100% | 70% |
| Minimum | 90% | 55% |

An insurer sets its own [[Internal Target Capital Ratio|internal targets]] above the supervisory ones, and normally operates above those. The figures here are from the 2025 guideline.

> [!example]- What are this insurer's LICAT ratios, and which one is closer to its target? {Example}
> In millions, Tier 1 capital is $\$760$, Tier 2 capital $\$390$, the Surplus Allowance $\$200$, Eligible Deposits $\$50$ and the Base Solvency Buffer $\$1{,}250$.
>
> > [!answer]-
> > - Total Ratio: $(760 + 390 + 200 + 50)/1{,}250 = 112\%$.
> > - Core Ratio: $[760 + 0.7(200) + 0.7(50)]/1{,}250 = 935/1{,}250 = 74.8\%$.
> > - The Total Ratio is $12$ points above its supervisory target, or $\$150$ million of capital.
> > - The Core Ratio is $4.8$ points above its own, or $\$60$ million.
> > - The Core Ratio is the tighter one. Issuing Tier 2 debt would raise only the Total Ratio.

## The Base Solvency Buffer

Capital requirements aim to align with a conditional tail expectation of $99\%$ over one year, including a terminal provision. They cover five risks:

| Risk | Typical source for a life insurer |
| :--- | :--- |
| [[Credit Risk\|Credit]] | Defaults and downgrades of bonds, mortgages and reinsurers |
| [[Market Risk\|Market]] | Interest rates, equities, real estate and currency |
| [[Insurance Risk\|Insurance]] | Mortality, longevity, morbidity, lapse and expense |
| Segregated fund guarantees | Maturity and death guarantees |
| [[Operational Risk\|Operational]] | Processes, people and systems, measured by business volume and growth |

Most insurance risk requirements are the increase in the present value of the liability cash flows when an assumption is shocked. For example, the lapse requirement for level and trend risk uses a permanent $30\%$ change in lapse rates, up or down, whichever is adverse for the policy.

The components are not simply added. Mortality and longevity level and trend risks offset each other, since a change in mortality that costs money on life insurance earns money on annuities:

> $$RC = \sqrt{RC_L^2 + RC_D^2 - 1.5\,RC_L\,RC_D}$$

- $RC_L$ is the level and trend requirement for life-supported business, such as term insurance.
- $RC_D$ is the same requirement for death-supported business, such as annuities.

Insurance risk is then combined with credit and market risk at a correlation of $50\%$:

> $$D = \sqrt{A^2 + AI + I^2}$$

- $A$ is the credit and market risk requirement.
- $I$ is the insurance risk requirement after its own diversification.

The guideline then adjusts $D$, using the undiversified sum of the components, to reach the final requirement. Credits are also given for participating and adjustable products, where the insurer can pass losses on to policyholders.

> [!example]- How much does diversification save this insurer? {Example}
> In millions, the level and trend requirement is $\$300$ for life-supported business and $\$200$ for death-supported business. The credit and market risk requirement is $\$400$, and total insurance risk after its own diversification is $\$350$.
>
> - The offset gives $\sqrt{300^2 + 200^2 - 1.5(300)(200)} = \$200$ million, against a sum of $\$500$ million.
> - Across the main risks, $D = \sqrt{400^2 + 400(350) + 350^2} = \$650$ million, against a sum of $\$750$ million.
> - A company that sold only the life insurance or only the annuities would get none of the first saving.

## Link to IFRS 17

LICAT starts from the [[IFRS 17]] balance sheet. The [[Contractual Service Margin|contractual service margin]] (CSM) is a liability there, but LICAT adds it to Tier 1, because it is profit not yet earned that can absorb losses. The risk adjustment counts as the Surplus Allowance, except that the Core Ratio takes only $70\%$ of it. A larger risk adjustment on new business reduces the CSM by the same amount, so the Total Ratio is unchanged before tax and the Core Ratio falls.

## Reinsurance

Business ceded to a [[Registered Reinsurance|registered]] reinsurer is measured net, so it lowers the insurance risk requirement and adds a charge for the reinsurer's credit risk. For [[Unregistered Reinsurance|unregistered]] reinsurance, the insurer deducts the ceded liabilities from Available Capital, unless the reinsurer has posted collateral or letters of credit. Either way the treaty must transfer risk.

> [!trap] Comparing the Core Ratio with 100%
> The $100\%$ target belongs to the Total Ratio. A Core Ratio of $75\%$ is above its supervisory target of $70\%$.
