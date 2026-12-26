---
id: "cia-f1gb-2025s-q9"
exam: "Exam F1GB"
topic: "Employment Insurance"
learning_objective: "Public and other benefit programs"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Employment+Insurance
  - Concepts/Disability+Income+Insurance
  - Concepts/Group+Health+Insurance
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:d65dc9c20b5368dc3c65087c7bfa70e50111797c14f6d3b598b872f40eb19def
  sources:
    - "Employment Insurance Regulations, SOR/96-332, sections 40(6), 61, 63 and 70, sha256:2f9bfdbf74365fedb11de6b871833b0f63cdba09bf99af04cd8d95d681917d26 — https://laws-lois.justice.gc.ca/eng/regulations/SOR-96-332/"
    - "Employment Insurance Act, S.C. 1996, c. 23, section 12(3)(c), sha256:21335cfa7e2ffbbced2e84a092d59b59dd4b78bd80c0a8c831caaf81091f15e0 — https://laws-lois.justice.gc.ca/eng/acts/E-5.6/"
    - "OSFI, 2026 Actuarial Report on the Employment Insurance Premium Rate, 2025 maximum insurable earnings, sha256:e0d6e486ee4374966d7ec9b62707bba254655c380450358db7d220da94cdfae7 — https://www.osfi-bsif.gc.ca/en/oca/actuarial-reports/2026-actuarial-report-employment-insurance-premium-rate"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-f1gb/cia-f1gb-2025s-q9.md
---

ABC Corp is a Canadian manufacturer of funny widgets that has been in business for many years. They have a group insurance plan with the Affordable Life Insurance Company, which includes life, short-term disability, long-term disability and extended health insurance. The disability plans are as follows:

| | Short-term disability | Long-term disability |
|---|---|---|
| Eligibility | Immediate | Immediate |
| Benefit amount | 75% of weekly salary, up to a maximum benefit of \$1,200 per week | 60% of weekly salary, up to a maximum benefit of \$5,000 per month |
| Maximum duration of benefits | 15 weeks | To age 65 |
| Elimination period | Accident: 0 days Sickness: 1 week, except if the employee is hospitalized, in which case benefits begin on the first day of hospitalization | 17 weeks |
| Definition of disability | Incapacity to do the main tasks of the employee's own occupation | Incapacity to do the tasks related to any occupation that the employee would have otherwise been able to hold |
| Interaction with social programs | Plan has been registered with Employment Insurance for the last 10 years | Benefit is reduced by any amount payable under the Canada or Quebec Pension Plan |

Recently, the union representing the employees of ABC asked the Director of Human Resources to extend the LTD elimination period to 26 weeks and abolish the short-term disability coverage to free money up to set up a dental plan that would cover only basic care. The Director of Human Resources is uncomfortable with this request because they know that the owner of ABC personally designed the plan features 10 years ago and does not want to change anything. The director has turned to you for assistance, as you were the consulting actuary for their former employer and ABC has no consultant.

Please use the textboxes in Brightspace to provide your answers to the following:

## Part a (2 points)

Evaluate whether the current plan design can remain unchanged and identify modifications, if any, that would be required to keep the plan design as close as possible to the current design.

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part. Its figures are computed from the question's own data, not typed.*

The plan can stay registered with Employment Insurance (EI) as it is, but it leaves some disabled employees with no benefit for one or two weeks. One change to the short-term plan would close that gap.

**Registration with EI**

EI sickness benefits now last up to 26 weeks, where they used to last 15. The rules for a registered weekly benefit plan have not followed that change. The table compares the plan with them.

| Rule | ABC's plan | Met? |
|---|---|---|
| Pays for at least 15 weeks | 15 weeks | Yes |
| Starts within 8 days | Day 1 for an accident or hospital stay, after 1 week for other sickness | Yes |
| New employees covered within 3 months | Covered immediately | Yes |
| Pays at least what EI would | 75% of salary, up to \$1,200 a week. EI pays 55% of insurable earnings, up to about \$695 a week in 2025 | Yes |

The question doesn't give the plan's terms on three other rules, so the contract should be checked. Employees must be covered day and night, whether or not they are at work. The full benefit must be available again within set times after a return to work. The plan can't reduce its benefit for EI. At least 5/12 of the premium reduction must also go to the employees.

**The gap between the two plans**

The long-term plan starts after 17 weeks of disability.

| Cause of disability | Last week of short-term benefits | Weeks with no benefit |
|---|---|---|
| Accident, or sickness with a hospital stay from the start | 15 | 2 |
| Other sickness | 16 | 1 |

An employee could apply for EI sickness benefits for those weeks, but must have worked enough hours to qualify and might receive much less.

**Changes**

1. **Close the gap.** The change closest to the current design is to pay short-term benefits until the end of week 17. The maximum becomes 17 weeks for an accident or hospital stay, and 16 weeks for other sickness. The cost is small, because few claims last that long. The alternative is to shorten the long-term elimination period to match the short-term plan, but this brings forward every long-term claim.
2. **Report the change.** ABC must tell the Canada Employment Insurance Commission about a change to a registered plan within 30 days.

No change is needed to the definition of disability in the long-term plan. It is strict, because it uses any occupation from the first day, and an employee can lose benefits when moving from one plan to the other. ABC should explain this to employees, and could consider an own-occupation period later. That would raise the cost and move away from the current design.

The owner can therefore keep almost all of the plan, and the director can recommend the longer short-term benefit as the only change.

Sources: [Employment Insurance Regulations, SOR/96-332](https://laws-lois.justice.gc.ca/eng/regulations/SOR-96-332/), ss. 61, 63, 68 and 70 (15 weeks of benefits, 55% of insurable earnings, 5/12 of the reduction, 30 days to report a change); [Employment Insurance Act, S.C. 1996, c. 23](https://laws-lois.justice.gc.ca/eng/acts/E-5.6/), s. 12(3)(c) (26 weeks of sickness benefits); [Employment and Social Development Canada, EI Premium Reduction Program](https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-employers/premium-reduction-program.html), requirements for short-term disability plans; [OSFI, 2026 Actuarial Report on the Employment Insurance Premium Rate](https://www.osfi-bsif.gc.ca/en/oca/actuarial-reports/2026-actuarial-report-employment-insurance-premium-rate), maximum insurable earnings of \$65,700 for 2025.

## Part b (4.5 points)

Analyze the changes suggested by the union, concentrating on

**(i)** issues related to registration with Employment Insurance;

**(ii)** advantages and disadvantages to the employees; and

**(iii)** advantages and disadvantages to the employer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

Currently, based on the fact that they are registered with EI, this would mean that eliminating the STD plan would end their EI premium reduction, and they would once again be required to pay the full contribution amount. This should be considered when making the decision.

**(ii)**

Advantages to employees:

- If STD premiums was cost shared with employees, they would save on this amount
- employees would have basic dental coverage which most would see as a positive

Disadvantages to employee:

- EI pays less than STD benefit
- Longer waiting period for LTD
- Some employees may prefer STD benefit over dental coverage

**(iii)**

Advantages to employer:

- cost of STD gets shifted to EI program
- Longer waiting period for LTD results in not having to pay those claims as early
- Provide employees with dental care which may make union members happy and view their employer favorably

Disadvantages to employer:

- no longer qualify for EI premium reduction
- may have to introduce a top-up program for STD so there is no loss of coverage
- Employees may be upset about losing STD coverage

## Part c (1.5 points)

Explain how extended health insurance plans complement short-term disability and Employment Insurance sickness benefits for an employee with an illness.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Extended health plans complement STD and EI:

- they can provide associated medical/paramedical coverage while disabled
- they can provide associated drug coverage while disabled
- they can provide support to allow prevention of disabilities
- they can provide mental health support throughout
- they can assist in financial coverage outside of EI
