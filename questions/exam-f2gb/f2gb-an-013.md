---
id: "f2gb-an-013"
exam: "Exam F2GB"
topic: "Disability Incidence"
learning_objective: "Experience studies and predictive modelling"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Disability+Incidence
  - Concepts/Actual+vs+Expected+Analysis
  - Concepts/Disability+Income+Insurance
points: 9
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:90e7ff681d1b5010797e450d934b55114c05b9e88ef3059fa1ed99e585854b52
  sources:
    - "CIA, group long-term disability termination study, 2009-2015 (219012e), sha256:e273f3a86b3f0dd14059d0af138eb02451c4d11543516c8840db8f5dfcd2e0f0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35487&fid=15359"
    - "SOA and LIMRA, Group Long-Term Disability Incidence Study, 2015-2022, section 2.1, sha256:ebc42260ca0870e99da7261a5bdf6e558d0ced2165a7bd0a87634219e519c7f9 — https://www.limra.com/siteassets/research/dashboards/2015-2022-group-long-term-disability-incidence-study-report.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2gb/f2gb-an-013.md
---

A group long-term disability (LTD) block insured 1,500 members for three years. Sixteen disabilities that began in those years lasted through the elimination period.

| Age band | Life-years | Manual incidence per 1,000 |
| :--- | ---: | ---: |
| Under 40 | 2,000 | 1.5 |
| 40–54 | 1,500 | 3.0 |
| 55–64 | 1,000 | 5.0 |

## Part a (2 points)

Calculate the ratio of actual to expected claims, as a percentage.

### Answer

128

### Explanation

Expected claims are ${}2(1.5) + 1.5(3.0) + 1(5.0) = 12.5$, and ${}16/12.5 = 128\%$.

## Part b (2 points)

Test whether the difference could be chance, and say what you conclude.

### Explanation

If claims are independent, the number expected has a standard deviation of about its square root:

$$z = \frac{16 - 12.5}{\sqrt{12.5}} = 0.99$$

A value of about 1 is well within what chance produces. The experience doesn't show that the manual rate is wrong. It doesn't show that it is right either, because 12.5 expected claims are too few to find a moderate error.

## Part c (3 points)

The insurer gives this experience a credibility of 30%. The value of \$1 a month to a new claimant is 55. Calculate the net monthly rate per \$100 of monthly benefit, to the cent.

### Answer

1.38

### Explanation

- The manual average is ${}12.5/4{,}500 = 2.778$ per 1,000.
- The factor is ${}0.30 \times 1.28 + 0.70 \times 1.00 = 1.084$, so the incidence is 3.011 per 1,000.
- The rate is ${}100 \times 0.003011 \times 55/12 = \$1.38$.

## Part d (2 points)

The block's rate from part c uses the industry's duration of claims. Give two findings about the claims themselves that would lead you to change it, with the direction of each.

### Explanation

Any two, for example:

- The insurer's claims end faster than the table. The value of 55 is too high, so the rate falls.
- Several of the 16 claims come from one employer that has since closed a plant or left. The incidence should be adjusted downward for what remains.
- Late reports are still arriving for the last year. The 16 claims are incomplete, so the rate rises.
- Benefits of recent claimants are a larger share of earnings than the manual rate assumes, or are tax-free. The rate rises.

Source: Actuarial Notes, *Disability Incidence* and *Actual vs Expected Analysis*. The figures are invented for the question.
