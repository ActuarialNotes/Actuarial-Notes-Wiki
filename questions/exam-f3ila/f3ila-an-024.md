---
id: "f3ila-an-024"
exam: "Exam F3ILA"
topic: "Demographic Risk"
learning_objective: "Risk categories and risk identification"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Demographic+Risk
  - Concepts/Longevity+Risk
  - Concepts/Mortality+Risk
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:b11077d2ae267bfcd46cbdd205818a36f3fb474900409eb4d48a33748e4de940
  sources:
    - "OSFI, Life Insurance Capital Adequacy Test (2025), chapters 6, 11, sha256:55fb9c560cdc2013e3b61733db0203d2853bd97f8126362b175bfc7edcf9d837 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/f3ila-an-024.md
---

A life insurer has two blocks of business on lives of a similar age. It assumes that each person has the same probability of death, $q$, every year, and it discounts at 5% a year.

- **Annuities:** \$24 million a year in total, paid at the end of each year to those still alive.
- **Whole life insurance:** \$300 million of death benefits, paid at the end of the year of death. No premiums are still due.

Under these assumptions, the present value of 1 a year is ${}\dfrac{1-q}{0.05+q}$ and the present value of a death benefit of 1 is ${}\dfrac{q}{0.05+q}$.

## Part a (4 points)

The insurer assumes that $q = 0.03$. Calculate the change in the value of each block, and of the two together, if $q$ is 20% lower.

### Explanation

| | $q = 0.030$ | $q = 0.024$ | Change |
| :--- | ---: | ---: | ---: |
| Annuity factor | 12.1250 | 13.1892 | |
| Annuities | \$291.0 million | \$316.5 million | **+\$25.5 million** |
| Insurance factor | 0.3750 | 0.3243 | |
| Insurance | \$112.5 million | \$97.3 million | **$-\$15.2$ million** |
| **Both** | \$403.5 million | \$413.8 million | **+\$10.3 million** |

## Part b (3 points)

A manager says that the two blocks form a natural hedge, so the insurer need not hold capital for longevity. Evaluate the statement.

### Explanation

- There is a **partial** hedge. Lower mortality raises one liability and reduces the other, and about 60% of the loss on annuities is offset.
- It is **not complete**: \$10.3 million remains, because the annuity block is more sensitive.
- The offset assumes that both groups see the **same** change. Annuity buyers and insurance buyers differ in health, income and age, so their mortality may improve at different rates.
- The insurer therefore needs capital, though less than the sum for the two blocks taken alone.

## Part c (3 points)

Name three other demographic changes that could affect this insurer, and say how each one would do so.

### Explanation

Any three:

- An **ageing population** changes demand from life insurance toward retirement income, which would add to the longevity exposure.
- **Lower birth rates or later family formation** reduce the number of people who need life insurance.
- **Higher sickness rates** at older ages raise claims on health and disability cover.
- **Changes in policyholder behaviour**, such as fewer surrenders, keep annuities or insurance in force for longer than priced.
- **Migration** changes the mix of insured lives, so that past experience is a weaker guide.

Source: figures calculated from the facts given; OSFI, *Life Insurance Capital Adequacy Test* guideline (2025), chapters 6 and 11.
