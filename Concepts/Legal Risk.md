---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f6b6fef48092d17bc3a725e3768f13b25d26f214c1b29df5a2102d44f23e5b29
  sources:
    - "Basel Framework OPE10 (BIS), 10.1 and footnote 1 — https://www.bis.org/committees/bcbs/basel-framework/81437/chapter.pdf (sha256 a79b63ae82d0dcce804f738a01ed0ac85457965880c9f6c59d60a9ebf537ef94)"
    - "The Role of the Actuary in Self-Insurance (SOA, May 2018), pp. 10-17 — https://www.soa.org/globalassets/assets/files/communities/health/archived/2018/self-insurance-strategic-report.zip (sha256 33fca5b77038daec558bc916a045551c8552a71f2bf657624b7a14131b29881f)"
    - "Guideline E-13 Regulatory Compliance Management (OSFI), sections on RCM risk, CCO, internal audit — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/regulatory-compliance-management-rcm (sha256 244e4f3b54dc0d18282763a59f34a9497f5c0db1d4e2eea37ff792e2c4dfbfd3)"
    - "NAIC Financial Analysis Handbook, III.B.2 Legal Risk Assessment (clean text), definition and market conduct section — https://content.naic.org/sites/default/files/inline-files/III%20B%202%20Legal%20Risk%20RA_Clean.docx (sha256 261a83239acec6e9437d51a023c3045ef60b0951118c0a8d3cf0b11a8b22d5ae)"
    - "U.S. Department of Labor, Understanding Your Fiduciary Responsibilities Under a Group Health Plan, pp. 3-6 — https://www.dol.gov/sites/dolgov/files/ebsa/about-ebsa/our-activities/resource-center/publications/understanding-your-fiduciary-responsibilities-under-a-group-health-plan.pdf (sha256 2fe19d80930609c239f6d52d82844c2b4c2d84208104b328fe1e9a7df3ee71b5)"
    - "29 U.S.C. 1105(a), co-fiduciary liability — https://www.law.cornell.edu/uscode/text/29/1105 (sha256 95c72ed2407fa1a3ff759939a42c217fd61686e9153545fcef65a83a2e11cb61)"
    - "29 U.S.C. 1144(b)(2)(B), deemer clause — https://www.law.cornell.edu/uscode/text/29/1144 (sha256 df2e6960a69f037174ac8adba0703c433069dae7cab479c3c5ac94f79c913b05)"
    - "29 CFR 2510.3-102(a)(1), participant contributions are plan assets — https://www.law.cornell.edu/cfr/text/29/2510.3-102 (sha256 9a6744bc5a8f209188ecfd6abab32752e7764726550bc9421dbc9995c34d079f)"
    - "29 CFR 2560.503-1(h), full and fair review — https://www.law.cornell.edu/cfr/text/29/2560.503-1 (sha256 ccec451ed4718d105b1ff22bbac1c3ec212c686ce42e4e06ea3524b22c5526d7)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Legal Risk.md
---

A **Legal Risk** is the risk of loss from breaking a law or regulation, or from litigation. The loss can be a fine, a penalty, damages, a settlement or the cost of a lawsuit. The Basel Committee's banking framework counts legal risk as part of [[Operational Risk|operational risk]] and names fines, penalties, [[Punitive Damages|punitive damages]] from supervisory actions and private settlements as examples.

Legal risk for an insurer or a benefit plan can come from:

| Source | How a loss arises |
| :--- | :--- |
| Contract | A court reads the policy or plan as covering a claim that was denied |
| Regulation | A required form, rate, disclosure or benefit is missing, and the regulator fines the company |
| Conduct | Customers are treated unfairly, and an examination of the insurer's [[Market Conduct Regulation\|market conduct]] ends in a fine, a settlement or an order to reprocess denied claims |
| Fiduciary duty | Someone who controls plan assets or claim decisions fails to act for the members |

> [!example]- Which source of legal risk does each of these events come from? {Example}
> 1. An insurer denies a claim, and the member sues for the benefit under the policy.
> 2. An employer uses employees' plan contributions to pay its own suppliers.
> 3. A health plan breaks a federal privacy rule and is fined.
>
> > [!answer]-
> > - The first is contract risk. The dispute is over what the policy covers.
> > - The second is fiduciary risk. The contributions are plan assets, held for the members.
> > - The third is regulatory risk.

## Compliance risk

**Regulatory compliance risk** is the narrower risk of not conforming to laws, rules, regulations and prescribed practices. Canada's federal regulator, the Office of the Superintendent of Financial Institutions, expects insurers to manage it with controls across the whole company, a chief compliance officer who oversees them, and an independent review of whether they work. The U.S. state regulators' handbook for analyzing insurers uses nearly the same words to define legal risk, and it also looks at the cost of litigation.

## Who bears it in a group health plan

The way a U.S. group plan is funded decides where most of its legal risk falls:

| | Fully insured | Self-insured |
| :--- | :--- | :--- |
| Suits over unpaid claims | Passed largely to the insurer | Stay with the employer |
| Fiduciary duties | Shared, and the employer remains a fiduciary | Mostly the employer's |
| State insurance law | Applies through the policy | Mostly does not apply, because of [[ERISA]] |

A self-insured employer can have an outside administrator accept fiduciary responsibility for claim decisions. The employer must still choose and monitor the administrator with care, and it stays exposed on any appeal it decides itself. With either kind of funding, an employer that supplies wrong enrolment data keeps that risk.

> [!example]- Who is exposed when this member's claim is denied? {Example}
> A self-insured employer hires an administrator to process claims. The administrator denies a surgery as not medically necessary. On appeal, the employer upholds the denial, and the member goes to court.
>
> - The employer is exposed, because it decided the appeal and pays the claims from its own funds.
> - With a fully insured plan, the insurer would have made the decision, and most of this risk would have been the insurer's.

## Reducing it

A plan needs a claim appeal process that is fair to members, and ERISA requires a full and fair review of a denied claim. Fiduciaries can show that they acted properly by documenting how they made their decisions. Compliance reviews check that day-to-day controls are followed.

> [!trap] Assuming that outsourcing removes the risk
> Hiring an administrator is itself a fiduciary act under ERISA, and so is monitoring it. A fiduciary can also be personally liable for another fiduciary's breach, for example by knowing of it and making no reasonable effort to correct it.
