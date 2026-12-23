---
id: "gh301-ghdpa-2020f-q2"
exam: "Exam GH-301"
originally_exam: "Exam GHDPA"
topic: "Provider Reimbursement"
learning_objective: "Provider Contracting and Reimbursement"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Provider+Reimbursement
  - Concepts/Provider+Contracting
  - Concepts/Utilization
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7ae7663649891ae48d35465c9e50b1ba7067b9a3e39a47b52b9dccae15c3d9bc
  sources:
    - "SOA GH 301 Curated Past Exam Questions, pp. 4-6, sha256:61ea7f8d58290f2f280dbd96ab1e0d09425142593615e51b37aa6158fd6d54fc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-301-questions.pdf"
    - "SOA GH 301 Curated Past Exam Solutions, pp. 4-7, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
    - "SOA GH 301 curated questions workbook, tabs LO1 Q1 and A1, sha256:55c73e42b342bbceb1f124e2d76bf657dd4a7129d30f169f037e0ee8b1cbcf3f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-excel.xlsx"
    - "SOA GH 301 Syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes, sha256:2b82384993b1cb676fe74d312b7fcf5fd309d063ae2bd1366085014fe87dcdbd — https://www.soa.org/globalassets/assets/files/edu/2026/gh-301/2026-2027-gh-301-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-301/gh301-ghdpa-2020f-q2.md
---

You are a consulting actuary who has been engaged by XYZ provider group to assist with evaluating an opportunity between XYZ and Insurance Company ABC to bundle hip replacement payments.

## Part a (1 point)

List reasons why providers may choose to participate in bundled payment contracts.

### Explanation

Bundled payment contracts provide the following benefits to providers:

- Attracting more business, including business from self-pay patients, medical tourism and payor contracts.
- Enhancing the engagement of physicians who might otherwise split their admissions among several hospitals
- Gaining the cooperation of physicians in reducing cost

### Examiner Report

This question asks for the rationale of providers choosing these contracts. The most common mistake was to list reasons the payors might favor these plans.

## Part b (1 point)

ABC provided the following summary of its fee for service (FFS) claims experience for services related to hip replacement surgery within the defined time period for the episode, but which were not provided by XYZ:

| Claim Category | Average Unit Price | Utilization per 1,000 Patients |
|---|---|---|
| Emergency Department | \$1,500 | 225 |
| Inpatient Acute Stay | \$20,000 | 100 |
| Skilled Nursing Facility | \$16,000 | 200 |
| Long-Term Care Facility | \$85,000 | 10 |

XYZ's average price for a hip replacement surgery is \$35,000.

Calculate a bundled payment rate for hip replacement surgery that would reduce ABC's average cost by 10%. Show your work.

### Explanation

Calculate the average price for ancillary services associated with hip replacement surgery:

| Service | Total cost |
|---|---|
| Emergency Department | 1,500 \* 225 / 1,000 = 337.5 |
| + Inpatient Acute Stay | 20,000 \* 100 / 1,000 = 2,000 |
| + Skilled Nursing Facility | 16,000 \* 200 / 1,000 = 3,200 |
| + Long Term Care Facility | 85,000 \* 10 / 1,000 = 850 |

Total ancillary services = \$6,387.50

Hip Replacement Surgery = 35,000 (given)

Total Cost = 6,387.50 + 35,000 = 41,387.5

Apply 10% Savings = 41,387.5 \* (1-10%) = 37,248.75

### Examiner Report

The most common oversight was forgetting to include the cost of the hip replacement surgery, in addition to the ancillary costs, in the calculation and the resulting bundled rate.

## Part c (1 point)

Calculate the percentage reduction in utilization of related services implied by the proposed bundled payment rate. State your assumptions. Show your work.

### Explanation

Assume that the cost of the hip replacement surgery remains unchanged at \$35,000. The cost of the ancillary services declines from the unbundled price of \$6,387.50 to the bundled price of \$2,248.75.

**(6,387.50-2,248.75)/6,387.50 = 64.8% reduction.**

### Examiner Report

Most candidates who were unable to derive a result for part (b) were unable to provide a solution for this part. The derivation requires the candidate to recognize that the savings are derived solely from the ancillary services and the cost of the surgery remains unchanged.

## Part d (3 points)

XYZ rejected ABC's bundled payment proposal. In order to continue negotiations, ABC is offering a one-sided shared savings agreement with XYZ that would pay XYZ 50% of any savings compared to a benchmark. You are given:

- The benchmark is calculated as the three-year weighted average of XYZ's historical FFS claims
- The shared savings agreement will last three years and will start in 2021
- The calculated benchmark will not change during the three-year agreement
- There are no anticipated changes to utilization, unit cost, membership, or risk during the three-year agreement period

XYZ's historical total FFS claims and the associated benchmark weights are:

| Year | Benchmark Weight | Annual Spending (000's) |
|---|---|---|
| 2018 | 0.05 | \$1,000 |
| 2019 | 0.35 | \$1,050 |
| 2020 | 0.60 | \$1,025 |

Calculate the cumulative marginal revenue that will result from XYZ performing one additional hip replacement surgery in 2020 at a unit cost of \$35,000. Show your work.

### Explanation

The response assumes no trend and no change in membership or risk over the three year period 2018-2020.

All values are displayed in thousands.

The original benchmark is derived by summing the products of the benchmark weights times the annual spending.

Original Benchmark = 0.05\*1,000 + 0.35\*1,050 + 0.60\*1,025 = 1,032.5

The revised benchmark is derived by adding the cost of one additional hip surgery (\$35,000) to 2020 and then recalculating the benchmark.

Revised Benchmark with one 35k additional hip surgery in 2020 = 0.05\*1,000 + 0.35\*1,050 + 0.60\*(1,025+35,000/1,000) = 1,053.5

The impact of the additional surgery is calculated as the difference between the benchmarks. 1,053.5 – 1,032.5 = 21

The cumulative marginal revenue is:

21 \* 0.5 (shared savings factor) \* 3 (years of agreement) + 35 (surgery revenue) = \$66.5k

### Examiner Report

This question asks for the cumulative marginal revenue which includes 3 years of the contract. The revenue generated from the additional surgery is included in the marginal revenue amount as that is how the example is shown in the source material.

## Part e (1 point)

Critique the proposed shared savings agreement.

### Explanation

The proposed savings agreement, with the heaviest weight in the final year, incentivizes XYZ to increase its costs in 2020 to increase their benchmark. To decrease this incentive, the benchmark should be changed to be based on equal weights for the three benchmark years or expanded to include additional years to mitigate one year's impact.

There are several other ways that this proposal could be strengthened:

- Recognizing trend and risk member changes in the shared savings period.
- Introducing a "yardstick" competition to reflect the performance of other competing providers
- Instituting quality metrics to assure delivery care standards are maintained.
- Changing the arrangement so that it is two-sided and both parties participate in savings and losses.

### Examiner Report

Candidates needed to provide a critical assessment of both the result from part d and, more generally, the proposed bundled payment. The best responses included both a recognition of the short comings of the proposal, as well as proposed solutions.
