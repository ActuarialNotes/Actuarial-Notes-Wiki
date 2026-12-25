---
id: "capstone-an-106"
exam: "Exam ACIA-CAPSTONE"
topic: "Arithmetic Progression"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Arithmetic+Progression
  - Concepts/Number+of+Periods
points: 6
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:b371af4d7f0df0665707c671e70942ba281bec44ef36f68d3a551c1dc441f411
  sources:
    - "Society of Actuaries, Exam FM sample solutions, solutions 4, 6 and 82, increasing annuities and equations of value, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-106.md
---

A saver deposits \$500 at the end of the first year. Each deposit after that is \$100 larger than the one before. The account earns an annual effective rate of 5%.

## Part a (2 points)

Calculate the total of the first 10 deposits, before interest, in dollars.

### Answer

9500

### Explanation

The deposits form an arithmetic progression with first term 500, common difference 100 and tenth term ${}500 + 9(100) = 1{,}400$. The total is ${}\frac{10}{2}(500 + 1{,}400) = 9{,}500$.

## Part b (3 points)

Calculate the number of deposits needed for the account to reach at least \$20,000.

### Answer

14

### Explanation

After $n$ deposits the account holds

$$
500\,s_{\overline{n}|0.05} + 100\,\frac{s_{\overline{n}|0.05} - n}{0.05}
$$

- For ${}n = 13$ it is 18,282.46.
- For ${}n = 14$ it is 20,996.58.

So 14 deposits are needed. The equation has $n$ both in an exponent and on its own, so it is solved by trying values.

## Part c (1 point)

With level deposits of \$500, the account needs 23 deposits to reach \$20,000. Explain why solving for the number of periods is simpler in that case.

### Explanation

**Sample answer**

With level deposits the only equation is ${}500\,s_{\overline{n}|0.05} = 20{,}000$. It has $n$ only in the exponent, so it can be solved with logarithms: ${}n = \ln(3)/\ln(1.05) = 22.5$, which rounds up to 23.

Source: Society of Actuaries, [*Exam FM Sample Solutions*](https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf) (2018), solutions 4, 6 and 82, on increasing annuities and equations of value.
