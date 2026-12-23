---
id: "gh101-ghdpc-2021f-q2"
exam: "Exam GH-101"
originally_exam: "Exam GHDPC"
topic: "Medical Cost Trend"
learning_objective: "Manual Rates"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Medical+Cost+Trend
  - Concepts/Actual+vs+Expected+Analysis
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1870273d8170e79b59cbc4f1d765b187c7f1bc17f58f0d2afce687e7b126e12d
  sources:
    - "SOA Exam GH 101 curated past questions, GHDP-C, Fall 2021, Q2, pp. 18-20, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf"
    - "SOA Exam GH 101 curated past solutions, GHDP-C, Fall 2021, Q2, pp. 21-25, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf"
    - "SOA Exam GH 101 curated workbook, tabs LO2 Q5 and LO2 A5, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gh-101/gh101-ghdpc-2021f-q2.md
---

You are a large group pricing actuary at RST Health Insurance.

## Part a (1 point)

Describe the following components of core cost trend and provide an example for each.

(i) Unit cost trend

(ii) Severity

(iii) Mix of services

### Explanation

(i) The year-over-year change in the cost of a fixed basket of services, holding utilization constant. It is similar to a Consumer Price Index (CPI) calculation, a common measure of inflation. For example, a provider increases their physician fee schedules for a visit by 5% in order to keep pace with inflation.

(ii) Severity: This part refers to the change in the intensity of treatment. An example would be a shift away from 15-minute office visits to more 30-minute office visits.

(iii) Component refers to high-level changes such as the overall distribution between inpatient, outpatient, professional, and other services. Because of the complexity involved in analyzing all possible changes due to mix of services, it is often thought of as a balancing item. An example would be an overall shift in utilization from Inpatient settings to Outpatient settings.

**Additional Answer:**

(iii) The mix component measures the impact from the changes in utilization and the changes in cost per service NOT being independent across service category. An example would be if cost per service increase was 5% for all service categories except for inpatient services AND utilization/1,000 increased 3% for all service categories except for inpatient services. Because inpatient services have different cost per service and utilization/1,000 changes than all of the other service categories, this will cause the mix component to become none zero.

### Examiner Report

Most candidates were able to describe the trend components and provide examples.

## Part b (2 points)

You are given:

| Medical Category | Medical Subcategory | 2020 (Actual): Utilization per 1,000 | 2020 (Actual): Cost Per Service | 2021 (Projected): Utilization per 1,000 | 2021 (Projected): Cost Per Service |
|---|---|---|---|---|---|
| Hospital Services | Inpatient - Medical | 100 | 4,000 | 110 | 4,100 |
| Hospital Services | Inpatient - Surgical | 80 | 9,000 | 85 | 9,100 |
| Hospital Services | Inpatient - Maternity | 25 | 3,500 | 35 | 3,600 |
| Hospital Services | Inpatient - Mental Health | 20 | 1,000 | 25 | 1,050 |
| Hospital Services | Inpatient - Other | 20 | 600 | 25 | 620 |
| Hospital Services | Outpatient - ER | 150 | 1,200 | 155 | 1,220 |
| Hospital Services | Outpatient - Radiology | 300 | 600 | 195 | 610 |
| Hospital Services | Outpatient - Pathology | 350 | 200 | 355 | 220 |
| Hospital Services | Outpatient - Surgery | 120 | 3,400 | 125 | 3,450 |
| Hospital Services | Outpatient - Other | 500 | 250 | 520 | 260 |
| Physician Services | Office Visit - 15 minutes | 5,300 | 60 | 5,350 | 70 |
| Physician Services | Office Visit - 30 minutes | 2,800 | 80 | 2,805 | 85 |
| Physician Services | Other | 170 | 300 | 175 | 320 |
| Ancillary Services | Ambulance | 15 | 1,400 | 20 | 1,410 |
| Ancillary Services | Rx | 7,000 | 75 | 7,005 | 80 |
| Ancillary Services | Physical Therapy | 700 | 115 | 705 | 120 |
| Ancillary Services | Other | 120 | 200 | 125 | 200 |

Calculate the components of core cost trend for 2021. Show your work.

### Explanation

| Column | Description |
|---|---|
| A | 2020 Utilization/1000 |
| B | 2020 Cost Per Service |
| C | 2021 Projected Utilization/1000 |
| D | 2021 Projected Cost Per Service |
| E | 2020 Utilization Weight |
| F | 2021 Utilization Weight |

| | | | | | | |
|---|---|---|---|---|---|---|
| Column: | A | B | C | D | E | F |
| | 2020 | | 2021 | | 2020 | 2021 |
| Medical Subcategory | Given | Given | Given | Given | =A/(Sum of Col A) | =C/(Sum of Col C) |
| Inpatient - Medical | 100 | 4,000 | 110 | 4,100 | 0.6% | 0.6% |
| Inpatient - Surgical | 80 | 9,000 | 85 | 9,100 | 0.5% | 0.5% |
| Inpatient - Maternity | 25 | 3,500 | 35 | 3,600 | 0.1% | 0.2% |
| Inpatient - Mental Health | 20 | 1,000 | 25 | 1,050 | 0.1% | 0.1% |
| Inpatient - Other | 20 | 600 | 25 | 620 | 0.1% | 0.1% |
| Outpatient - ER | 150 | 1,200 | 155 | 1,220 | 0.8% | 0.9% |
| Outpatient - Radiology | 300 | 600 | 195 | 610 | 1.7% | 1.1% |
| Outpatient - Pathology | 350 | 200 | 355 | 220 | 2.0% | 2.0% |
| Outpatient - Surgery | 120 | 3,400 | 125 | 3,450 | 0.7% | 0.7% |
| Outpatient - Other | 500 | 250 | 520 | 260 | 2.8% | 2.9% |
| Office Visit - 15 minutes | 5,300 | 60 | 5,350 | 70 | 29.8% | 30.0% |
| Office Visit - 30 minutes | 2,800 | 80 | 2,805 | 85 | 15.8% | 15.7% |
| Other | 170 | 300 | 175 | 320 | 1.0% | 1.0% |
| Ambulance | 15 | 1,400 | 20 | 1,410 | 0.1% | 0.1% |
| Rx | 7,000 | 75 | 7,005 | 80 | 39.4% | 39.3% |
| Physical Therapy | 700 | 115 | 705 | 120 | 3.9% | 4.0% |
| Other | 120 | 200 | 125 | 200 | 0.7% | 0.7% |

|  |  | Formula |
|---|---|---|
| Unit Cost Trend | 4.50% | =(SUMPRODUCT of columns D & E) / (SUMPRODUCT of columns B & E) - 1 |
| Severity | 2.87% | =(SUMPRODUCT of columns B & F) / (SUMPRODUCT of columns B & E) - 1 |
| Service Mix (Balancing) | -0.05% | =(1+Core Cost Trend) / ((1+Unit Cost Trend)\*(1+Severity Trend))-1 |
| Core Cost Trend | 7.45% | =((SUMPRODUCT of columns C & D)/sum(D)) / ((SUMPRODUCT of columns A & B)/sum(B)) - 1 Or =(SUMPRODUCT of columns F & D) / (SUMPRODUCT of columns E & B) - 1 |

> [!note] Editor's note
> The first formula for the core cost trend should divide by the utilization columns, sum(C) and sum(A), not sum(D) and sum(B). The 7.45% is right.

### Examiner Report

Candidates struggled to calculate the components of core cost trend. Many candidates were unable to calculate Severity (a cost trend component calculated using changes in utilization weights) and Core Utilization (higher-level adjustments based on economic impacts, workdays/holidays, and pent-up demand). Partial credit was given to candidates who were able to demonstrate the key concepts of each component, holding utilization constant to calculate unit cost, holding unit cost constant to calculate severity, and calculating service mix as a balancing item.

## Part c (3 points)

You are given:

| Day Counts | | | |
|---|---|---|---|
| | 2020 | 2021 | Weight |
| Weekdays | 252 | 251 | 1.00 |
| Weekends and Holidays | 114 | 114 | 0.45 |

| Trend Component | 2021 Impact |
|---|---|
| Benefit Changes | 0.5% |
| Capitation Impact | 0.1% |
| Clinical Program Changes | -0.2% |
| Demographic Changes | 0.3% |
| Geographic Changes | 0.5% |
| Leveraging | 0.5% |
| Network Changes | 0.3% |
| One-Time Pandemic Adjustment | 2.0% |

Calculate the components of the final trend projection and complete the table below. Show your work.

| Trend Component | Projected 2021 Trend |
|---|---|
| Core Cost Trends | |
| Core Utilization Trends | |
| One-Time Changes | |
| Population Shifts | |
| Structural Changes | |
| Alternative Payment Models | |
| Allowed Trend | |
| Leveraging | |
| Net Paid Trend | |

### Explanation

| | Day Counts | | |
|---|---|---|---|
| | 2020 | 2021 | Weights |
| Weekdays | 252 | 251 | 1.00 |
| Weekends and Holidays | 114 | 114 | 0.45 |

| | |
|---|---|
| Weighted Sum, 2020 | 303.3 =252\*1.00+114\*0.45 |
| Weighted Sum, 2021 | 302.3 =251\*1.00+114\*0.45 |

Workday Trend Impact -0.3% =302.3/303.3-1

| Trend Component | Projected 2021 Trend | Source | Formula |
|---|---|---|---|
| Core Cost Trends | 7.45% | candidate answer from part (b) | =(1+Unit Cost)\*(1+Severity)\*(1+Service Mix)-1 |
| Core Utilization Trends | -0.3% | calculated using Day Counts table | calculation shown above |
| One-Time Changes | 2.0% | given in question | One-Time Pandemic Adjustment |
| Population Shifts | 0.8% | calculated from question | Product of Demographic Changes & Geographic Changes =(1+.003)\*(1+0.005)-1 |
| Structural Changes | 0.6% | calculated from question using Benefit, Clinical, Network components | Product of Benefit Changes & Clinical Program Changes & Network Changes =(1+0.005)\*(1- 0.002)\*(1+0.003)-1 |
| APM Trend Impact | 0.1% | given in question | Capitation Impact |
| Allowed Trend | 10.9% | calculated using above components | =(1+0.745) \* (1-0.003) \* (1+.020) \* (1+0.008) \* (1+0.006) \* (1+0.001) - 1 |
| Leveraging | 0.5% | given in question | Expected Impact of Leveraging |
| Net Paid Trend | 11.44% | calculated using components in this table | =(1+0.109)\*(1+0.005)-1 |

### Examiner Report

Candidate performance on this part was mixed. Many candidates were able to calculate the workday adjustment. Credit for Core Cost Trends was given based on each candidate's calculation from part (b). Partial credit was given to candidates who summed trends rather than using multiplicative factors.

## Part d (2 points)

In February 2022, RST's Chief Actuary asks you to validate the prior pricing trend estimates. You are given the following revised 2021 trend estimates:

| Trend Component | Revised 2021 Estimate |
|---|---|
| Core cost trends | 3.40% |
| Core utilization trends | 3.00% |
| One-time changes | 3.00% |
| Structural changes | 0.50% |
| Population shifts | 0.50% |
| Capitation trend impact | 0.20% |
| Leveraging | 0.6% |

(i) Calculate the revised 2021 trend. Show your work.

(ii) Explain differences between the projected and current estimates.

### Explanation

| Trend Component | Projected 2021 Trend | Revised 2021 Estimate | Difference |
|---|---|---|---|
| Core Cost Trends | 7.4% | 3.4% | -4.0% |
| Core Utilization Trends | -0.3% | 3.0% | 3.3% |
| One-Time Changes | 2.0% | 3.0% | 1.0% |
| Population Shifts | 0.8% | 0.5% | -0.3% |
| Structural Changes | 0.6% | 0.5% | -0.1% |
| APM Trend Impact | 0.1% | 0.2% | 0.1% |
| Allowed Trend | 10.9% | 11.0% | 0.1% |
| Leveraging | 0.5% | 0.6% | 0.1% |
| Net Paid Trend | 11.4% | 11.7% | 0.2% |

The current Allowed trend is within 0.1% of the projected. The net paid trend (11.7%) is just slightly higher than projected (11.4%).

In the allowed trend there are offsetting differences between components. Core cost trends were significantly overstated, which were offset by understated utilization trends.

Core cost trends could have been overstated due to an unforeseen contract negotiation that resulted in a smaller than expected increase in the unit cost trends. There could have also been a systematic overstatement of the core cost trends.

Utilization trends were significantly understated, which may be because they were calculated only using workday and weekend weights. There could have been a new drug introduced or loss of patent protection of an existing drug, resulting in higher-than-expected utilization.

### Examiner Report

Most candidates were able to calculate the current trend estimate and compare it to the projection. Candidate explanations varied with many candidates listing differences in trends without explanation of the overall projection and possible reasons for variance.

## Part e (1 point)

Recommend modifications to improve the trend projection process. Justify your response.

### Explanation

I recommend performing a detailed analysis to calculate utilization trends on a book-of-business level and then using those for all sub-groups. Utilization changes should be tracked over time and should incorporate more than just workdays and weekends/holidays. The detailed study should include a pipeline analysis of new drugs coming to the market or losses of patent protections on existing drugs. This additional detail will help the company understand more about what is driving trend to help make more informed assumptions.

I also recommend developing core cost trends using more than just one year of experience data. Using multiple years of data may help smooth out potential outliers and noise, leading to a more accurate forecast.

### Examiner Report

Candidates needed to provide multiple trend process modifications with justification in order to receive full credit. Credit was given for reasonable answers not included here.
