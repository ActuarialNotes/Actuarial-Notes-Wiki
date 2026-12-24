---
id: "f1ila-an-029"
exam: "Exam F1ILA"
topic: "Correlation"
learning_objective: "Principles of valuation – advanced topics"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Correlation
  - Concepts/Unpaid+Claims
  - Concepts/Range+of+Indications
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:b00cb0fe2c41d5fc749b27c585d641c74d2e5880c20d0bca59cdebba496d24e3
  sources:
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraph B88 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-029.md
---

A life insurer has fitted a distribution to the unpaid claims of two lines of business, in \$ millions:

| Line | Mean | Standard deviation |
| :--- | ---: | ---: |
| Individual life, claims in dispute | 40 | 5 |
| Individual disability | 90 | 12 |

The actuary assumes that the total is normal and that the correlation between the lines is 0.5. The 75th percentile of the standard normal distribution is 0.6745.

## Part a (3 points)

Calculate the 75th percentile of the total, in \$ millions to one decimal place.

### Answer
140.2

### Explanation

- The mean is ${}40 + 90 = 130$.
- The variance is ${}5^2 + 12^2 + 2(0.5)(5)(12) = 25 + 144 + 60 = 229$.
- The standard deviation is $\sqrt{229} = 15.13$.

$$
130 + 0.6745 \times 15.13 = 140.2
$$

The 75th percentile is **\$140.2 million**.

## Part b (2 points)

A colleague adds the 75th percentiles of the two lines. Calculate the result and explain when it would be right.

### Explanation

**Sample answer**

The percentiles are ${}40 + 0.6745(5) = 43.4$ and ${}90 + 0.6745(12) = 98.1$, a total of \$141.5 million. That is right only if the correlation is 1, so that both lines have a bad result together. With any lower correlation some of the risk diversifies. Adding the percentiles then overstates the 75th percentile of the total, here by about \$1.3 million.

## Part c (2 points)

The correlation of 0.5 was estimated from nine years of results. Evaluate this evidence and suggest how to choose the correlation.

### Explanation

**Sample answer**

Nine pairs of values are too few to fix a correlation. One unusual year could move it a lot, and the data may contain a change in claims practice that affected both lines at once. The figure also describes ordinary years and may be too low for a severe one.

I would list the causes that could move both lines together, such as a recession, a pandemic, a court ruling or a shared claims team, and judge how strong each one is. Industry studies can be compared with the data. I would then show the total for correlations of, say, 0.25 and 0.75. The standard deviation would be 14.1 or 16.1, so the 75th percentile would move by less than \$1 million either way. A higher percentile would depend more on the choice.

Source: IFRS 17, paragraph B88 (diversification), as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036). The calculation is the variance of a sum of two random variables. The figures and the discussion are the solution's own.
