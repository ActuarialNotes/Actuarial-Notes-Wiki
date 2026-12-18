---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:516cb7bce89be916320649a72354aff6e7c173abdf48886eabeeb5a6aabcdfb8
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Credit.md
---

**Credit**, in ratemaking, is the information in an insured's credit history, used to rate and underwrite personal lines insurance. It is usually summarized as an [[Credit-Based Insurance Scoring|insurance credit score]], a measure of the insured's financial responsibility. Starting in the 1990s, personal lines insurers found that credit is an important predictor of risk and began to vary rates by it.

Credit is judged against the four groups of criteria for any [[Rating Variable|rating variable]] in [[Classification Ratemaking|classification ratemaking]]:

1. **Statistical.** It is widely accepted as a strong predictor of risk in personal lines. Each level still has to be statistically significant, homogeneous and credible in the insurer's own data.
2. **Operational.** A credit score is objective third-party data. It is easy for the insurer to verify and hard for the insured to manipulate.
3. **Social.** Its use has met a consumer backlash, because there is no obvious causal link between credit and losses. In its favour, an insured can control it, since a credit score can improve over time.
4. **Legal.** Some jurisdictions restrict its use and some ban it.

> [!example]- Should a homeowners insurer add credit score to its rating plan for the wind peril? {Example}
> The insurer's [[Generalized Linear Model|GLM]] gives a relativity of $1.40$ for poor credit against good credit, with narrow standard error bands that do not overlap. The analysis uses one year of data, and poor credit is $6\%$ of exposures.
>
> > [!answer]-
> > - Statistically, the relativity is large and significant, so leaving credit out could underprice poor-credit risks.
> > - The poor-credit level has few exposures, so its relativity has low credibility, and one year of data may be distorted by a single storm.
> > - Operationally, credit is objective, easy to verify and hard to manipulate.
> > - Socially, there is no clear causal link between credit and wind losses, which makes the variable hard to justify to customers.
> > - The insurer must also check that the state allows credit in homeowners rating.
> > - A defensible answer is to wait for more years of data, refit the model and decide then. Adding it now, with the poor-credit relativity tempered for its low credibility, is also defensible if the reasoning covers each concern.

## Restrictions on credit

Because credit score is often perceived to be correlated with certain socio-demographic variables, jurisdictions [[Risk Classification Restrictions|restrict its use]] in several ways:

1. **A ban.** In Ontario, auto insurers may not use credit information for auto insurance rating or underwriting.
2. **A partial restriction.** Some U.S. states allow credit in rating new business but do not let an insurer raise a renewal's rate when the insured's credit worsens.
3. **A required method.** Washington requires multivariate classification analysis to set the relativities if insurance credit score is used in personal auto rating.

Where credit is banned, an insurer can use an allowed [[Ratemaking Constraints|substitute variable]], such as payment history with the company, that explains some of its effect.

> [!example]- Can an Ontario auto insurer use credit to decide which applicants to accept, if it does not rate on it? {Example}
> The insurer's model shows credit to be highly predictive of auto losses.
>
> > [!answer]-
> > - No. Ontario prohibits credit information in auto insurance underwriting as well as in rating.
> > - The insurer can look for an allowed variable that explains part of the same effect.

## A credit in a rating plan

A **credit** in a rating plan is a reduction to the rate, and a **debit** is an increase. A rating variable may be stated as credits and debits rather than as factors. In [[Schedule Rating|schedule rating]], an underwriter credits the manual rate for characteristics that reduce the exposure to loss and debits it for those that increase it. A deductible credit is the reduction for choosing a deductible.

This sense has nothing to do with the insured's credit history.

## Credit as a lender's risk

An insurer is also a creditor. The bonds it holds and the reinsurance recoverables it is owed can go unpaid, which is [[Credit Risk|credit risk]].

> [!trap] Arguing that credit causes losses
> Credit has no obvious causal link to losses, and that is why its use is contested. Examiners marked it as an error to count a causal link as a reason to add credit. Support it with its predictive power, its objectivity and the insured's ability to improve it.
