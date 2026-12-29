---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:34cfb645949e4a57196fb6d7d7308d6f5bb73efebafb51e2db7c048eafa043fd
  sources:
    - "CAS Exam MAS-I Content Outline 2026, Domain C task 4 (p.5); 'Parameter and Diagnostic Tables' (p.7), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed. (Springer 2021), §3.6.4 interaction syntax (PDF p.126); §4.7.2 glm() output with z value and dispersion taken as 1 (PDF p.183); §7.8.1 anova() (PDF p.322), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "R documentation (R-devel), summary.glm, t or z label, dispersion 1 for binomial and Poisson, sha256:337a493832284d0a8dd771f063cc2116b80e2080408c91b6dab9d10d03a1ad40 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/summary.glm.html"
    - "R documentation (R-devel), formula, ':' and '*' operators, removing the intercept, sha256:29b47898e0d10be0c2cc26e47b4bce6bca7b40425f8e660c614e96841309989b — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/formula.html"
    - "R documentation (R-devel), glm, family, offset, na.action default na.omit, sha256:742a4091f48ab53da9d2c2c9019bd238f25a9e4651e4e1991f81ef40dbb7ff0a — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/glm.html"
    - "R documentation (R-devel), lm, na.action default na.omit, sha256:578096da56b0a54060dfe86e64b8e6f1336b3c84d59b92ecd62e97711a873351 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/lm.html"
    - "R documentation (R-devel), family, default links, sha256:3b17399cb447b8a821f9c9bec00204b62ad54f64eb1af6d1e9101094320acfc4 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/family.html"
    - "R documentation (R-devel), offset, known coefficient 1, sha256:7f0a12a1942a3008c939ca3c4a6c317644f8fa5bb564d4227e4b9cb9be8818e3 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/offset.html"
    - "R documentation (R-devel), relevel, first level is the reference, sha256:25cf41035a33968346e9c503f356717b80a3b03c35952170d8eb8be81f11ccf6 — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/relevel.html"
    - "R documentation (R-devel), factor, levels sorted by default, sha256:570762d2427b21f967d2f6c5194db21d9fe8df43356112246780b96922eff163 — https://stat.ethz.ch/R-manual/R-devel/library/base/html/factor.html"
    - "R documentation (R-devel), naprint, reports the number of rows omitted, sha256:2f0e035a3a552f94ebd91efe05a9c5ba4c4b94645cc822d186f1c27750ad3bda — https://stat.ethz.ch/R-manual/R-devel/library/stats/html/naprint.html"
    - "R documentation (R-devel), log, natural logarithm by default, sha256:a861c46d74b91dbccc3167f41dfc3ca7c71d37dac194dad0f482b76adcf7c781 — https://stat.ethz.ch/R-manual/R-devel/library/base/html/Log.html"
    - "R documentation (R-devel), str, displays the structure of an object, sha256:734e21bde6b8c6634dbd3b6c6da701159d3d158acc18ead37171bcbadbdb6144 — https://stat.ethz.ch/R-manual/R-devel/library/utils/html/str.html"
    - "McKinney, Python for Data Analysis, 3rd ed. (open edition), ch. 6 read_csv, sha256:53aa006e044960aa45436692074bdf75669513bb7a88a5f256c33c4d35cd2020 — https://wesmckinney.com/book/accessing-data.html"
    - "McKinney, Python for Data Analysis, 3rd ed. (open edition), ch. 5 describe(), sha256:7dec934e5a9d7dec3119f081a19fd082f1affd5ceb765587e46b1d2b1aa61796 — https://wesmckinney.com/book/pandas-basics.html"
    - "McKinney, Python for Data Analysis, 3rd ed. (open edition), ch. 7 astype('category'), sha256:a8f626e13900f9e48396551e4be46132d17e584842624b66f835e8e66587ad19 — https://wesmckinney.com/book/data-cleaning.html"
    - "McKinney, Python for Data Analysis, 3rd ed. (open edition), ch. 12 model formulas and the intercept, sha256:9424c75e19ccb99f12be8b6fa89c895367b515e1f1370770821abc36e82b3d40 — https://wesmckinney.com/book/modeling.html"
    - "pandas API reference, DataFrame.dtypes, dtypes, sha256:b8a61a4c941a00833658871f9e69465e6aa93f8d19bcce0b1ff6e920fb3407a2 — https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.dtypes.html"
    - "statsmodels, Fitting models using R-style formulas, smf.ols, summary(), R-style formulas, sha256:379edd9acc4c452e3e0e4e6aa6b7c867cbf2c071bb1d9314dd410ecaeb72284e — https://www.statsmodels.org/stable/example_formulas.html"
    - "statsmodels API reference, formula.api glm, sha256:5d8e21862cf90423f47eba1aaf73a01498d97c7a462954b019e4ae264aefe693 — https://www.statsmodels.org/stable/api.html"
    - "statsmodels, Generalized Linear Models, family argument, sha256:8ee66904b587ffca3112b1179fd01c9e8cb159a82a87c92286c4fcc1734c5905 — https://www.statsmodels.org/stable/glm.html"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, 2nd ed. (CAS Monograph 5), §2.4.1-2.4.3 and §2.6 base level and offset (PDF pp.20, 26-27), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Statistical Software.md
---

**Statistical Software** is a programming language for data analysis, such as R, Python or SAS, together with its packages, used to import data, fit models and print their [[Model Output|output]]. MAS-I questions show output tables of the kind R prints and ask for them to be read, not for code to be written. The common tasks in R and in Python are:

| Task | R | Python (pandas, statsmodels) |
| --- | --- | --- |
| Import a file | `read.csv()` | `pd.read_csv()` |
| Report each column's type and summary | `str()`, `summary()` | `.dtypes`, `.describe()` |
| Declare a variable categorical | `factor()` | `.astype("category")` |
| Fit a linear regression | `lm()` | `smf.ols()` |
| Fit a generalized linear model | `glm()` with a `family` | `smf.glm()` with a `family` |
| Print the fitted model's output | `summary()`, `anova()` | `.summary()` |

## Model formulas

R and statsmodels describe a model by a formula with the [[Response Variable|response]] to the left of `~` and the [[Predictor Variable|predictors]] to the right. The formula `y ~ x1 + x2`, fitted with a link $g$, specifies the linear predictor

> $$g(\mu_i) = \beta_0 + \beta_1 x_{i1} + \beta_2 x_{i2}$$

- $\mu_i$ is the mean of the response for observation $i$.
- The intercept $\beta_0$ is included unless the formula removes it.

In a formula, `x1:x2` is the [[Interaction|interaction]] of two predictors, and `x1*x2` means both main effects and their interaction. The distribution and the link come from the `family` argument, such as `family = poisson(link = "log")`, not from the formula. In R, `log()` is the natural logarithm, so a term `log(x)` enters $\ln x$.

> [!example]- Which terms does the linear predictor contain? {Example}
> In R, `glm(claims ~ territory * age + offset(log(exposure)), family = poisson)` is fitted with `territory` declared a factor with levels A, B and C.
>
> > [!answer]-
> > - The default link of the Poisson family is the log link.
> > - `territory` enters as two indicator variables, for levels B and C, because A is the base level.
> > - `age` enters as one numeric term.
> > - `territory * age` adds the two interaction terms of B and C with `age`.
> > - The offset adds $\ln(\text{exposure})$ with its coefficient fixed at 1.

## Defaults in R's model output

R's output depends on several defaults:

1. The base level of a categorical predictor is its first level, which is alphabetical unless it is reset with `relevel()`. The base level has no row in the coefficient table, because it is absorbed into the intercept.
2. The intercept is the linear predictor for the base level of every categorical predictor, with every numeric predictor equal to zero.
3. A categorical variable stored as numbers is fitted as one numeric slope until it is declared a `factor`. Once declared, it is treated as nominal, with a separate coefficient for each non-base level.
4. Observations with a missing value in any model variable are dropped, and the summary reports how many were deleted. The number of records fitted is then less than the number in the data file.
5. The coefficient table labels the test statistic `z value` when the dispersion is fixed (Poisson, binomial) and `t value` when it is estimated (normal, Gamma).

> [!example]- What are the base frequency and the territory relativities? {Example}
> A Poisson GLM with a log link and an exposure offset is fitted in R with territory as its only predictor. The coefficient table shows `(Intercept)` $-2.3026$, `territoryB` $0.2231$ (standard error $0.0600$) and `territoryC` $-0.1054$.
>
> > [!answer]-
> > - Territory A has no row, so it is the base level.
> > - The base frequency is $e^{-2.3026} = 0.100$ claims per unit of exposure.
> > - The relativity of territory B is $e^{0.2231} = 1.250$, and that of territory C is $e^{-0.1054} = 0.900$.
> > - A 95% confidence interval for B's relativity is $e^{0.2231 \pm 1.96 \times 0.0600}$, from 1.111 to 1.406.
