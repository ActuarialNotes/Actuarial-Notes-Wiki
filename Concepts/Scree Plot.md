---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:0f3ddea1e350892c459e989dd4c163970f9e3993a8cee1066bf03230b53d170e
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §12.2.3-12.2.4, Fig. 12.3, PDF pp.512-515; §12.2.1 USArrests, PDF pp.507-509, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "NIST/SEMATECH e-Handbook §6.5.5.1 (component variances are the eigenvalues; Kaiser's rule), sha256:c243d3d32896fa65ba2890043c92d39913d239dd6ddacb3875ad30562cab0436 — https://www.itl.nist.gov/div898/handbook/pmc/section5/pmc551.htm"
    - "NIST/SEMATECH e-Handbook §6.5.5.2 (eigenvalues of R sum to p, the trace), sha256:beead93884079645581d1c0ed320dd77ba4c481a25d31896b109b441003dee71 — https://www.itl.nist.gov/div898/handbook/pmc/section5/pmc552.htm"
    - "Minitab Support, Principal Components Analysis, Methods and formulas (eigenvalues, proportion, cumulative proportion; rank r < p gives p - r zero eigenvalues), sha256:0fa84f9d964881132a0e6b0f31a22bae4b1fc33f421d1c2d32f91d57b1d622ab — https://support.minitab.com/en-us/minitab/help-and-how-to/statistical-modeling/multivariate/how-to/principal-components/methods-and-formulas/methods-and-formulas"
    - "Minitab Support, Principal Components Analysis, Interpret all statistics and graphs (eigenvalues greater than 1; 80% and 90% targets; scree plot), sha256:38324bed0e7789456ce5a0338fb5ceba2cd61453f6ded5ad1b2797d77b2673bd — https://support.minitab.com/en-us/minitab/help-and-how-to/statistical-modeling/multivariate/how-to/principal-components/interpret-the-results/all-statistics-and-graphs"
    - "Shalizi, 36-401 Lecture 17 'Multicollinearity' (CMU, Fall 2015) (zero eigenvalue, singular matrix and exact linear combination are equivalent), sha256:d8115efaaad92aacf470b4ba842b184c2906aba30816c4f6ae2a13b8c1327380 — https://www.stat.cmu.edu/~cshalizi/mreg/15/lectures/lecture-17.pdf"
    - "Wikipedia, 'Block matrix' (the eigenvalues of a block diagonal matrix are those of its blocks combined), sha256:c9c0d1a39c190cae05767fe83fb95de232ef48de9dacb5041d5ea1f9b0de801e — https://en.wikipedia.org/wiki/Block_matrix"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Scree Plot.md
---

![[Media/Figures/Scree_Plot.svg|340]]

A **Scree Plot** is a plot of the [[Proportion of Variance Explained|proportion of variance explained]] by each principal component, or of its eigenvalue, against the component number, in decreasing order. It is used to decide how many components of a [[Principal Components Analysis|principal components analysis]] to keep. The usual rules are:

1. Keep the components before the elbow, the point after which the curve flattens.
2. On standardized data, keep the components whose eigenvalue is greater than 1, since each must carry more than one variable's variance.
3. Keep enough components to reach a target cumulative proportion of variance explained.

The components after the elbow each add little variance, and they tend to reflect noise, while the first components capture the main structure. The choice is a judgment, because there is no response to validate it against, which is the general condition of [[Unsupervised Learning|unsupervised learning]]. A plot of the cumulative proportion of variance explained beside the scree plot shows the tradeoff.

> [!example]- PCA on six standardized variables gives eigenvalues 2.9, 1.6, 0.7, 0.4, 0.3 and 0.1. Where is the elbow, and does the eigenvalue rule agree? {Example}
> - The drops between successive eigenvalues are 1.3, 0.9, 0.3, 0.1 and 0.2.
> - The large drops stop after the second component, so the elbow is at $m = 2$ and components 3 to 6 form a flat tail.
> - Two eigenvalues, 2.9 and 1.6, are greater than 1, so the eigenvalue rule also keeps two.
> - The two components explain $(2.9 + 1.6)/6 = 75\%$ of the variance.

## Zero eigenvalues

If the covariance or correlation matrix has rank $r < p$, the matrix is singular and $p - r$ of its eigenvalues are exactly zero. This happens when one variable is an exact linear combination of others, as when two variables have correlation $\pm 1$. The scree plot then falls to zero, and the cumulative proportion of variance explained reaches 100% before the last component and stays there.

> [!example]- What does the scree plot show at the third component? {Example}
> Three standardized variables are analysed, and the third is an exact linear combination of the first two.
>
> > [!answer]-
> > - The matrix has rank 2, so $3 - 2 = 1$ eigenvalue is zero.
> > - The scree plot falls to zero at the third component.
> > - The first two components already explain 100% of the variance.

## Correlated and uncorrelated variables

A group of highly correlated variables loads together on one dominant component. A variable nearly uncorrelated with the rest is left largely to a component of its own.

> [!example]- What does the scree plot look like? {Example}
> Four standardized variables are analysed. Three are highly correlated with each other, and the fourth is nearly uncorrelated with them.
>
> > [!answer]-
> > - The three correlated variables share one large first component.
> > - The fourth variable is left to a second component of its own, with an eigenvalue near 1.
> > - The last two eigenvalues are small, so the elbow comes after the second component.
