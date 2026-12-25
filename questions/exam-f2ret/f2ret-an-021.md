---
id: "f2ret-an-021"
exam: "Exam F2RET"
topic: "Long-Term Incentive Plan"
learning_objective: "Reporting of pension, post-employment benefits, and post-retirement benefits for financial statement and proxy circular purposes"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Long-Term+Incentive+Plan
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:072e2f8dab94be41b3423ea3b249da491c743e044f4f8ada85d3ff1bd55a9747
  sources:
    - "Canadian Coalition for Good Governance, statement on performance share units (June 2016), sha256:8a8954fa167c328585a437d725dde1aa2add2dd75ad21f557fd8403865ef4889 — https://ccgg.ca/download/4032"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ret/f2ret-an-021.md
---

An executive can choose one of two grants, each with a three-year period. Ignore dividends and tax.

- **Grant X:** 90,000 stock options with an exercise price of \$32
- **Grant Y:** 24,000 performance share units with a factor of 40% to 160%

| After 3 years | Share price | Performance factor |
| :--- | ---: | ---: |
| Strong | \$45 | 160% |
| Flat | \$32 | 90% |
| Weak | \$20 | 40% |

## Part a (3 points)

Calculate the payout of each grant in each outcome, in dollars.

### Answer

- Strong: X \$1,170,000, Y \$1,728,000
- Flat: X \$0, Y \$691,200
- Weak: X \$0, Y \$192,000

### Explanation

- X is ${}90{,}000 \times \max(S - 32,\ 0)$. It pays ${}90{,}000 \times 13 = \$1{,}170{,}000$ in the strong outcome only.
- Y is ${}24{,}000 \times f \times S$: ${}24{,}000 \times 1.6 \times 45$, then ${}24{,}000 \times 0.9 \times 32$, then ${}24{,}000 \times 0.4 \times 20$.

## Part b (2 points)

Find the share price at which the two grants would pay the same with a factor of 160%, to the nearest cent.

### Answer

\$55.81

### Explanation

$$90{,}000(S - 32) = 24{,}000(1.6)S \quad\Rightarrow\quad S = \frac{2{,}880{,}000}{90{,}000 - 38{,}400} = 55.81$$

Above this price the options pay more.

## Part c (2 points)

Comment on calling Grant Y "performance" share units.

### Explanation

The factor never falls below 40%, so 9,600 units vest whatever the results. That part behaves like a restricted share unit. In the weak outcome it still pays \$192,000. The Canadian Coalition for Good Governance has said that the name can mislead investors when part of the grant is guaranteed. The company should disclose the guaranteed part or set the minimum factor to zero.

Source: Canadian Coalition for Good Governance, [statement on performance share units](https://ccgg.ca/download/4032) (June 2016); Actuarial Notes, *Long-Term Incentive Plan*.
