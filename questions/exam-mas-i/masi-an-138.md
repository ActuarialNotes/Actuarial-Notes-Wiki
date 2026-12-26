---
id: "masi-an-138"
exam: "Exam MAS-I"
topic: "Scatter Plot"
learning_objective: "Extended Linear Models"
difficulty: medium
type: matching
bloom: analyze
wiki_link:
  - Concepts/Scatter+Plot
  - Concepts/Heteroscedasticity
  - Concepts/Model+Structure
  - Concepts/Categorical+Predictor
  - Concepts/Outlier
answer: "1B 2A 3E 4D 5C"
points: 5
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ec5d2441303f3c425a1b11862f53218446cdf80769291a0b3059d6cb9f1de0bf
  sources:
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §1.3.3.26 Scatter Plot: Y vs X; linear or non-linear relationship, variation in Y changing with X, outliers, sha256:6026e25f49bcf0510a0ae88de544ef013266fb5108ceef31ea30e999d6bf86b7 — https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021; CAS-hosted copy; MAS-I reading), §3.3.3 Potential Problems, PDF pp.107-112 (outliers vs high-leverage points; collinearity, correlation matrix, VIF), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (rank 3 for MAS-I), §2.7.1-2.7.3, PDF pp.29-33 (gamma V(mu)=mu^2; inverse Gaussian V(mu)=mu^3, sharper peak and wider tail; Poisson V(mu)=mu, phi=1, overdispersion and ODP with the same coefficients; Tweedie 1<p<2 a compound Poisson-gamma with mass at zero, for pure premium), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C 'Extended Linear Models' tasks 1-9 (PDF p.5); Complete Text References: Dobson & Barnett Ch 1-9, Hogg 9.1-9.6, James et al. Ch 1-7 as limited, Larsen (PDF p.6), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-i/masi-an-138.md
---

Five scatter plots each show a response against a continuous predictor $x$ before any model is fitted. Match each description to what it most directly indicates for the model. An option may be used more than once or not at all.

## Items
1. The points are centred along a rising straight line, tightly packed at low $x$ and spreading into a wide band at high $x$, like a wedge.
2. The points form a narrow band that rises steeply at low $x$ and flattens out at high $x$.
3. Two parallel bands of points each rise with $x$, one sitting well above the other, with few points between them.
4. The points form a round, shapeless cloud, with no trend in either the centre or the spread across $x$.
5. The points follow a straight rising line closely, except one point whose $x$ is far beyond all the others; it sits well below where the line through the rest would reach.

## Matches
- A) Needs a transformation or non-linear term
- B) Variance grows with the mean
- C) High-leverage point to investigate
- D) Little or no association
- E) A categorical variable is missing

## Explanation
**Item 1: B.** The centre of the cloud follows a straight line, so the *mean* is linear in $x$; what changes is the *spread*, which widens as the mean rises. That is non-constant variance increasing with the mean, the pattern a gamma GLM (variance proportional to $\mu^2$) handles and ordinary least squares does not. **A** would need the centre itself to bend.

**Item 2: A.** The band is narrow (constant spread) but its centre bends: the response's relationship with $x$ is curved, not linear. A transformation such as $\ln x$, a polynomial, or banding $x$ would capture the shape; a single linear term would over-predict at one end and under-predict in the middle. **B** concerns the spread, which is not changing here.

**Item 3: E.** Two separate, parallel bands mean two groups of observations with the same slope but different levels — for example two vehicle types or two territories mixed in one plot. Adding the grouping variable as a categorical predictor shifts the intercept for one group. **A** treats it as a curve, but neither band bends.

**Item 4: D.** Neither the location nor the spread of the response changes with $x$, so the plot shows no association of any shape. (A correlation near zero alone could hide a curve; here the plot itself shows there is none.)

**Item 5: C.** A point far out in $x$ has high leverage: on its own it can pull the fitted line toward itself, so the slope fitted with it may differ a lot from the slope the rest of the data support. It should be checked (data error? a different kind of risk?) before it is left to drive the fit. It is the combination of an extreme $x$ and a departure from the trend that makes it influential.
