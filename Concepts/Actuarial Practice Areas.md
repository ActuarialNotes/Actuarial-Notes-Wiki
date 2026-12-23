---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8c1052754c1fcbb00f92fbb80f07fd89311b42b5a6c3cf44486283ef5d48a09d
  sources:
    - "SOA, FAP Module Objectives (2020), p.4 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11)"
    - "SOA, Career Paths, table of examples; Communities menu — https://www.soa.org/future-actuaries/career-paths/ (sha256 8af4e3fe023513112c72173ec1704cfb34656fb0801af187501abc4a5573fa49)"
    - "CIA, Actuaries (practice areas), Practice Areas — https://www.cia-ica.ca/actuaries/ (sha256 ed5cc27a6ee7cd606e145f3042ebf47c4e7f2ad59e278cf93b2ce8ce4781d257)"
    - "Understanding Actuarial Management: the actuarial control cycle, 2nd ed. (published excerpt: contents and Introduction), pp.3-4 — https://www.soa.org/globalassets/assets/files/pubs/book-understanding-act.pdf (sha256 38d894def2a563e9aab167631ce7426af6dc1020bf6909089247bd27dacc3642)"
    - "CIA, Actuarial evidence practice area page — https://www.cia-ica.ca/actuaries/practice-areas/actuarial-evidence/ (sha256 30723cccc4e2e08b057d8241b3e1a833fa56fc11456292cb44b9dea88e9cb482)"
    - "CIA, Property and casualty insurance practice area page — https://www.cia-ica.ca/actuaries/practice-areas/property-and-casualty-insurance/ (sha256 0f1c7b5f4a8e548e1d256d8fc8f2eb4f00088bf9a6d0639722a23108c7905883)"
    - "CIA, Life insurance practice area page — https://www.cia-ica.ca/actuaries/practice-areas/life-insurance/ (sha256 e4a0f1a3848ede38f491fbd71ff3893240efceaef3380058a0b59be327d93af0)"
    - "CIA, Pensions practice area page — https://www.cia-ica.ca/actuaries/practice-areas/pensions/ (sha256 6fa84f39187c92d5ae4057d5428252774572f5ac017b06826aa83d528e3baa40)"
    - "CIA, Health practice area page — https://www.cia-ica.ca/actuaries/practice-areas/health/ (sha256 ecce2087412bda7edc7d424f313f7d14c5e5b7216791a7b8e9e013e7fd218b44)"
    - "CIA, Investments practice area page — https://www.cia-ica.ca/actuaries/practice-areas/investments/ (sha256 ab38c7d6b23d8cb21de663501d99fcf8766251db2365ff575f7497dfaa01714c)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Actuarial Practice Areas.md
---

The **Actuarial Practice Areas** are the fields in which actuaries work, grouped by the kind of risk or financial system they deal with. Four are traditional, and the others apply the same methods to newer problems.

| Traditional area | Main uncertainty | Typical work |
| :--- | :--- | :--- |
| Life insurance and annuities | How long people live | Pricing, reserves and capital for long contracts |
| Property and casualty, or general, insurance | How often losses occur and how large they are | Setting rates and estimating unpaid claims |
| Health insurance | How much care people use and what it costs | Pricing health plans and forecasting medical cost |
| Retirement benefits | How long members live and what assets earn | Valuing plans and certifying the contributions they need |

> [!example]- In which practice area does each of these tasks fall? {Example}
> 1. Estimating the unpaid claims on an auto insurance portfolio.
> 2. Certifying the yearly contribution an employer must make to its pension plan.
> 3. Setting premiums for an employer's drug and hospital benefits.
> 4. Setting reserves for whole life policies.
>
> > [!answer]-
> > - Task 1 is property and casualty insurance.
> > - Task 2 is retirement benefits.
> > - Task 3 is health insurance.
> > - Task 4 is life insurance.

## Wider fields

- **[[Enterprise Risk Management|Enterprise risk management]]** identifies, measures and manages all the risks of an organization together.
- **Investments** covers asset risk, hedging and the matching of assets to liabilities.
- **Banking** applies the same skills to credit, liquidity and market risk.
- **Predictive analytics** finds patterns in large data sets for business use.
- **[[Climate Risk|Climate]]** work assesses what a changing climate means for insurers and other institutions.
- **Reinsurance and consulting** cut across the traditional areas. Reinsurance actuaries work on risks accepted from insurers, and consultants advise clients in any field.

Each professional body draws the list its own way. In December 2026 the Canadian Institute of Actuaries lists 13 areas, including workers' compensation, individual insurance, academia and actuarial evidence, which is expert reporting and testimony in legal proceedings. The U.S.-based Society of Actuaries has member communities for general insurance, health, life and annuities, retirement, and investment and risk management.

> [!example]- A court needs to know what an injured person's lost future earnings are worth today. Which area is this? {Example}
> - In Canada it is actuarial evidence, because the actuary reports as an expert in a legal proceeding.
> - The work is still a projection of uncertain future cash flows, discounted to today, as in a pension or life insurance valuation.

## What the areas have in common

The [[Actuarial Control Cycle|control cycle]] applies in all of them. The actuary defines the problem, designs a solution, usually with a [[Actuarial Model|model]], and monitors the results. The problem nearly always involves uncertain future cash flows. The areas differ in which uncertainty dominates, how long the contracts last, who regulates the work and what data exist.

These differences decide which technique is used. A one-year auto policy can be repriced at its next renewal, while a life annuity pays for the rest of the customer's life at the price first charged. Long contracts therefore put more weight on interest and [[Longevity Risk|longevity]] assumptions.
