---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:909f06d8921a0285071ff1c1584b4e024e42dc43f505560ea751857c1b105ee0
  sources:
    - "Ontario, Human Rights Code, R.S.O. 1990, c. H.19, ss. 5, 10, 22, 25, sha256:01fcac0bc6651c6f6105b89d6613e440fa278c78e3f66675ddcece62982a4f9c — https://www.ontario.ca/laws/docs/90h19_e.doc"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Underwriting Risk Classification.md
---

**Underwriting Risk Classification** is the sorting of applicants for insurance into classes whose members have a similar expected cost, so that each class is accepted, priced or limited on terms that fit its risk. For health products the classes describe [[Morbidity|morbidity]], and for life products mortality.

An insurer classifies because applicants know more about their own health than it does. If every applicant paid the average premium, those with low expected claims would pay too much and leave, and those with high expected claims would stay. The average cost of the people who remain would then rise ([[Adverse Selection|adverse selection]]).

> [!example]- What happens if this insurer charges both classes the same premium? {Example}
> An individual disability product has 800 standard applicants with expected claims of $\$500$ a year and 200 applicants with expected claims of $\$1{,}500$. The insurer charges everyone the average.
>
> > [!answer]-
> > - The average cost is $(800 \times 500 + 200 \times 1{,}500)/1{,}000 = \$700$.
> > - Standard applicants would pay $\$200$ more than their expected cost. Suppose half of them buy elsewhere.
> > - The remaining cost is $(400 \times 500 + 200 \times 1{,}500)/600 = \$833$ a person, and the premium is $\$133$ too low.
> > - Raising the premium to $\$833$ drives away more standard applicants. Separate premiums of $\$500$ and $\$1{,}500$ avoid the spiral.

## Factors for individual health products

| Factor | Why it separates risks |
| :--- | :--- |
| Age | Illness and disability become more common, and last longer, with age |
| Sex | Disability and critical illness rates differ between men and women at most ages |
| Health history | A past or present condition is a guide to future claims |
| Smoking | Smokers have higher rates of the main critical illnesses |
| Occupation | It sets the chance of injury, and how hard it is to work with an impairment |
| Income | It limits the disability benefit, so that being disabled never pays more than working |

A useful factor is related to cost, can be observed or checked, can't easily be changed by the applicant to suit the insurer, and is lawful. The applicant is then accepted as standard, accepted with a higher premium or an exclusion, postponed, or declined.

## Group insurance

In [[Group Insurance|group insurance]] the insurer classifies the group and not each member. It looks at the group's size, industry, location, distribution of ages and salaries, share of eligible employees who join, and past claims. Requiring that employees be actively at work when cover starts, and that most of them join, takes the place of health questions. Health evidence is asked for late applicants and for amounts above a limit.

## Legal limits in Canada

Treating people differently by age, sex or disability is discrimination, and the law allows it in insurance only on conditions. Section 22 of Ontario's *Human Rights Code* permits distinctions in individual insurance on age, sex, marital status, family status or disability when they are made on reasonable and bona fide grounds. The insurer has to show that the class is supported by evidence of cost. The rules for employee plans are in [[Human Rights Legislation#Employee benefit plans|human rights legislation]].

> [!trap] Confusing a class with a prediction
> A class describes the average cost of its members, and says nothing certain about one of them. Members of a standard class still make large claims, and that is no evidence that the class was wrong.
