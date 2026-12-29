---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:95e0215c7376db726604edfa41c3511c1d8fee52c6a16844b3f7f08e48887a8f
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 1st ed., 7th printing (authors' free copy; the syllabus lists the 2nd ed.), 'Notation and Simple Matrix Algebra', printed pp.10-12 (PDF pp.25-27): x_ij for observation i and variable j, the transpose, (AB)_ij = sum of a_ik b_kj, columns of A must equal rows of B, r x s result; PDF pp.391, 397-398: principal components from an eigen decomposition, proportion of variance explained, sha256:dd6997f961a132293e79cdf1b4969be666dcd4a1660fc5716691b46e29e118f9 — https://www.statlearning.com/s/ISLR-Seventh-Printing.pdf"
    - "Margalit & Rabinoff, Interactive Linear Algebra (Georgia Tech), §3.4 row-column rule and sizes of the matrices in a product, sha256:bd5f7d0d0829680c270371bf99fcce78982f379408c8192b833d055f578f2cfd — https://textbooks.math.gatech.edu/ila/matrix-multiplication.html"
    - "Margalit & Rabinoff, Interactive Linear Algebra (Georgia Tech), §3.5 definition of the inverse (AB = I alone is enough for square matrices), 2x2 determinant ad - bc and 2x2 inverse, sha256:3f21c6a9af68bf9b0e8d4ad7751a264e7777340451dc48284db01f019c0f0a4b — https://textbooks.math.gatech.edu/ila/matrix-inverses.html"
    - "Margalit & Rabinoff, Interactive Linear Algebra (Georgia Tech), §4.1 a square matrix is invertible if and only if its determinant is not zero, sha256:00e719a0b116a6335b4f77553e51006ef6e8b22fd9fdbd8e60da57d1d7a7cb92 — https://textbooks.math.gatech.edu/ila/determinants-definitions-properties.html"
    - "Margalit & Rabinoff, Interactive Linear Algebra (Georgia Tech), §5.1 eigenvector v nonzero with Av = lambda v, sha256:b7899f71f7f7e69a33669e66740ddfe94cfe3c7bc45374366ebccd0c746d4c14 — https://textbooks.math.gatech.edu/ila/eigenvectors.html"
    - "Margalit & Rabinoff, Interactive Linear Algebra (Georgia Tech), §5.2 eigenvalues are the roots of det(A - lambda I), sha256:41e36c3fc7ce21f84faeeb3d7c091b402d0151bd510f1856e694ac6b7efed446 — https://textbooks.math.gatech.edu/ila/characteristic-polynomial.html"
    - "Rodríguez, G., Lecture Notes on Generalized Linear Models (Princeton WWS 509), Ch.2 §2.2, PDF pp.6-8: E(Y) = X beta, cross-products matrix X'X in the normal equations, X'X = n for a column of ones, sha256:b9fae913696a54bb97a9a0f60cdddd8a5c72c9e9cf0451e503a0043d888edf1f — https://grodri.github.io/glms/notes/c2.pdf"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §6.5.5.1 'Properties of Principal Components', component directions are the eigenvectors of the correlation matrix of the standardized data; the components' variances are the eigenvalues, sha256:7a7b87a60e97e291f2391d725bfdee67441698126e7cc3524cf423dbe43dcfed — https://www.itl.nist.gov/div898/handbook/pmc/section5/pmc551.htm"
    - "NIST/SEMATECH e-Handbook of Statistical Methods, §6.5.5.2 'Numerical Example', eigenvalues sum to the trace; proportion explained 1.769/3 = 0.590, sha256:43154c7b0b03b9e85fe481556fe7fea246c5ac45985cdd47dc9a66e6cbc8d797 — https://www.itl.nist.gov/div898/handbook/pmc/section5/pmc552.htm"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Linear Algebra.md
---

![[Media/Figures/Linear_Algebra.svg|340]]

**Linear Algebra** is the branch of mathematics that studies vectors, matrices and the linear operations on them. In regression it writes the model for all $n$ observations as one equation, $\mathbf{y} = \mathbf{X}\boldsymbol\beta + \boldsymbol\varepsilon$, where $\mathbf{X}$ is the [[Design Matrix|design matrix]].

The product of an $m \times q$ matrix $\mathbf{A}$ and a $q \times r$ matrix $\mathbf{B}$ is the $m \times r$ matrix $\mathbf{A}\mathbf{B}$ whose entry in row $i$ and column $j$ is

> $$(\mathbf{A}\mathbf{B})_{ij} = \sum_{k=1}^{q} a_{ik}\, b_{kj}$$

- $a_{ik}$ is the entry of $\mathbf{A}$ in row $i$ and column $k$, and $b_{kj}$ is the entry of $\mathbf{B}$ in row $k$ and column $j$.
- The number of columns of $\mathbf{A}$ must equal the number of rows of $\mathbf{B}$.

> [!example]- A design matrix has rows $(1, 2)$, $(1, 5)$ and $(1, 8)$, and the estimated coefficients are $\hat\beta_0 = 1.0$ and $\hat\beta_1 = 0.5$. What are the fitted values $\mathbf{X}\hat{\boldsymbol\beta}$? {Example}
> - $\mathbf{X}$ is $3 \times 2$ and $\hat{\boldsymbol\beta}$ is $2 \times 1$, so the product is a $3 \times 1$ vector.
> - Each entry is a row of $\mathbf{X}$ multiplied entry by entry with $\hat{\boldsymbol\beta}$ and summed: $1(1.0) + 2(0.5) = 2.0$, $1(1.0) + 5(0.5) = 3.5$ and $1(1.0) + 8(0.5) = 5.0$.
> - The fitted values are $2.0$, $3.5$ and $5.0$.

## The matrix $\mathbf{X}^T\mathbf{X}$

The transpose $\mathbf{X}^T$ has the rows of $\mathbf{X}$ as its columns. The entry of $\mathbf{X}^T\mathbf{X}$ in row $j$ and column $k$ is

> $$(\mathbf{X}^T\mathbf{X})_{jk} = \sum_{i=1}^{n} x_{ij}\, x_{ik}$$

- $x_{ij}$ is the entry of $\mathbf{X}$ for observation $i$ in column $j$.

A diagonal entry $(\mathbf{X}^T\mathbf{X})_{jj}$ is the sum of squares of column $j$. For the intercept column, whose entries are all 1, it is the number of observations $n$, and the off-diagonal entries in that row are the column sums of the other columns.

> [!example]- The design matrix has rows $(1, 1)$, $(1, 2)$ and $(1, 3)$. What is $\mathbf{X}^T\mathbf{X}$? {Example}
> - The intercept column's sum of squares is $1 + 1 + 1 = 3$, the number of observations.
> - The second column's sum of squares is $1 + 4 + 9 = 14$.
> - The off-diagonal entry is the sum of products of the two columns, $1 + 2 + 3 = 6$.
> - So $\mathbf{X}^T\mathbf{X}$ has rows $(3, 6)$ and $(6, 14)$.

## The inverse of a matrix

The inverse of a square matrix $\mathbf{A}$ is the matrix $\mathbf{A}^{-1}$ with $\mathbf{A}\mathbf{A}^{-1} = \mathbf{I}$, the identity matrix. It exists only when the determinant of $\mathbf{A}$ is not zero. The inverse of a $2 \times 2$ matrix is

> $$\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$$

- $ad - bc$ is the determinant, and $ad - bc \ne 0$.

> [!example]- What is the inverse of the matrix with rows $(3, 6)$ and $(6, 14)$? {Example}
> - The determinant is $3(14) - 6(6) = 6$.
> - Swapping the diagonal entries and changing the sign of the off-diagonal entries gives rows $(14, -6)$ and $(-6, 3)$.
> - The inverse is $\frac{1}{6}$ times that matrix, with rows $(2.3333, -1)$ and $(-1, 0.5)$.

## Eigenvalues and eigenvectors

A nonzero vector $\mathbf{v}$ is an eigenvector of a square matrix $\mathbf{A}$, with eigenvalue $\lambda$, when

> $$\mathbf{A}\mathbf{v} = \lambda \mathbf{v}$$

The eigenvalues are the solutions of $\det(\mathbf{A} - \lambda \mathbf{I}) = 0$. The eigenvectors of a covariance matrix are the directions of the [[Principal Components Analysis|principal components]], and each eigenvalue is the variance along its component.

> [!example]- What are its eigenvalues, and what share of the total variance does the first principal component explain? {Example}
> Two standardized variables have the covariance matrix with rows $(1, 0.6)$ and $(0.6, 1)$.
>
> > [!answer]-
> > - The eigenvalues solve $(1 - \lambda)^2 - 0.6^2 = 0$, so $1 - \lambda = \pm 0.6$.
> > - The eigenvalues are $1.6$ and $0.4$.
> > - The first principal component explains $1.6/(1.6 + 0.4) = 80\%$ of the total variance.
