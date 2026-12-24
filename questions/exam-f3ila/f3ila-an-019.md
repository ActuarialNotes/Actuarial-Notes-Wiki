---
id: "f3ila-an-019"
exam: "Exam F3ILA"
topic: "Risk Capacity"
learning_objective: "ERM concept, framework, and process"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Risk+Capacity
  - Concepts/Regulatory+Capital
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:10c1e7094ef92394547ef556a59f76aa22a1b6c96b7a105cf09dfed9538f1bb5
  sources:
    - "CIA, Risk Appetite (November 2021), section 5.1, sha256:6385094e6fb8cdc32c39ab9a712e53f46f180ed7abe1249423cf2924ee56119c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35931&fid=16289"
    - "OSFI, Guideline A-4, Regulatory Capital and Internal Capital Targets, targets, sha256:649947849471b28b254424d557f829222f90233ae1634ffe60a3755e004a3120 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/regulatory-capital-internal-capital-targets-2025"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/f3ila-an-019.md
---

A life insurer has \$1,500 million of capital resources and a Base Solvency Buffer of \$1,000 million under OSFI's Life Insurance Capital Adequacy Test. OSFI's supervisory target for the Total Ratio is 100%, and the insurer's internal target is 120%.

A growth plan would use \$40 million of resources for sales costs and raise the buffer by \$150 million.

## Part a (3 points)

Calculate how large a loss the insurer could take before it reaches each target, before and after the plan. Assume that a loss doesn't change the buffer.

### Explanation

| | Before | After |
| :--- | ---: | ---: |
| Resources | 1,500 | 1,460 |
| Buffer | 1,000 | 1,150 |
| Total Ratio | 150.0% | 127.0% |
| Loss to reach 100% (capacity) | **500** | ${}1{,}460 - 1{,}150 =$ **310** |
| Loss to reach 120% | ${}1{,}500 - 1{,}200 =$ **300** | ${}1{,}460 - 1{,}380 =$ **80** |

Amounts are in millions of dollars.

## Part b (2 points)

The insurer estimates that it loses \$110 million or more once in 20 years. Calculate the Total Ratio after such a loss, with the plan in place, and compare it with the internal target.

### Explanation

$$\frac{1{,}460 - 110}{1{,}150} = \mathbf{117.4\%}$$

This is below the internal target of 120% and above the supervisory target of 100%.

## Part c (4 points)

The chief executive says: "We would still be at 127%, well inside our capacity, so the plan is fine." Evaluate the statement and recommend what the board should do.

### Explanation

- The statement is **right about capacity**. The insurer could lose \$310 million before it reached the supervisory target.
- It **confuses capacity with appetite**. The internal target is the line the insurer chose, and the plan leaves only \$80 million above it.
- A loss that is expected **once in 20 years** would then take the insurer below its own target, and it would have to explain itself to OSFI. Before the plan, the same loss would have left it at 139%.

**Recommendation** (any that follows from the figures): approve a smaller plan; reinsure part of the new business so that the buffer rises by less; or raise capital first. The board could also accept the higher chance of a breach, but it should decide that openly and record why.

Source: figures calculated from the facts given; CIA, *Risk Appetite* practice resource document (November 2021), section 5.1; OSFI Guideline A-4, *Regulatory Capital and Internal Capital Targets*.
