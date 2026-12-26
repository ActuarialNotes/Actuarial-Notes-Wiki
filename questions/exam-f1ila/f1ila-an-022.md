---
id: "f1ila-an-022"
exam: "Exam F1ILA"
topic: "Select and Ultimate Mortality"
learning_objective: "Principles of valuation - basic topics"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Select+and+Ultimate+Mortality
  - Concepts/Term+Life+Insurance
  - Concepts/Valuation
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:6caf5385c1a4b77087d1557077bf3e5ef80684e8ecb798297055ccdc6a640500
  sources:
    - "Howard, CIA2014 mortality tables (CIA, 2022), sections 4.3 and 6, sha256:31208251761d2a9499fd7f4dc83795b61a9177febd6f1747f61757b36862d72a — https://www.cia-ica.ca/publications/rp222040e/"
    - "CIA, IFRS 17 Estimates of Future Cash Flows for Life and Health Insurance Contracts (2025), sections 3.2 and 3.4, sha256:7091b33be338277bc8df17aa51d76952fce60d685b41cfcb193ce748f5a145c9 — https://www.cia-ica.ca/publications/225052e/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-022.md
---

An insurer sells ten-year term insurance to underwritten lives. After ten years, a policyholder may continue at yearly premiums that are several times higher. For policies in their first five years, last year's experience was, in \$000:

| | Death claims |
| :--- | ---: |
| Actual | 1,890 |
| Expected, on the select and ultimate table | 1,950 |
| Expected, on the ultimate rates only | 4,200 |

## Part a (2 points)

Calculate the ratio of actual to expected claims on each basis. State what each ratio tells the actuary.

### Explanation

**Sample answer**

- On the select and ultimate table the ratio is ${}1{,}890/1{,}950 = 96.9\%$. Actual claims are close to the table, so it fits these policies.
- On the ultimate rates the ratio is ${}1{,}890/4{,}200 = 45.0\%$. This is what a block of recently underwritten lives should show. It measures the effect of selection and isn't a sign that ultimate mortality is improving.

## Part b (3 points)

The valuation system can hold only one mortality rate for each age, and the ultimate rates have been loaded. Explain the effect on the measurement of new business and on later profit under IFRS 17. Propose a fix.

### Explanation

A full answer gives the direction of the error at issue, what it does to the contractual service margin, how the profit emerges, and a fix.

**Sample answer**

The expected claims in the early years are more than twice what they should be. The fulfilment cash flows at issue are too high, so the contractual service margin is too low. Some profitable groups could look onerous, with a loss at issue that isn't real.

In later years, actual claims fall below the expected claims. The insurer then reports experience gains every year, which are the error coming back.

The fix is to value by issue age and duration. If the system can't hold a two-way table, the insurer can load a separate one-way table for each issue age, or apply factors by policy year to the ultimate rates. The factors should be checked against the full table for several ages.

## Part c (2 points)

Critique the use of the ultimate rates for policyholders who stay after the tenth year.

### Explanation

**Sample answer**

The ultimate rates are based on all lives past the select period. The policyholders who stay here have chosen to pay a much higher premium. Healthy people can buy a new policy for less and tend to leave, so those who remain are less healthy than average. The ultimate rates would understate their claims.

I would set the assumption from the insurer's own experience after the tenth year, or from an industry study, as a multiple of the table that depends on the size of the premium increase. It should move with the lapse assumption, since heavier lapses leave a less healthy group.

Source: Howard, [*CIA2014 mortality tables*](https://www.cia-ica.ca/publications/rp222040e/) (CIA, 2022), sections 4.3 and 6, for the select effect by policy year. CIA, [*IFRS 17 Estimates of Future Cash Flows for Life and Health Insurance Contracts*](https://www.cia-ica.ca/publications/225052e/) (2025), sections 3.2 and 3.4. The figures are the solution's own.
