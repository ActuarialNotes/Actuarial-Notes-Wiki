---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us2
  content_hash: sha256:8bea8fae816ed470fc70eb39417ba15d3dc43dcfaf1bb9bc6c576b666e2a352c
  sources:
    - "Ontario, Workplace Safety and Insurance Act, 1997, sections 26-30, 43, 49, 51, 81, 83 and 96, sha256:46db98f82ba75a06eaf77b55776463fe4742b894b6a41bd10c1d120ee93144d1 — https://www.ontario.ca/laws/docs/97w16_e.doc"
    - "AWCBC, Workers' Compensation Essentials, principles, boards, premiums and benefits, sha256:c611c1e11fa626991b6b338188982405e75b2e70993a8c8cb570ae10bff47b46 — https://awcbc.org/about-us/our-members/workers-compensation-essentials"
    - "AWCBC, History, Meredith principles, sha256:296b069440453ba289c3de3960aaf91bebcabb42f4bfadf471aadb3c5ace1618 — https://awcbc.org/about-us/history"
    - "Werner & Modlin, Basic Ratemaking, PDF pp.113-114, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
    - "Germani et al., Government Insurers Study Note, CAS, April 2017, pp.7-13, sha256:f3c3d4873705244ccbf7e7e59704f303073f91392d534a4b9e5fb7b9c0904d4f — https://www.casact.org/sites/default/files/2021-03/6C_Government_Insurers_Study_Note.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Workers Compensation Insurance.md
---
![[Media/Figures/Workers_Compensation_Insurance.svg|340]]

**Workers Compensation Insurance** in Canada is a compulsory, exclusive, provincially administered [[Social Insurance|social insurance]] program. Workers injured on the job receive no-fault medical care, wage replacement and rehabilitation from a provincial or territorial board, funded by employers and not by government, and in exchange they give up the right to sue their employer.

The [[Meredith Principles]] are its foundation:

1. No-fault compensation.
2. Collective employer liability.
3. Security of payment.
4. Exclusive jurisdiction of the board.
5. An independent board.

## The historic bargain

Before workers compensation, an injured worker could only sue the employer, a long and expensive process with an uncertain outcome. The bargain trades the possibility of a full tort recovery for the certainty of a limited benefit.

> [!example]- Does the workers compensation bargain favour this worker? {Example}
> A worker suffers a permanent partial disability. Under the provincial board they receive wage-loss benefits with a present value of $\$310{,}000$, paid without proving fault and beginning within weeks. Had they been able to sue and prove employer negligence, a court would have assessed $\$540{,}000$. The worker's chance of proving negligence is $45\%$, and litigation would take four years.
>
> > [!answer]-
> > - The expected value of the tort route, ignoring costs and delay, is $0.45 \times \$540{,}000 = \$243{,}000$, already below the $\$310{,}000$ certain benefit.
> > - Legal costs of perhaps $25\%$ on a contingency basis reduce the expected recovery to about $\$182{,}000$.
> > - Four years of delay reduce the present value further, and the worker has no award to live on while they last.
> > - The tort outcome is $\$540{,}000$ with probability $0.45$ and $\$0$ with probability $0.55$, a risk a worker unable to work cannot bear.
> > - The bargain favours this worker. A worker certain to prove negligence would do better in court, with $\$540{,}000$ before costs and delay against $\$310{,}000$.

## Provincial boards and private insurers

Each province and territory has a board with exclusive jurisdiction, and the Northwest Territories and Nunavut share one. In Ontario it is the Workplace Safety and Insurance Board. Private insurers therefore don't write the cover, unlike in most of the United States.

## Funding and rate setting

Employers are grouped by industry and pay an assessment, also called a premium, per $\$100$ of payroll. [[Experience Rating|Experience rating]] then moves an employer's rate up or down with its own claims. Some employers, such as federal and provincial governments, pay their own workers' claims instead.

Ontario's law requires the insurance fund to be sufficient for current and future benefits. The liability is the present value of what current and past claims will cost, as the board's actuary determines it. Loss-of-earnings benefits there are $85\%$ of the lost net earnings, can run until age 65 and are indexed, so the value depends on the discount rate, inflation and how long claims last.

> [!example]- What does this Ontario worker receive for a partial loss of earnings? {Example}
> A 40-year-old's net average earnings were $\$1{,}000$ a week before an injury. In a lighter job they are $\$600$.
>
> - The loss of net earnings is $1{,}000 - 600 = \$400$ a week.
> - The benefit is $0.85 \times 400 = \$340$ a week, for as long as the loss lasts, up to age 65.

## Statutory benefits in ratemaking

In the United States, statutes set the benefit structure: the compensation rate as a percentage of pre-injury wage, and minimum and maximum weekly benefits as percentages of the state average weekly wage. Werner & Modlin price a benefit change by its direct effect on total benefits across the wage distribution and a judgmental indirect effect on claimant behaviour. The calculation is on [[Policy Provision Changes]].

## Injuries caused by someone else

In Ontario, benefits replace the worker's right to sue the employer. If someone the worker may still sue caused the injury, such as another driver, the worker chooses within three months between claiming benefits and suing. If the worker takes the benefits, the board, or an employer that pays its own workers' claims, takes over the claim against that person by [[Salvage and Subrogation|subrogation]]. It pays the worker any amount left after the costs of the action and the benefits.

> [!trap] Assuming private insurers write it in Canada
> In the United States private insurers write workers compensation in most states. In Canada the board of each province or territory has exclusive jurisdiction, so an employer can't buy the cover from a private insurer instead.

## Workers compensation in the United States

Each U.S. state has its own workers compensation law. The state sets the benefits, and the employer must provide them, usually by buying insurance. Federal programs also cover some groups, such as federal employees, longshore and harbor workers, and coal miners with black lung disease. The last two may also be eligible for state benefits.

A state can take one of three roles:

| Role of the state | Who insures the employer |
| :--- | :--- |
| Partner | Private insurers, paying the benefits the law sets |
| Competitor | A competitive state fund or a private insurer. In 2016, 19 states had a competitive fund |
| Exclusive insurer | The state fund only. In 2016, these states were North Dakota, Ohio, Washington and Wyoming |

In almost every state, an employer that shows it has the financial capacity can also self-insure. An employer that no private insurer will accept goes to the state fund, if that fund is the insurer of last resort, or to the state's [[Residual Market#The residual market in the United States|residual market]].

If a worker is also covered by [[Medicare]], workers compensation pays first and Medicare second. A settlement that includes future medical costs may have to set money aside for them, so that Medicare doesn't pay for the injury later.

> [!example]- Where can this employer buy its workers compensation insurance? {Example}
> A contractor has employees in Ohio, in Pennsylvania, which has a competitive state fund, and in a third state with no fund. Two private insurers in the third state have declined it because of its loss record. It doesn't self-insure.
>
> > [!answer]-
> > - In Ohio it must buy from the state fund, which is the exclusive insurer.
> > - In Pennsylvania it can buy from the state fund or from a private insurer.
> > - In the third state it applies to the residual market. Depending on the state, it is assigned to an insurer, reinsured through a pool, or insured by a joint underwriting association.

## Sources

The Canadian sections are from:

- Association of Workers' Compensation Boards of Canada, [*History*](https://awcbc.org/about-us/history) and [*Workers' Compensation Essentials*](https://awcbc.org/about-us/our-members/workers-compensation-essentials).
- Ontario, [*Workplace Safety and Insurance Act, 1997*](https://www.ontario.ca/laws/statute/97w16), sections 26 to 30 (the right to sue), 43 and 49 (benefits), 81 and 83 (premiums), and 96 (funding).

The section on ratemaking is from Werner and Modlin, [*Basic Ratemaking*](https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf) (Casualty Actuarial Society, 2016), chapter 6.

The section on the United States is from Germani and others, [*Government Insurers Study Note*](https://www.casact.org/sites/default/files/2021-03/6C_Government_Insurers_Study_Note.pdf) (Casualty Actuarial Society, 2017), pp. 7 to 13. Page 7 is also the source for what an injured worker faced before.
