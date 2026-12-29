---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-29
  last_checked_by: agent:validate-v1
  content_hash: sha256:b0e46e164d85dc21179b02ff38f1e37a6278551af8f08218ef9cc7f06599d6b5
  sources:
    - "NIST/SEMATECH e-Handbook §1.3.3.24 'Quantile-Quantile Plot' (definition; a probability plot replaces one sample's quantiles with a theoretical distribution's), sha256:9ad03fa7396edf29985c6d6e7bfdadf1e46b4f2ea604e119c0db2eb816871aec — https://www.itl.nist.gov/div898/handbook/eda/section3/qqplot.htm"
    - "NIST/SEMATECH e-Handbook §1.3.3.21 'Normal Probability Plot' (ordered values on the vertical axis, inverse normal cdf on the horizontal; fitted reference line; used on model residuals), sha256:edb2aa181422de9a84fe2716f6ddab9eac8afbf67d42cb85554602a49669e692 — https://www.itl.nist.gov/div898/handbook/eda/section3/normprpl.htm"
    - "NIST/SEMATECH e-Handbook §1.3.3.21.2 'Data Have Short Tails' (first points above the line, last below), sha256:5dbf531c3f2592ac30ef4cebcc763021e0c9465c10c3e8042f2e2e9ea6442699 — https://www.itl.nist.gov/div898/handbook/eda/section3/normprp2.htm"
    - "NIST/SEMATECH e-Handbook §1.3.3.21.3 'Data Have Long Tails' (first points below the line, last above), sha256:e6adf929b40e2c7becafc628144680ec7a8e597d24348a1aea7e568b6518bfa1 — https://www.itl.nist.gov/div898/handbook/eda/section3/normprp3.htm"
    - "NIST/SEMATECH e-Handbook §1.3.3.21.4 'Data are Skewed Right' (signature of right and left skew; use a right-skewed distribution), sha256:547f87c9ab7b2f1a003ac70c26e61d65dbb4668502b2407eddafa7aaefd2ca21 — https://www.itl.nist.gov/div898/handbook/eda/section3/normprp4.htm"
    - "NIST/SEMATECH e-Handbook §8.2.2.1 'Probability plotting' (plotting positions (i - 0.5)/n or i/(n+1)), sha256:386c4c2b8b318b062d1b9ec04d900addda242e768a8df04a9fd88cd409ed5ee6 — https://www.itl.nist.gov/div898/handbook/apr/section2/apr221.htm"
    - "Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed. (2025 revision; rank 3 for MAS-I), sec.6.3.1 Deviance Residuals (q-q plot axes, reference line, high end above the line means more skewed than assumed, discrete-distribution caveat; printed pp.67-69, PDF pp.77-79), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf"
    - "Larsen, 'Generalized Linear Models', CAS Study Note (rev. 6/29/2016; MAS-I reading), 'QQ and Box Plots to test distribution assumptions' (pp.1-2), sha256:5c4ed4e8eacf72624f38c5313eb6903f57d627b6ac81ce52e0a5a69404af90bd — https://www.casact.org/sites/default/files/2021-03/MAS-I_Larsen.pdf"
    - "CAS Exam MAS-I Content Outline 2026 (MASI_CO_2026_F v06), Domain C task 8, diagnostic plots including QQ (PDF p.5), sha256:9fde15cfed7405217f6a22308789fca99912ee2fb98732f1648e338986a96d3c — https://www.casact.org/sites/default/files/2026-06/MASI_ContentOutline_2026.pdf"
  open_findings: 2
  open_critical: 0
  log: .verify/Concepts/QQ Plot.md
---

![[Media/Figures/QQ_Plot.svg|340]]

A **QQ Plot** (quantile-quantile plot) is a plot of the ordered values of a sample against the corresponding quantiles of an assumed distribution, used to check whether the sample follows that distribution. For a sample of $n$ residuals ordered from smallest to largest, $e_{(1)} \le \cdots \le e_{(n)}$, the $i$th point of a normal QQ plot is

> $$\left(\Phi^{-1}(p_i),\ e_{(i)}\right)$$

- $\Phi^{-1}$ is the inverse of the standard normal cdf, so $\Phi^{-1}(p_i)$ is the theoretical quantile on the horizontal axis.
- $e_{(i)}$ is the $i$th smallest residual, the sample quantile on the vertical axis.

The plotting position $p_i$ of the $i$th smallest of $n$ ordered values is

> $$p_i = \frac{i}{n + 1}$$

Another convention, $p_i = (i - 0.5)/n$, gives slightly different coordinates. A straight reference line is drawn through the points. If the sample follows the assumed distribution, the points fall near the line. A QQ plot does not show how often each value occurs.

> [!example]- A regression has four residuals: $-1.2$, $0.4$, $-0.3$ and $1.1$. What are the points of their normal QQ plot? {Example}
> - In order, the residuals are $-1.2$, $-0.3$, $0.4$ and $1.1$.
> - With $n = 4$, the plotting positions are $i/5$: 0.2, 0.4, 0.6 and 0.8.
> - The standard normal quantiles of these are $-0.842$, $-0.253$, $0.253$ and $0.842$.
> - The points are $(-0.842, -1.2)$, $(-0.253, -0.3)$, $(0.253, 0.4)$ and $(0.842, 1.1)$.

## Reading a QQ plot

With the sample quantiles on the vertical axis, a departure from the line at each end shows how the sample's tails compare with the assumed distribution's:

| Pattern | Meaning |
| --- | --- |
| Points close to the line | The sample follows the assumed distribution |
| Low end below the line and high end above it (an S shape) | Both tails are heavier than assumed |
| Low end above the line and high end below it | Both tails are lighter than assumed |
| Only the high end above the line | The right tail is heavier than assumed, so the sample is more right-skewed |
| Only the low end below the line | The left tail is heavier than assumed, so the sample is more left-skewed |

A QQ plot of the residuals of a regression or a [[Generalized Linear Model|GLM]] checks the model's distributional assumption, alongside the [[Residual Plot|residual plot]] that checks its mean and variance.

> [!example]- What does this show? {Example}
> The normal QQ plot of a severity regression's residuals follows the reference line in the middle, but its highest points rise well above the line.
>
> > [!answer]-
> > - Only the high end departs from the line, and it lies above it.
> > - The largest residuals are larger than a normal distribution would produce, so the right tail is heavier than assumed.
> > - The normality assumption fails, and a right-skewed response distribution such as the [[Gamma]] should be considered.

> [!trap] Reading the tails from the wrong axis
> The patterns above hold with the sample quantiles on the vertical axis. When software puts the sample on the horizontal axis, every pattern reverses, so check the axes before reading the tails.
