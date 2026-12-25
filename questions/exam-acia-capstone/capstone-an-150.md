---
id: "capstone-an-150"
exam: "Exam ACIA-CAPSTONE"
topic: "Analysis of Surplus"
learning_objective: "A4. Actuarial mathematics"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Analysis+of+Surplus
points: 12
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:702b7616e3e2cd2997ddf99960ef56d6b81d97ef83e88a8f75ab117fe03f420d
  sources:
    - "SOA, ALTAM Sample Solutions (January 2026), questions 31 and 32, sha256:3e52f41d261382185358d31d5ce2eed38ef94578f2c04dce17a3d38b50385e90 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-150.md
---

An insurer had 2,000 whole life policies in force at the start of year 12, each with a sum insured of \$150,000 payable at the end of the year of death. For each policy, the policy value is \$18,000 at the start of the year and \$19,600 at the end. The annual premium of \$2,400 is paid at the start of the year. No policies lapse.

| | Assumed | Actual |
| --- | ---: | ---: |
| Expense per policy at the start of the year | \$120 | \$135 |
| Interest rate earned | 4.5% | 5.1% |
| Deaths in the year | 14 | 19 |

## Part a (3 points)

Calculate the expected profit for the year on the whole block, in dollars.

### Answer

1359600

### Explanation

The assumed mortality rate is ${}14/2{,}000 = 0.007$. For each policy in force at the start of the year,

$$
\mathrm{Pr}_{12} = (18{,}000 + 2{,}400 - 120)(1.045) - 0.007(150{,}000) - 0.993(19{,}600) = 679.80
$$

For 2,000 policies, the expected profit is \$1,359,600.

## Part b (3 points)

Calculate the actual profit for the year on the whole block, in dollars.

### Answer

919430

### Explanation

$$
2{,}000(18{,}000 + 2{,}400 - 135)(1.051) - 19(150{,}000) - 1{,}981(19{,}600) = 919{,}430
$$

The actual profit is \$440,170 less than expected.

## Part c (4 points)

Split the difference into gains from interest, expenses and mortality, in that order.

### Explanation

Each source is moved from its assumed value to its actual value in turn.

| Source | Calculation | Gain (\$) |
| --- | --- | ---: |
| Interest | ${}2{,}000(18{,}000 + 2{,}400 - 120)(0.051 - 0.045)$ | 243,360 |
| Expenses | ${}2{,}000(120 - 135)(1.051)$ | -31,530 |
| Mortality | ${}(14 - 19)(150{,}000 - 19{,}600)$ | -652,000 |
| Total | | -440,170 |

## Part d (2 points)

State which gains would change if expenses were taken before interest, and by how much.

### Explanation

**Sample answer**

The expense gain would use the assumed interest rate: ${}2{,}000(-15)(1.045) = -31{,}350$. The interest gain would use the actual expense: ${}2{,}000(20{,}265)(0.006) = 243{,}180$. Each moves by \$180, in opposite directions. The mortality gain and the total don't change.

Source: Society of Actuaries, [*ALTAM Sample Solutions*](https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf) (2026), questions 31 and 32, pp. 61 to 65, on gain by source. The figures are the solution's own.
