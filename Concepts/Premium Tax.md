---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:836e74697596ae085c56402d5a47c16c75282b82318576d648bf0fa25b07a203
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Premium Tax.md
---

A **Premium Tax** is a tax on an insurer calculated as a percentage of the premiums it receives, whether or not it makes a profit. In Canada the provinces and territories levy it on insurers for the business they write there. It is separate from income tax, and from the retail sales tax that some provinces charge to buyers of insurance.

For premiums $G_j$ written in province $j$, the tax is

> $$\text{Premium tax} = \sum_{j} \tau_j\,G_j$$

- $\tau_j$ is the rate in province $j$ for the class of insurance.

For life insurance, the taxable premium is generally net of premiums refunded and of the cash value of dividends credited to policyholders, with no deduction for premiums ceded to reinsurers. Annuity premiums are not taxed. Each province has its own definition of premium.

The Canadian rates for 2026 are:

| Province or territory | Life, accident and sickness | Property and casualty |
|---|---|---|
| Alberta | 3% | 4% |
| British Columbia | 2% | 4% or 4.4% |
| Manitoba | 2% | 3% or 4% |
| New Brunswick | 2% | 3% |
| Newfoundland and Labrador | 5% | 5% |
| Northwest Territories and Nunavut | 3% | 3% or 4% |
| Nova Scotia | 3% | 4% |
| Ontario | 2% | 3% or 3.5% |
| Prince Edward Island | 3.75% | 4% |
| Quebec | 3.3% | 3.3% |
| Saskatchewan | 3% | 4% |
| Yukon | 4% | 4% |

These are the rates for licensed insurers in PwC's *Insurance industry: Key tax rates and updates* for 2026. Quebec's includes a 0.3% compensation tax. The guide lists a proposed increase of 0.25% in Prince Edward Island for the fall of 2026.

> [!example]- What premium tax does this life insurer pay, and what is its average rate? {Example}
> An insurer writes life premiums of $\$60$ million in Ontario, $\$25$ million in Alberta and $\$15$ million in Quebec in 2026.
>
> > [!answer]-
> > - Ontario is $0.02(60) = \$1.200$ million.
> > - Alberta is $0.03(25) = \$0.750$ million.
> > - Quebec is $0.033(15) = \$0.495$ million.
> > - The total is $\$2.445$ million, an average rate of 2.445%.

## Premium tax in pricing

Premium tax is a variable expense, so it is loaded as a percentage of the gross premium. A price that must cover other costs of $C$ with other percentage loads of $\ell$ is

> $$G = \frac{C}{1 - \tau - \ell}$$

- $\tau$ is the premium tax rate, usually the average for the expected mix of business.

> [!example]- What does the tax add to the premium in Quebec compared with Ontario? {Example}
> The costs to be covered are $\$1{,}000$ and the other percentage loads are 10%.
>
> > [!answer]-
> > - In Ontario the premium is $1{,}000/(1 - 0.02 - 0.10) = \$1{,}136.36$.
> > - In Quebec it is $1{,}000/(1 - 0.033 - 0.10) = \$1{,}153.40$.
> > - The difference is $\$17.04$, or 1.5%.

An insurer that charges one price across Canada uses an average rate, so its margin is thinner on policies sold where the rate is high. A change in the mix of business by province changes the average, so it is monitored like any other expense.

The tax is due even in a year when the insurer loses money. It reduces net income, and it is deducted in calculating income tax.

> [!trap] Adding the tax rate to the net premium
> The tax is charged on the gross premium, which includes the tax. Multiplying the cost by $1 + \tau$ undercharges, and dividing by $1 - \tau$ is correct.
