---
id: "cp321-ghvru-2024s-q5"
exam: "Exam CP-321"
originally_exam: "Exam GHVRU"
topic: "Policy Value"
learning_objective: "Reserving"
difficulty: medium
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Policy+Value
  - Concepts/Long-Term+Insurance+Coverage
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ad23800df4ab25a6072285aebb5351746c886d3b98dc432ab85192174a8b106d
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 80-80, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 119-120, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
    - "SOA, Course CP 321 curated questions workbook, tabs LO3 Q7 and LO3 A7, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghvru-2024s-q5.md
---

TRT Insurance Company is adding the following new products:

- Issue age individual Medicare Supplement business
- Attained age individual Medicare Supplement business
- Individual long-term care (LTC)
- Individual long-term disability (LTD)
- Group LTD
- Individual Medicare Advantage plans

## Part a (2 points)

Explain how each of the new products will affect the overall size of contract reserves held by the company. Justify your answer.

### Explanation

The following will increase the contract reserves:

- Issue age individual Medicare Supplement business
- Individual long term care (LTC)
- Individual long term disability (LTD)

The following will not change the contract reserves:

- Attained age individual Medicare Supplement business
- Group LTD
- Individual Medicare Advantage plans

Contract reserves are held for long term policies where prefunding of claims occurs. This is most common in individual policies that are issue-age rated and / or are underwritten (Issue Age Med Supp, Ind LTC, and Ind LTD) since these products typically have level premiums, while claims are expected to increase over the duration of the contract. This is driven both by a general increase in claims with age as well as underwriting wearoff.

Contract reserves are not required for individual policies that are attained-age rated and not underwritten (AA med sup, Medicare advantage). These policies are short term in nature and do not prefund claims as long as premiums are adjusted to align with expected claims.

Group LTD has limited underwriting and insurers typically adjust rates for the group's age mix each year. As a result, group LTD does not have structural prefunding of claims, and so contract reserves are not needed.

### Examiner Report

Most candidates were able to identify correctly which products required a contract reserves, but many candidates struggled to justify their responses. In particular, very few candidates were able to justify why Group LTD does not require a contract reserve.

## Part b (2 points)

Additionally, TRT issues a new block of 10,000 individual policies. Assume the following:

- The policies charge a net level premium
- Policies are in force for eight years
- Premiums are paid at the beginning of each year
- Lapses occur at the midpoint of each year
- Claims occur at the end of each year

| Persistency for year 1 | 100% |
|---|---|
| Persistency for years 2-8 | 85% |
| Claims in year 1, in millions | \$10 |
| Annual claims trend for years 2+ | 5% |
| Non-claims expenses | \$0 |
| Annual interest rate | 4% |

Calculate the net level premium for the block. Show your work.

### Explanation

| t | Cumulative Persistency | Discount | Claims | PV(Expected Claims) | Premium Annuity |
|---|---|---|---|---|---|
| 0 | 100.00% | 1.0000 | \$0.00 | \$0.00 | 1.000 |
| 1 | 100.00% | 0.9615 | \$1,000.00 | \$961.54 | 0.962 |
| 2 | 85.00% | 0.9246 | \$1,050.00 | \$825.17 | 0.786 |
| 3 | 72.25% | 0.8890 | \$1,102.50 | \$708.14 | 0.642 |
| 4 | 61.41% | 0.8548 | \$1,157.63 | \$607.70 | 0.525 |
| 5 | 52.20% | 0.8219 | \$1,215.51 | \$521.51 | 0.429 |
| 6 | 44.37% | 0.7903 | \$1,276.28 | \$447.55 | 0.351 |
| 7 | 37.71% | 0.7599 | \$1,340.10 | \$384.07 | 0.287 |
| 8 | 32.06% | 0.7307 | \$1,407.10 | \$329.60 |  |
| Total |  |  |  | \$4,785.28 | 4.981 |

Net Level Premium = PV (Expected Claims) / Premium Annuity = **\$960.71**

Net Level Premium Block in year 1 = 10,000 policies * \$960.71 = **\$9,607,099.44**

The SOA's full working is in its [workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO3 A7*.

### Examiner Report

Most candidates were able to calculate the discount and claims correctly, but many candidates missed the persistency being 100% for the first year and then changing to 85% for the remaining years. Other candidates used formulas that assume claims and premiums are spread evenly throughout the year.
