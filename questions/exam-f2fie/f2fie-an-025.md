---
id: "f2fie-an-025"
exam: "Exam F2FIE"
topic: "Credit Risk"
learning_objective: "Investment policy and governance"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Credit+Risk
  - Concepts/Derivative+Instrument
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:01879aa2df12a14043713df9eab3bbd4b102cebe06b2fd0eeb4c43952b8062d1
  sources:
    - "OSFI, Derivatives Sound Practices for Federally Regulated Private Pension Plans, section 7.1, sha256:7149bc46499e292591e3019c296801d909bda4109e80e1930348a5e63469fb7f — https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/derivatives-sound-practices-federally-regulated-private-pension-plans"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-025.md
---

A pension plan has interest rate swaps with two banks. None of them is cleared through a central counterparty. Their market values to the plan, in \$ millions, are:

| | Rating | Swap 1 | Swap 2 | Swap 3 | Collateral the plan holds |
| :--- | :---: | ---: | ---: | ---: | ---: |
| Bank X | AA | 24 | -15 | 6 | 5 |
| Bank Y | A | 14 | 9 | -2 | 0 |

The credit policy limits the plan's exposure, after collateral, to \$20 million for a bank rated AA and \$12 million for a bank rated A. The plan has a master agreement that allows netting with each bank. It has a legal opinion that the netting would hold in a default for Bank X only.

## Part a (2 points)

Calculate the exposure to each bank with netting and without it.

### Answer

Bank X: \$10 million with netting, \$25 million without. Bank Y: \$21 million with netting, \$23 million without.

### Explanation

Without netting, the plan could lose every swap that is in its favour and still owe the others.

- Bank X: ${}24 - 15 + 6 - 5 = 10$ with netting, and ${}24 + 6 - 5 = 25$ without
- Bank Y: ${}14 + 9 - 2 = 21$ with netting, and ${}14 + 9 = 23$ without

## Part b (2 points)

State which figure the plan should use for each bank, whether it is within its limits, and what the plan should do.

### Explanation

**Sample answer**

- **Bank X:** use the netted \$10 million, because a legal opinion supports the netting. It is within the \$20 million limit.
- **Bank Y:** use \$23 million, because nothing shows that the netting would hold. It is over the \$12 million limit by \$11 million. A legal opinion alone wouldn't be enough, since the netted \$21 million is over the limit too.

The plan should make no new trades with Bank Y that add to the exposure, and should agree on collateral of at least \$11 million. If the bank refuses, the plan can close or transfer some of the swaps, or replace them with cleared ones. The breach should be reported to the board with a date by which it will be corrected.

## Part c (2 points)

Bank Y has a default probability of 0.1% a year and a loss given default of 60%. A trustee says that the expected loss is so small that the limit isn't needed. Evaluate this.

### Explanation

**Sample answer**

The expected loss is ${}0.001(0.60)(23) = \$0.0138$ million, or \$13,800 a year. The trustee is right that it is small, but a limit isn't there to control the average.

- **The loss comes all at once.** If Bank Y defaults, the plan loses about ${}0.60(23) = \$13.8$ million.
- **The plan also loses its hedge**, and has to replace the swaps when other banks may be charging more.
- **The exposure moves.** If rates fall and the plan receives fixed, the swaps gain value and the amount at risk grows.

**What earns credit:** the expected loss; the difference between an average and a single loss; one effect beyond the amount owed.

Source: OSFI, [*Derivatives Sound Practices for Federally Regulated Private Pension Plans*](https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/derivatives-sound-practices-federally-regulated-private-pension-plans), section 7.1, on credit limits, collateral and netting. The figures are the solution's own.
