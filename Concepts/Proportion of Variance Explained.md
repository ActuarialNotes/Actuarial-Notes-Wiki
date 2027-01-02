---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:1083e330b2e828558dd288be3d768de4a728c131db08564299d576d35035dc07
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §12.2.3 eqs. 12.8-12.11, PDF pp.511-512; footnote 2, PDF p.507; §12.2.4, PDF p.515, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "NIST/SEMATECH e-Handbook §6.5.5.1 (component variances are the eigenvalues; Kaiser's rule), sha256:c243d3d32896fa65ba2890043c92d39913d239dd6ddacb3875ad30562cab0436 — https://www.itl.nist.gov/div898/handbook/pmc/section5/pmc551.htm"
    - "NIST/SEMATECH e-Handbook §6.5.5.2 (eigenvalues of R sum to p, the trace), sha256:beead93884079645581d1c0ed320dd77ba4c481a25d31896b109b441003dee71 — https://www.itl.nist.gov/div898/handbook/pmc/section5/pmc552.htm"
    - "Minitab Support, Principal Components Analysis, Methods and formulas (eigenvalues, proportion, cumulative proportion; rank r < p gives p - r zero eigenvalues), sha256:0fa84f9d964881132a0e6b0f31a22bae4b1fc33f421d1c2d32f91d57b1d622ab — https://support.minitab.com/en-us/minitab/help-and-how-to/statistical-modeling/multivariate/how-to/principal-components/methods-and-formulas/methods-and-formulas"
    - "Minitab Support, Principal Components Analysis, Interpret all statistics and graphs (eigenvalues greater than 1; 80% and 90% targets; scree plot), sha256:38324bed0e7789456ce5a0338fb5ceba2cd61453f6ded5ad1b2797d77b2673bd — https://support.minitab.com/en-us/minitab/help-and-how-to/statistical-modeling/multivariate/how-to/principal-components/interpret-the-results/all-statistics-and-graphs"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Proportion of Variance Explained.md
---

![[Media/Figures/Proportion_of_Variance_Explained.svg|340]]

The **Proportion of Variance Explained** (PVE) is the share of the total variance of the data that one principal component captures in [[Principal Components Analysis|principal components analysis]]. It measures how much is lost by keeping only a few components. With each variable centred, the PVE of the $m$th principal component is

> $$\text{PVE}_m = \frac{\sum_{i=1}^{n} z_{im}^2}{\sum_{j=1}^{p}\sum_{i=1}^{n} x_{ij}^2}$$

- $z_{im}$ is the score of observation $i$ on the $m$th principal component.
- $x_{ij}$ is the centred value of variable $X_j$ for observation $i$.

The top is $n$ times the variance of the component's scores, and the bottom is $n$ times the total variance of the variables, so the $\frac{1}{n}$ cancels. The scores of a component average zero, because every variable is centred, so their variance has no mean to subtract.

> [!example]- What proportion of the variance does the first principal component explain? {Example}
> Three observations of two variables are $(2, 9)$, $(6, 5)$ and $(7, 10)$. The first loading vector is $(0.707, -0.707)$.
>
> > [!answer]-
> > - The means are 5 and 8, so the centred observations are $(-3, 1)$, $(1, -3)$ and $(2, 2)$.
> > - Their scores are $-2.83$, $2.83$ and $0$, and the sum of the squared scores is $16$.
> > - The sum of the squared centred values is $9 + 1 + 1 + 9 + 4 + 4 = 28$.
> > - The proportion of variance explained is $16/28 = 0.571$.

## Proportion of variance explained from the eigenvalues

The variance of the $m$th principal component is the $m$th largest eigenvalue $\lambda_m$ of the covariance matrix of the variables, or of their correlation matrix when the variables are standardized. The proportion of variance explained by the $m$th principal component is then

> $$\text{PVE}_m = \frac{\lambda_m}{\lambda_1 + \lambda_2 + \cdots + \lambda_p}$$

The sum of the eigenvalues is the total variance. On standardized data each variable has variance 1, so the eigenvalues sum to $p$ and $\text{PVE}_m = \lambda_m/p$. A component with $\lambda_m > 1$ then carries more than one variable's worth of variance. With the sample variance, each standardized variable has sum of squares $n - 1$, so every variable contributes equally to the bottom of the first formula.

> [!example]- What proportion of the variance does the first principal component explain? {Example}
> PCA on 8 standardized rating variables gives eigenvalues 3.6, 1.9, 1.0, 0.6, 0.4, 0.3, 0.2 and 0.0.
>
> > [!answer]-
> > - The variables are standardized, so the eigenvalues sum to $p = 8$.
> > - The first component explains $3.6/8 = 45\%$ of the variance.

## Cumulative proportion of variance explained

The cumulative proportion of variance explained by the first $M$ principal components is

> $$\text{Cumulative PVE}_M = \text{PVE}_1 + \text{PVE}_2 + \cdots + \text{PVE}_M$$

The components are ordered by the variance they explain, so the PVE never increases from one component to the next. The cumulative PVE never decreases, and it reaches 1 at the last component, since all the components together explain all of the variance. Using all of them reduces nothing, so the aim is the fewest components that capture enough of the variance. The number is read off a [[Scree Plot|scree plot]], or chosen by adding components in order until the cumulative PVE reaches a target such as 90%.

> [!example]- How many principal components are needed to explain at least 80% of the variance? {Example}
> The eight eigenvalues are 3.6, 1.9, 1.0, 0.6, 0.4, 0.3, 0.2 and 0.0.
>
> > [!answer]-
> > - The first three components explain $3.6/8 = 45\%$, $1.9/8 = 23.75\%$ and $1.0/8 = 12.5\%$.
> > - The cumulative PVE is 45%, then 68.75%, then 81.25%.
> > - Three components reach 80%, which cuts eight variables to three at a cost of 18.75% of the variance.

> [!trap] Variance explained is not prediction
> A component with a high PVE captures variation in the variables, not in a response. It need not be related to the response at all, which is why PCA is [[Unsupervised Learning|unsupervised]].
