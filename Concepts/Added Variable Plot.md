---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:6b9e7b7e4968d85935c6f518316e0927e95a169331daa3d71d76ae4b8cefe9e7
  sources:
    - "StataCorp, Stata Base Reference Manual, [R] regress postestimation diagnostic plots, avplot Remarks, PDF p.5 (same coefficient as the full regression; not for identifying functional form; relationship forced to be linear), sha256:3616cb8ba7f7bf99d4393611e0626f56b882786e892cb0a9ca1e26a5306d13b9 — https://www.stata.com/manuals/rregresspostestimationdiagnosticplots.pdf"
    - "Wikipedia, 'Partial regression plot' (citing Velleman & Welsch 1981), Calculation and Properties (intercept 0, slope and residuals of the full model; leverage; the x-axis is not X_i), sha256:d52993ca3c3132ba4ec0c50c2eb9978d95cde77b9e4ef19143c05952c4e65a83 — https://en.wikipedia.org/wiki/Partial_regression_plot"
    - "Wikipedia, 'Frisch-Waugh-Lovell theorem', lead and statement of the theorem, sha256:3b5f88a9c7f9714b14e86694a43c5996b94ba6c64e52b28065a3246f5a4c4128 — https://en.wikipedia.org/wiki/Frisch%E2%80%93Waugh%E2%80%93Lovell_theorem"
    - "Wikipedia, 'Partial residual plot', Definition (residual + beta-hat_i X_i versus X_i, residuals from the full model), sha256:59c5c5b7f9e4952f4f36ba1c60d54ad4253e3f80490a52da1dc151eba01d0afb — https://en.wikipedia.org/wiki/Partial_residual_plot"
    - "UCLA OARC, Regression with Stata, Chapter 2 'Regression Diagnostics', avplot section (adjusted for all other predictors; line has the coefficient's slope; influential points and leverage), sha256:f801014a11450f4c42e398fe07f7ca1b3263aa01057b94f47be37494e03d5ca3 — https://stats.oarc.ucla.edu/stata/webbooks/reg/chapter2/stata-webbooksregressionwith-statachapter-2-regression-diagnostics/"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §5.4.1-5.4.4, printed pp.48-53 (PDF pp.58-63): partial residuals with the working residual, binning, break points, sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "CAS Exam 8 Fall 2018, Q5 — examiner's report, sample answers, PDF pp.57-58 (driver-age partial residual plot: bin 16-25, 26-75, 76-96; downsides of binning), sha256:7993ff15f4c6aae538bde337a57fbbf775aab27f3a232b8a828458ac52a330c4 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam8_18-8.pdf"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy), §3.3.3, printed pp.97-99 (PDF pp.107-109): outliers and high leverage, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain C task 8, PDF p.5, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Added Variable Plot.md
---

![[Media/Figures/Added_Variable_Plot.svg|340]]

An **Added Variable Plot** (partial regression plot) is a plot of the response adjusted for all the other predictors against one predictor $x_j$ adjusted for all the other predictors. It shows the effect of $x_j$ in the full [[Linear Regression|multiple regression]]. The added variable plot for $x_j$ is built in three steps:

1. Regress the response $y$ on all the predictors except $x_j$, and keep the residuals $e_i^{(y)}$.
2. Regress $x_j$ on the same other predictors, and keep the residuals $e_i^{(x_j)}$.
3. Plot $e_i^{(y)}$ against $e_i^{(x_j)}$.

The least squares line through the plot is

> $$e_i^{(y)} = \hat{\beta}_j\, e_i^{(x_j)} + e_i$$

- $\hat{\beta}_j$ is the coefficient of $x_j$ in the full multiple regression.
- $e_i$ is the residual of observation $i$ in the full multiple regression.

The line has intercept zero, because residuals from a least squares regression with an intercept average zero. By the Frisch–Waugh result, its slope is the full model's coefficient $\hat{\beta}_j$, and its residuals are the full model's residuals.

> [!example]- What line is fitted through the added variable plot for vehicle value? {Example}
> A simple regression of claim cost on vehicle value alone gives a slope of 1.8. In the multiple regression of claim cost on vehicle value and driver age, the coefficient of vehicle value is 0.6.
>
> > [!answer]-
> > - The slope of the line is the coefficient in the full multiple regression, 0.6.
> > - The intercept of the line is zero.
> > - The simple regression's slope of 1.8 is a marginal effect, which includes what vehicle value shares with driver age, so it differs from the adjusted coefficient.

## Leverage and outliers in an added variable plot

A point far along the horizontal axis has a value of $x_j$ that is unusual given the other predictors, so it has high leverage for $\hat{\beta}_j$. A point far from the fitted line is an [[Outlier|outlier]]. A point that is both can move the slope a great deal and should be investigated.

## Partial residual plot

An added variable plot is a weak guide to the functional form of $x_j$, because its horizontal axis is not $x_j$ and its construction forces the relationship to be linear. The plot for judging the functional form, or a needed transformation, is the partial residual (component plus residual) plot. Its vertical coordinate is

> $$e_i + \hat{\beta}_j x_{ij}$$

- $e_i$ is the residual of the full model, the working residual in a [[Generalized Linear Model|GLM]].
- $\hat{\beta}_j x_{ij}$ is the fitted linear contribution of $x_j$.

This is plotted against $x_{ij}$ itself. Curvature, or a systematic departure from the fitted line, shows that the linear term in $x_j$ is not appropriate. One remedy is to group $x_j$ into bins treated as a categorical predictor, so that each bin has its own coefficient, with the bin boundaries placed where the partial residuals change their pattern.

> [!example]- What should replace the linear term in driver age? {Example}
> In a frequency GLM, the partial residual plot for driver age is flat from age 25 to age 65 but rises steeply below 25 and above 65.
>
> > [!answer]-
> > - The partial residuals curve away from the fitted line, so a single linear term is not appropriate.
> > - The pattern changes at about age 25 and age 65.
> > - Group driver age into three bins, below 25, 25 to 65, and above 65, each with its own coefficient.
