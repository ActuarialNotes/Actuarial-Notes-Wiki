---
id: "f2ila-an-001"
exam: "Exam F2ILA"
topic: "Mix of Business"
learning_objective: "Data"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Mix+of+Business
  - Concepts/Homogeneity
points: 4
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:a8ef3b1cf337ed62bfe0ef7575c839fea5a2d96892edc55357a12f1d6dcc5112
  sources:
    - "SOA ILA 101 curated past exam solutions, PDF p. 4, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/f2ila-an-001.md
---

An insurer sells term insurance with two kinds of evidence. A mortality study compares actual claims with expected claims from the pricing table.

| | Fully underwritten | Simplified issue |
| --- | ---: | ---: |
| Actual to expected claims, 2024 and 2025 | 92% | 130% |
| Share of expected claims, 2024 | 90% | 10% |
| Share of expected claims, 2025 | 60% | 40% |

## Part a (1.5 points)

Calculate the actual to expected ratio for all business in 2025, as a percentage to one decimal place.

### Answer

107.2

### Explanation

The ratio for all business is the average of the two groups, weighted by expected claims:

$$0.60 \times 92\% + 0.40 \times 130\% = 107.2\%$$

In 2024 it was ${}0.90 \times 92\% + 0.10 \times 130\% = 95.8\%$. Weighting the two groups equally gives 111.0%, which ignores their size.

## Part b (2.5 points)

The product manager reads the rise from 2024 to 2025 as worsening mortality, and asks for a 10% increase in the mortality assumption for every policy. Assess the request.

### Explanation

Points to make:

- Neither group's mortality changed. The whole rise comes from the larger share of simplified issue business.
- One factor for both groups misprices each of them. The groups aren't alike, so they should be studied and priced separately.
- An action aimed at the simplified issue business follows from the data.

**Sample answer.** The request should be refused. Each group's ratio was the same in both years. The combined ratio rose by 11.4 points because simplified issue went from 10% to 40% of expected claims. A 10% increase would make the fully underwritten premium too high, and healthy customers would buy elsewhere. It would still leave the simplified issue premium too low, because that group's claims are 30% above the table. I would set a separate mortality assumption for each group, using industry data where a group's own claims are few, and review the price of simplified issue.

Source: Actuarial Notes, *Mix of Business* and *Homogeneity*.
