---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:74532909dddbce93549c3b4813c9f2d789c8eba307f9d4a20d0d2b84aca7410e
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §8.2.1 pp.342-343 (PDF pp.350-351); §5.4 Exercise 2, p.219, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Hastie, Tibshirani & Friedman, The Elements of Statistical Learning, 2nd ed. (corrected 12th printing, 2017), authors' free PDF, §15.3.1 pp.592-593, sha256:8d098d65cf53925ba0fc13a52a2790d48a32433223cbd876d0a527cd1afe2e0f — https://hastie.su.domains/ElemStatLearn/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Out-of-Bag Error.md
---

![[Media/Figures/Out-of-Bag_Error.svg|340]]

The **Out-of-Bag Error** is an estimate of the test error of a [[Bagging|bagged]] model, made from the observations each [[Bootstrap|bootstrap]] sample leaves out. A bootstrap sample of size $n$, drawn with replacement, leaves out a given observation with probability

> $$P(\text{out of bag}) = \left(1 - \frac{1}{n}\right)^{n} \approx e^{-1} = 0.368$$

An observation is out of bag for a tree if it is not in that tree's bootstrap sample. Each observation is out of bag for about $0.368B$ of the $B$ trees, roughly a third.

> [!example]- A random forest of 600 trees is fitted to 4,000 claims. About how many trees are out of bag for one claim? {Example}
> - The probability a claim is left out of one sample is $(1 - 1/4{,}000)^{4{,}000} = 0.368$.
> - About $0.368 \times 600 = 221$ trees never saw the claim.

## Computing the out-of-bag error

The out-of-bag prediction for observation $i$ averages the predictions of only the trees for which $i$ is out of bag, or takes their majority vote for classification. The out-of-bag error is the MSE or classification error rate of these predictions over all the training observations. It needs no extra fitting, because it comes from the trees already grown. With $B$ large, it is virtually equivalent to the leave-one-out [[Cross-Validation|cross-validation]] error.

The out-of-bag error is defined only for methods that resample. A single [[Decision Tree|decision tree]] or a [[Boosting|boosted]] model has none.

> [!example]- An observation with $y = 15$ is out of bag for three trees, which predict $10$, $12$ and $14$. What is its out-of-bag prediction and squared error? {Example}
> - The out-of-bag prediction is $(10 + 12 + 14)/3 = 12$.
> - Its squared error is $(15 - 12)^2 = 9$, one term of the out-of-bag MSE.

> [!trap] Using every tree
> An observation's out-of-bag prediction uses only the trees that did not see it. Averaging all $B$ trees includes trees fitted to it and gives an optimistic training error, not a test-error estimate.
