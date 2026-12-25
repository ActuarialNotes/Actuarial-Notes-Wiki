---
id: "capstone-an-020"
exam: "Exam ACIA-CAPSTONE"
topic: "Business Case"
learning_objective: "A5. Predictive analytics"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Business+Case
  - Concepts/Net+Present+Value
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:2ab371f81de01674e0431ac3946e4417943f8582e8970aa5ca80d14515560345
  sources:
    - "Wikipedia, Annuity, sha256:08c90902186cd89b3bfa19cae41d73902d06933dbbca9514ce29fa353daaaef5 — https://en.wikipedia.org/wiki/Annuity"
    - "UK and Welsh Governments, Guidance on Developing Business Cases (2026), sha256:d32441753d216b4bcfdd513aa954dcfed96f138e030f53244cfe8eb89d1741b5 — https://assets.publishing.service.gov.uk/media/6a4390675b6406df58c14006/Guidance_on_Developing_Business_Cases.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-020.md
---

An insurer wants to find fraudulent claims sooner. The actuary is preparing the business case. Amounts are in thousands of dollars. Savings are net of running costs, fall at the end of each of the next 5 years, and are discounted at 7%.

| Option | Cost now | Annual net saving |
| :--- | ---: | ---: |
| Keep the current manual review | 0 | 0 |
| Buy a vendor's model | 150 | 95 |
| Build a model | 420 | 190 |

## Part a (2 points)

Calculate the net present value of building a model, in thousands of dollars. Give your answer to one decimal place.

### Answer
359.0

### Explanation

$$
\begin{align*}
a_{\overline{5}|0.07} &= \frac{1 - 1.07^{-5}}{0.07} \\
&= 4.1002 \\
\text{NPV} &= 190(4.1002) - 420 \\
&= \mathbf{359.0}
\end{align*}
$$

- An answer of 530.0 adds the savings without discounting them.

The same calculation for the vendor's model gives ${}95(4.1002) - 150 = 239.5$.

## Part b (2 points)

The savings from building depend on how well the model works. Calculate the percentage of the planned annual saving of 190 at which building and buying have the same net present value. Assume the vendor's savings are as planned. Give your answer to one decimal place, in percent.

### Answer
84.7

### Explanation

Building has to be worth 239.5:

$$
\begin{align*}
190k(4.1002) - 420 &= 239.5 \\
k &= \frac{659.5}{779.0} \\
&= \mathbf{84.7\%}
\end{align*}
$$

If building delivers less than about 85% of its planned saving, buying is worth more.

- An answer of 53.9 finds where building only breaks even against the manual review, ${}420/779.0$.

## Part c (1 point)

The insurer has never built a model of this kind. Which recommendation do the figures support best?

- A) Build, because its net present value is the higher of the two
- B) Keep the manual review, because it is the only option with no cost
- C) Build only if there is evidence that it will deliver at least about 85% of its saving, and otherwise buy
- D) Buy, because its cost now is lower and its net present value is therefore higher

### Answer
C

### Explanation

Building is worth more on the planned figures, but a shortfall of about 15% in its savings reverses the ranking, and the insurer has no record of delivering such a model. A recommendation that says what it depends on lets the decision-maker act on it. The answer is **C**.

- **A** rests on a planned figure that hasn't been tested.
- **B** ignores that both models are worth more than the manual review on the planned figures.
- **D** is wrong on the numbers: buying is worth 239.5 against 359.0.
