---
id: "f1ila-an-013"
exam: "Exam F1ILA"
topic: "Premium Allocation Approach"
learning_objective: "IFRS 17 financial reporting"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Premium+Allocation+Approach
  - Concepts/Liability+for+Remaining+Coverage
  - Concepts/Liability+for+Incurred+Claims
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:4beef05e70609ebc5d640cc01de740608abeb3ce589e9cb2420e3ccd4ad6e4ac
  sources:
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraphs 37, 53 and 55 to 59 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-013.md
---

On 1 October 2025 an insurer issues a group of one-year term life contracts. It uses the premium allocation approach. Facts, in \$000:

- Premiums of 2,400 are all received on 1 October.
- Insurance acquisition cash flows of 180 are paid on 1 October.
- Coverage is provided evenly over the year.
- At 31 December, claims of 210 have been incurred and not paid. They are expected to be paid by August 2026.
- The risk adjustment on incurred claims is 5% of the expected payments.

## Part a (2 points)

The insurer defers the acquisition cash flows. Calculate the liability for remaining coverage at 31 December 2025, in \$000.

### Answer
1665

### Explanation

Three of the twelve months of coverage have been provided.

- Premiums received less acquisition cash flows: ${}2{,}400 - 180 = 2{,}220$
- Insurance revenue for three months: ${}2{,}400 \times 3/12 = 600$
- Amortization of acquisition cash flows: ${}180 \times 3/12 = 45$

$$
2{,}220 - 600 + 45 = 1{,}665
$$

The liability is **1,665**. No adjustment for the time value of money is needed, since the premium is due within a year of the services.

## Part b (2 points)

The insurer could expense the acquisition cash flows instead. State why the choice is open to it, and give the effect on the liability and on 2025 profit.

### Explanation

**Sample answer**

The choice is allowed because the coverage period of each contract is no more than one year. The liability for remaining coverage would be ${}2{,}400 - 600 = 1{,}800$, which is 135 higher. The expense in 2025 would be 180 instead of 45, so 2025 profit would be 135 lower. The difference reverses in 2026.

## Part c (1 point)

Calculate the liability for incurred claims at 31 December 2025, and explain whether it must be discounted.

### Explanation

**Sample answer**

The liability is ${}210 \times 1.05 = 220.5$, or \$220,500. It need not be discounted, because the claims are expected to be paid within one year of being incurred. Claims expected to be paid later than that would be discounted at current rates.

## Part d (2 points)

In December, a data review shows that many of the insured lives are in worse health than expected. The present value of the claims and expenses for the remaining nine months, with the risk adjustment, is now 1,900. Calculate the effect at 31 December, with acquisition cash flows deferred, and explain it.

### Explanation

**Sample answer**

The facts indicate that the group is onerous, so the insurer compares the fulfilment cash flows for the remaining coverage with the carrying amount:

$$
1{,}900 - 1{,}665 = 235
$$

It recognizes a loss of 235 and raises the liability for remaining coverage to 1,900. The premium allocation approach has no contractual service margin to absorb the change, so the loss is immediate.

Source: IFRS 17, paragraphs 53, 55 to 59 and 37, as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036).
