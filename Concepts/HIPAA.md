---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:dc22ee51aaa15aea82219b37767c40488c0ca48fe895c7cc36ab5795dcbcc5d2
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/HIPAA.md
---

**HIPAA**, the Health Insurance Portability and Accountability Act of 1996, is the U.S. federal law that limits how group health plans may treat people with health conditions and that protects personal health information. Its two parts affect actuaries in different ways: the first restricts eligibility and contributions, and the second restricts the use of data.

## Portability

HIPAA was written so that a worker could change jobs without losing coverage for a condition they already had. It limited the **preexisting condition exclusion**, a period in which a plan doesn't pay for such a condition:

- The condition must have been treated or diagnosed in the 6 months before enrolment.
- The exclusion could last at most 12 months, or 18 months for a late enrollee.
- The exclusion was reduced by the person's earlier coverage, called **creditable coverage**. Coverage before a gap of 63 days or more didn't count.

The [[Affordable Care Act]] later banned these exclusions altogether, so the limits above no longer decide what a plan pays.

A plan must also offer a **special enrolment period** of at least 30 days outside the usual one. It applies when an eligible employee or dependent loses other coverage, and when an employee gains a dependent through marriage, birth or adoption.

## Nondiscrimination

A group health plan may not use a person's **health factor** to decide whether they are eligible or how much they contribute. The health factors are health status, medical condition, claims experience, receipt of health care, medical history, genetic information, evidence of insurability and disability.

The rule compares individuals within a plan. It doesn't limit two other practices:

- An insurer may charge the *employer* a rate based on the group's claims experience, unless another law, such as the Affordable Care Act in the small group market, forbids it. No rate may be based on genetic information.
- A plan may give premium discounts or lower cost sharing for taking part in health promotion and disease prevention programs.

> [!example]- Which of these plan rules does HIPAA allow? {Example}
> A large employer proposes four rules for its group health plan:
>
> 1. New employees must answer health questions, and those with a serious condition can't enrol.
> 2. An employee with claims above $\$50{,}000$ last year pays $\$100$ more a month.
> 3. The insurer raises the employer's rate by 12% because of the group's claims.
> 4. The plan covers no more than 30 physical therapy visits a year for any member.
>
> > [!answer]-
> > - Rule 1 is not allowed. It bases eligibility on health status.
> > - Rule 2 is not allowed. It bases an individual's contribution on claims experience.
> > - Rule 3 is allowed. It changes what the employer pays, not what one member pays relative to another.
> > - Rule 4 is allowed. A benefit limit is permitted when it applies in the same way to all similarly situated members.

## Protected health information

The **Privacy Rule** governs **protected health information** (PHI). PHI is information that relates to a person's health, care or payment for care, that comes from a provider, health plan, employer or clearinghouse, and that identifies the person or could reasonably be used to.

It binds two kinds of organization:

- A **covered entity** is a health plan, a health care clearinghouse, or a provider that sends standard transactions electronically. Health plans include insurers, health maintenance organizations, [[Medicare]], [[Medicaid]] and employers' group health plans.
- A **business associate** handles PHI for a covered entity. A consulting actuary who receives a client's claim file is one, and must have a written agreement with the client.

A covered entity may use PHI without the person's authorization for treatment, payment and **health care operations**, which include underwriting, premium rating, placing reinsurance and planning the business. Most other uses need authorization or a specific exception. Two limits matter to actuaries:

- **Minimum necessary.** A use or disclosure must be limited to the information the purpose needs. This doesn't apply to disclosures for treatment.
- **Genetic information.** A health plan may not use it for underwriting. Long-term care insurers are excepted from this rule.

The **Security Rule** adds safeguards for electronic PHI: its confidentiality, integrity and availability must be protected. If unsecured PHI is breached, the people affected must be told without unreasonable delay and within 60 days of the discovery.

## De-identified data

The Privacy Rule doesn't apply to information that has been **de-identified**. There are two ways to do it:

1. **Expert determination.** A person with knowledge of statistical methods determines that the risk of identifying anyone is very small, and documents the analysis.
2. **Safe harbor.** Eighteen kinds of identifier are removed, and the entity has no actual knowledge that what remains could identify a person. They include names, member numbers, all parts of dates except the year, geographic areas smaller than a state except certain three-digit zip codes, and ages over 89.

A **limited data set** is a middle course for research, public health and health care operations. It removes direct identifiers such as names and member numbers but may keep dates and zip codes. The recipient must sign a data use agreement.

> [!example]- Which fields must change before this claim file is de-identified? {Example}
> An insurer wants to give a university a claim file for a study of asthma costs, using the safe harbor. Each record has a scrambled member number built from the Social Security number, date of birth, five-digit zip code, date of service, diagnosis code and allowed amount.
>
> > [!answer]-
> > - The member number is derived from an identifier, so it must be replaced by a code that isn't derived from information about the person.
> > - The date of birth must become a year of birth or an age, with ages over 89 grouped as 90 or older.
> > - The zip code must be cut to three digits, and to 000 where the three-digit area has 20,000 or fewer people.
> > - The date of service must become a year.
> > - The diagnosis code and allowed amount can stay.
> > - If the study needs the service dates, the insurer can use a limited data set with a data use agreement instead.

> [!trap] Treating names as the only identifier
> A file without names or member numbers is still PHI if it holds service dates or five-digit zip codes linked to a person. Those fields must also be removed, or an expert must find the risk very small.
