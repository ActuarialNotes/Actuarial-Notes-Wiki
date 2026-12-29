---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:1afa976c1da81276512ded10bfbe23949c2d4250d981e0605eeba81160709714
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy; MAS-I reading), §3.1.1 residual and RSS, printed pp.61-62 (PDF pp.71-72); §3.2.2 eq. 3.25, printed p.80 (PDF p.90); §3.3.3 studentized residuals beyond 3 and leverage, printed pp.97-99 (PDF pp.107-109), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Shalizi, CMU 36-401 Modern Regression (Fall 2015), Lecture 20 'Outliers and Influential Points', §3 eqs. 23-29 and §4 eqs. 30-38, PDF pp.10-13 (Var(e_i) = sigma^2 (1 - H_ii), standardized and studentized residuals, Cook's distance), sha256:9c64986b7180e09c42899a5c904b88db69c16c1b7a7f099b7cc14834f30ad850 — https://www.stat.cmu.edu/~cshalizi/mreg/15/lectures/20/lecture-20.pdf"
    - "Utts, UC Irvine Statistics 110, Lecture 13 (compact), PDF p.3 (Cook's distance D_i = (1/(k+1)) stdres_i^2 h_i/(1 - h_i); above 0.5 moderate, above 1 extreme), sha256:19b926b86eb8d0315cbe312af560cf55ee20f75be2986e7fb29c3b44039e30cc — https://www.ics.uci.edu/~jutts/110/Lecture13Compact.pdf"
    - "Shedden, 'Fitting and inference for linear models using least squares' (U. Michigan regression notes), slides 12 and 60 (residuals sum to zero with an intercept), sha256:a5bd6e211288d845a8edd8e3c541920708ca811800460599c1484e7f9a6b2f7a — https://dept.stat.lsa.umich.edu/~kshedden/Courses/Regression_Notes/least-squares.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5), §6.3 and §6.3.1, printed pp.67-69 (PDF pp.77-79), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "statsmodels 0.15 documentation, GLMResults.resid_pearson: (endog - mu)/sqrt(VAR(mu)), VAR the distribution-specific variance function, sha256:a88ec9a98794d3c906c89c6c4b33107e34c78c23e4dc287d3caba054520a9882 — https://www.statsmodels.org/stable/generated/statsmodels.genmod.generalized_linear_model.GLMResults.resid_pearson.html"
    - "Rodriguez, GLM lecture notes (Princeton), ch.3 'Logit Models for Binary Data', §3.8.1 Pearson residuals, PDF p.47, sha256:2243f2c49c0e15545740a0b4fb8d98ad8a5b3e37653c13feee545195801efedc — https://grodri.github.io/glms/notes/c3.pdf"
    - "Rodriguez, GLM lecture notes, ch.4 'Poisson Models for Count Data', §4.2.2 PDF pp.7-8 (Poisson deviance; Pearson chi-squared), sha256:1caaa05c152c35d73ab90400c526e871016283aade13ee812c40032f6dfa8fbe — https://grodri.github.io/glms/notes/c4.pdf"
    - "Rodriguez, 'Models for Count Data With Overdispersion' (GLM notes addendum), PDF p.2 (phi-hat = Pearson chi-squared/(n - p); var(y) = phi mu), sha256:956c3ad4849787d3a60c6d0f42b8c7e60d23e80be1da988417f9e9a42c73121e — https://grodri.github.io/glms/notes/c4a.pdf"
    - "Rodriguez, 'Models for Longitudinal and Clustered Data' (GLM notes), PDF p.4 (intra-class correlation sigma_a^2/(sigma_a^2 + sigma_e^2)), sha256:59a9530438fb4812feeabbb9abdc8eb89551e1f8d457cd8e18faf77601e40ce3 — https://grodri.github.io/glms/notes/c8.pdf"
    - "Loy & Hofmann, 'HLMdiag', J. Stat. Softw. 56(5) (2014), §1.1 p.3 (V_i = I + Z_i D Z_i^T, times sigma^2) and §2 p.4 (conditional and marginal residuals), sha256:9617af122fc354147433f01e5db23d77526c052d3e46bb025e5be1641fe1b39d — https://www.jstatsoft.org/index.php/jss/article/view/v056i05/v56i05.pdf"
    - "Tebbs, STAT 520 Forecasting and Time Series course notes (U. South Carolina, Fall 2013), §8 residual analysis, PDF p.215 (residual = Y_t less its fitted value from past observations; white noise if the model is right), PDF pp.222-225 (residual ACF, +/-2 standard errors, Ljung-Box), sha256:435f62a5c8413d9d805a48083c87447f3a6233e47114683fe0034811d94561f7 — https://people.stat.sc.edu/Tebbs/stat520/f13notes.pdf"
    - "NIST/SEMATECH e-Handbook §6.4.4.8 Box-Jenkins Model Diagnostics (residuals should be white noise), sha256:65926af4e9df0a9b96bff2120d488794f5d566f257e7b66d42f958aa3ff42ba1 — https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc448.htm"
    - "NIST/SEMATECH e-Handbook §1.3.3.1 Autocorrelation Plot (95% bands +/- z/sqrt(N)), sha256:bb06cef808f4b2a3eaed173f10bf4fe61d6d4a8799c7149875b97cd045d60739 — https://www.itl.nist.gov/div898/handbook/eda/section3/autocopl.htm"
    - "CAS Exam MAS-I Content Outline 2026 (the copy served on 2026-12-29), Domain C tasks 7-8, PDF p.5, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "CAS Exam MAS-II Content Outline 2026 (the copy served on 2026-12-29), Domains B and D, PDF pp.2-3, sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf"
  open_findings: 2
  open_critical: 0
  log: .verify/Concepts/Residual.md
---

A **Residual** is the difference between an observed response and the [[Fitted Values|fitted value]] a model gives it. The residual of observation $i$ is

> $$e_i = y_i - \hat{y}_i$$

- $y_i$ is the observed response, and $\hat{y}_i$ is its fitted value.

A residual is the observable estimate of the model's error $\varepsilon_i$. In a [[Ordinary Least Squares|least squares]] fit with an intercept the residuals sum to zero, and the sum of their squares is the [[Residual Sum of Squares|residual sum of squares]]. Every [[Model Diagnostics|model diagnostic]], such as the [[Residual Plot|residual plot]] and the [[QQ Plot|QQ plot]], looks for structure left in the residuals.

> [!example]- A fitted line is $\hat{y} = 2.3 + 0.5x$. An observation has $x = 4$ and $y = 3.9$. What is its residual? {Example}
> - The fitted value is $2.3 + 0.5(4) = 4.3$.
> - The residual is $3.9 - 4.3 = -0.4$. It is negative because the observation lies below the fitted line.

## Standardized residuals and Cook's distance

In linear regression the variance of the residual $e_i$ is $\sigma^2(1 - h_{ii})$, where $h_{ii}$ is the [[Hat Matrix#Leverage|leverage]] of observation $i$. The standardized residual divides each residual by its estimated standard deviation:

> $$r_i = \frac{e_i}{\hat\sigma \sqrt{1 - h_{ii}}}$$

- $\hat\sigma^2 = \text{RSS}/(n - p - 1)$ is the estimate of the error variance.

The studentized residual uses an estimate of $\sigma$ computed without observation $i$. A standardized or studentized residual greater than 3 in absolute value flags a possible [[Outlier|outlier]]. Cook's distance measures the influence of observation $i$ by combining its standardized residual with its leverage:

> $$D_i = \frac{r_i^2}{p + 1} \cdot \frac{h_{ii}}{1 - h_{ii}}$$

- $p + 1$ is the number of coefficients including the intercept, which is 2 in simple linear regression.

An observation with $D_i$ greater than 1 is usually treated as influential.

> [!example]- What are their standardized residuals and Cook's distances? {Example}
> A simple linear regression has $\hat\sigma = 0.6$. Observations A and B both have residual $0.5$, with leverages $0.20$ and $0.92$.
>
> > [!answer]-
> > - For A, $r_A = 0.5/(0.6\sqrt{0.80}) = 0.93$, and $D_A = \frac{0.93^2}{2} \cdot \frac{0.20}{0.80} = 0.11$.
> > - For B, $r_B = 0.5/(0.6\sqrt{0.08}) = 2.95$, and $D_B = \frac{2.95^2}{2} \cdot \frac{0.92}{0.08} = 49.9$.
> > - The raw residuals are equal, but B's leverage pulls the fit toward it, so its residual is large relative to its standard deviation and B is highly influential.

## Pearson and deviance residuals

In a [[Generalized Linear Model|generalized linear model]] the variance of the response depends on its mean, so raw residuals are not comparable across observations. The Pearson residual divides the raw residual by the standard deviation the model assumes:

> $$r_i^{P} = \frac{y_i - \hat\mu_i}{\sqrt{V(\hat\mu_i)}}$$

- $\hat\mu_i$ is the fitted mean, and $V$ is the [[Variance Function|variance function]].

The sum of the squared Pearson residuals is the Pearson $\chi^2$ statistic, and dividing it by the residual degrees of freedom estimates the [[Dispersion Parameter|dispersion parameter]] $\phi$. Because Pearson residuals are standardized, one that is large in absolute value flags an unusual observation. The [[Deviance Residual|deviance residual]] is

> $$r_i^{D} = \text{sign}(y_i - \hat\mu_i)\sqrt{d_i}$$

- $d_i$ is observation $i$'s contribution to the [[Deviance|deviance]], so the squared deviance residuals sum to $D$.

For a Poisson model, observation $i$'s contribution to the deviance is

> $$d_i = 2\left[y_i \ln\frac{y_i}{\hat\mu_i} - (y_i - \hat\mu_i)\right]$$

- The term $y_i \ln(y_i/\hat\mu_i)$ is taken as 0 when $y_i = 0$.

If the model's distribution is right, the deviance residuals of a continuous response are close to normal, so a QQ plot of them that follows the reference line shows no departure from the assumed distribution.

> [!example]- A Poisson model gives two policies the fitted mean 1.2. One had 3 claims and the other none. What are their Pearson and deviance residuals? {Example}
> - For $y = 3$, $r^P = (3 - 1.2)/\sqrt{1.2} = 1.643$.
> - For $y = 3$, $d = 2[3 \ln(3/1.2) - 1.8] = 1.898$, so $r^D = \sqrt{1.898} = 1.378$.
> - For $y = 0$, $r^P = -1.2/\sqrt{1.2} = -1.095$.
> - For $y = 0$, $d = 2(1.2) = 2.4$, so $r^D = -\sqrt{2.4} = -1.549$.

## Residuals of a linear mixed model

In a [[Linear Mixed Model|linear mixed model]] $\mathbf{y} = \mathbf{X}\boldsymbol\beta + \mathbf{Z}\mathbf{b} + \boldsymbol\varepsilon$, the conditional errors $\boldsymbol\varepsilon$ have covariance matrix $\mathbf{R}$, and the marginal errors $\mathbf{Z}\mathbf{b} + \boldsymbol\varepsilon$ have covariance matrix

> $$\mathbf{V} = \mathbf{Z}\mathbf{D}\mathbf{Z}^T + \mathbf{R}$$

- $\mathbf{Z}$ is the design matrix of the [[Random Effects|random effects]] $\mathbf{b}$, and $\mathbf{D}$ is their covariance matrix.

The marginal residuals $\mathbf{y} - \mathbf{X}\hat{\boldsymbol\beta}$ and the conditional residuals $\mathbf{y} - \mathbf{X}\hat{\boldsymbol\beta} - \mathbf{Z}\hat{\mathbf{b}}$ are checked against this [[Covariance Structure|covariance structure]]. With one random intercept per subject, $\mathbf{Z}_i$ is a column of ones and $\mathbf{D}$ is the between-subject variance $\sigma_b^2$.

> [!example]- What covariance matrix does it imply for one subject's three marginal errors, and what is their correlation? {Example}
> A random-intercept model has $\sigma_b^2 = 40$ and independent conditional errors with $\sigma^2 = 160$.
>
> > [!answer]-
> > - $\mathbf{Z}_i \mathbf{D} \mathbf{Z}_i^T$ is $40$ in every entry, and $\mathbf{R}_i = 160\,\mathbf{I}$.
> >
> > $$\mathbf{V}_i = \begin{bmatrix} 200 & 40 & 40 \\ 40 & 200 & 40 \\ 40 & 40 & 200 \end{bmatrix}$$
> >
> > - The [[Intraclass Correlation|intraclass correlation]] between any two errors of the subject is $40/200 = 0.20$.

## Residuals of a time series model

The residuals of a time series model such as an [[ARIMA]] model are its one-step-ahead forecast errors:

> $$e_t = y_t - \hat{y}_{t \mid t-1}$$

- $\hat{y}_{t \mid t-1}$ is the forecast of $y_t$ made from the observations up to time $t - 1$.

If the model has captured the dependence in the series, its residuals are [[White Noise|white noise]], and no autocorrelation of the residuals in the [[Correlogram|correlogram]] lies outside $\pm 1.96/\sqrt{n}$.

> [!example]- The residuals of a model fitted to 100 observations have lag-3 autocorrelation 0.25 and no other large autocorrelation. Are they white noise? {Example}
> - The bounds are $\pm 1.96/\sqrt{100} = \pm 0.196$.
> - The lag-3 autocorrelation of 0.25 lies outside the bounds, so the residuals are not white noise.
> - The model has missed dependence at lag 3.
