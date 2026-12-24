---
id: "f1ret-an-049"
exam: "Exam F1RET"
topic: "Retirement Plan"
learning_objective: "Principal terms"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Retirement+Plan
  - Concepts/Pension+Plan
  - Concepts/Funding
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:2174d41c2fe38af1f9b52565d084c885b7d37122057ca2b9a759b3623de82f6f
  sources:
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, s. 55, sha256:62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751 — https://www.ontario.ca/laws/statute/90p08"
    - "Justice Canada, Income Tax Act, s. 147.1(1), \"defined benefit provision\" and \"money purchase provision\", sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-049.md
---

A defined benefit pension fund holds \$60 million on January 1. During the year:

- the employer contributes \$5 million on January 1
- pensions of \$7 million are paid in the middle of the year
- expenses of \$0.4 million are paid on December 31
- the fund earns 5% effective.

## Part a (3 points)

Calculate the fund on December 31, in millions of dollars to two decimal places.

### Answer

60.68

### Explanation

- The opening fund and the contribution earn a full year's return: ${}65 \times 1.05 = 68.25$.
- The pensions leave halfway through the year, so they take half a year's return with them: ${}7 \times 1.05^{1/2} = 7.17$.
- The fund at the end of the year is ${}68.25 - 7.17 - 0.40 = 60.68$.

## Part b (2 points)

The employer proposes to contribute \$3 million this year instead of \$5 million, and says that this cuts the cost of the plan by \$2 million. Assess the claim.

### Explanation

**Sample answer**

- Over the plan's life, contributions plus investment income must equal benefits plus expenses. The pensions promised haven't changed.
- Paying \$2 million less now also loses the return on it. At 5% the employer would owe \$2.1 million in a year to be in the same position. The timing changes, and the cost doesn't fall.

## Part c (3 points)

The employer replaces the plan with a defined contribution plan for future service. State who then bears each of these risks for the new service, and one risk that stays with the employer: (i) low investment returns, (ii) members living longer than expected.

### Explanation

**Sample answer**

- (i) The member. A low return leaves a smaller account, and the employer pays nothing more.
- (ii) The member, who must make the account last. Buying a life annuity passes this risk to an insurer.
- The employer still bears both risks on the defined benefit pensions already earned.

Source: [Pension Benefits Act](https://www.ontario.ca/laws/statute/90p08) (Ontario), section 55, for the duty to fund the plan; [Income Tax Act](https://laws-lois.justice.gc.ca/eng/acts/I-3.3/), section 147.1(1), definitions of defined benefit and money purchase provisions.
