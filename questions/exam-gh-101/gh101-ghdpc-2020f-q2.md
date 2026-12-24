---
id: "gh101-ghdpc-2020f-q2"
exam: "Exam GH-101"
originally_exam: "Exam GHDPC"
topic: "Actuarial Assumptions"
learning_objective: "Manual Rates"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Actuarial+Assumptions
  - Concepts/Pharmacy+Benefit
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7431fc8b45754c7917b85db8e3c94e7ac837f0672a91feca5c49b6fa9922ca09
  sources:
    - "SOA Exam GH 101 curated past questions, GHDP-C, Fall 2020, Q2, pp. 10-11, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf"
    - "SOA Exam GH 101 curated past solutions, GHDP-C, Fall 2020, Q2, pp. 11-12, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf"
    - "SOA Exam GH 101 curated workbook, tabs LO2 Q1 and LO2 A1, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-101/gh101-ghdpc-2020f-q2.md
---

## Part a (1 point)

Describe four factors that influence prescription drug costs and benefit offerings.

### Explanation

Prescription Drug Pipeline – Research and development (R&D) brings powerful new drugs to market, providing new solutions for patients.

Brand Patent Protection – New drugs are covered by patents that protect the original manufacturer from competition for a period of time.

Direct-to-consumer advertising – Marketing to consumers has increased consumer awareness of new, high cost drugs.

Aging population – Older people typically have more medical conditions.

### Examiner Report

Candidates generally performed well on part (a). This model solution describes 4 items as requested, but any of the 10 options identified in the text received credit provided the item was described and not merely listed.

## Part b (1 point)

Describe analytical pricing considerations in developing prescription drug plan premiums.

### Explanation

Timing of Rebates – Plans typically collect rebates from the PBM quarterly or semi-annually, which creates a lag between when rebates are earned and when the plan receives the rebate payment.

Credibility – Some plans may not have sufficient experience to use when projecting future claims.

Integrated Plans – Many plans integrate the medical and drug benefit designs.

Fixed Cost Leveraging – Trend in plan liability will be greater than the trend in allowed costs whenever deductibles or copays are part of the plan design.

### Examiner Report

Many candidates listed important rating factors instead of the analytic pricing considerations requested. Both appear in the same chapter of the Group Insurance text.

## Part c (2 points)

Quantum is analyzing the drug portion of its Individual and Small Group Grandfathered Plans.

You are given:

- Vaccine fee is \$0
- Sales tax is 0%
- All prescriptions are filled in-network
- Exhibits 1 and 2 below

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh101-ghdpc-2020f-q2-1.png)

Exhibit 2 - Rx Information

|  |  | 2017 | 2018 | 2019 |
|---|---|---|---|---|
| Average Wholesale Price | Generic | \$45 | \$50 | \$55 |
| Average Wholesale Price | Preferred Brand | \$200 | \$190 | \$205 |
| Average Wholesale Price | Non-Preferred Brand | \$235 | \$245 | \$250 |
| Average Wholesale Price | Specialty | \$2,585 | \$2,675 | \$2,700 |
| Discounts | Generic | 70% | 75% | 75% |
| Discounts | Preferred Brand | 15% | 20% | 25% |
| Discounts | Non-Preferred Brand | 10% | 12% | 15% |
| Discounts | Specialty | 8% | 8% | 10% |
| Dispensing Fees | Generic | \$1.50 | \$1.50 | \$2.00 |
| Dispensing Fees | Preferred Brand | \$1.50 | \$1.50 | \$2.00 |
| Dispensing Fees | Non-Preferred Brand | \$1.50 | \$1.50 | \$2.00 |
| Dispensing Fees | Specialty | \$1.50 | \$1.50 | \$2.00 |

Calculate the change in plan liability from 2018 to 2019 for the generic drug tier. Show your work.

### Explanation

2018 Ingredient Cost = (100% - Discount) X AWP

= (1 - 0.75) x 50 = 12.50

2018 Allowed Amount = Ingredient Cost + Dispensing Fee + Vaccine Fee + Sales Tax

= 12.50 + 1.50 + 0 + 0 = 14.00

2018 Expected Plan Liability = Allowed Amount – Effective Cost Share

= 14.00 – 10 = 4.00

2019 Ingredient Cost = (100% - Discount) X AWP

= (1 - 0.75) x 55 = 13.75

2019 Allowed Amount = Ingredient Cost + Dispensing Fee + Vaccine Fee + Sales Tax

= 13.75 + 2 + 0 + 0 = 15.75

2019 Expected Plan Liability = Allowed Amount – Effective Cost Share

= 15.75 – 10 = 5.75

Expected Plan Liability Change = 2019 Expected Plan Liability - 2018 Expected Plan Liability

= 5.75 – 4.00 = 1.75

### Examiner Report

Candidates generally performed well on part (c). Common mistakes included using the wrong assumptions (discount, copay, or dispensing fee) from the case study or applying the discount incorrectly.

## Part d (2 points)

On December 1, 2018 the average wholesale price of the specialty drug tier increased to the 2019 level.

Calculate the price protection rebate required to maintain the same net plan liability for the remainder of 2018. Show your work.

### Explanation

Before the Change

Discounted Cost = AWP x (1-Discount) = \$2,675 x (1-0.08) = \$2,461

Member Copay = \$150

Net Plan Liability = Discounted Cost + Dispensing Fee – Member Copay – Price Protection Rebate

+ Sales Tax + Vaccine Fee = \$2,461 +\$1.50 - \$150 - \$0 + \$0 + \$0 = \$2,312.50

After the Change

Discounted Cost = AWP x (1-Discount) = \$2,700 x (1-0.08) = \$2,484

Member Copay = \$150

Net Plan Liability = Discounted Cost + Dispensing Fee – Member Copay – Price Protection Rebate

+ Sales Tax + Vaccine Fee = \$2,484 +\$1.50 - \$150 – Price Protection Rebate + \$0 + \$0 = \$2,312.50

= \$2,335.5 – Price Protection Rebate = \$2,312.50

Price Protection Rebate = \$23

### Examiner Report

Candidate performance on part (d) was mixed. The most common mistake was not realizing that the discount on AWP, the dispensing fee, and the member copay would not change for the final month of 2018.
