---
id: "capstone-an-017"
exam: "Exam ACIA-CAPSTONE"
topic: "Entropy"
learning_objective: "A5. Predictive analytics"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Entropy
  - Concepts/Gini+Index
  - Concepts/Classification+Tree
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:81fb0265022aeb034a04c0bd43018cfad581d2cb39fb378ab24a79d327e6a1a0
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning (2nd ed., Springer 2021), section 8.1.2, equations 8.6 and 8.7, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-017.md
---

A node of a classification tree holds 100 claims: 60 that closed quickly and 40 that didn't. Two splits are being compared.

| | Left node (quick, slow) | Right node (quick, slow) |
| :--- | :---: | :---: |
| Split 1 | 45, 15 | 15, 25 |
| Split 2 | 20, 0 | 40, 40 |

Entropy is measured with natural logarithms.

## Part a (1 point)

Calculate the entropy of the node before it is split. Give your answer to three decimal places.

### Answer
0.673

### Explanation

$$
\begin{align*}
D &= -\left[0.6\ln 0.6 + 0.4\ln 0.4\right] \\
&= 0.3065 + 0.3665 \\
&= \mathbf{0.673}
\end{align*}
$$

- An answer of 0.480 is the Gini index, ${}1 - 0.6^2 - 0.4^2$.
- An answer of 0.971 uses base-2 logarithms.

## Part b (2 points)

Calculate the reduction in entropy from Split 2. Give your answer to three decimal places.

### Answer
0.118

### Explanation

The left node is pure, so its entropy is 0. The right node is evenly mixed, so its entropy is $\ln 2 = 0.6931$. Weight each by its share of the claims:

$$
\begin{align*}
\text{Reduction} &= 0.6730 - \left[0.2(0) + 0.8(0.6931)\right] \\
&= \mathbf{0.118}
\end{align*}
$$

- An answer of $-0.020$ subtracts the right node's entropy without weighting it by its share of the claims.

## Part c (1 point)

Split 1 reduces the entropy by 0.071 and the Gini index by 0.0675. Split 2 reduces the Gini index by 0.08. If each node predicts its larger class, Split 1 misclassifies 30 claims and Split 2 misclassifies 40. Which split would be chosen when growing the tree by entropy or by the Gini index?

- A) Split 1 by both measures, because it misclassifies fewer claims
- B) Split 1 by entropy and Split 2 by the Gini index
- C) Split 2 by entropy and Split 1 by the Gini index
- D) Split 2 by both measures, because it creates a pure node

### Answer
D

### Explanation

Split 2 has the larger reduction by both measures: 0.118 against 0.071 for entropy, and 0.08 against 0.0675 for the Gini index. Both measures respond to how pure the nodes are, and Split 2 separates 20 claims into a node with one class. The answer is **D**.

- **A** uses the classification error rate, which would choose Split 1. It responds less to node purity, which is why trees are usually grown with one of the other two.
- **B** and **C** each contradict one of the reductions given.
