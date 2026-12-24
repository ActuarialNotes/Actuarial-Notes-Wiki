---
id: "f1pc-an-103"
exam: "Exam F1PC"
topic: "Frequency-Severity Models"
learning_objective: "Pricing – overall rate level indication"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Frequency-Severity+Models
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new2
  content_hash: sha256:32d21f2d466620bc1ae47a32a1fb93b96a48e1eea194669cea2e5f7fdc6b551f
  sources:
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. 2016), pp. 110-114 and 138, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/f1pc-an-103.md
---

You are using a frequency-severity method to set the technical premium for water damage coverage on a Canadian homeowners product. The new rates apply to annual policies written evenly from July 1, 2026 to June 30, 2027.

Counts and claims are developed to ultimate, and every past policy had a \$500 deductible.

| Accident year | Earned exposures | Ultimate claim counts | Ultimate claims |
| --- | ---: | ---: | ---: |
| 2023 | 30,000 | 1,530 | \$15,147,000 |
| 2024 | 32,000 | 1,600 | \$16,800,000 |
| 2025 | 34,000 | 1,666 | \$18,492,600 |

- Frequency is falling by 2% a year and severity is rising by 6% a year.
- Fixed expenses are \$70 an exposure. Variable expenses are 22% of premium and the profit provision is 5% of premium.

## Part a (2 points)

Calculate the frequency and severity of each accident year at the cost level of the new policies.

### Explanation

Annual policies written evenly over a year have an average accident date one year after the first policy is written, which is July 1, 2027 (Werner and Modlin, *Basic Ratemaking*, p. 113). The average accident date of accident year 2023 is July 1, 2023, so its trend period is 4 years. For 2024 and 2025 it is 3 and 2 years.

| Accident year | Frequency | Severity | Trended frequency | Trended severity |
| --- | ---: | ---: | ---: | ---: |
| 2023 | 5.10% | \$9,900 | ${}0.0510 \times 0.98^4 =$ **4.70%** | ${}9{,}900 \times 1.06^4 =$ **\$12,499** |
| 2024 | 5.00% | \$10,500 | ${}0.0500 \times 0.98^3 =$ **4.71%** | ${}10{,}500 \times 1.06^3 =$ **\$12,506** |
| 2025 | 4.90% | \$11,100 | ${}0.0490 \times 0.98^2 =$ **4.71%** | ${}11{,}100 \times 1.06^2 =$ **\$12,472** |

## Part b (2 points)

You select a trended frequency of 4.70% and a trended severity of \$12,500. The new policies will have a \$1,000 deductible. At the new cost level, 20% of the claims under the \$500 deductible would be eliminated, and those claims would have averaged \$250 each after the \$500 deductible. Claim counts are otherwise unchanged.

Calculate the new frequency and severity, and the technical premium per exposure.

### Explanation

For every 100 claims under the old deductible, 20 disappear and the other 80 each cost \$500 less.

- Frequency: ${}0.0470 \times 0.80 = 3.76\%$.
- Severity:

$$\frac{12{,}500 - 0.20(250) - 0.80(500)}{0.80} = \$15{,}062.50$$

- Pure premium: ${}0.0376 \times 15{,}062.50 = \$566.35$.
- Technical premium:

$$\frac{566.35 + 70}{1 - 0.22 - 0.05} = \mathbf{\$871.71}$$

## Part c (1 point)

A colleague suggests trending the pure premium alone, since frequency and severity are only multiplied together again. Use the deductible change to explain what this would hide.

### Explanation

**Sample answer.** The old pure premium is ${}0.0470 \times 12{,}500 = \$587.50$, so the deductible change lowers it by 3.6%. Behind that small change, frequency falls by 20% and severity rises by 20.5%.

In pure premium data, policies with the new deductible would look like a slight improvement in cost. Someone studying severity alone could take the 20.5% jump for inflation. Looking at the two parts together shows that the product changed, so the past data can be restated to the new deductible before a trend is fitted.

Werner and Modlin (*Basic Ratemaking*, p. 110) give this reason for studying frequency and severity separately.
