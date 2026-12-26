---
id: "capstone-an-152"
exam: "Exam ACIA-CAPSTONE"
topic: "Analysis of Surplus"
learning_objective: "A4. Actuarial mathematics"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Analysis+of+Surplus
  - Concepts/Expenses
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:e9ab06fdd972489f3c46d57f94601954b90714efefc28173521f916102bc89b4
  sources:
    - "SOA, ALTAM Sample Solutions (January 2026), questions 31 and 32, sha256:3e52f41d261382185358d31d5ce2eed38ef94578f2c04dce17a3d38b50385e90 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-152.md
---

An insurer splits the gain on a block of term insurance by source each year. The figures are in thousands of dollars.

| Source | Year 1 | Year 2 | Year 3 |
| --- | ---: | ---: | ---: |
| Interest | 120 | -80 | 60 |
| Expenses | -45 | -52 | -61 |
| Mortality | 300 | -410 | 95 |
| Lapses | -20 | -95 | -170 |

In each year, about 40 deaths were expected and the sum at risk was \$100,000 for each policy.

## Part a (2 points)

Calculate the total gain over the three years, in thousands of dollars. Use a minus sign for a loss.

### Answer

-358

### Explanation

The yearly totals are 355, -637 and -76, which add to -358.

## Part b (3 points)

Assume that the number of deaths in a year has a Poisson distribution. Calculate the standard deviation of the mortality gain in one year, in thousands of dollars to the nearest thousand.

### Answer

632

### Explanation

Each death above or below the expected number changes the gain by \$100,000. The standard deviation of the number of deaths is ${}\sqrt{40} = 6.32$, so the standard deviation of the gain is ${}6.32 \times 100 = 632$.

## Part c (5 points)

Recommend which assumptions the insurer should review first. Justify your answer from the table and part b.

### Explanation

**Sample answer**

- **Lapses first.** The loss has grown every year, from 20 to 170, so it looks like a trend and not chance. The insurer should compare lapse rates by policy year and find out why they are drifting from the assumption.
- **Expenses second.** The losses are smaller, but all three have the same sign and they are rising. The insurer should find out whether unit costs are higher than assumed, or whether fixed costs are being spread over fewer policies as the block lapses.
- **Mortality can wait.** It has the largest gains and losses in a single year, but all three are within one standard deviation of zero, and their sum is -15. The data give no reason to change the assumption.
- **Interest** shows no trend either. The signs differ, and the gains add to 100.

A good answer looks at the pattern over time and the size of chance variation, and not only at the largest number.

Source: Society of Actuaries, [*ALTAM Sample Solutions*](https://www.soa.org/globalassets/assets/files/edu/2026/spring/questions-solutions/2026-01-altam-solutions.pdf) (2026), question 31, pp. 61 and 62, and question 32, pp. 63 to 65, on gain by source. The figures and the recommendation are the solution's own.
