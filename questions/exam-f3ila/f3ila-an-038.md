---
id: "f3ila-an-038"
exam: "Exam F3ILA"
topic: "Extreme Value Theory"
learning_objective: "Risk measurement and assessment"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Extreme+Value+Theory
  - Concepts/Model+Validation
  - Concepts/Model+Selection
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:f82493f4d68894ec59d854b9a50603935626fb2117448914dd6592d580becbac
  sources:
    - "McNeil, Estimating the Tails of Loss Severity Distributions Using Extreme Value Theory, ASTIN Bulletin 27 (1997), quantile formula, PDF p.16, sha256:8ca94ad74c39c419443d988ce11b36b8a016ecae19e229bc11b7d13f4d00e3ed — https://www.casact.org/library/astin/vol27no1/117.pdf"
    - "CIA, Use of Models (January 2017), sections 2.1, 2.5, 4.1-4.3, sha256:45c5af8ea1cbe24ccff430365d8aa14be1b6d5be22be10744566267af0b5abb9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35195&fid=14694"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/f3ila-an-038.md
---

A life insurer estimates its 99.9% value at risk for daily losses on a hedged portfolio. It has $n = 4{,}000$ daily losses, in millions of dollars, and fits a generalized Pareto distribution to losses above a threshold $u$. The estimate is

$$\text{VaR}_{p} = u + \frac{\beta}{\xi}\left[\left(\frac{N_u/n}{1-p}\right)^{\xi} - 1\right]$$

where $N_u$ is the number of losses above the threshold, $\beta$ is the scale and $\xi$ is the shape.

| Threshold $u$ | $N_u$ | $\xi$ | $\beta$ |
| ---: | ---: | ---: | ---: |
| 2 | 200 | 0.30 | 0.80 |
| 4 | 40 | 0.45 | 1.10 |

## Part a (3 points)

Calculate the 99.9% value at risk for each threshold.

### Explanation

For ${}u = 2$: ${}\dfrac{200/4{,}000}{0.001} = 50$, so

$$2 + \frac{0.80}{0.30}\left[50^{0.30} - 1\right] = 2 + 2.667(2.234) = \mathbf{7.96}$$

For ${}u = 4$: ${}\dfrac{40/4{,}000}{0.001} = 10$, so

$$4 + \frac{1.10}{0.45}\left[10^{0.45} - 1\right] = 4 + 2.444(1.818) = \mathbf{8.44}$$

Amounts are in millions of dollars.

## Part b (3 points)

Explain the trade-off in choosing the threshold, and say what the two fits suggest.

### Explanation

- A **low** threshold leaves many losses to fit, so the parameters are more stable. Some of those losses may not belong to the tail, and the distribution is only an approximation there, which causes **bias**.
- A **high** threshold uses only true tail losses, but few of them, which causes a **high variance**. Here there are only 40.
- The two results differ by about 6%, which is reassuring at 99.9%. The shape rises from 0.30 to 0.45, which suggests a heavier tail further out. The gap between the fits would grow at higher confidence levels.

## Part c (4 points)

Design a validation of this model by someone who didn't build it. Give four checks.

### Explanation

Any four:

- **Data:** confirm that the 4,000 losses are complete and that the portfolio and its hedge were similar throughout the period.
- **Threshold:** repeat the fit for a range of thresholds, and look for a region where the shape is stable.
- **Fit:** compare the fitted and the observed tail with a quantile plot.
- **Backtest:** with a 99.9% measure, about 4 of 4,000 days should exceed it. Compare with the actual count, knowing that a count this small proves little.
- **Independence:** check whether large losses come in clusters, since the method assumes that they don't.
- **Alternative model:** compare with historical simulation or with a named stress.
- **Code:** recalculate the results in part a independently.

Source: figures calculated from the formula given, which is in A. J. McNeil, *ASTIN Bulletin* 27 (1997); CIA, *Use of Models* educational note (January 2017), sections 2.1, 2.5 and 4.1 to 4.3 (validation of data, assumptions and results, and sensitivity tests).
