---
id: "f2fie-an-228"
exam: "Exam F2FIE"
topic: "Volatility Surface"
learning_objective: "Advanced option pricing"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Volatility+Surface
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:45ee9228c560c638ff4280d812022f08448603156c9c74f7dbac75902a1eaa60
  sources:
    - "Haugh, The Black-Scholes Model, sha256:a84225df571d081f2eb2079d8e1160d51af50c72e4fd2c52f5073ac39d6884bb — http://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf"
    - "Malz, Federal Reserve Bank of New York Staff Report 677, sha256:a25e1c0d5f0840bb30f4bb960577851cf483c431179865d5612f83a292d3d35a — https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr677.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-228.md
---

A dealer has sold a six-month call with a strike of 62 on a stock at 60 that pays no dividends. The risk-free rate is 4% and the implied volatility is 26%. The dealer's records show that when the stock rises by \$1, the implied volatility at a fixed strike falls by about 0.35 of a percentage point.

## Part a (3 points)

Calculate the Black-Scholes delta, and the hedge ratio that allows for the change in implied volatility.

### Answer

0.509 and 0.450

### Explanation

- $d_1 = \dfrac{\ln(60/62) + (0.04 + 0.0338)(0.5)}{0.26\sqrt{0.5}} = 0.0224$, so delta is $N(0.0224) = 0.509$.
- Vega is ${}60\sqrt{0.5}\,n(0.0224) = 16.92$ for a change of 1.00 in volatility.
- The hedge ratio is ${}0.509 + 16.92(-0.0035) = 0.450$.

## Part b (2 points)

The stock rises to 62 and the implied volatility at the strike falls to 25.3%. The call goes from 4.05 to 5.02. Compare how the two hedges performed.

### Explanation

**Sample answer**

The dealer loses ${}5.02 - 4.05 = 0.97$ on the option sold. The shares gain ${}2(0.509) = 1.02$ with the first hedge and ${}2(0.450) = 0.90$ with the second. The errors are +0.05 and -0.07.

The first looks a little better, but the comparison is misleading for a move this large. Both hedges ignore gamma, which costs the seller of a call money on any move. For small moves, where gamma matters less, the second hedge should be closer. One observation can't decide between them.

**What earns credit:** the figures, and gamma as the reason why the adjusted hedge falls short on a large move.

## Part c (2 points)

State the hedge ratio under a "sticky strike" rule, and say whether a "sticky delta" rule would give a higher or lower one if the smile slopes downwards.

### Explanation

**Sample answer**

Under sticky strike the implied volatility at 62 doesn't change with the stock price, so the hedge ratio is the Black-Scholes delta of 0.509.

Under sticky delta the smile moves with the stock. When the stock rises, the strike of 62 is lower relative to it, and a downward slope gives that position a higher volatility. The option gains from the volatility as well, so the hedge ratio is above 0.509. The dealer's records point the other way.

**What earns credit:** 0.509 with its reason, and a higher ratio with its reason.

Source: Haugh, [*The Black-Scholes Model*](http://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf) (2016), on the Greeks and the volatility surface; Malz, [Federal Reserve Bank of New York Staff Report 677](https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr677.pdf), on implied volatility and the smile. The figures are the solution's own.
