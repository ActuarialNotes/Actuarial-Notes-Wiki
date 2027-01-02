---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:2739ad8e3928dfb2dde4d8637a0a6b0f24c7627e2cd9be272a91566187fc4bf5
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §8.1.1 pp.331-335 eq. (8.4), Algorithm 8.1 (PDF pp.339-343); §8.1.2 p.336, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Hastie, Tibshirani & Friedman, The Elements of Statistical Learning, 2nd ed. (corrected 12th printing, 2017), authors' free PDF, §9.2.2 eqs (9.15)-(9.16), weakest link pruning, p.308, sha256:8d098d65cf53925ba0fc13a52a2790d48a32433223cbd876d0a527cd1afe2e0f — https://hastie.su.domains/ElemStatLearn/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Tree Pruning.md
---

![[Media/Figures/Tree_Pruning.svg|340]]

**Tree Pruning** is the cutting back of a large [[Decision Tree|decision tree]] to a subtree that predicts better on test data. A tree with more splits has lower bias but higher variance. For a [[Regression Tree|regression tree]], cost complexity pruning grows a large tree $T_0$ and, for a tuning parameter $\alpha \ge 0$, chooses the subtree $T$ that minimizes the criterion

> $$C_\alpha(T) = \sum_{m=1}^{\lvert T\rvert} \sum_{x_i \in R_m}\left(y_i - \hat{y}_{R_m}\right)^{2} + \alpha\,\lvert T \rvert$$

- $\lvert T \rvert$ is the number of terminal nodes of $T$.
- $R_m$ is the region of the $m$th terminal node, and $\hat{y}_{R_m}$ its mean response.

When $\alpha = 0$ there is no penalty, so the subtree minimizing the criterion is the full tree $T_0$. Raising $\alpha$ makes each terminal node more expensive, and the tree collapses from the bottom up to a single node.

> [!example]- Candidate subtrees have (terminal nodes, RSS) of $(1, 520)$, $(3, 340)$, $(5, 285)$ and $(8, 262)$. Which is chosen at $\alpha = 25$, and which at $\alpha = 40$? {Example}
> - At $\alpha = 25$ the criteria are $545$, $415$, $410$ and $462$, so the 5-node subtree is chosen.
> - At $\alpha = 40$ they are $560$, $460$, $485$ and $582$, so the 3-node subtree is chosen.

## Pruning an internal node

Pruning at an internal node collapses the subtree below it into one terminal node. That node's RSS replaces the summed RSS of the leaves it absorbs, and $\lvert T \rvert$ falls by the number of those leaves minus one. So pruning a node lowers the criterion exactly when the RSS it adds is less than $\alpha$ times the number of terminal nodes it removes.

> [!example]- At $\alpha = 5$, which tree is preferred? {Example}
> A tree with 10 terminal nodes has RSS 50. Pruning it to 4 terminal nodes raises the RSS to 80.
>
> > [!answer]-
> > - The full tree's criterion is $50 + 5(10) = 100$.
> > - The pruned tree's criterion is $80 + 5(4) = 100$.
> > - The two tie, so the smaller, more interpretable pruned tree is preferred.

## Choosing $\alpha$ by cross-validation

As $\alpha$ increases, the chosen subtrees form a nested, finite sequence. [[Cross-Validation|Cross-validation]] chooses the $\alpha$, and so the subtree size, that minimizes the cross-validation estimate of the test error, such as the MSE. The tree is then pruned at that $\alpha$ on the full training data.

The tree is grown large first and pruned afterwards. Stopping early when no split reduces the RSS enough is short-sighted, because a weak split can lead to a strong split below it. For a classification tree, the [[Node Impurity|classification error rate]] is preferred for pruning when prediction accuracy of the final tree is the goal.

> [!example]- Which subtree is used? {Example}
> Ten-fold cross-validation gives estimated test MSEs of $48$, $41$, $39$ and $44$ for subtrees with 2, 4, 6 and 9 terminal nodes.
>
> > [!answer]-
> > - The smallest cross-validation MSE is $39$, at 6 terminal nodes.
> > - The tree is pruned to the 6-node subtree at the corresponding $\alpha$, fitted on all the training data.

> [!trap] The full tree wins on training error
> At $\alpha = 0$ the full tree always has the smallest training RSS. The size of the tree is chosen by cross-validated error, never by training error.
