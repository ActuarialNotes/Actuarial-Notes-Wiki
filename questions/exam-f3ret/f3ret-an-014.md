---
id: "f3ret-an-014"
exam: "Exam F3RET"
topic: "Shared-Risk Pension Plan"
learning_objective: "Pension plan de-risking"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Shared-Risk+Pension+Plan
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:bedd67dd90eee13292e7903dbb299e4062239dc5ef29516f0bed00336d5f54c3
  sources:
    - "New Brunswick Regulation 2012-75, Shared Risk Plans Regulation, sha256:417ecd0734d04421209eebd204ee455bde64c9469543fda675190550dac47c2e — https://laws.gnb.ca/en/document/cr/2012-75"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-014.md
---

A New Brunswick shared-risk plan runs 1,000 scenarios over 20 years. The primary goal is a probability of at least 97.5% that base benefits already earned are never reduced. A secondary goal is that ancillary benefits average more than 75% of the level stated in the plan.

| Policy | Scenarios with a cut to base benefits | Average ancillary benefits, % of stated level |
| --- | ---: | ---: |
| Current: 60% shares | 31 | 88 |
| Option 1: 45% shares | 22 | 73 |
| Option 2: 50% shares, contributions up by 1% of pay | 24 | 83 |

## Part a (1.5 points)

Determine which of the three policies meet both goals.

### Explanation

The primary goal allows at most ${}0.025 \times 1{,}000 = 25$ scenarios with a cut.

| Policy | Probability of no cut | Primary | Secondary |
| --- | ---: | --- | --- |
| Current | 96.9% | Fails | Meets |
| Option 1 | 97.8% | Meets | Fails |
| Option 2 | 97.6% | Meets | Meets |

Only Option 2 meets both.

## Part b (2.5 points)

A trustee says that Option 2 passes by a single scenario and that a new set of random numbers could reverse the result. Assess the comment. Use the standard error $\sqrt{p(1-p)/n}$.

### Explanation

With $p = 0.975$ and $n = 1{,}000$, the standard error is $\sqrt{0.975 \times 0.025/1{,}000} = 0.49$ percentage points, or about 5 scenarios.

The trustee is right. Option 2 is 0.1 percentage points above the threshold, far less than one standard error. Another set of 1,000 scenarios could easily show 27 or 28 cuts. The current policy's 31 is also only about 1.2 standard errors from the limit.

More scenarios would narrow the error. Ten thousand would cut it to about 0.16 percentage points. Using the same scenarios for all three policies makes the comparison between them more reliable than each result alone. No number of scenarios corrects an error in the return assumptions.

## Part c (3 points)

Recommend a policy to the board of trustees. Justify your answer from the position of active members and of pensioners.

### Explanation

Points to make:

- Pensioners pay no contributions. They gain from a safer base benefit and lose when indexing is cut.
- Active members pay part of the higher contribution and carry the risk for longest.
- Lower share holdings reduce the chance of cuts and the money available for indexing.

**Sample answer.** I would recommend Option 2, subject to a run with more scenarios. It is the only policy that meets both goals. Option 1 protects base benefits a little better, but its indexing falls below the secondary goal, so pensioners would lose purchasing power. Option 2 asks active members to pay part of the extra 1% of pay. In return, the risk of a cut to the pensions they are earning falls, and indexing stays above 80% of the stated level. If the board wants a margin above the threshold, it could move shares to 48% as long as the secondary goal still holds.

Source: Actuarial Notes, *Shared-Risk Pension Plan*; New Brunswick Regulation 2012-75, *Shared Risk Plans Regulation*, https://laws.gnb.ca/en/document/cr/2012-75
