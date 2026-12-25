---
id: "f2fie-an-226"
exam: "Exam F2FIE"
topic: "Variance Gamma Model"
learning_objective: "Advanced option pricing"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Variance+Gamma+Model
  - Concepts/Jump+Diffusion
  - Concepts/Volatility+Surface
points: 7
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:7dff364f3b46034073b82c7a821c0039441d247ec09401a973694f4f1411b6cf
  sources:
    - "Madan, Carr and Chang, The Variance Gamma Process and Option Pricing (1998), sha256:6bc56ca586e9367325ae8cbefe4404a9ce1829bd67e4b1511083e9cb9e570e40 — https://engineering.nyu.edu/sites/default/files/2018-09/CarrEuropeanFinReview1998.pdf"
    - "Haugh, The Black-Scholes Model, sha256:a84225df571d081f2eb2079d8e1160d51af50c72e4fd2c52f5073ac39d6884bb — http://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-226.md
---

An insurer sells equity-linked contracts with weekly and ten-year guarantees on the same index. The market's smile is steep for one-week options and still clearly sloped for five-year options.

A consultant proposes a single variance gamma model for both guarantees.

## Part a (2 points)

Compare how variance gamma and Merton's jump-diffusion model produce a smile at short expiries.

### Explanation

**Sample answer**

Merton's model adds rare jumps to a Black-Scholes price. A one-week option far from the money has value because a jump may come. Between jumps the price moves continuously.

Variance gamma has no continuous part. The price moves only by jumps, most of them tiny, in a clock that runs at random speed. Both give fat tails over a week, and both slope downwards if falls are larger than rises.

**What earns credit:** rare jumps added to a continuous path, against a path made only of jumps, and that both work at short expiries.

## Part b (3 points)

Evaluate the consultant's proposal.

### Explanation

**Sample answer**

The model suits the weekly guarantee. It is weak for the ten-year one.

Its returns over separate periods are independent, so over years they add up towards a normal distribution and the smile flattens. The market's five-year smile is still sloped, so the model would misprice long options at low strikes, which are what the ten-year guarantee resembles. The model also has constant parameters. It can't show volatility staying high for months after a crash, which matters to a hedging program that runs for ten years.

Refitting the parameters for each expiry would match today's prices. The result is then several models that contradict each other about the same index.

**What earns credit:** the flattening with expiry and its cause, no lasting changes in volatility, and a comment on separate fits.

## Part c (2 points)

Recommend a model for the ten-year guarantee and state one cost of using it.

### Explanation

**Sample answer**

A stochastic volatility model such as Heston's. Its volatility moves slowly back to an average and is negatively correlated with the index, so the slope lasts to long expiries. Jumps can be added to help with the one-week options.

The cost is more parameters, which are harder to fit and may be unstable. Volatility risk also has to be hedged with other options, because trading the index alone doesn't remove it.

**What earns credit:** a model whose smile lasts, with its reason, and a real cost.

Source: Haugh, [*The Black-Scholes Model*](http://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf) (2016), on the volatility surface and its models; Madan, Carr and Chang, [*The Variance Gamma Process and Option Pricing*](https://engineering.nyu.edu/sites/default/files/2018-09/CarrEuropeanFinReview1998.pdf) (1998). The insurer is the solution's own.
