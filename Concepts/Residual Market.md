---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us2
  content_hash: sha256:27c84c89aaac9d0c8b0c4476aecae11abde89e6ca21356aeb35013ef72ab0870
  sources:
    - "Dutil, Facility Association, CAS, May 2008, pp.1-5, sha256:9e95fc241c006eabdaf6991179e47cd6ad4b5e475903eedf2092a3a3004f3c65 — https://www.casact.org/sites/default/files/2021-03/6C_Dutil.pdf"
    - "Facility Association, About Us, Who we are; What we do, sha256:40bb65071e5ce2e19f7fbaddb1729e808b49e88c1e7c0516ae485559381e063c — https://www.facilityassociation.com/about-us"
    - "Facility Association, FAQ, Consumer; Brokers & Agents, sha256:05a7f424241f81a143610c5baedae2ae2dc0a7f441e99cea035ca31405d2b6fe — https://www.facilityassociation.com/faq"
    - "Facility Association, Plan of Operation, effective January 1, 2023, Article V, sections 1, 3 and 4; Article X, sections 1-4, sha256:53f625c1e81e8a42510a181dcbb5218e5058672a8718186cf96c3959a19402df — https://facilityassociation.com/docs/0000%20PoP%20-%20Complete%20Document%20%28IFRS17%29%20effective%20January%201%202023.pdf"
    - "CAS, Exam 6-US Spring 2015 with Examiner's Report, Question 8(f), PDF pp.11 and 62, sha256:74212eca0e5647be99654576b10820080342caa5eff8212d761029d01c34d597 — https://www.casact.org/sites/default/files/2021-03/sp15-6us_0.pdf"
    - "Germani et al., Government Insurers Study Note, CAS, April 2017, pp.2-4 and 10-11, sha256:f3c3d4873705244ccbf7e7e59704f303073f91392d534a4b9e5fb7b9c0904d4f — https://www.casact.org/sites/default/files/2021-03/6C_Government_Insurers_Study_Note.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Residual Market.md
---

![[Media/Figures/Residual_Market.svg|340]]

**The Residual Market** is the mechanism that provides coverage to risks the voluntary market will not write at approved rates. It matters most for automobile insurance, because the law requires owners to buy it. In most of Canada it is run by the [[Facility Association]], through its own policies and through [[Risk Sharing Pool|risk sharing pools]]. The Association does not operate in British Columbia, Saskatchewan, Manitoba or Quebec, and Quebec has a pool of its own, the *plan de répartition des risques*.

A residual market takes one of two structures:

| | Residual market facility | Risk sharing pool |
| :--- | :--- | :--- |
| Who issues the policy | A servicing carrier, an insurer acting for the [[Facility Association]] | An ordinary insurer, which may then transfer it to the pool |
| Rates and rules | The Facility Association's, approved by the regulator | The insurer's own approved rates, or a regulated maximum |
| Does the policyholder know? | Yes | No |

Every insurer licensed to write automobile liability insurance where the Association operates must be a member, and shares in the results whether or not it sent in any business. For private passenger vehicles, its share depends mainly on its share of the province's voluntary car years with third party liability cover. In Ontario's pool, half of the result is shared that way, and the other half by each member's share of the cars transferred to the pool.

The pools are expected to run at a loss, since an insurer transfers the risks it expects to lose money on. The [[Take-All-Comers Rule]] limits what reaches the Association itself. Where a pool operates, outside Alberta, a private passenger vehicle qualifies only where the law lets the insurer decline it. Alberta's rules add criteria of their own.

## Leaving the residual market

The Facility Association aims to keep its own presence in the market small. A driver placed there because of a poor record will likely find a cheaper regular insurer after several clean years. A broker can also move the policy partway through its term, and the premium is refunded pro rata.

A growing share of vehicles in the residual market can be a sign that insurers find the approved rates too low for some risks, or that limits on classification keep them from charging for those risks.

> [!example]- What does this rising residual market share show, and what would reverse it? {Example}
> A province's residual market share of private passenger auto exposures over five years was:
>
> | Year | 1 | 2 | 3 | 4 | 5 |
> | :--- | ---: | ---: | ---: | ---: | ---: |
> | Residual share | $1.2\%$ | $1.5\%$ | $2.4\%$ | $4.1\%$ | $6.8\%$ |
>
> Approved rates rose $2\%$ a year over the period, while industry loss costs rose $7\%$ a year. The mix of drivers did not change.
>
> > [!answer]-
> > - Over five years prices rose by $1.02^5 = 1.104$ and costs by $1.07^5 = 1.403$, a gap of about $27\%$.
> > - As rates fall below cost for more of the risk spectrum, insurers tighten their filed underwriting rules, and the risks those rules exclude go to the [[Facility Association]].
> > - The yearly increases of $0.3$, $0.9$, $1.7$ and $2.7$ percentage points accelerate, which fits rates that each year make a wider band of risks unprofitable.
> > - With the same drivers, the rising share points to inadequate rates.
> > - Pressing insurers to write the business does not help. Under the [[Take-All-Comers Rule]] they already write every risk their filed rules accept.
> > - Adequate approved rates would reverse it, and so would lower costs through [[Automobile Insurance Reform|product reform]].

## The residual market in the United States

Each U.S. state sets up its own residual markets, by line:

- **Auto.** Assigned risk plans, joint underwriting associations, reinsurance facilities or, in Maryland, a state-owned insurer. [[Automobile Plans]] compares them.
- **Workers compensation.** A state fund may be the insurer of last resort. Without one, an employer generally enters the residual market after at least two private insurers decline it.
- **Property.** Fair Access to Insurance Requirements (FAIR) plans and windstorm plans cover property owners who can't find cover on the open market.

In workers compensation, the mechanism takes one of three forms:

| Form | Who writes the policy | Who bears the result |
| :--- | :--- | :--- |
| Assignment | An insurer assigned the employer, based on market share | That insurer |
| Reinsurance pool | An insurer, which reinsures the policy with the pool | All insurers, by market share |
| Joint underwriting association | The association | Its member insurers, pro rata |

In workers compensation, residual market rates are generally higher than voluntary rates, but the business still tends to lose money. Its combined ratio ran between 105% and 115% over the several years before 2017, when the study note was published, so the voluntary market subsidizes it.

> [!example]- What does the residual market cost this insurer? {Example}
> A state's workers compensation reinsurance pool writes $\$50$ million of premium at a combined ratio of 110%. An insurer has 6% of the state's voluntary market.
>
> > [!answer]-
> > - The pool loses $0.10 \times 50 = \$5$ million.
> > - The insurer's share is $0.06 \times 5 = \$0.3$ million, whether or not it ceded any policy to the pool.

## Sources

The Canadian sections are from:

- Dutil, [*Facility Association*](https://www.casact.org/sites/default/files/2021-03/6C_Dutil.pdf) (Casualty Actuarial Society, 2008), pp. 1 to 5.
- Facility Association, [*About Us*](https://www.facilityassociation.com/about-us), [*FAQ*](https://www.facilityassociation.com/faq) and [*Plan of Operation*](https://facilityassociation.com/docs/0000%20PoP%20-%20Complete%20Document%20%28IFRS17%29%20effective%20January%201%202023.pdf) (2023), Articles V and X.
- Casualty Actuarial Society, [Examiner's report for Exam 6-US, Spring 2015](https://www.casact.org/sites/default/files/2021-03/sp15-6us_0.pdf), question 8(f) (how limits on classification enlarge the residual market). It describes U.S. insurers.

The section on the United States is from Germani and others, [*Government Insurers Study Note*](https://www.casact.org/sites/default/files/2021-03/6C_Government_Insurers_Study_Note.pdf) (Casualty Actuarial Society, 2017), pp. 2 to 4 and 10 to 11.
