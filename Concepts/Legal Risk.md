---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:fc679453bb4cd1000701bec26492c82b1f1276b2598a5cdc48f1a4149085ee57
  sources:
    - "12 CFR 3.101(b), Operational risk, sha256:f9f0dcb20d309e1e73e605fed39e502fe1f4cee3595308b66e7864df5e8d9395 — https://www.law.cornell.edu/cfr/text/12/3.101"
    - "Cornell LII Wex, contra proferentem, sha256:f77d4214d60b6388969e9664ff5273b90e43cebe2e0ae9523cee884e56de75d8 — https://www.law.cornell.edu/wex/contra_proferentem"
    - "29 USC 1144(a), (b)(2), sha256:df2e6960a69f037174ac8adba0703c433069dae7cab479c3c5ac94f79c913b05 — https://www.law.cornell.edu/uscode/text/29/1144"
    - "29 USC 1104(a)(1), sha256:c41884f90446e9f75256cf0b89d094130d745a69718827c1cdebb573bdbe3e6a — https://www.law.cornell.edu/uscode/text/29/1104"
    - "29 USC 1109(a), sha256:0367782c69cbbc2522e78bb6f9699475ab7dd26386d5c0a047a5d1072df8b410 — https://www.law.cornell.edu/uscode/text/29/1109"
    - "29 USC 1132(a)(1), sha256:1fb3bb23d3f486930db9cda9afc98d3955508a52083508bb0f8eaff095c5f0c6 — https://www.law.cornell.edu/uscode/text/29/1132"
    - "26 USC 4980H, sha256:460bcd772ff5ef8fe8f129a65b690cfbd1a73e87e3b893bedb67c536052dccef — https://www.law.cornell.edu/uscode/text/26/4980H"
    - "IRS, Questions and answers on employer shared responsibility (2023 amounts; 95 percent test), sha256:af899894ce941a542b7a41868452439fc3ff7559efb9988a2c7692fb91d49300 — https://www.irs.gov/affordable-care-act/employers/questions-and-answers-on-employer-shared-responsibility-provisions-under-the-affordable-care-act"
    - "26 USC 105(h), sha256:276c2dedf302cc70692a9401a20a9e850576c70f76cbb61df76c08ab0c3fffc8 — https://www.law.cornell.edu/uscode/text/26/105"
    - "26 USC 79(d), sha256:d19fc0939124c07b44e88a60de3e687d4a9103514cdca5fa1120b4083f26b786 — https://www.law.cornell.edu/uscode/text/26/79"
    - "45 CFR 146.145(b)(3), limited excepted benefits, sha256:df064351c428a9ed846ebcc9b63c09dcce72e53d657626d6828bd873a3a832df — https://www.law.cornell.edu/cfr/text/45/146.145"
    - "CMS, Prescription Drug Data Collection, sha256:306f7b396fa88d0866bdf7aac43bec5e663f5e860f01755fa479bbe6f3199335 — https://www.cms.gov/marketplace/about/oversight/other-insurance-protections/prescription-drug-data-collection-rxdc"
    - "SOA, The Role of the Actuary in Self-Insurance (2018), sections 2-4 and 6, incl. mental health parity, sha256 of the zip:adeb31907cf1f24ceba865ab5bde0f3049a6dd3df1ad1a89b2d81782df28a1bd — https://www.soa.org/globalassets/assets/files/communities/health/archived/2018/self-insurance-strategic-report.zip"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Legal Risk.md
---

A **Legal Risk** is the risk of loss from lawsuits, penalties, or contracts and actions that turn out not to comply with the law. Bank capital rules in the United States count it as part of [[Operational Risk|operational risk]], along with failures of processes, people and systems. For an insurance or benefit contract, it usually comes from one of four sources:

1. **The contract's words.** A court may read an ambiguous term against the party that wrote it, which is the insurer or the employer.
2. **Regulation.** The benefit, the price or the sale breaks a statute or a rule.
3. **Duty.** A person responsible for the plan fails to act in the members' interest.
4. **Administration.** Claims are denied wrongly, notices are late or records are lost.

> [!example]- What legal risk does each of these actions create for the employer or its insurer? {Example}
> 1. A self-insured employer pays a manager's claim that the plan document excludes.
> 2. A health plan charges a \$75 copay for mental health visits and \$30 for medical visits.
> 3. An employer picks a claims administrator owned by its finance director, without asking for other bids.
> 4. An insurer leaves a state's required fertility benefit out of a group policy.
>
> > [!answer]-
> > - 1: a breach of duty. A fiduciary must follow the plan document. The plan's stop-loss insurer may also refuse to repay the claim.
> > - 2: a breach of mental health parity rules, which forbid harsher cost sharing for mental health than for medical care.
> > - 3: a breach of the duty to act only in the members' interest, for which the fiduciary may be personally liable.
> > - 4: a breach of a state mandate. The insurer may have to pay the benefit without having charged for it.

## Insured and self-insured plans

In the United States, an employer's benefit plan is governed by the federal Employee Retirement Income Security Act (ERISA). Its **preemption** clause overrides state laws that relate to employee benefit plans. A **savings clause** keeps state insurance laws in force, and a **deemer clause** says a self-insured plan is not to be treated as an insurer. The result is that the two ways of funding a plan carry different legal risks:

| | Fully insured plan | Self-insured plan |
| --- | --- | --- |
| State benefit mandates and premium tax | Apply, through the insurer | Do not apply |
| Federal rules (ERISA, the [[Affordable Care Act]]) | Apply | Apply |
| Who decides and defends claims | Mostly the insurer | The employer, though an administrator may process them |
| Highly paid employees favoured by the plan | The tax rule for self-insured plans doesn't apply | Their excess benefits can become taxable |
| Who bears a wrong decision | Mostly the insurer | The employer |

Under ERISA, a **fiduciary** must act solely in the interest of the participants, with the care of a prudent person familiar with such matters, and must follow the plan documents. A participant may sue to recover benefits or enforce rights under the plan.

## Legal risk by type of contract

| Contract | Examples of legal risk in the United States |
| --- | --- |
| Medical | Mandated benefits, parity for mental health, privacy of health data, and employer penalties |
| [[Pharmacy Benefit]] | Yearly federal reports on drug spending and on rebates from manufacturers |
| Dental and vision | Fewer federal rules when offered separately. The risk is losing that status by making the benefit an integral part of the medical plan |
| [[Group Life Insurance]] | Loss of favourable tax treatment for key employees if the plan discriminates in their favour |

## Employer penalties

The Affordable Care Act's employer mandate applies to an employer with 50 or more full-time employees, counting part-time hours as equivalents. It may owe one of two payments a year, but not both:

> $$\text{Payment A} = a\,(N - 30) $$

> $$\text{Payment B} = b \times n$$

- $N$ is the number of full-time employees.
- $n$ is the number of full-time employees who buy cover on an exchange with a premium tax credit.
- $a$ and $b$ are amounts per employee, $\$2{,}000$ and $\$3{,}000$ a year in the law and indexed each year. In 2023 they were $\$2{,}880$ and $\$4{,}320$.

Payment A applies when the employer offers coverage to fewer than 95% of its full-time employees and at least one of them gets a tax credit. Payment B applies when it offers coverage to enough of them, but some still get a credit, usually because the coverage was unaffordable or did not meet the minimum value. Payment B is never more than payment A would have been. The payments are worked out month by month.

> [!example]- What does this employer owe if it offered coverage to 90% of its employees, and if it offered it to 98%? {Example}
> An employer had 120 full-time employees throughout 2023, and 5 of them had a premium tax credit all year.
>
> > [!answer]-
> > - At 90% it is below the 95% test. It owes $2{,}880 \times (120 - 30) = \$259{,}200$.
> > - At 98% it passes, so it owes $4{,}320 \times 5 = \$21{,}600$.
> > - Offering coverage to about ten more employees avoids $\$237{,}600$ of penalty.

## Controlling legal risk

- Have counsel review contracts, plan documents and marketing before use.
- Follow the plan document in every claim, and record the reasons for a denial.
- Give an appeal process and required notices on time.
- Track changes in law, and price new mandates.
- Choose vendors by a documented, competitive process and review them.
- Buy [[Fiduciary Liability Insurance|fiduciary liability insurance]], and stop-loss wording that matches the plan document.

> [!trap] Assuming a self-insured plan has no legal risk because state law doesn't apply
> Self-insuring removes state mandates and premium tax. It leaves the federal rules, and it gives the employer the duties and lawsuits that an insurer would otherwise handle.
