---
id: "f1fie-an-021"
exam: "Exam F1FIE"
topic: "Portfolio Construction"
learning_objective: "Fixed-income securities"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Portfolio+Construction
  - Concepts/Credit+Spread
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:439ad59211ff4f3278c138411bc1d2991e9e3d6c03043d05aa155a20deee031d
  sources:
    - "CFA Digest summary of Ben Dor et al., DTS (Duration Times Spread) (2007), pp.20-22, sha256:f7fe71279c5024d2f00d65df2312234c9058463570abd88e3778adf4b77bfb68 — https://rpc.cfainstitute.org/-/media/documents/article/cfa-digest/2007/dig-v37-n3-4779-pdf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-021.md
---

An insurer is building a credit portfolio from three groups of bonds. It measures credit risk by duration times spread (DTS), in years times basis points. The portfolio's DTS may not be above 600.

| Group | Spread duration | Spread (basis points) |
| :--- | ---: | ---: |
| Investment grade | 7.0 | 120 |
| High yield | 3.0 | 400 |
| Government | – | 0 |

## Part a (4 points)

The insurer wants investment grade and high yield to contribute the same DTS, and to use the whole limit. Calculate the share of the portfolio in each of the three groups, and the portfolio's spread.

### Explanation

Per dollar invested, investment grade has a DTS of ${}7.0 \times 120 = 840$ and high yield ${}3.0 \times 400 = 1{,}200$. Each group should contribute 300.

- Investment grade: ${}300/840 = \mathbf{35.7\%}$.
- High yield: ${}300/1{,}200 = \mathbf{25.0\%}$.
- Government: the other **39.3%**.

The portfolio's spread is ${}0.357(120) + 0.250(400) = \mathbf{143}$ basis points.

## Part b (2 points)

Calculate the portfolio's spread if the whole limit is used on high yield, with the rest in government bonds. Explain why this earns more spread for the same DTS.

### Explanation

High yield takes ${}600/1{,}200 = 50\%$ of the portfolio, and the spread is ${}0.50(400) = \mathbf{200}$ basis points.

Spread earned per unit of DTS is $s/(D_s \times s) = 1/D_s$, so it depends only on spread duration. A limit on DTS alone always favours the group with the shortest spread duration.

## Part c (3 points)

The portfolio manager recommends the portfolio in part b, because it "has the same credit risk and earns 57 basis points more". Assess the recommendation, and suggest how the limits should be changed.

### Explanation

**Assessment.** The recommendation shouldn't be accepted on this argument. DTS measures the loss from a proportional change in spreads, and on that measure the two portfolios are equal. It leaves out other parts of the risk:

- **Default.** Half the portfolio would be in high yield. Its larger spread is partly pay for expected default losses, so the 57 basis points aren't all extra return. A default is a jump in value that a duration measure doesn't show.
- **Concentration.** All the credit risk would sit in one group. If high yield spreads widen by more in proportion than the rest, nothing offsets the loss.
- **Fit to the insurer.** High yield bonds are harder to sell in a stress and usually need more capital. They are also short, which may not match the liabilities.

**Limits.** Keep the DTS limit and add others: a cap on the DTS or the market value of each group, a smaller limit for each risky issuer, and a limit on expected default loss. The interest rate duration of the whole portfolio should be managed separately, with the government bonds.

Source: Ben Dor et al., "DTS (Duration Times Spread)", [CFA Digest summary](https://rpc.cfainstitute.org/-/media/documents/article/cfa-digest/2007/dig-v37-n3-4779-pdf.pdf) (2007), for the measure, the evidence on proportional spread changes and smaller limits for risky issuers. The figures are illustrative, and the assessment is the solution's own.
