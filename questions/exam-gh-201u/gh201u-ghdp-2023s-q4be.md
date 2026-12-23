---
id: "gh201u-ghdp-2023s-q4be"
exam: "Exam GH-201U"
originally_exam: "Exam GHDP"
topic: "Medicare"
learning_objective: "Government Programs"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Medicare
  - Concepts/Pharmacy+Benefit
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ad596fa1e85f07391bef1b3847376a5e52dfdbdec76b053624de2484f41817f8
  sources:
    - "Exam GH 201-U curated past exam questions, pp. 116-118, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 167-169, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
    - "Exam GH 201-U curated past exam workbook, tabs LO4 Q2 and A2, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghdp-2023s-q4be.md
---

You are an actuary working on Medicare Part D. You are helping an intern understand the legislative history of Medicare Part D, using historical claims data.

You are given:

- Claims experience for a Part D member:

| Incurred Date | Drug Type | Script Count | Retail Cost |
|---|---|---|---|
| January 2 | Generic | 1 | \$120 |
| January 16 | Brand | 1 | \$550 |
| February 2 | Generic | 1 | \$120 |
| February 16 | Brand | 1 | \$550 |
| March 2 | Generic | 1 | \$120 |
| March 16 | Brand | 1 | \$550 |
| April 2 | Generic | 1 | \$120 |
| April 16 | Brand | 1 | \$550 |
| May 2 | Generic | 1 | \$120 |
| May 16 | Brand | 1 | \$550 |
| June 2 | Generic | 1 | \$120 |
| June 16 | Brand | 1 | \$550 |
| July 2 | Generic | 1 | \$120 |
| July 16 | Brand | 1 | \$550 |
| August 2 | Generic | 1 | \$120 |
| August 16 | Brand | 1 | \$550 |
| September 2 | Generic | 1 | \$120 |
| September 16 | Brand | 1 | \$550 |
| October 2 | Generic | 1 | \$120 |
| October 16 | Brand | 1 | \$550 |
| November 2 | Generic | 1 | \$120 |
| November 16 | Brand | 1 | \$550 |
| December 2 | Generic | 1 | \$120 |
| December 16 | Brand | 1 | \$550 |

- The Part D Standard Benefit Design parameters for 2007 and 2020:

| | 2007 | 2020 |
|---|---|---|
| Annual Deductible | \$265 | \$435 |
| Initial Coverage Limit | \$2,400 | \$4,020 |
| Donut Hole Brand Discount | | |
| Manufacturer cost share | | 70% |
| Plan cost share | | 5% |
| Member cost share | 100% | 25% |
| Donut Hole Generic Discount (Plan coins) | | 75% |
| TrOOP | \$3,850 | \$6,350 |
| Estimated Covered Rx Costs | \$5,451 | \$9,719 |
| Catastrophic benefit (max 5% or copay below) | | |
| Generic or Preferred multi-source | \$2.15 | \$3.60 |
| Other Drugs | \$5.35 | \$8.95 |

- For costs in the catastrophic phase, the Medicare reinsurance portion is attributed to plan cost share.

## Part b (2 points)

Calculate the cost share, as a percentage of paid claims, using the 2007 benefit design for the:

(i) Member

(ii) Health plan

Show your work.

### Explanation

Cost Share before ICL: 25%

| Phase | Member | Health Plan | Total | Cumulative Total |
|---|---|---|---|---|
| Deductible | 265 | 0 | 265 | 265 |
| ICL | 534 | 1,601 | 2,135 | 2,400 |
| Donut Hole | 3,051 | 0 | 3,051 | 5,451 |
| Catastrophic | 129 | 2,459 | 2,589 | 8,040 |
| Total | 3,979 | 4,061 | 8,040 | |
| Cost as % of Paid | 49.50% | 50.50% | 100.00% | |

Verify catastrophic benefit 5% applies:

| Type | Per Script | 5% of script |
|---|---|---|
| Generic | 120 | 6 |
| Brand NP | 550 | 27.5 |

Both \$6 and \$27.5 exceed the 2007 copays:

- generic or preferred multi-source \$2.15, or
- other drugs \$5.35.

Thus, 5% cost sharing applies

### Examiner Report

Candidates' performance was mixed on Part (b). Strong candidates applied the correct cost sharing before ICL at 25% and verified that the 5% catastrophic benefit is greater than the fixed copays.

## Part c (3 points)

Calculate the cost share, as a percentage of paid claims, using the 2020 benefit design for the:

(i) Member

(ii) Health plan

(iii) Manufacturer

Show your work.

### Explanation

| Incurred Date | Type | (1) Cumulative | (2) Cumulative- Generic | (3) Cumulative- Brand |
|---|---|---|---|---|
| January 2 | Generic | 120 | | |
| January 16 | Brand | 670 | | |
| February 2 | Generic | 790 | | |
| February 16 | Brand | 1,340 | | |
| March 2 | Generic | 1,460 | | |
| March 16 | Brand | 2,010 | | |
| April 2 | Generic | 2,130 | | |
| April 16 | Brand | 2,680 | | |
| May 2 | Generic | 2,800 | | |
| May 16 | Brand | 3,350 | | |
| June 2 | Generic | 3,470 | | |
| June 16 | Brand | 4,020 | | |
| July 2 | Generic | 4,140 | 120 | 0 |
| July 16 | Brand | 4,690 | 120 | 550 |
| August 2 | Generic | 4,810 | 240 | 550 |
| August 16 | Brand | 5,360 | 240 | 1,100 |
| September 2 | Generic | 5,480 | 360 | 1,100 |
| September 16 | Brand | 6,030 | 360 | 1,650 |
| October 2 | Generic | 6,150 | 480 | 1,650 |
| October 16 | Brand | 6,700 | 480 | 2,200 |
| November 2 | Generic | 6,820 | 600 | 2,200 |
| November 16 | Brand | 7,370 | 600 | 2,750 |
| December 2 | Generic | 7,490 | 720 | 2,750 |
| December 16 | Brand | 8,040 | 720 | 3,300 |

Cost Share before ICL: 25%

| Phase | Member | Health Plan | Manufacturers | Total |
|---|---|---|---|---|
| Deductible | 435 | 0 | 0 | 435 |
| ICL | 896 | 2,689 | 0 | 3,585 |
| Donut Hole -G | 180 | 540 | 0 | 720 |
| Donut Hole -B | 825 | 165 | 2,310 | 3,300 |
| Total | 2,336 | 3,394 | 2,310 | 8,040 |
| Cost as % of Paid | 29.06% | 42.21% | 28.73% | 100.00% |

### Examiner Report

Candidates did not perform well on Part (c). Common mistakes include applying the same donut hole discounts for both brand and generic drugs, not tracking cumulative TrOOP correctly, and not calculating cost share as a percentage, among others.

## Part d (1 point)

Describe the impact of "closing the donut hole" on the:

(i) Member

(ii) Health plan

(iii) Manufacturer

### Explanation

- The member cost share reduced dramatically from 49% to 29%. Between 2007 and 2020, members cost share generally declined due to the introduction of brand manufacturer cost share.
- The health plan cost share reduced from 51% to 42%. Although health plans are responsible for 5% more of the cost share in the donut hole, the health plan liability depends on the total costs and brand vs generic mix.
- The manufacturers pick up the share in 2020 that was not in 2007. Brand drug manufacturers' cost share increased.

### Examiner Report

Candidates were expected to observe the impacts on closing the donut hole. Thoughtful responses addressed the shift in financial burden through the example above and pointed out the nuances with health plan cost share. Credit was given for responses in addition to those provided below if supported by sound logic.

## Part e (1 point)

Assume for 2020 CMS limits the member's out of pocket cost to \$2,000 and makes no other changes to the benefit parameters.

Describe the impact to the:

(i) Member

(ii) Health plan

(iii) Manufacturer

### Explanation

The member will not owe anything for claims after paying a total of \$2,000. Amounts the member would have paid are shifted to the health plan, and possibly the manufacturer. The richer benefit is also likely to increase premiums. The split between health plan and manufacturers will depend on various factors such as the generic and brand mix and pharmacy price negotiations.

### Examiner Report

Candidates performance was mixed. Strong candidates articulated the OOPM impact and considered the dynamic in the pharmacy delivery system. Credit was given for responses in addition to those provided below if supported by sound logic.
