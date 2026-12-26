---
id: "f1fie-an-019"
exam: "Exam F1FIE"
topic: "Credit Spread"
learning_objective: "Introduction to credit and liquidity risk"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Credit+Spread
  - Concepts/Portfolio+Construction
  - Concepts/Credit+Derivative
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:9e6a79150699c5f0c1c55b22a1004248e86854eba36c8d2085bf263aec67eb61
  sources:
    - "CFA Digest (August 2007), summary of Ben Dor et al., DTS (Duration Times Spread), pp.20-22, sha256:f7fe71279c5024d2f00d65df2312234c9058463570abd88e3778adf4b77bfb68 — https://rpc.cfainstitute.org/-/media/documents/article/cfa-digest/2007/dig-v37-n3-4779-pdf.pdf"
    - "Boyarchenko et al., Trends in Credit Market Arbitrage, New York Fed Staff Report 784 (2016), abstract and trade mechanics, sha256:80b2f32560adaa49225b0814f9299f9a8527216dca23a924a562459b3704614b — https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr784.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-019.md
---

An insurer's credit portfolio holds two groups of bonds.

| Group | Share of market value | Spread duration | Spread (basis points) |
| :--- | ---: | ---: | ---: |
| A: long, highly rated | 60% | 6.5 | 90 |
| B: short, high yield | 40% | 2.2 | 280 |

## Part a (3 points)

Calculate the duration times spread (DTS) of each group and of the portfolio, in years times basis points. State which group contributes more to the portfolio's DTS, and which contributes more to its spread duration.

### Explanation

- A: ${}6.5 \times 90 = 585$. B: ${}2.2 \times 280 = 616$.
- Portfolio: ${}0.60(585) + 0.40(616) = 351.0 + 246.4 = \mathbf{597.4}$.
- Portfolio spread duration: ${}0.60(6.5) + 0.40(2.2) = 3.90 + 0.88 = 4.78$.

Group A contributes more to both. It has 82% of the spread duration and only 59% of the DTS. For each dollar invested, B carries slightly more DTS than A.

## Part b (3 points)

Estimate the loss on the portfolio if every spread widens by 20% of its level, and if every spread widens by 20 basis points. State which assumption fits the evidence on credit spreads better, and what it means for a manager who controls only spread duration.

### Explanation

- Relative change: ${}597.4 \times 0.20 = 119.5$ basis points, a loss of **1.19%**.
- Parallel change: ${}4.78 \times 20 = 95.6$ basis points, a loss of **0.96%**.

Ben Dor and his co-authors found that spreads move roughly in proportion to their level, for both investment grade and high yield bonds. That supports the first. A manager who controls only spread duration would see a move from A to B as a large cut in risk, when the risk per dollar is about the same.

## Part c (2 points)

The limit on the portfolio's DTS is 450. Calculate the share of the portfolio that must be sold, in proportion across both groups, and put into government bonds with a DTS of zero.

### Explanation

Selling a share $x$ of both groups leaves a DTS of $(1-x)(597.4)$.

$$x = 1 - \frac{450}{597.4} = \mathbf{24.7\%}$$

## Part d (2 points)

One bond in group A has a spread of 140 basis points. A credit default swap on the same issuer and maturity costs 115. Calculate the CDS-bond basis, and give two reasons why buying the bond and the swap together isn't a free 25 basis points.

### Explanation

The basis is ${}115 - 140 = \mathbf{-25}$ basis points.

Any two reasons:

- The bond has to be paid for, and the insurer's cost of funds may take up the gap.
- The seller of protection may fail at the same time as the issuer.
- The bond may be hard to sell, so the insurer may have to hold the position to maturity to earn the gap. The gap can widen in the meantime, which shows as a loss.

Source: Ben Dor et al., "DTS (Duration Times Spread)", [CFA Digest summary](https://rpc.cfainstitute.org/-/media/documents/article/cfa-digest/2007/dig-v37-n3-4779-pdf.pdf) (2007); Boyarchenko et al., *Trends in Credit Market Arbitrage* ([New York Fed Staff Report 784](https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr784.pdf)). The figures are illustrative.
