---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:a5363b70fe77efe67599f46f410e4e8eef22117ee998b05f1bc3dee27c179248
  sources:
    - "PwC Canada, Insurance industry: Key tax rates and updates 2026, p. 13, sha256:e4d4c60d5d1f3d2442144418619170b7bd2b44819d74aad0bf75024bacb91450 — https://www.pwc.com/ca/en/insurance/publications/insurance-key-tax-rates-2026-en.pdf"
    - "Ontario, Corporations Tax Act, R.S.O. 1990, c. C.40, s. 74, sha256:380c3c0c154a9e8dd82ff3c1703f76d083a63027e97c48d73e916517dcd26826 — https://www.ontario.ca/laws/docs/90c40_e.doc"
    - "SOA ILA 201-I curated past exam solutions, PDF pp. 157-159, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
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
