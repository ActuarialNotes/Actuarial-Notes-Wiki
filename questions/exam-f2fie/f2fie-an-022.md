---
id: "f2fie-an-022"
exam: "Exam F2FIE"
topic: "C3 Phase II"
learning_objective: "Financial reporting"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/C3+Phase+II
  - Concepts/Risk-Based+Capital
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:e44dcfd1bd355ab7f317952f37fa725088b7721934748e7505a6fbc8b97f96ff
  sources:
    - "NAIC, 2023 Life and Fraternal Risk-Based Capital Forecasting and Instructions, LR027, pp.81-84, sha256:a103b8f3770a10e7c7d39c20f4ee5ef6942629f956fd9864492557de15511e0a — https://www.in.gov/idoi/files/indrbclf23.pdf"
    - "NAIC, risk-based capital instructions excerpt for the C-3 field test (LR027, dated September 14, 2026), LR027, pp.5-8, sha256:0c65b7ebe22fc2a4ec3d0860b46442167b783e2f53b4d3435e8424ac88a71057 — https://content.naic.org/sites/default/files/inline-files/rbc-instructions-excerpt-for-c3-field-test-20261008.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-022.md
---

A U.S. life insurer calculates C3 Phase II for a block of variable annuities under the Macro Tax Adjustment. It runs 200 scenarios. The five largest scenario reserves, in \$ millions, are 1,960, 1,780, 1,690, 1,630 and 1,590. The additional standard projection amount is 20, the statutory reserve is 1,480 and the tax reserve is 1,430. The federal tax rate is 21%. Assume that the limit on the tax adjustment doesn't apply.

## Part a (3 points)

Calculate the requirement after tax, before any phase-in. Then put it on a pre-tax basis.

### Answer

\$57.6 million after tax; \$72.9 million before tax

### Explanation

The largest 2% of 200 scenarios is four scenarios:

$$
\text{CTE}_{98} = \frac{1{,}960 + 1{,}780 + 1{,}690 + 1{,}630}{4} = 1{,}765
$$

The amount above the statutory reserve is ${}1{,}765 + 20 - 1{,}480 = 305$. Then

$$
25\%\big[305(1 - 0.21) - (1{,}480 - 1{,}430)(0.21)\big] = 25\%(240.95 - 10.50) = 57.6
$$

Dividing by ${}1 - 0.21$ gives 72.9.

## Part b (2 points)

The statutory reserve comes from the same scenarios, averaged over the largest 30%. Explain why capital uses the largest 2%, and why only 25% of the excess is required.

### Explanation

**Sample answer**

The reserve is meant to cover moderately bad outcomes. Capital is for outcomes that are much worse, so it looks further into the tail. Because both use the same projections, capital is measured as the excess over what the reserve already covers.

The 25% makes the result a minimum requirement for this one risk, not a full provision for the average of the worst 2%. The regulator's formula compares the insurer's capital with a level at which to act. An insurer that wants to survive the tail has to hold more than the formula asks for.

## Part c (2 points)

An analyst uses the average of the largest 30% in place of the largest 2% and gets a requirement of zero. She concludes that the block has no market risk. Explain her error.

### Explanation

**Sample answer**

The statutory reserve is already based on the largest 30%, so comparing the two leaves almost no excess by construction. After the deduction for the difference between the statutory and tax reserves, the formula gives less than zero, and the floor sets it to zero.

The result says only that the reserve covers the outcomes the reserve is designed for. The scenarios that matter for capital lie beyond it: the average of the worst four is \$285 million above the reserve.

**What earns credit:** the reserve and the measure are the same average; the role of the floor; reference to the tail beyond the reserve.

Source: NAIC, life risk-based capital instructions, page LR027, [2023 edition](https://www.in.gov/idoi/files/indrbclf23.pdf) and the [text dated September 14, 2026](https://content.naic.org/sites/default/files/inline-files/rbc-instructions-excerpt-for-c3-field-test-20261008.pdf), paragraphs A, B and D and the steps before them. The figures are the solution's own.
