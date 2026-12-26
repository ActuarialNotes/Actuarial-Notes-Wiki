---
id: "f2gb-an-009"
exam: "Exam F2GB"
topic: "Mortality"
learning_objective: "Experience studies and predictive modelling"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Mortality
  - Concepts/Waiver+of+Premium
  - Concepts/Actual+vs+Expected+Analysis
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:f5aa6907a47546d04d17659fe0318ef3146cbbcfb8056685b7ce38066de2a11f
  sources:
    - "CIA, group life waiver of premium study, 2020 (220015e), sha256:781098283391cc8ab20707f8145a9a04ae5aa9da8bf6ecfda23396446908dcf7 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35655&fid=15713"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2gb/f2gb-an-009.md
---

An insurer compares deaths among its disabled lives on waiver of premium with an industry table. There were 46 deaths in the study period.

| Age | Life-years exposed | Table death rate |
| :--- | ---: | ---: |
| 45–49 | 300 | 2.0% |
| 50–54 | 500 | 3.0% |
| 55–59 | 475 | 4.0% |

The insurer gives full credibility to 1,000 expected deaths and uses the square-root rule.

## Part a (1.5 points)

Calculate the ratio of actual to expected deaths, as a percentage.

### Answer

115

### Explanation

Expected deaths are ${}300(0.02) + 500(0.03) + 475(0.04) = 6 + 15 + 19 = 40$, and

$$\frac{46}{40} = 115\%$$

## Part b (2 points)

Calculate the factor to apply to the table's death rates, to two decimal places.

### Answer

1.03

### Explanation

The credibility is $\sqrt{40/1{,}000} = 0.20$, so the factor is

$$0.20 \times 1.15 + 0.80 \times 1.00 = 1.03$$

## Part c (2.5 points)

A colleague says that a factor above 1 is "prudent for everything we pay to disabled members". Explain whether this is right for waiver of premium reserves and for long-term disability (LTD) income reserves.

### Explanation

Points to make:

- Under a waiver of premium, the insurer pays when a disabled member dies. More deaths mean more benefits, so a factor above 1 raises the reserve.
- LTD income stops when the member dies. More deaths end claims sooner, so the same factor lowers the LTD reserve.
- The same change in an assumption is conservative for one benefit and optimistic for the other. The best estimate should be the same for both, and any margin should be set in the direction that hurts each benefit.

Source: Canadian Institute of Actuaries, group life waiver of premium study, 2020 ([CIA](https://www.cia-ica.ca/publications/220015e/)), for the use of deaths and recoveries. The figures are invented for the question.
