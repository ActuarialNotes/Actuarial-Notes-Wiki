---
id: "f3ret-an-009"
exam: "Exam F3RET"
topic: "Financial Time Series"
learning_objective: "Mathematics of financial risks"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Financial+Time+Series
  - Concepts/Stochastic+Model
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:ede1703c27fa0237ef111d4a1a7781204c952828ec1a4e25113beb6a3751c7fb
  sources:
    - "Ratliff-Crain, Van Oort, Bagrow, Koehler & Tivnan, Revisiting Cont's Stylized Facts for Modern Stock Markets (arXiv 2311.07738), list of the facts and results for each, sha256:b496e23411069a9643fcc75ed3ccbf680d6da48196486454e2d8489bf53200fb — https://arxiv.org/pdf/2311.07738"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-009.md
---

An actuary is building an asset model for a pension plan and studies 1,500 daily returns of a share index. The mean return is close to zero.

| Lag in days | Autocorrelation of returns | Autocorrelation of squared returns |
| ---: | ---: | ---: |
| 1 | 0.02 | 0.21 |
| 5 | -0.01 | 0.17 |
| 20 | 0.01 | 0.11 |

On six days the index fell by more than 4 standard deviations. A normal variable does that with a probability of 0.00003167.

## Part a (2 points)

For independent returns, about 95% of sample autocorrelations lie within $\pm 1.96/\sqrt{n}$. Interpret both columns of the table.

### Explanation

The band is $\pm 1.96/\sqrt{1{,}500} = \pm 0.051$.

- The autocorrelations of the returns are all inside the band. The direction of one day's return says almost nothing about another's.
- The autocorrelations of the squared returns are all well outside it, and they fall slowly. A large move makes another large move more likely for weeks.

The returns are uncorrelated and still not independent.

## Part b (2 points)

A colleague's model draws every daily return from one normal distribution. Calculate the number of falls beyond 4 standard deviations it expects in 1,500 days, and explain what the comparison shows.

### Explanation

It expects ${}1{,}500 \times 0.00003167 = 0.048$ days, or one in more than a century of trading. The index had six.

The normal model misses the heavy tails. Part of the reason is that the volatility changes. In a volatile period, a fall of 4 average standard deviations is far less extreme.

## Part c (3 points)

The plan needs a model for a 15-year projection with yearly steps. Recommend which of these findings the model should reproduce, and explain your choice.

### Explanation

Points to make:

- Clustering from day to day fades over a year, and returns over longer periods look closer to normal.
- Heavy tails matter for the plan's tolerance, which is stated for a bad year.
- The links between shares, interest rates and inflation aren't in this study, and a plan depends on them.
- Fifteen hundred days is about six years, which is too short for the long-run average return.

**Sample answer.** With yearly steps, I wouldn't model the daily clustering directly. I would test whether yearly returns still have heavier tails than a normal distribution. If they do, I would use a model that allows them, such as one that switches between calm and turbulent periods. I would put more work into the joint behaviour of shares and long bond yields, because a year with both falling does the most damage to the funded ratio. Six years of daily data can support an estimate of volatility. It can't support an estimate of the average return, so I would take that from longer history and current market information.

Source: Actuarial Notes, *Financial Time Series* and *Stochastic Model*; Ratliff-Crain, Van Oort, Bagrow, Koehler and Tivnan, *Revisiting Cont's Stylized Facts for Modern Stock Markets*, https://arxiv.org/abs/2311.07738
