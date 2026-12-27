---
id: "capstone-an-135"
exam: "Exam ACIA-CAPSTONE"
topic: "Homeowners Policy"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Homeowners+Policy
  - Concepts/Liability+Insurance
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:eb2c196bd7409ebcd0e802620637a2de74f6e2a44a39f7d558d0a2c668be83e3
  sources:
    - "Insurance Bureau of Canada, Types of Home Coverage, whole page, sha256:20fb464db37059f73dd56d4ef24cb7d9681a4990bd918c25b0cddf2a19397969 — https://www.ibc.ca/insurance-basics/home/types-of-home-insurance-coverage"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-135.md
---

A Canadian homeowner has a policy with these terms:

- Building limit \$600,000 and contents limit \$400,000
- Personal liability limit \$1,000,000 for each occurrence, with legal costs paid in addition
- A deductible of \$2,000 on property losses, applied once to each occurrence. None applies to liability.

## Part a (3 points)

Lightning starts a fire. Damage is \$85,000 to the building and \$30,000 to the contents. The fire also spreads to a neighbour's garage. The homeowner isn't at fault and no claim is made against her. Calculate what the insurer pays under the policy, in dollars.

### Answer

113000

### Explanation

Both property losses are below their limits: ${}85{,}000 + 30{,}000 - 2{,}000 = 113{,}000$. The deductible applies once, since there was one fire. The garage belongs to the neighbour, whose own property insurance would pay. The homeowner's liability coverage pays only what she is legally responsible for.

## Part b (3 points)

A visitor slips on the homeowner's uncleared steps and wins a judgment of \$1,150,000. The insurer spends \$90,000 on the defence. Calculate the insurer's total cost, in dollars.

### Answer

1090000

### Explanation

The damages are capped at the limit, ${}1{,}000{,}000$, and the legal costs are paid in addition, for a total of ${}1{,}090{,}000$. The homeowner has to pay the remaining \$150,000 of the judgment herself.

## Part c (2 points)

Explain how the data needed to price the property and liability parts differ.

### Explanation

**Sample answer**

- *Property.* Claims are frequent, reported quickly and settled within months, so a few recent years of data work well. Weather catastrophes are the exception and need long-term data or a model.
- *Liability.* Claims are rare and can be very large. They take years to settle, so recent years are incomplete and have to be developed, and the limit chosen matters a great deal.

Source: Insurance Bureau of Canada, [*Types of Home Coverage*](https://www.ibc.ca/insurance-basics/home/types-of-home-insurance-coverage), for what each part covers. The policy terms and figures are the solution's own.
