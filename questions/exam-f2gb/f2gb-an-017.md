---
id: "f2gb-an-017"
exam: "Exam F2GB"
topic: "Québec Public Prescription Drug Insurance Plan"
learning_objective: "Experience studies and predictive modelling"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Québec+Public+Prescription+Drug+Insurance+Plan
  - Concepts/Trend
  - Concepts/Drug+Trend
answer: "7.1"
points: 2
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:cb6d538ca6761ea4f5638636ffb2291277267075a528bde3d995bf4841dcc1be
  sources:
    - "SOA GH 301 curated solutions, cost per member re-weighted to a fixed membership, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2gb/f2gb-an-017.md
---

Drug spending per insured person in Québec's public plan rose 9.0% last year for the drugs that an employer's plan also covers. A study shows that the aging of the public plan's members alone would have raised it by 2.8%.

The employer's plan is expected to age as well, enough to raise its spending per member by 1.0% next year. The actuary judges that growth for people of the same age will be the same in both plans.

Calculate the employer's expected drug trend for next year, as a percentage to one decimal place (for example, 5.4).

## Explanation

Take the public plan's aging out, then put the employer's in:

$$\frac{1.090}{1.028} \times 1.010 - 1 = 7.1\%$$

Likely mistakes:

- **9.0** assumes that the employer's members age as fast as the public plan's.
- **6.0** takes out aging and forgets to add the employer's own.
- **10.1** adds the employer's aging to a trend that still contains the public plan's.

Source: Actuarial Notes, *Québec Public Prescription Drug Insurance Plan* and *Trend*. The figures are invented for the question.
