---
id: "f2fie-an-201"
exam: "Exam F2FIE"
topic: "Enhanced Indexing"
learning_objective: "Equities"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Enhanced+Indexing
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:ebbb110e80b1d3aa9c8ec74e72f4ae5e315f1bfabc60eabe36495d74e76bf4c9
  sources:
    - "Petajisto, Active Share and Mutual Fund Performance (2013), sha256:4bd3c9956daf785480d14b63fd15457fd4df38f3706556b89a7b8936c9671864 — https://www.petajisto.net/papers/petajisto%202013%20faj%20-%20active%20share.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-201.md
---

A pension plan has \$400 million in Canadian equities and wants a manager who will beat the index at low risk. Two proposals arrive, with figures before fees:

| | Manager X (enhanced index) | Manager Y (active) |
| :--- | ---: | ---: |
| Expected return above the index | 0.90% | 2.30% |
| Tracking error | 1.4% | 5.5% |
| Fee | 0.20% | 0.65% |

X gets its extra return by holding index futures and investing the cash in short-term corporate bonds and asset-backed securities.

## Part a (2 points)

Calculate each manager's information ratio after fees.

### Answer

X 0.50, Y 0.30

### Explanation

- X: ${}(0.90 - 0.20)/1.4 = 0.70/1.4 = 0.50$
- Y: ${}(2.30 - 0.65)/5.5 = 1.65/5.5 = 0.30$

The fee is certain, so it lowers the active return and leaves the tracking error unchanged.

## Part b (2 points)

Explain where X's extra return comes from, and why the tracking error of 1.4% may understate its risk.

### Explanation

**Sample answer**

The futures give the index return less a financing rate close to the rate on cash. X keeps the difference between the yield on its bonds and that financing rate. The difference is payment for credit, liquidity and term risk, and it needs no skill in choosing shares.

In ordinary months the spread is steady, so the tracking error looks small. In a credit crisis the bonds lose value and may be hard to sell, at a time when the futures may also be calling for margin. A tracking error measured in calm years doesn't show that loss.

**What earns credit:** the spread over the financing rate as the source, and one reason why losses would be concentrated in a crisis.

## Part c (3 points)

The plan's committee says, "Y has the higher expected return, so Y is better for our members." Recommend how the plan should use the two managers if it can also buy an index fund and allows a tracking error of no more than 1.4% on the whole \$400 million.

### Explanation

**Sample answer**

Y can't take the whole amount, because its tracking error of 5.5% is well above the limit. If the rest of the money is in an index fund, Y can have ${}1.4/5.5 = 25.5\%$ of the total. The expected active return after fees is then ${}0.255(1.65\%) = 0.42\%$, against 0.70% if X runs all of it. At the same active risk X is expected to add more.

I would make X the main manager. If the two managers' active returns are close to independent, a small share for Y raises the information ratio further. The plan should first set limits on the credit quality and maturity of X's bonds, because of the risk in Part b.

**What earns credit:** comparing the managers at the same total active risk, a figure for Y's allowed share or its active return, and a condition placed on X.

Source: Petajisto, [*Active Share and Mutual Fund Performance*](https://www.petajisto.net/papers/petajisto%202013%20faj%20-%20active%20share.pdf) (2013), on active return, tracking error and enhanced index funds. The plan and its figures are the solution's own.
