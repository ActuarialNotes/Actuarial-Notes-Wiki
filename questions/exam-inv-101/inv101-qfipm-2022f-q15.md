---
id: "inv101-qfipm-2022f-q15"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Credit Risk Modeling"
learning_objective: "Credit Risk Management"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Credit+Risk+Modeling
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ea106f0f69451217d3b1da11217ce6bbcbd4bdc645ac1810810d72b8c995eae2
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 11, pp. 180-182, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 11, pp. 315-318, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2022f-q15.md
---

Bank ABC is constructing a new credit portfolio, which initially consists of two identical but independent obligors.

You are given the following:

- Total portfolio exposure-at-default is equal to the total portfolio value of \$200 million.
- Default probability and severity for the obligors are independent.
- Each obligor has equal initial exposure-at-default of \$100M.
- Annual default probability of each obligor $p_{i}$ = 0.05
- Recovery rate following default $R_{i}$=0.3

You define L as the loss on this credit portfolio over one year.

## Part a

Describe one advantage and one disadvantage of one-factor credit risk modeling.

### Explanation

- Advantage: The availability of a broad range of analytical formulae for its solution and computation of ancillary model information.
- Disadvantage: May be too simple to describe more complex credit portfolios

### Examiner Report

The candidates performed brilliantly on this section. A few candidates only listed one advantage or one disadvantage and thus received partial credit.

## Part b

Calculate the expectation and volatility of L.

### Explanation

$$E(L) = c_1 \cdot p_1 \cdot (1 - R_1) + c_2 \cdot p_2 \cdot (1 - R_2) = 2 \cdot 100 \cdot 0.05 \cdot (1 - 0.3) = \$7$$

$$\sigma(L) = c_1 \cdot (1 - R_1) \cdot \sqrt{2 \cdot p_1 \cdot (1 - p_1)} = \$21.575$$

### Examiner Report

The candidates performed as expected on this section. Most candidates correctly calculated the expectation of L. Overall, candidates were less successful in correctly calculating the volatility of L. Partial credit was awarded for instances where candidates used correct formulas but made a calculation error.

## Part c

ABC plans to grow and diversify its portfolio by adding new obligors. All obligors are assumed to be identical but independent, and each has an initial value and exposure-at-default of \$100M.

ABC utilizes a risk metric S, which is defined as the volatility of credit portfolio losses over one year as a percentage of the portfolio exposure.

(i) Derive an expression for the volatility of L as a function of the number of obligors N.

(ii) Calculate the minimum number of obligors needed to reduce ABC's risk S below 5%.

### Explanation

(i)

$$var(L) = N \cdot c_1^2 \cdot (1 - R_1)^2 \cdot \sqrt{p_1 \cdot (1 - p_1)}$$

$$\sigma(L) = \sqrt{N} \cdot c_1 \cdot (1 - R_1) \cdot \sqrt{p_1 \cdot (1 - p_1)}$$

$$= \sqrt{N} \cdot 100 \cdot (1 - 0.3) \cdot \sqrt{0.05 \cdot (1 - 0.05)} = 15.256 \cdot \sqrt{N}$$

(ii) $S = L/(100 \cdot N)$

$$\sigma(S) = \frac{\sigma(L)}{100 \cdot \sqrt{N}} = 0.1526/\sqrt{N}$$

$\sigma(S) = 5\%$ implies N=9.31; therefore at least 10 obligors are needed

> [!note] Editor's note
> The variance of $L$ is $N c^2 (1-R)^2 p(1-p)$, with no square root. The volatility of $S$ divides by $100N$, which gives the stated $0.1526/\sqrt{N}$.

### Examiner Report

The candidates performed below average on this section. Candidates who were successful on calculating the volatility of L in part (b), were generally more successful in deriving the expression in (c)i. For (c)ii, many candidates correctly noted that $S = L/(100 \cdot N)$ and $(S) = \dfrac{\sigma(L)}{100 \cdot \sqrt{N}}$, however, some of these candidates calculated a different number of obligors due to not deriving the correct expression in (c)(i). Some candidates omitted this part of the question.

## Part d

(i) Explain the Law of Rare Events as described in the Bolder reading.

(ii) Derive an approximation for the volatility of L based on the Law of Rare Events for large N, and considering p = 0.05 to be very small.

### Explanation

(i) When comparing loss distributions generated from a Binomial model $Bin(p, N)$, and a Poisson model (defined by $\lambda = Np$). If N is very large and p is very small, these two distributions will coincide with one another, i.e., experience a form of convergence.

(ii) Variance from Poisson distribution is by $\lambda = Np$

So approx. $vol(L) = \sqrt{N} \cdot 100 \cdot .7 \cdot \sqrt{.05} = 70 \cdot \sqrt{.05N}$

### Examiner Report

The candidates performed poorly on this section. The candidates that accurately described the Law of Rare Events were generally successful in deriving the approximation in (d)ii. Many candidates omitted this part of the question.

## Part e

ABC has grown its portfolio to a total value of \$5 billion.

(i) Calculate the value of risk metric S using the approximation from (d)ii above.

(ii) Compare your estimate to the value obtained using an exact calculation.

### Explanation

(i) N = 5000 / 100 = 50

Using the approximation from (d)ii, $S = 70 \cdot \sqrt{.05 \cdot 50}\,/\,5000 = 2.21\%$

(ii) Exact answer: $S = \dfrac{0.1526}{\sqrt{N}} = 2.16\%$. Answers are very similar, suggesting N is large and p is small.

### Examiner Report

The candidates performed poorly on this section. Candidates who were successful on part (d) generally performed well on part (e). Many candidates omitted this part of the question.
