---
id: "gh201u-ghdp-2024s-q1"
exam: "Exam GH-201U"
originally_exam: "Exam GHDP"
topic: "Medicare"
learning_objective: "Government Programs"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Medicare
  - Concepts/Pharmacy+Benefit
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:84dd7e770fbad3aa02ae2744aa2c64f8010805f152c09ee9151b33a4c76b5150
  sources:
    - "Exam GH 201-U curated past exam questions, pp. 122-123, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 176-177, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
    - "Exam GH 201-U curated past exam workbook, tabs LO4 Q5 and A5, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghdp-2024s-q1.md
---

You are an actuary pricing Medicare Part D.

In the Excel spreadsheet, you are provided with benefit design and allowed claims for Member A.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx), tab *LO4 Q5*.

## Part a (3 points)

Calculate the member cost share and the amount applied to the out of pocket accumulator for Member A given the claims occur in:

(i) 2023

(ii) 2025

Show your work.

### Explanation

From the SOA's solutions workbook, tab *LO4 A5*:

| For 2023 | Mem | Plan | Manuf | Gov't Rein. | Cumm. Allowed | Cumm. Mem. | Accum TrOOP |
|---|---|---|---|---|---|---|---|
| Deductible | \$505.00 | \$0.00 | \$0.00 | \$0.00 | \$505.00 | \$505.00 | \$505.00 |
| Deductible to ICL | \$1,038.75 | \$3,116.25 | \$0.00 | \$0.00 | \$4,660.00 | \$1,543.75 | \$1,543.75 |
| Donut Hole | \$1,818.65 | \$1,418.35 | \$4,037.60 | \$0.00 | \$11,934.60 | \$3,362.40 | \$7,400.00 |
| Catastrophic | \$25.00 | \$75.00 | \$0.00 | \$400.00 | \$12,434.60 | \$3,387.40 | \$7,400.00 |
| Totals | \$3,387.40 | \$4,609.60 | \$4,037.60 | \$400.00 | \$12,434.60 | \$3,387.40 |  |

Starting in 2025 the cost share structure changes and the TrOOP is replaced with the more traditional OOPM design. The 2025 OOPM is \$2,000.

| For 2025 | Mem | Cumm. Allowed | Cumm. Mem. | Accum OOPM |
|---|---|---|---|---|
| Deductible | \$505.00 | \$505.00 | \$505.00 | \$505.00 |
| Ded to OOPM | \$1,038.75 | \$4,660.00 | \$1,543.75 | \$1,543.75 |
| Donut Hole | \$456.25 | \$11,934.60 | \$2,000.00 | \$2,000.00 |
| Catastrophic | \$0.00 | \$12,434.60 | \$2,000.00 | \$2,000.00 |
| Totals | \$2,000.00 |  |  |  |

### Examiner Report

The question requires the candidate to calculate the member cost share and the amount applied to the out of pocket accumulator. Most candidates calculated the member cost share correctly. There is an out of pocket maximum of \$2,000 that will go into effect in 2025. Many candidates did not take this benefit provision into consideration and received partial credit only.

## Part b (2 points)

A less expensive generic drug is expected to become available in June 2025 for a patent-expired brand drug.

In the Excel spreadsheet, you are given projected drug claims for Member B.

Calculate the following for 2025 based on the projected claims for Member B:

(i) Member cost share

(ii) Plan liability

(iii) Manufacturer liability

(iv) Government reinsurance

Show your work.

### Explanation

From the SOA's solutions workbook, tab *LO4 A5*, with the 2025 OOPM of \$2,000:

| For 2025 | Total claims | Accum total claims | Mem | Plan | Manuf | Gov't Rein. | Cumm. Mem. | Phase |
|---|---|---|---|---|---|---|---|---|
| Jan | \$505 | \$505 | \$505.00 | \$0.00 | \$0.00 | \$0.00 | \$505.00 | Ded |
| Feb | \$1,307 | \$1,812 | \$326.75 | \$859.55 | \$120.70 | \$0.00 | \$831.75 | Coins |
| Mar | \$1,307 | \$3,119 | \$326.75 | \$859.55 | \$120.70 | \$0.00 | \$1,158.50 | Coins |
| Apr | \$1,307 | \$4,426 | \$326.75 | \$859.55 | \$120.70 | \$0.00 | \$1,485.25 | Coins |
| May | \$1,307 | \$5,733 | \$326.75 | \$859.55 | \$120.70 | \$0.00 | \$1,812.00 | Coins |
| Jun | \$750 | \$6,483 | \$187.50 | \$512.50 | \$50.00 | \$0.00 | \$1,999.50 | Coins |
| Jul | \$750 | \$7,233 | \$0.50 | \$449.70 | \$100.00 | \$199.80 | \$2,000.00 | Coins/OOPM |
| Aug | \$750 | \$7,983 | \$0.00 | \$450.00 | \$100.00 | \$200.00 | \$2,000.00 | OOPM |
| Sep | \$750 | \$8,733 | \$0.00 | \$450.00 | \$100.00 | \$200.00 | \$2,000.00 | OOPM |
| Oct | \$750 | \$9,483 | \$0.00 | \$450.00 | \$100.00 | \$200.00 | \$2,000.00 | OOPM |
| Nov | \$750 | \$10,233 | \$0.00 | \$450.00 | \$100.00 | \$200.00 | \$2,000.00 | OOPM |
| Dec | \$750 | \$10,983 | \$0.00 | \$450.00 | \$100.00 | \$200.00 | \$2,000.00 | OOPM |
| Totals | \$10,983.00 |  | \$2,000.00 | \$6,650.40 | \$1,132.80 | \$1,199.80 |  |  |

This is making the assumption that the members final payment towards the OOPM (the \$.50) is paid towards the generic drug cost in July.

### Examiner Report

Candidate performance was mixed. Many candidates received partial credit due to calculation errors. The calculation requires the candidates to determine when the member hits the different phases (deductible, ICL, and catastrophic) to apply the correct cost share percentages.

## Part c (1 point)

The company producing the generic equivalent drug launches the drug earlier than projected in 2025.

Evaluate the impact to:

(i) Member cost share

(ii) Manufacturer liability

(iii) Government reinsurance

Justify your response.

### Explanation

Member cost share will not change – in both scenarios, the member will pay up to the \$2,000 out of pocket maximum.

The manufacturer liability will decrease – the manufacturer's liability for the generic drug is lower than the brand drug before and after the catastrophic phase.

The government reinsurance will decrease – the member will hit the catastrophic phase later in the year. Although the government reinsurance is 40% of the cost of the generic drug (vs. 20% for brand drug) in the catastrophic phase, the lower cost of the generic drug will translate to a lower liability for the government reinsurance.

### Examiner Report

Most candidates received full credit for this part of the question. Candidates who did not provide a justification to their answer received partial credit.
