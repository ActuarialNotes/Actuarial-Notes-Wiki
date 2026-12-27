---
id: "f2fie-an-238"
exam: "Exam F2FIE"
topic: "Longevity Bond"
learning_objective: "Alternative assets"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Longevity+Bond
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:6a15e214621ed81729288a3277f913823413cf5c9206e2c0adaef91b1b18922f
  sources:
    - "Blake, Cairns and Dowd, Living with Mortality (2006), sections 4.3 and 6, sha256:b929524449b1e2e5a6fabf6c1d209ae96ae1daa0c3237e582ccdc723ac2c600d — https://www.actuaries.org.uk/system/files/documents/pdf/63613baj121153-2282006blake.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-238.md
---

A pension plan buys a longevity bond. Its coupon at the end of year $t$ is \$30 million times the proportion of a national group of pensioners still alive.

| Year | Death rate expected | Death rate that occurs |
| :--- | ---: | ---: |
| 1 | 2.10% | 1.95% |
| 2 | 2.25% | 2.08% |
| 3 | 2.40% | 2.21% |

## Part a (3 points)

Calculate the three coupons the plan receives.

### Answer

\$29.42 million, \$28.80 million and \$28.17 million

### Explanation

- Year 1: ${}0.9805(30) = 29.415$
- Year 2: ${}0.9805 \times 0.9792 = 0.96011$, which gives 28.803
- Year 3: ${}0.96011 \times 0.9779 = 0.93889$, which gives 28.167

## Part b (2 points)

Calculate how much more each coupon pays than expected, and explain the pattern.

### Answer

\$0.045 million, \$0.094 million and \$0.146 million

### Explanation

The expected coupons are 29.370, 28.709 and 28.020.

The gap grows, because the index multiplies the survival rates of every year so far. People who didn't die in year 1 are still counted in years 2 and 3. A small change in death rates that lasts has its largest effect on late coupons.

## Part c (3 points)

The plan's own pensioners live longer than the national group, and their death rates have been falling faster. Explain how well the bond hedges the plan, and suggest one change to the position.

### Explanation

**Sample answer**

The bond pays more when the nation lives longer, and the plan's payments also rise then, so it hedges the shared part of the trend. It doesn't hedge the difference between the plan and the nation. If the plan's death rates fall faster, its payments rise by more than the coupons do. This is basis risk. A plan with few members also has random differences from any national figure.

The plan could buy more of the bond than its payments alone suggest, with the ratio set from past changes in both groups. It could also use a longevity swap on its own members' lives, which costs more to arrange but removes the basis risk.

**What earns credit:** the shared trend that is hedged, the basis risk that isn't, and one sensible change.

Source: Blake, Cairns and Dowd, [*Living with Mortality: Longevity Bonds and Other Mortality-Linked Securities*](https://www.actuaries.org.uk/system/files/documents/pdf/63613baj121153-2282006blake.pdf) (2006), on survivor indices and basis risk. The figures are the solution's own.
