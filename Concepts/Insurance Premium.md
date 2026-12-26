---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:dac1e097db682b33bf51e6173442b191ec4a856d38abc44d06020190ef1e854b
  sources:
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), Ch.1 pp.1-2, Ch.2 p.13, Ch.5 pp.64-84, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
    - "Ruhm & Brehm, Risk Transfer Testing of Reinsurance Contracts (Variance 1:1, 2007), p.11, sha256:22459e1588799a2ac9dd8ad1a9ef36b33e54453a97b83f7040b60916c7436da7 — https://www.casact.org/sites/default/files/2021-07/Risk-Transfer-Ruhm-Brehm.pdf"
    - "CAS Research Working Party on Risk Transfer Testing (CAS Forum, Winter 2006), pp.280, 334, sha256:4498cd5a1d569c2053bbd9a37154049b31b9770dfb58274f827b9e48ad89a41e — https://www.casact.org/sites/default/files/database/forum_06wforum_06w281.pdf"
    - "NAIC, Accounting Practices and Procedures Manual, March 2025, Part 1 (Indiana DOI copy), SSAP 62R Exhibit A Q&A 13-14 (PDF p.469), sha256:a29e7223b53854eff1beb79c3fd6a969c54529d2dacc74510ea122a5c7b4ad13 — https://www.in.gov/idoi/files/INDAP25-Pt-1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Insurance Premium.md
---

An **Insurance Premium** is the price a [[Policyholder|policyholder]] pays an [[Insurer|insurer]] for the coverage an [[Insurance Policy|insurance policy]] gives over its term. It is not the bond premium of Exam FM, which is the [[Premium]] page. Before rating variables adjust it, a policy's premium is

> $$\text{Premium} = \text{Rate} \times \text{Exposure}$$

- $\text{Rate}$ is the rate per unit of the [[Exposure Base|exposure base]].
- $\text{Exposure}$ is the number of units of the base the policy has.

> [!example]- A workers compensation policy is rated at $\$2.00$ per $\$100$ of payroll on an estimated payroll of $\$10{,}000{,}000$. What is its premium? {Example}
> - The exposure is the payroll in units of $\$100$, $10{,}000{,}000/100 = 100{,}000$.
> - The premium is $100{,}000 \times 2.00 = \$200{,}000$.

## Measures of premium

[[Written Premium|Written premium]] is the premium of the policies written during a period, booked at inception. [[Earned Premium|Earned premium]] ($\text{EP}$) is the part for coverage already provided, and [[Unearned Premium|unearned premium]] is what is left. [[In-Force|In-force]] premium is the annual premium of policies in force on a given date. It is the full-term premium of every policy with an inception date on or before that date and an expiration date on or after it. Ratemaking pairs losses with earned premium.

> [!example]- An annual policy is written on April 1, 2024 for $\$1{,}200$. What are its written, earned, unearned and in-force premium at December 31, 2024? {Example}
> - The whole $\$1{,}200$ is written in 2024, the year of inception.
> - Nine of its twelve months have expired, so $\$900$ is earned.
> - The remaining $\$300$ is unearned.
> - The policy is in force on December 31, so it contributes its full-term $\$1{,}200$ to in-force premium.

## Projected earned premium

Premium is the denominator of the [[Loss Ratio|loss ratio]], so historical premium has to be restated to today's rates and the future average before it is compared with projected losses. The projected earned premium of a historical year is

> $$\text{Projected EP} = \text{EP} \times \text{OLF} \times \text{Trend}$$

- $\text{OLF}$ is the [[On Level Premium|on-level factor]], the current rate level divided by the average historical rate level.
- $\text{Trend}$ is the [[Premium Trend|premium trend]] factor, $(1 + t)^n$ for annual trend $t$ over $n$ years.

Historical premium was charged at the rates of its time, and [[On-Leveling|on-leveling]] restates it at current rates. [[Extension of Exposures|Extension of exposures]] re-rates every policy at today's rates, which is the most accurate approach but needs policy-level data. The [[Parallelogram Method|parallelogram method]] applies an on-level factor to aggregate premium, assuming policies are written evenly through the year. Average premium drifts even when rates are unchanged, as insureds move to higher deductibles or insured values rise with inflation, so premium is trended as well.

> [!example]- What is its projected earned premium? {Example}
> Calendar Year 2024 earned premium is $\$5{,}000{,}000$, its on-level factor is $1.0115$, and premium trend is 2% a year over a trend period of 2.5 years.
>
> > [!answer]-
> > - The on-level earned premium is $5{,}000{,}000 \times 1.0115 = \$5{,}057{,}500$.
> > - The trend factor is $1.02^{2.5} = 1.05075$.
> > - The projected earned premium is $5{,}057{,}500 \times 1.05075 = \$5{,}314{,}168$.

## Premium development

In some lines the exposure is estimated at inception and audited after expiration (payroll in workers compensation, sales in general liability). A [[Premium Audit|premium audit]] books the difference when the audit occurs, as a share of the whole policy's premium. Policy year premium therefore keeps changing after the year ends, and it is developed to ultimate before it is used.

> [!example]- The audit of the $\$200{,}000$ workers compensation policy finds an actual payroll of $\$11{,}500{,}000$. What is the audit adjustment? {Example}
> - The final premium is $(11{,}500{,}000/100) \times 2.00 = \$230{,}000$.
> - The audit books $\$30{,}000$ of additional premium ($15\%$) in a period after the policy expired.

## Reinsurance premium in risk transfer testing

A [[Reinsurance|reinsurance]] premium is the price the ceding insurer pays the reinsurer. [[Risk Transfer Testing|Risk transfer testing]] measures the reinsurer's loss as a share of this premium. The premium it uses is

> $$P = E\big[\text{PV}(\text{premium})\big]$$

- $\text{PV}$ discounts each premium payment to inception at a risk-free rate.

$P$ includes premium that depends on losses, such as a reinstatement premium, at its expected value. It is taken before the ceding commission, which is deducted in the reinsurer's gain instead. The same $P$ is the base of the [[10-10 Rule]] and the [[Expected Reinsurer Deficit|expected reinsurer deficit]].

> [!example]- What premium does the risk transfer test use for this contract? {Example}
> The ceding insurer pays $\$6$ million at inception and $\$3$ million one year later. There is a 20% chance that it also pays a reinstatement premium of $\$1.5$ million two years after inception. The ceding commission is $\$2$ million, and the risk-free rate is 4%.
>
> > [!answer]-
> > - The fixed payments have a present value of $6 + 3/1.04 = \$8.885$ million.
> > - The reinstatement premium adds $0.20 \times 1.5/1.04^2 = \$0.277$ million.
> > - $P = 8.885 + 0.277 = \$9.16$ million. The commission isn't deducted.
> > - The 10-10 rule therefore asks for at least a 10% chance that the reinsurer loses $\$0.916$ million or more.

> [!trap] Comparing projected losses with historical premium
> A loss ratio of trended, developed losses over premium still at the rates of its time overstates the indication. Bring the premium to current rate level and trend it too, as in $\text{EP} \times \text{OLF} \times \text{Trend}$.
