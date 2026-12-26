---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:6e8fd78ea4793564244f096e6862911c078883c570a54392a7450f4fabbb5249
  sources:
    - "Painter and Isaac, A Multi-Stakeholder Approach to Capital Adequacy (Conning Research), section 6, sha256:818a7df694672fafa14bb14abded7526b9172c33eb4442647b1da811928c1635 — https://www.soa.org/globalassets/assets/files/pubs/apf0702_01.pdf"
    - "SOA, Decision Making and Communication module objectives, sha256:385e9f848ae0dae0f846f7f37a25a836ac807b44c16a2549f10eeb8797ec3c64 — https://www.soa.org/globalassets/assets/files/edu/dmac-objectives.pdf"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques, chapter 1, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
    - "World Health Organization, Private Medical Insurance in the United Kingdom, corporate market, experience rating and hospital networks, sha256:f47242b682a8f1c3fef426e9dd9afde7f313b74a27de656b5f30e0ce92c570a5 — https://iris.who.int/server/api/core/bitstreams/f4968fff-2246-471f-9117-1f0a9d01321b/content"
    - "NITI Aayog, Health Insurance for India's Missing Middle (2021), pages 27 to 34, sha256:e9aa3407fe96bb60402cf08623b664aed08daa482c485543f23cce86cb276dc1 — https://www.niti.gov.in/sites/default/files/2021-10/HealthInsurance-forIndiasMissingMiddle_28-10-2021.pdf"
    - "Justice Canada, Income Tax Act, sections 56(1)(a), 147.2(1) and 149(1)(o), sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Stakeholder.md
---

A **Stakeholder** is a person or group with an interest in a company. A company's stakeholders do not always share the same objectives, and those differences shape the decisions the company makes.

Robert Painter and Dan Isaac's paper [[A Multi-Stakeholder Approach to Capital Adequacy (Conning Research)|A Multi-Stakeholder Approach to Capital Adequacy]] describes an insurer's stakeholders, and what each wants from its [[Capital|capital]]:

1. **[[Policyholder|Policyholders]]** want enough capital to be fully protected if there is a loss. They are less concerned with whether the capital is used efficiently.
2. **Regulators** are concerned first with policyholders. They want rates to be affordable and claims to be paid in full, and they set the minimum capital needed to keep operating.
3. **Debtholders** are best off with as much capital as possible, because more capital means a lower chance that the debt is not repaid.
4. **[[Rating Agency|Rating agencies]]** are concerned with the insurer's ability to meet its obligations, and generally favour more capital. They also look ahead at profitability and future capital.
5. **Shareholders** want enough capital to absorb unexpected losses and support growth. They do not want more, because surplus capital lowers their [[Return on Capital|return on capital]].
6. **Management**, with the board of directors, weighs all these views in setting the capital target. Management also has its own interest in keeping the company open.

> [!example]- Which of an insurer's stakeholders would oppose raising its capital well beyond what its risks need? {Example}
> - Policyholders, regulators, debtholders and rating agencies all favour more capital, so they would not oppose it.
> - Shareholders would. More capital earning the same income gives them a lower return on capital.
> - Management may side with either view. It answers to shareholders, but it also wants the company to stay open.

## Company structure

Which stakeholders a company must satisfy depends on how it is organized. A stock insurer is owned by shareholders and must meet their needs. A mutual insurer has no shareholders to satisfy.

> [!example]- A stock insurer and a mutual insurer are deciding how much capital to hold. Which stakeholder does only the stock insurer have to satisfy? {Example}
> - The stock insurer must satisfy its shareholders, who want a high return on capital.
> - The mutual insurer has no shareholders, so it does not face the pressure to keep capital low.

## Stakeholders in a decision

A decision is better when the stakeholders it affects are part of it. The SOA's [[Decision-Making#Decision-making in a team|Integrated Decision-Making Process]] starts by enlisting them, and ends its Make Decision stage with a shared decision that best meets the needs of all of them. An actuary also reports results to stakeholders outside the profession. Unpaid claim estimates, for example, go to internal management, investors and regulators, who each rely on them for different decisions. This is [[Stakeholder Reporting|stakeholder reporting]].

The stages are in the SOA's [module objectives for Decision Making and Communication](https://www.soa.org/globalassets/assets/files/edu/dmac-objectives.pdf). The readers of a claim estimate are in Friedland's [Estimating Unpaid Claims Using Basic Techniques](https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf), chapter 1.

## Stakeholders in health care systems

The same stakeholders have different roles in each country's [[Health Care System|health care system]]. The table compares two systems in which private insurance covers a minority of people.

| Stakeholder | United Kingdom | India |
| :--- | :--- | :--- |
| Government | Pays for most care from taxes through the National Health Service | Pays for hospital insurance for poorer households, and runs an insurance scheme for lower-paid workers in the organized sector |
| Employer | Buys private medical insurance as an extra benefit, mainly for faster or more private treatment | Buys group insurance for employees who earn too much for the government scheme |
| Insurer | Tops up the public system. It covers acute conditions, and usually excludes long-term ones | Sells the main cover to people outside the public schemes, and has high selling and administration costs |
| [[Preferred Provider Network]] | A list of private hospitals that gave the insurer a discount | A list of hospitals that treat members at agreed prices, often without payment by the patient |
| Actuary | Prices a large group from its own past claims, and small groups and individuals from their risks | Prices the claims, and allows for adverse selection when cover is voluntary and few people buy it |

India's report on its **missing middle** describes people who are too well off for the public scheme but have no insurance. It suggests selling to groups such as unions and associations. A group costs less to reach, brings in healthy members as well as sick ones, and can bargain with the insurer.

> [!example]- How does selling through a union change the premium? {Example}
> An actuary expects claims of 6,000 rupees a family. Sold one family at a time, claims are 60% of the premium and the rest covers commission, administration and profit. Through a union, claims would be 75% of the premium.
>
> > [!answer]-
> > - Sold singly, the premium is $6{,}000/0.60 = 10{,}000$ rupees.
> > - Through the union it is $6{,}000/0.75 = 8{,}000$ rupees, which is 20% less.
> > - The union finds the members and can bargain, and the insurer spends less on selling. If healthy families may stay out, the actuary must expect higher claims than 6,000.

The facts come from the World Health Organization's [study of private medical insurance in the United Kingdom](https://iris.who.int/server/api/core/bitstreams/f4968fff-2246-471f-9117-1f0a9d01321b/content), which describes the market around 2003, and NITI Aayog's report [Health Insurance for India's Missing Middle](https://www.niti.gov.in/sites/default/files/2021-10/HealthInsurance-forIndiasMissingMiddle_28-10-2021.pdf) (2021).

## Stakeholders in a pension plan

An investment policy moves cost and risk between the people who depend on a [[Defined Benefit Plan|defined benefit plan]]. More equity raises the expected return and the chance of a deficit, and each group feels that differently.

| Stakeholder | Interest in the investment policy |
| :--- | :--- |
| Employer | A higher return lowers its expected contributions. A loss raises them, often when its own business is weak |
| Working members | Benefits that can still be improved, and an employer that can keep the plan open |
| Retired members | Security of the pension, since they gain little from a surplus and lose if the employer fails with a deficit |
| [[Pension Regulator]] | Enough assets to pay the benefits |
| Government | Tax that is put off while money stays in the plan |

In Canada the employer deducts its contributions, the fund pays no income tax on what it earns, and the pensioner pays tax when the pension is received. Tax therefore doesn't usually favour one asset over another inside the fund, as it can for a taxable investor.

In a [[Defined Contribution Plan|defined contribution plan]] the members bear the investment result, and the employer's cost is fixed.

> [!example]- Who gains and who loses if this plan moves from 40% to 70% equities? {Example}
> A closed defined benefit plan has assets equal to its liabilities. Its employer is in a declining industry.
>
> > [!answer]-
> > - The employer gains if equities do well, through lower contributions. If they do badly, it owes special payments that it may not be able to afford.
> > - Pensioners gain almost nothing if equities do well, because their pensions are fixed. They can lose if equities fall and the employer fails.
> > - The administrator must weigh this in the members' interest, and here a policy closer to the liabilities is easier to defend.

> [!trap] Treating every stakeholder as wanting the same thing
> "The company should hold more capital" is true for debtholders and false for shareholders. Name the stakeholder before saying what is adequate or best.
