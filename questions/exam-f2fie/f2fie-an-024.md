---
id: "f2fie-an-024"
exam: "Exam F2FIE"
topic: "C3 Phase II"
learning_objective: "Financial reporting"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/C3+Phase+II
  - Concepts/Risk-Based+Capital
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:a0ea2fc903f45860267b14c3eb7ccc9e5b9e0bc9d4a39a85bce4af1a5601ae33
  sources:
    - "NAIC, 2023 Life and Fraternal Risk-Based Capital Forecasting and Instructions, LR030 and LR031, sha256:a103b8f3770a10e7c7d39c20f4ee5ef6942629f956fd9864492557de15511e0a — https://www.in.gov/idoi/files/indrbclf23.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-024.md
---

A U.S. life insurer combines its risk-based capital charges as

$$
C_0 + C_{4a} + \sqrt{(C_{1o} + C_{3a})^2 + (C_{1cs} + C_{3c})^2 + C_2^2 + C_{3b}^2 + C_{4b}^2}
$$

Its charges, in \$ millions, are $C_0 = 15$, $C_{1o} = 260$, $C_{1cs} = 90$ (common stock), $C_2 = 140$, $C_{3a} = 60$ (interest rates), $C_{3b} = 0$, $C_{4a} = 20$ and $C_{4b} = 12$. The market risk charge from C3 Phase II is $C_{3c} = 110$.

## Part a (2 points)

Calculate the total with and without the market risk charge, and the share of the charge that reaches the total.

### Answer

437.7 with, 395.9 without; the total rises by 41.8, or 38% of the charge

### Explanation

- With: ${}35 + \sqrt{320^2 + 200^2 + 140^2 + 12^2} = 437.7$
- Without: ${}35 + \sqrt{320^2 + 90^2 + 140^2 + 12^2} = 395.9$
- Difference: ${}437.7 - 395.9 = 41.8$, and ${}41.8/110 = 38\%$

## Part b (2 points)

An operational risk charge of 3% of the total is added, and the Authorized Control Level is half of the result. The insurer's total adjusted capital is \$1,050 million. Ignore the offset for the $C_{4a}$ charge. Calculate its ratio to the Authorized Control Level.

### Answer

466%

### Explanation

- Total with operational risk: ${}1.03(437.7) = 450.8$
- Authorized Control Level: ${}0.5(450.8) = 225.4$
- Ratio: ${}1{,}050/225.4 = 466\%$

## Part c (3 points)

The insurer can hedge its variable annuities, which would lower $C_{3c}$ by 40, or sell common stock, which would lower $C_{1cs}$ by 40. The chief financial officer says that the hedge is better, because C3 Phase II is a separate requirement. Evaluate this, and say what else should decide the choice.

### Explanation

**Sample answer**

For the total, the two are the same. Market risk and the common stock charge are added before they are squared, so either change takes the second group from 200 to 160, and the total falls to 419.4. C3 Phase II isn't separate from the rest of the formula.

The formula adds the two because both lose money when equities fall. Reducing either one reduces the same exposure.

What should decide the choice:

- **Cost.** The hedge has a running cost, and selling stock gives up expected return.
- **Economic effect.** The guarantees lose more and more as markets fall, and interest rates matter for them too. A hedge can be built to follow this, and a sale of stock can't.
- **Reliability.** The credit for a hedge depends on a strategy that is actually carried out, and on counterparties and staff. Selling stock is simple and certain.
- **The reserve.** Hedging can also change the VM-21 reserve, which a sale of general account stock wouldn't do in the same way.

**What earns credit:** the equal effect, with the reason from the formula; two factors beyond the formula.

Source: NAIC, [life risk-based capital instructions for 2023](https://www.in.gov/idoi/files/indrbclf23.pdf), page LR031, for the formula and the operational risk charge. The figures are the solution's own.
