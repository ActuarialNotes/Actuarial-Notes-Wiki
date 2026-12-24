---
id: "ila201u-ilalfmu-2021f-q4"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Deferred Acquisition Cost"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Deferred+Acquisition+Cost
  - Concepts/GAAP
  - Concepts/Life+Insurance+Company+Taxation
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:fe35bf321cb7e18b6a7af29759956ae430d44749cb2a8674f3664735ab0b2912
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 125-126, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 188-192, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2021f-q4.md
---

*Part (a) is no longer on this exam and left out.*

## Part b (6 points)

QRS Life is a U.S. life insurance company. You are given the following information for a block of level premium term life policies issued by QRS at the beginning of 2022:

- Projected values

| Year | Premium | Insurance In Force at Beginning of Year |
|---|---|---|
| 2022 | 15,000 | 1,500,000 |
| 2023 | 14,700 | 1,470,000 |
| 2024 | 14,400 | 1,440,000 |
| 2025 | 14,100 | 1,410,000 |
| ⋮ | ⋮ | ⋮ |
| Total | 250,000 | 25,000,000 |

- First year commission: 15% of premium
- Renewal year commission: 3% of premium
- All other expenses are a level percentage of premium

Assume:

- QRS has adopted Long-Duration Targeted Improvements (LDTI) for GAAP and has elected the amount of insurance in force as the constant level basis for amortizing deferred acquisition costs over the life of the contracts
- QRS is a calendar year taxpayer and has more than 15 million of specified policy acquisition expenses each year

(i) Calculate the expected amount of GAAP DAC amortization in 2023. Show all work.

(ii) Calculate the expected amount of DAC Tax amortization in 2023. Show all work.

### Explanation

(i) The deferrable expense is the excess of first year commissions over renewal commissions. This amount is capitalized and amortized on a straight-line basis, based on insurance in force at the beginning of the year.

Method 1

Calculations:

Step 1: Calculate the deferrable expense:

(first year commission rate – renewal commission rate) x first year premium = (15% - 3%) x 15,000 = 1800

Step 2: Calculate the amortization in 2023:

= 1800 x (inforce at the beginning of 2023 / sum of projected inforce amounts)

= 1800 x (1,470,000 / 25,000,000)

= 1800 x 0.0588

= 105.84

Method 2

Calculations:

Step 1: Calculate the deferrable expense:

(first year commission rate – renewal commission rate) x first year premium = (15% - 3%) x 15,000 = 1800

Step 2: Calculate the amortization in 2022:

= 1800 x (inforce at the beginning of 2022 / sum of projected inforce amounts)

= 1800 x (1,500,000 / 25,000,000)

= 1800 x 0.06

= 108

Step 3: Calculate EOY DAC for 2022

= 1800 – 180 = 1692

Step 4: Calculate the amortization in 2023:

= 1692 x (inforce at the beginning of 2023 / updated sum of projected inforce amounts)

= 1692 x (1,470,000 / (25,000,000-1,500,000))

= 1692 x 0.0623

= 105.84

(ii) For each taxable year, a percentage of premium is capitalized. This applies to all premium, not just first year.

For life insurance, the percentage is 9.2%.

The amortization period is 180 months and begins with the first month in the second half of the taxable year.

A special rule allows a portion of the amount capitalized to be amortized over 60 months if the company's specified policy acquisition expenses for the taxable year are less than 15 million.

Since QRS has more than 15 million of specified policy acquisition expenses each year, it does not qualify for the special small company rule and will have to amortize capitalized amounts over 180 months.

Calculations:

Step 1: Calculate the amount capitalized in 2022: 9.2% x 2022 premium = 0.092 x 15,000 = 1380.

Step 2: For the amount capitalized in 2022, calculate the amount amortized in 2023. Since the premium was received in 2022, there will be a full year of amortization in 2023: (1380 / 15) = 92

Step 3: Calculate the amount capitalized in 2023: 9.2% x 2023 premium = 0.092 x 14,700 = 1352.40

Step 4: For the amount capitalized in 2023, calculate the amount amortized in 2023. Since the premium was received in 2023, there will be a half year of amortization: (1352.40 / 15)\*0.5 = 45.08

Step 5: The total amount of DAC Tax amortization in 2023 is the sum of Steps 2 and 4: 92 + 45.08 = 137.08.

### Examiner Report

Candidates generally did not demonstrate knowledge that part (i) is about GAAP DAC and part (ii) is about Tax DAC. These are two separate concepts and are governed by different principles.

For part (i), only excess acquisition expenses are eligible for deferral. Renewal expenses do not get deferred. Since a lot of information provided, it is important to use the correct data for the calculations.

For part (ii), all premium is subject to DAC Tax, not just first year premium. Although it does not apply, a small company special treatment allows a shorter amortization period. The amortization starts in the first month of the second half of the calendar year, and for calendar year taxpayers, this means that the first-year amortization is only half of the annual amortization.
