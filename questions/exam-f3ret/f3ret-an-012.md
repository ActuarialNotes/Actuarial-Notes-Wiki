---
id: "f3ret-an-012"
exam: "Exam F3RET"
topic: "Stochastic Processes"
learning_objective: "Mathematics of financial risks"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Stochastic+Processes
  - Concepts/Stochastic+Model
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:403fba25af217d2959eff04a1575356e63145f76afac0e881f4fb51751af126c
  sources:
    - "Siegrist, Random, Discrete-Time Markov Chains (n-step transition probabilities), sha256:808118b103e17cd5e31115b953663b0d8ff94da21f432e6fe7c104e9300380f0 — https://www.randomservices.org/random/markov/Discrete.html"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-012.md
---

An asset model for a pension plan has two states for the share market, calm and turbulent. The state changes from month to month as a Markov chain.

| From | To calm | To turbulent |
| --- | ---: | ---: |
| Calm | 0.96 | 0.04 |
| Turbulent | 0.20 | 0.80 |

Monthly returns have a standard deviation of 3% in a calm month and 8% in a turbulent month. Take the mean return as zero in both.

## Part a (1.5 points)

The market is calm this month. Calculate the probability that it is turbulent two months from now, to four decimal places.

### Answer

0.0704

### Explanation

Add the two paths that end in the turbulent state:

- Calm, calm, turbulent: ${}0.96 \times 0.04 = 0.0384$
- Calm, turbulent, turbulent: ${}0.04 \times 0.80 = 0.0320$

The total is **0.0704**.

## Part b (2.5 points)

Calculate the long-run proportion of turbulent months, and the long-run standard deviation of a monthly return.

### Explanation

In the long run, moves into turbulence equal moves out of it. If $\pi$ is the proportion of turbulent months, ${}0.20\pi = 0.04(1 - \pi)$, so $\pi = 0.04/0.24 = 1/6$.

With a mean of zero, the variance is the average of the two variances:

$$\frac{5}{6}(3^2) + \frac{1}{6}(8^2) = 18.17, \qquad \sqrt{18.17} = 4.26\%$$

## Part c (3 points)

A trustee asks why the model doesn't use one standard deviation of 4.26% for every month, since the long-run figure is the same. Explain what the two-state process adds, and one thing that is harder because of it.

### Explanation

Points to make:

- Once turbulence starts, it lasts ${}1/0.20 = 5$ months on average, so bad months come in groups.
- The mixture has heavier tails than a normal distribution with the same standard deviation.
- The results depend on the starting state.
- Turbulent periods are few, so their parameters rest on little data.

**Sample answer.** The two models have the same average variance and different bad years. With one standard deviation, a bad month is as likely after a crash as after a quiet year, and losses offset each other quickly. In the two-state model a turbulent spell lasts five months on average, so several large losses can fall in the same valuation period. The model also shows higher risk when the market is turbulent today, which one figure can't do. The cost is estimation. There have been few long turbulent periods, so the 0.20 and the 8% are uncertain, and I would test how the plan's results change when they do.

Source: Actuarial Notes, *Stochastic Processes* and *Stochastic Model*.
