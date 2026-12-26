---
id: "cas6u-an-076"
exam: "Exam 6U"
topic: "Receivership"
learning_objective: "United States Laws and Regulations"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Receivership
  - Concepts/Guaranty+Funds
points: 4.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-2012fb
  content_hash: sha256:5c67cecb9b8d0c34b4c153fededa48e909ba49f34413803ce516e5adac59a16a
  sources:
    - "NAIC, Insurer Receivership Model Act (#555), Sections 403C, 611 and 801, sha256:692adcb4c2ccc22fca440cf8b018f49c0ac75a718717061679fbbd6fdc06c774 — https://content.naic.org/sites/default/files/model-law-555.pdf"
    - "NAIC, Property and Casualty Insurance Guaranty Association Model Act (#540), Section 5, Insolvent insurer, sha256:dc6da2405ba511c4310b26d120684d045df8ce5aea850696b0bd2d42e4365a2f — https://content.naic.org/sites/default/files/model-law-540.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6u/cas6u-an-076.md
---

Summit Indemnity is in rehabilitation in a state that has adopted the NAIC's Insurer Receivership Model Act, with the first version of its order of payment. If Summit were liquidated today, \$240 million would be available. The claims, in millions of dollars, would be:

| Class | Claims |
| --- | ---: |
| 1: costs of administration | 20 |
| 2: expenses of the guaranty associations | 10 |
| 3: policyholders and third-party claimants | 300 |
| 7: other unsecured creditors | 90 |

## Part a (1 point)

Calculate the percentage that Class 3 and Class 7 would each receive in a liquidation.

### Explanation

**Sample answer**

- Classes 1 and 2 are paid in full first, which leaves ${}240 - 20 - 10 = 210$.
- Class 3 receives ${}210/300 = 70\%$.
- Class 7 receives **nothing**, because Class 3 was not paid in full.

## Part b (1.5 points)

The rehabilitator proposes a plan that pays policyholder claims at 65% and unsecured creditors at 15%. Costs of administration would be lower than in a liquidation. Evaluate whether the court can approve the plan.

### Explanation

**Sample answer**

A plan must treat each class at least as well as a liquidation would, unless the claimants agree to less.

- Class 7 does better, with 15% against nothing.
- Class 3 does worse, with 65% against 70%.

**The plan fails the test** unless the policyholders affected agree to the lower amount. The saving in administration costs doesn't cure this, because the test looks at what each class receives. A plan that paid Class 3 at least 70% would pass.

## Part c (1 point)

A policyholder with a covered claim asks the state's guaranty association to pay it now, since Summit is in receivership. State whether the association would pay under the NAIC's model act, and why.

### Explanation

**Sample answer**

**No.** The association's duty starts only when a court has entered a final order of liquidation with a finding of insolvency. Rehabilitation is a form of receivership, but Summit has no such order against it.

## Part d (1 point)

Summit is later liquidated and pays Class 3 claims at 70%. A reinsurer covers 80% of a \$2,000,000 claim under a quota share. It argues that it owes 80% of what Summit actually pays. Calculate what it owes, and explain why.

### Explanation

**Sample answer**

The reinsurer owes ${}0.80 \times 2{,}000{,}000 = \$1{,}600{,}000$, not 80% of \$1,400,000.

The act says that the amount recoverable from reinsurers is not reduced because of the insolvency, whatever the contract says. The recovery goes to the receiver and is shared among all the creditors by class.

Source: NAIC, [Insurer Receivership Model Act](https://content.naic.org/sites/default/files/model-law-555.pdf) (Model #555), Sections 403, 611 and 801; NAIC, [Property and Casualty Insurance Guaranty Association Model Act](https://content.naic.org/sites/default/files/model-law-540.pdf) (Model #540), Section 5. The insurer is invented.
