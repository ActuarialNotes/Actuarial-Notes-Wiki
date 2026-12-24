---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:d655c7bc555c5bbd845f399a71ef9be0087a91732d372517b15eeb910d00d001
  sources:
    - "SOA ILA 101 curated past exam solutions, PDF pp. 294-295, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Insurance Market Stakeholder.md
---

An **Insurance Market Stakeholder** is a person or group with an interest in how an insurance product is designed, sold and run. A product succeeds only if it meets the needs of each stakeholder well enough that none of them blocks it.

The stakeholders in an individual [[Life Insurance|life insurance]] product are:

| Stakeholder | What they need | What they bring to the design |
|---|---|---|
| Customers | Affordable cover, terms they understand, claims paid promptly | Demand, and the behaviour that drives [[Lapse|lapse]] and option use |
| Distributors | Fair compensation, a product that is easy to explain and quick to issue | Access to customers, and feedback on competitors |
| Actuarial | Profit and risk within the insurer's targets | Price, assumptions, reserves and capital |
| [[Underwriting]] | Enough information to place each risk in its class | Limits on who is accepted and at what rate |
| [[Claims Handling|Claims]] | Clear definitions and a workable proof of claim | Knowledge of which wordings lead to disputes |
| [[Insurance Marketing|Marketing]] | A product that stands out at a competitive price | Market research and the launch |
| Administration and IT | Features the systems can run | Cost and time to build |
| Investments | Predictable liability cash flows | Yields and the matching strategy |
| Reinsurers | Data, sound underwriting, a share of the risk they can price | Capacity, capital relief and experience data |
| Regulators | Solvency and fair treatment of customers | Rules on capital, disclosure and conduct |
| Shareholders or participating policyholders | A return for the risk they bear | Capital |

## Where their needs conflict

| Decision | One side | The other side |
|---|---|---|
| Commission | Distributors want more in the first year | Actuarial wants less money spent before a policy has earned it |
| Medical evidence | Underwriting wants more tests | Customers and distributors want a decision in days |
| Guarantees | Marketing wants generous ones | Investments and actuarial have to hedge them and hold capital |
| Policy wording | Marketing wants it short | Claims wants every condition defined |

A product team with members from each function finds these conflicts before the product is filed and built, when a change is cheap.

> [!example]- Which stakeholders does each proposed change affect, and how? {Example}
> An insurer is redesigning a term product. It considers these three changes:
>
> 1. Removing blood and urine tests below a face amount of $\$1$ million.
> 2. Moving from an 80% first-year commission to a level 15% a year.
> 3. Adding a monthly premium that the customer can pause.
>
> > [!answer]-
> > - Change 1 helps customers and distributors through faster issue. Underwriting loses information, actuarial has to allow for worse mortality, and the reinsurer has to agree.
> > - Change 2 helps actuarial, because less is lost on an early lapse. Distributors lose income in the first year, and new agents are hurt the most.
> > - Change 3 helps customers whose income varies. Administration has to build it, and actuarial needs an assumption for how often it is used.
