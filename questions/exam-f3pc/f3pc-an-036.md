---
id: "f3pc-an-036"
exam: "Exam F3PC"
topic: "Probability of Ruin"
learning_objective: "Risk measurement and assessment"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Probability+of+Ruin
  - Concepts/Risk+Measure
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:c519e2cb73036a8631fc58e448cf26f2efb594454ec981814d926fb4099bcb18
  sources:
    - "CAS, Overview of Enterprise Risk Management (2003), p. 19, sha256:f433c8300785640b2f4fd168d3b38878d1bfbc9b9f8f74c08e43de8e98982efd — https://www.casact.org/pubs/forum/03sforum/03sf099.pdf"
    - "IAA, A Global Framework for Insurer Solvency Assessment (2004), paragraph 6.90, sha256:8fa96eab138b3858cf7e9031e49478e241948df3ebc357e3a44bb4b449c83c3d — https://casact.org/sites/default/files/2021-05/6I_IAA_Solvency.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-036.md
---

An insurer starts the year with $\$50$ million of capital and collects $\$180$ million of premium after expenses. Total claims are normal with a mean of $\$170$ million and a standard deviation of $\$25$ million. Use $\Phi(2.40) = 0.9918$, $\Phi(2.90) = 0.9981$ and $z_{0.995} = 2.576$. Ignore investment income.

## Part a (2 points)

Calculate the probability that the insurer is ruined within the year.

### Explanation

Ruin occurs if claims exceed $50 + 180 = \$230$ million.

$$1 - \Phi\left(\frac{230 - 170}{25}\right) = 1 - \Phi(2.40) = \mathbf{0.82\%}$$

## Part b (2 points)

Calculate the opening capital that reduces the probability to 0.5%.

### Explanation

$$u = 170 + 2.576(25) - 180 = 234.4 - 180 = \mathbf{\$54.4\text{ million}}$$

The insurer needs $\$4.4$ million more.

## Part c (3 points)

Instead of raising capital, the insurer cedes 20% of its claims and 20% of its net premium under a quota share. Calculate the new probability of ruin, and compare the two methods.

### Explanation

- Claims kept: mean $0.80(170) = \$136$ million, standard deviation $0.80(25) = \$20$ million.
- Premium kept: $0.80(180) = \$144$ million.
- Ruin if claims exceed $50 + 144 = \$194$ million: $1 - \Phi\left(\dfrac{194 - 136}{20}\right) = 1 - \Phi(2.90) = \mathbf{0.19\%}$.

The quota share cuts the probability by more than $\$4.4$ million of new capital would. It costs 20% of the expected underwriting gain, $0.20(180 - 170) = \$2$ million a year, and it brings credit risk on the reinsurer. New capital costs whatever return its owners require and adds no such risk.
