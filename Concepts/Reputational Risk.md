---
aliases:
  - Reputation Risk
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:636eb9d427956218f38036b38df0a62fbd2fac9fb0613c492e20fcaf87e67cbf
  sources:
    - "Kamiya, Schmit and Rosenberg, Determinants of Insurers' Reputational Risk (CAS/CIA/SOA, Aug 2010), pp. 1-4, sha256:a4e2ee03b60a1575ac58b36138613ed38055737e890405eb67a3695fdf863295 — https://www.soa.org/globalassets/assets/files/research/projects/research-determinants-insurers-report.pdf"
    - "OSFI, Minimum Capital Test guideline (2026), definition of operational risk, sha256:c9e2f9936a1a923ae85542d3be934bef36fa8f2aa45e80d11f70893d45596093 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2026"
    - "OSFI, Supervisory Framework, business risk category, sha256:097ab34a6b7694e2b87ad44dbeeb08016dcf9a1ada24b71bd3a3c0c5fc4886bb — https://www.osfi-bsif.gc.ca/en/supervision/supervisory-practices/supervisory-framework"
    - "OSFI, Guideline E-19, Own Risk and Solvency Assessment, risks not captured by the capital guidelines, sha256:fc75a7cc09738606e39c12d1f0464dbcdad0d32829e2fc120edf99927c59f2a5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/own-risk-solvency-assessment"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Reputational Risk.md
---
**Reputational Risk** is the risk that adverse publicity about an insurer's business practices and associations makes people lose confidence in its integrity. The publicity need not be accurate. The people whose confidence matters include policyholders, brokers, investors, reinsurers, rating agencies, employees and regulators.

It usually follows from something else:

| First event | How it reaches the reputation |
| --- | --- |
| A data breach | Customers doubt that their information is safe |
| Slow or harsh claim handling after a wildfire | The news reports it, and brokers move clients elsewhere |
| A large reserve increase | Investors and rating agencies doubt the insurer's figures |
| Fraud by staff | Regulators and customers question the insurer's controls |
| Rumour | No failure at all, yet confidence falls |

The harm then appears as lost sales and renewals, and as a lower share price. Studies of banks and insurers found that a firm's share price falls by more than the operational loss it reports, and by more for insurers than for banks.

## Measuring it

Reputational risk rarely has loss data of its own. The definition of operational risk in OSFI's [[MCT]] guideline leaves it out, so no charge in the formula is aimed at it. OSFI's Supervisory Framework reflects it in its rating of an institution's business risk. An insurer can still size a scenario by following the lost business.

> [!example]- What would this fall in retention cost the insurer in a year? {Example}
> An insurer has 100,000 home policies due to renew at an average premium of $\$1{,}500$. After criticism of its wildfire claims, retention falls from 88% to 80%. Each premium dollar carries 10% of fixed expenses and 6% of profit.
>
> > [!answer]-
> > - It loses $100{,}000(0.88 - 0.80) = 8{,}000$ more policies than expected.
> > - The lost premium is $8{,}000(1{,}500) = \$12$ million.
> > - Fixed expenses do not fall with the volume, so the result is worse by $12(0.10 + 0.06) = \$1.92$ million in the year.
> > - The cost repeats each year until the customers are replaced, and winning them back adds acquisition expense.

## Managing it

Since the harm usually starts elsewhere, most of the work is managing the other risks well. The rest is specific to reputation:

1. Name the groups whose confidence the insurer cannot lose, and what each expects of it.
2. Add a reputation question to the assessment of every other risk and of every new product.
3. Watch early signs such as complaints, press coverage and broker surveys.
4. Prepare a crisis plan that says who speaks, how fast and with whose approval.

> [!example]- Which of these losses are reputational? {Example}
> A cyber attack costs an insurer $\$3$ million to restore its systems and $\$2$ million in regulatory penalties. Over the next year it also loses $\$5$ million of profit on customers who leave.
>
> > [!answer]-
> > - The $\$3$ million is an operational loss.
> > - The $\$2$ million is a legal and regulatory loss.
> > - The $\$5$ million is the reputational loss, the part caused by lost confidence.
> > - One event produced all three, so a scenario of the attack should include them together.

> [!trap] Leaving it out because it cannot be modelled
> A risk with no number can still be in the [[ORSA]]. OSFI expects an insurer to consider risks the capital formula does not cover, and a scenario in words with a rough cost is better than silence.
