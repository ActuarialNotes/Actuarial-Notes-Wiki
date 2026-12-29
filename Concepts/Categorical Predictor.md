---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:1554cfce16a0dbeec6804c7c3dbe02a6a087774ab9752e79bb17352f5bced3e9
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021, CAS-hosted copy), §3.3.1 eq (3.30) and Table 3.8, printed p.86 (PDF p.96); §4.2 numeric codes imply an ordering and equal differences (PDF p.141), sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision), §2.4.2-2.4.3 base level, printed pp.12-16 (PDF pp.22-26); §5.4.2 binning, printed pp.49-51 (PDF pp.59-61), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "Dobson & Barnett, An Introduction to Generalized Linear Models, 4th ed. (CRC 2018), publisher eBook preview, §1.2, printed p.2 (PDF p.19): nominal, ordinal, continuous; factor and levels, sha256:40ed0b2549113ee0bea29e41786886ce992ffa29251ad26fb1037385bb51611a — https://api.pageplace.de/preview/DT0400.9781351726221_A37406780/preview-9781351726221_A37406780.pdf"
    - "Anderson et al., A Practitioner's Guide to Generalized Linear Models (CAS Discussion Paper Program 2004), §1.129-1.130, printed p.32-33 (intercept is the policy at every base level; base chosen as the level with maximum exposure in some software, by order in other), sha256:8f5cbbe67c02bdb125b9a0ccf98b54bc3d389787cee2bb7d3c0cc0786c0c34db — https://www.casact.org/sites/default/files/database/dpp_dpp04_04dpp1.pdf"
    - "UCLA OARC, Poisson Regression, SAS Data Analysis Examples, parameter estimates table (reference level prog 3: DF 0, estimate 0.0000), sha256:7ee87397df65abd1349a1c55f2a22a48f841f3406d17fbfbc3479db2220531b7 — https://stats.oarc.ucla.edu/sas/dae/poisson-regression/"
    - "Williams, R., 'Ordinal Independent Variables', University of Notre Dame course notes (2024), pp.1-3 (one score assumes equally spaced categories; test it against the categorical version), sha256:8d9f4d494968f179bc466a41a6ee3e927da0fb0500e1c276a47bf53c8f1d5e90 — https://academicweb.nd.edu/~rwilliam/stats3/OrdinalIndependent.pdf"
    - "CAS Exam 8 Fall 2018, Q5 — examiner's report, sample answers, PDF pp.57-58 (driver-age partial residual plot: bin 16-25, 26-75, 76-96; downsides of binning), sha256:7993ff15f4c6aae538bde337a57fbbf775aab27f3a232b8a828458ac52a330c4 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam8_18-8.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06, 2026-06-29), Domain C task 5, PDF p.5, sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Categorical Predictor.md
---

![[Media/Figures/Categorical_Predictor.svg|340]]

A **Categorical Predictor** is a [[Predictor Variable|predictor variable]] whose values are a finite set of categories, called levels, such as territory or vehicle type. A categorical predictor with $k$ levels enters a model with an intercept through $k - 1$ indicator variables, one for each level except a base level. With level 1 as the base level, the linear predictor of observation $i$ is

> $$\eta_i = \beta_0 + \beta_2 x_{i2} + \cdots + \beta_k x_{ik}$$

- $x_{ij}$ is 1 if observation $i$ is at level $j$, and 0 otherwise.
- $\beta_j$ is the difference in the linear predictor between level $j$ and the base level.

The base level has no indicator, so its effect is part of the intercept, and software reports its coefficient as 0, with 0 degrees of freedom. The intercept is the linear predictor of an observation at the base level of every categorical predictor. The base level is usually the level with the most exposure. Under a log link, $e^{\beta_j}$ is the relativity of level $j$ to the base level. Whether the predictor has any effect is tested on all $k - 1$ coefficients together, by comparing the models with and without it in a nested-model test based on the [[Deviance|deviance]].

> [!example]- What are the relativities of B and C to A, and of C to B? {Example}
> Territory has levels A, B and C. A Poisson GLM with a log link uses territory A as the base level and gives $\hat{\beta}_B = 0.20$ and $\hat{\beta}_C = -0.10$.
>
> > [!answer]-
> > - The relativity of territory B to A is $e^{0.20} = 1.221$.
> > - The relativity of territory C to A is $e^{-0.10} = 0.905$.
> > - The relativity of C to B is the exponential of the difference in their coefficients, $e^{-0.10 - 0.20} = 0.741$.

## Categorical, ordinal and continuous predictors

A predictor is entered according to its type:

| Type | Example | How it enters the model | Coefficients |
| --- | --- | --- | --- |
| Categorical (nominal) | Territory, vehicle type | An indicator for each level except the base | $k - 1$ |
| Ordinal | Credit tier, limit band | As categorical, or as one numeric score | $k - 1$, or $1$ |
| Continuous | Vehicle age, amount of insurance | One term, or banded or transformed | $1$ |

The codes of a nominal predictor, such as territory numbers, have no meaningful spacing. Entering them as one numeric predictor imposes a single slope and treats the order of the codes as meaningful, so they are entered as indicators. An ordinal predictor whose levels have unknown spacing is safest entered as indicators. It is entered as one numeric score only if its effect changes steadily from level to level. A continuous predictor is entered as one term only if its effect on the linear predictor is roughly linear. Otherwise it is banded into categories or transformed, for example by its logarithm or a polynomial.

> [!example]- What does the model assume, and how should territory be entered? {Example}
> Territories are stored as the codes 1 to 5, and an actuary enters the code as a numeric predictor.
>
> > [!answer]-
> > - A numeric predictor has one coefficient, so the model assumes the linear predictor changes by the same amount from each territory code to the next.
> > - Territory 5 is not "more" than territory 1, so that assumption has no basis.
> > - Territory should be entered as a categorical predictor with 4 indicator variables against a base territory.

## Binning a continuous predictor

Binning a continuous predictor into ranges and entering it as a categorical predictor gives each bin its own coefficient, so the model can follow an effect that is not linear. Binning has these costs:

1. It adds parameters, one for each bin after the first.
2. Each bin has less data, so its estimate is less credible and less stable.
3. It ignores the variation of the effect within a bin.
4. Nothing keeps adjacent bins consistent, so the estimates can reverse between neighbouring bins.
