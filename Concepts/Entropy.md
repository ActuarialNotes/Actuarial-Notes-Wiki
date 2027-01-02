---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:4d9a975e885de8026e1af84c2926c257e01e1f3140b7eca3cab36de51385f697
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §8.1.2 p.336 eq. (8.7), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Salis, Measures of Predictive Accuracy, CAS Study Note for MAS-II (updated November 6, 2025), §2.2-2.3 pp.2-3, Table 1, sha256:e952ace6ea6cdc1bea50ffcd81e53227de836e9e7b58a85bb13e86885f67a010 — https://www.casact.org/sites/default/files/2026-01/MAS-II_Measures_of_Predictive_Accuracy_Study_Note-1.pdf"
    - "University of Washington CSE 446 (Winter 2020), Lecture 3 'Decision Trees: Information Gain' slides, slides 3-5 (entropy from information theory, in bits), 12-15 (information gain; choose the highest), sha256:6c7081b1225cd9c1e4f238fc5cbdd6726049101e248969d1065431e80c6d5fda — https://courses.cs.washington.edu/courses/cse446/20wi/Lecture3/03_InformationGain.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Entropy.md
---

![[Media/Figures/Entropy.svg|340]]

The **Entropy** of a node in a classification [[Decision Tree|decision tree]] is a measure of the node's [[Node Impurity|impurity]], taken from information theory:

> $$D = -\sum_{k=1}^{K}\hat{p}_{mk}\ln\hat{p}_{mk}$$

- $\hat{p}_{mk}$ is the share of node $m$'s training observations in class $k$.
- $K$ is the number of classes.

The entropy is $0$ for a pure node and largest when the classes are evenly mixed. A class with $\hat{p}_{mk} = 0$ adds nothing to the sum. For two classes it is $D = -\hat{p}\ln\hat{p} - (1 - \hat{p})\ln(1 - \hat{p})$, largest at $\hat{p} = 0.5$ with $D = \ln 2 = 0.693$. Base-2 logarithms, which give the entropy in bits, rescale every node's entropy by the same factor, so they never change which split wins. The entropy and the [[Gini Index|Gini index]] are numerically similar.

> [!example]- A node holds 40 large losses and 60 small losses. What is its entropy? {Example}
> - The class shares are $0.40$ and $0.60$.
> - $D = -[0.40(-0.916) + 0.60(-0.511)] = 0.366 + 0.307 = 0.673$.

## Information gain

The information gain of a split is the reduction in entropy from it. When the split divides a node's $n$ observations into $n_L$ and $n_R$, the information gain is

> $$\Delta D = D_{\text{parent}} - \frac{n_L}{n}D_L - \frac{n_R}{n}D_R$$

- $D_L$ and $D_R$ are the entropies of the two nodes the split creates.

The split with the largest information gain, which is the smallest weighted entropy of the two nodes, is chosen.

> [!example]- What is the information gain? {Example}
> A node of 100 observations has entropy $0.693$. A split leaves 60 observations with entropy $0.5$ and 40 with entropy $0.2$.
>
> > [!answer]-
> > - The weighted entropy after the split is $0.6(0.5) + 0.4(0.2) = 0.38$.
> > - $\Delta D = 0.693 - 0.38 = 0.313$.
