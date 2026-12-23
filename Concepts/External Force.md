---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:0cf90e053f09641336e15012e56068bd1b957dc5f5df284b787cb28538de42dd
  sources:
    - "SOA, FAP Module Objectives (2020), pp.21, 23-25 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11)"
    - "SOA, Actuarial Science Foundations Module Objectives (2026), External Forces 1-4 — https://www.soa.org/globalassets/assets/files/edu/asf-objectives.pdf (sha256 5051f1a7a4bf94e25664b77b90fa1586b8c5836396954b752ce912d18d55ded9)"
    - "Understanding Actuarial Management: the actuarial control cycle, 2nd ed. (published excerpt: contents and Introduction), pp.4-5; contents of ch.5 — https://www.soa.org/globalassets/assets/files/pubs/book-understanding-act.pdf (sha256 38d894def2a563e9aab167631ce7426af6dc1020bf6909089247bd27dacc3642)"
    - "CAS Enterprise Risk Management Committee, Overview of Enterprise Risk Management (2003), pp.113-114 — https://www.casact.org/pubs/forum/03sforum/03sf099.pdf (sha256 f433c8300785640b2f4fd168d3b38878d1bfbc9b9f8f74c08e43de8e98982efd)"
    - "ASB, ASOP No. 56, Modeling, s.3.1.1, 3.6.1 — https://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195-1.pdf (sha256 fba1fcec717852b4ce7611104841f39659e94cbe46f4dfb7d621b2cbf8e41f33)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/External Force.md
---

An **External Force** is a factor outside the actuary's sphere of influence that creates a problem, limits the possible solutions, changes a problem already being worked on, or upsets a solution already in place. Interest rates, longer lives, tax law and epidemics are examples. The actuary has to allow for them in the work.

External forces fall in five categories:

| Category | Examples |
| :--- | :--- |
| Cultural and social values | Social factors and trends |
| Demographics | Longer lives, the age structure of the population |
| Governmental influences | Tax, social insurance, regulation, court decisions |
| Economic and business environment | Interest rates, inflation, employment, competition |
| Physical environment | Climate, pandemics, disasters, technology |

> [!example]- Which category does each of these forces belong to? {Example}
> 1. A court widens the injuries for which an auto insurer must pay.
> 2. Retired people live two years longer than a pension plan assumed.
> 3. A rival starts selling term insurance online at lower prices.
> 4. Wildfires become more frequent near insured homes.
>
> > [!answer]-
> > - Force 1 is governmental, because it acts through judicial decisions.
> > - Force 2 is demographic.
> > - Force 3 belongs to the economic and business environment.
> > - Force 4 belongs to the physical environment.

## External forces in the control cycle

Forces matter at every stage of [[Actuarial Control Cycle#External forces|the control cycle]]:

- When the problem is defined, a force can create the problem or change it.
- When the solution is designed, forces constrain it. A new product, for example, raises the questions of how it is taxed and whether competing products are available.
- When results are monitored, the effect of a changed force on the solution becomes apparent.

Each category applies within and across the [[Actuarial Practice Areas|practice areas]]. For an insurer selling lifetime annuities that rise with inflation, increasing longevity and volatile inflation are both sources of risk.

## How a change leads to risk

A change in an external force can alter the problem, or the circumstances that led to the original solution, even when the problem was well defined and the solution well designed. The [[Risk|risk]] is that the solution in place no longer fits.

> [!example]- Interest rates fall from 5% to 3% after an insurer has made a long promise. What has the change done? {Example}
> Suppose the insurer owes $\$1$ million in 20 years and priced the promise at 5%. It charged one premium at the start and bought no assets to match the promise.
>
> > [!answer]-
> > - At 5% the insurer needed $1{,}000{,}000/1.05^{20} = \$376{,}889$ on the day of sale.
> > - At 3% the same promise needs $1{,}000{,}000/1.03^{20} = \$553{,}676$, or 47% more.
> > - The premium is already fixed, so the insurer bears the difference of about $\$176{,}800$.
> > - The insurer couldn't control the rate. Buying an asset that paid $\$1$ million in 20 years would have removed the exposure.

An actuary allows for changing forces by monitoring experience, testing results under other assumptions, [[Risk Transfer|transferring risk]] and holding capital.
