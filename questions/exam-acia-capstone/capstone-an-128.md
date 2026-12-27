---
id: "capstone-an-128"
exam: "Exam ACIA-CAPSTONE"
topic: "Discounted Payback Period"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Discounted+Payback+Period
  - Concepts/Profit+Testing
points: 8
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:1f2d8cdcffd38874e2445f9e86f0a07d619b386310d2360e82dacf8f0f04a5b2
  sources:
    - "Society of Actuaries, ALTAM sample questions (January 2026), question 28, part (c)(ii), sha256:49872aa3db3e280fce82dc8c261668a20462050dd761c2995ab214ffc31dc4de — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-questions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-128.md
---

A five-year term insurance policy has this profit signature, in dollars per policy issued:

| Time (years) | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Expected profit | -320 | 95 | 120 | 130 | 90 | 60 |

The insurer's risk discount rate is 12%.

## Part a (3 points)

Calculate the discounted payback period (the break-even year).

### Answer

4

### Explanation

| Time | Present value at 12% | Running total |
| ---: | ---: | ---: |
| 0 | -320.00 | -320.00 |
| 1 | 84.82 | -235.18 |
| 2 | 95.66 | -139.52 |
| 3 | 92.53 | -46.98 |
| 4 | 57.20 | 10.21 |
| 5 | 34.05 | 44.26 |

The running total is first positive at time 4. Without discounting, the first three years' profits already exceed 320, which would give 3.

## Part b (2 points)

Explain what happens to the discounted payback period if the risk discount rate is 15%.

### Explanation

**Sample answer**

At 15% the running total at time 4 is ${}-9.72$, and at time 5 it is ${}20.11$. The payback period becomes 5 years. A higher rate makes the later profits worth less, so the outlay takes longer to recover.

## Part c (3 points)

A competing design has the same expected outlay, pays back in 3 years at 12% and has a net present value of \$18. Recommend one of the two designs.

### Explanation

**Sample answer**

- The first design adds more value, \$44.26 against \$18, so it is the better choice if the insurer can fund the outlay and trusts the assumptions.
- The second returns the money a year sooner. That matters if capital is short, or if the later profits depend on lapse and mortality assumptions that are uncertain.
- The payback period ignores everything after the break-even year, so it shouldn't decide the question alone. Net present value is the main measure, with the payback period as a check on risk.
- A full answer recommends the first design unless capital is the binding limit, and says what would change the recommendation.

Source: Society of Actuaries, [*ALTAM sample questions*](https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-questions.pdf) (January 2026), question 28, for the measure. The figures are the solution's own.
