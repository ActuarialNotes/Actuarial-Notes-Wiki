---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b70ead71ab5a5f5b6dc8c7b6a25d5237c2d36ea7fd3ec0c64ae12c8121b4e565
  sources:
    - "29 U.S.C. 1054 (Cornell LII), (g), (h) — https://www.law.cornell.edu/uscode/text/29/1054 (sha256 b078f18f036b403cff1fc66d4cb33ef2dcc8aedb3a95c4117f16df80e77ecf07)"
    - "Pension Benefits Act, R.S.O. 1990, c. P.8 (consolidation from November 30, 2026), ss. 14, 26 — https://www.ontario.ca/laws/docs/90p08_e.doc (sha256 62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751)"
    - "26 U.S.C. 436 (Cornell LII), (c) — https://www.law.cornell.edu/uscode/text/26/436 (sha256 f2837ce45b4721c50cbc9dba3cc9a1081cbc16096c1d96a5bb7d1495934db153)"
    - "IAS 19 Employee Benefits, in Commission Regulation (EU) 2023/1803, paras 8, 99-108 — https://publications.europa.eu/resource/celex/32023R1803 (sha256 7dfd2c91324df9fb8d188a42228c0529c402a97ffdaf4f07577c5916e9af3941)"
    - "FASB Statement No. 87 (codified in ASC 715-30), paras 24-28 — https://storage.fasb.org/fas87.pdf (sha256 35bde2a2b7adcf57dce79808360293746155e03c0a748bacfe360a901b56dc1d)"
    - "Pension Risk Transfer (SOA, June 2021), pp. 5-15 — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf (sha256 e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f)"
    - "26 CFR 1.436-1, paragraphs (c) and (f)(2)(iv) — https://www.law.cornell.edu/cfr/text/26/1.436-1 (sha256 6e81a8369be97fd4bd4401ed6ac62a476c07187c7d023157ff623b916196e329)"
    - "Actuarial Standards Board, ASOP No. 27 (December 2023, Doc. No. 211), section 3.10 (early retirement subsidy) and the investment return section (cash flow timing, benefit volatility) — https://www.actuarialstandardsboard.org/asops/adopted-asop-no-27-selection-of-assumptions-for-measuring-pension-obligations/ (sha256 4661ca09bd1421e6ce8d4cc16f59dec92640d1cd3c5f47dd163487d322ebbaa0)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Plan Amendment.md
---

A **Plan Amendment** is a formal change to the terms of a [[Pension Plan|pension plan]]. It can raise or cut benefits, change who is eligible, or close the plan to new members. An amendment to benefits already earned changes the plan's liability by

> $$\Delta L = L_{\text{after}} - L_{\text{before}}$$

- $L_{\text{after}}$ and $L_{\text{before}}$ are the present values of the benefits earned to date under the new and old terms, on the same date and [[Actuarial Assumptions|assumptions]].

A change to future benefits only leaves the liability for past service as it was. It changes the [[Normal Cost|normal cost]].

> [!example]- What does this benefit increase cost, and when is it expensed? {Example}
> A flat-benefit plan raises its pension from $\$60$ to $\$66$ a month per year of service, for past and future service. The liability before the change is $\$40$ million, all for flat benefits. The active members have 10 years of average remaining service.
>
> > [!answer]-
> > - Every earned benefit rises by $66/60 - 1 = 10\%$, so $\Delta L = 0.10 \times 40 = \$4$ million.
> > - Under IAS 19, the whole $\$4$ million is past service cost and is expensed at once.
> > - Under ASC 715, it goes to other comprehensive income first. On a straight-line basis, $\$0.4$ million a year is then moved into pension cost.

## Benefits already earned

Pension law protects benefits that members have already earned:

- In the United States, an amendment may not decrease a participant's [[Accrued Benefit|accrued benefit]], apart from narrow exceptions in the statute.
- In Ontario, an amendment is void if it purports to reduce a pension benefit earned before its effective date, or the benefit's [[Commuted Value|commuted value]]. The rule doesn't cover [[Target Benefit Plan|target benefits]] or certain [[Multi-Employer Plan|multi-employer plans]].

Plan design is therefore generally used to manage the growth of future benefits. A sponsor can cut the rate at which benefits are earned, close the plan to new members, or freeze it so that no one earns more. A freeze may also be a [[Plan Curtailment|curtailment]] for accounting.

## Notice and registration

A U.S. plan must give written notice within a reasonable time before an amendment that significantly reduces the rate of future benefit accrual. The notice must be clear enough for the average participant to understand.

An Ontario plan registers its amendments with the regulator. If an amendment reduces future benefits or otherwise harms members, the regulator has the administrator send them a notice inviting comments. The regulator then waits 45 days before registering it. Notice can be waived in some cases, such as when the members' union has agreed. Other provinces have [[Canadian Pension Legislation|their own rules]].

## Limits when a plan is underfunded

A U.S. [[Single-Employer Plan|single-employer plan]] can't put a benefit increase into effect if its adjusted funding target attainment percentage (AFTAP) is below 80%, or would be after the amendment. The AFTAP is, broadly, assets over the funding target. The increase can go ahead if the sponsor pays an extra contribution. If the AFTAP is below 80% only because of the amendment, the contribution is the amount that brings it to 80%. If it was below 80% already, the contribution is the whole increase in the funding target. Some increases are exempt, such as one in a benefit not based on pay that grows no faster than the members' average wages.

> [!example]- What must the sponsor pay for this increase to take effect? {Example}
> A plan has assets of $\$83$ million and a funding target of $\$100$ million. The amendment adds $\$6$ million to the target. Take the AFTAP as assets over the funding target.
>
> > [!answer]-
> > - Before the amendment, the AFTAP is $83/100 = 83\%$.
> > - After it, the AFTAP would be $83/106 = 78.3\%$, which is below 80%.
> > - Assets of $0.80 \times 106 = \$84.8$ million are needed.
> > - The sponsor pays $84.8 - 83 = \$1.8$ million, on top of its minimum required contribution.

## Assumptions for a proposed amendment

An amendment can change how members behave. A new [[Early Retirement|early retirement]] subsidy, for example, could change when they retire. To measure its cost, the actuary may use one retirement assumption for the current terms and another for the proposed ones.

> [!trap] Pricing a change to past and future service with the liability alone
> The change in liability covers service to date. If the new formula also applies to future service, the normal cost changes every year from then on.
