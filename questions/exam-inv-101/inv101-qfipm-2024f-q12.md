---
id: "inv101-qfipm-2024f-q12"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Fixed Income Portfolio"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Fixed+Income+Portfolio
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:62290514adbf7e4eb1c692e31ac9f29ebf71478dbe17bea32c1097b51259224b
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 43, pp. 150-152, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 43, pp. 260-263, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2024f-q12.md
---

You are on an ALM team and given the following information from your manager:

A portfolio has bonds X, Y, and Z

| Bond | Duration | Market Value |
|---|---|---|
| X | 4.8 | \$ 5.0M |
| Y | 7.3 | \$ 3.2M |
| Z | 12.7 | \$10.4M |

The cheapest-to-deliver bond for a futures contract has:

- Price of \$100,000
- Duration of 5
- Conversion factor of 1.2

Your manager has a target dollar duration for the portfolio of \$150M and is interested in using futures contracts to achieve this.

(part d is no longer covered by the syllabus)

## Part a

Calculate the number of futures contracts your manager needs to buy or sell to meet the \$150M dollar duration target.

### Explanation

$$DD_{portfolio} = 4.8 \cdot 5 + 7.3 \cdot 3.2 + 12.7 \cdot 10.4 = 179.44MM$$

$$DD_{target} = DD_{portfolio} + DD_{future} \cdot \frac{Contracts}{ConvFact}$$

$$150MM = 179.44M + \frac{100,000 \cdot 5}{100,000 \cdot 1.2} \cdot Contracts$$

$$Contracts = -70.656$$

**Sell 71 Futures Contracts**

### Examiner Report

The candidates performed as expected on this question. This question tested the candidates' knowledge of using various methods to manage a portfolio to a target duration. Candidates performed best on parts (a) and (b) and had difficulty on part (d).

The candidates performed above average on this part with many candidates receiving full points. For candidates who did not receive full points, common errors included not accounting for the existing dollar duration of the portfolio and not recognizing the need for the company to sell contracts to achieve the duration target.

## Part b

Your manager is happy with your work and, as a follow-up, is interested in using interest rate swaps to achieve the target dollar duration. In addition to bonds X, Y, and Z above, your manager gives you the following information about the interest rate swap:

- The underlying fixed rate bond has a price of \$100,000 and a duration of 6.5
- The underlying floating rate bond has a price of \$100,000 and a duration of 0.4

Calculate the amount and position in the swap needed to match the \$150M target dollar duration.

### Explanation

Dollar Duration of Swap (Pay fix point of view) $= DD_{floatbond} - DD_{fixedbond}$

$$DD_{swap\ pay\ fix} = 100,000 \cdot 0.4 - 100,000 \cdot 6.5 = -610,000$$

$$DD_{target} = DD_{portfolio} + DD_{swap\ pay\ fix} \cdot AmountInvested$$

$$150MM = 179.44MM + \frac{-610,000 \cdot X}{1,000,000}$$

**X = 48.26MM in fixed rate payer side of swap**

> [!note] Editor's note
> The swap needed is about 4.83 million, not 48.26 million. Each \$100,000 of swap changes the dollar duration by 610,000, and $29.44 \text{ million} / 610{,}000 = 48.26$ such swaps. The answer divides by 1,000,000 where the swap is for 100,000.

### Examiner Report

Candidates performed above average on this part with many candidates receiving full points. For candidates who did not receive full points, the most common mistake was incorrectly calculating the duration of the swap and stating the wrong position the company needed to enter. Candidates who carried forward an incorrect dollar duration from part (a) received full points for correct calculations in part (b)

## Part c

Your manager is interested in learning more about using swaps and futures to manage duration targets.

Compare using futures or interest rate swaps to meet the target dollar duration.

### Explanation

Both swaps and futures can accomplish target duration management; in contrast to cash markets, both can also be used to reduce the duration of a portfolio and are generally considered to be liquid markets. However, swaps generally have lower transaction costs and are considered to be more efficient than futures.

### Examiner Report

Candidates performed as expected on this part of the question. Most candidates were able to compare futures and swaps, but few tied their comparisons to the situation in this question. Full points were awarded to candidates who compared futures and swaps and suggested which would better for managing dollar duration. There were different areas of the syllabus candidates could pull information for this part, so candidates who stated the company should use swaps and candidates who stated the company should use futures was accepted with proper support.
