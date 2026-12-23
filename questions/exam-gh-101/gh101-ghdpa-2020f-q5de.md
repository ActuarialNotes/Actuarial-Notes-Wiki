---
id: "gh101-ghdpa-2020f-q5de"
exam: "Exam GH-101"
originally_exam: "Exam GHDPA"
topic: "Experience Rating"
learning_objective: "Underwriting and Funding"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Experience+Rating
  - Concepts/Claim+Pooling
  - Concepts/Funding
  - Concepts/Medical+Cost+Trend
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:43c1c0fee2b4b17be1a179363ef57d6ea6c8675b236b473be74c375ec20181e5
  sources:
    - "SOA Exam GH 101 curated past questions, GHDP-A, Fall 2020, Q5de, pp. 92-93, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf"
    - "SOA Exam GH 101 curated past solutions, GHDP-A, Fall 2020, Q5de, pp. 123-124, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf"
    - "SOA Exam GH 101 curated workbook, tabs LO3 Q17 and LO3 A17, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gh-101/gh101-ghdpa-2020f-q5de.md
---

You are the consulting actuary at Skyfall assigned to Royale Health.

Royale Health offers coverage options for large group employers, including fully insured options and administrative services only (ASO) options. Health coverage plan options offered by Royale Health include medical and prescription plans. Various exhibits from Royale's rate manual are provided below:

| Exhibit 1 - Non-Claim Expenses (2020) | |
|---|---|
| General Administration | 7.2% |
| Profit Margin | 3.0% |
| Premium Tax | 1.8% |
| ACA Health Insurer Tax | 2.0% |
| Broker Load | 1.5% |

Exhibit 2 - Manual Claim Costs PMPM (Q1 2020)

| Plan | Product Type | Manual Rate |
|---|---|---|
| PPO500 | PPO | \$399.50 |
| PPO1000 | PPO | \$370.15 |
| PPO2000 | PPO | \$320.20 |
| HDHP2500 | HDHP | \$260.25 |
| HDHP3000 | HDHP | \$238.50 |
| HDHP3500 | HDHP | \$215.20 |

Exhibit 3 - Calendar Year Trend Factors

| Calendar Year | Allowed Medical Trend | Allowed Pharmacy Trend |
|---|---|---|
| 2018 | 10.90% | 4.50% |
| 2019 | 6.70% | 8.10% |
| 2020+ | 5.50% | 9.20% |

Abeesee Company is fully insured with Royale Health. You have been asked to revise the pricing of its plan. Consider the 2018 experience is fully credible.

You are given the following email:

\*\*Royale Health Email\*\*

| | |
|---|---|
| From: | Le Chiffre &lt;lechiffre@RoyaleHealth.com> |
| To: | You &lt;JB007@Skyfall.com> |
| Sent: | March 21, 2020 |

Subject: Medical Renewal

The renewal of Abeesee Company, one of our important clients, is due on July 1st. I have attached the past experience of its PPO500 plan for your review.

Thanks, Le Chiffre

| | Jan 1, 2017 – Dec 31, 2017 | Jan 1, 2018 – Dec 31, 2018 | Jan 1, 2019 – Dec 31, 2019 |
|---|---|---|---|
| Paid Premium Per Member Per Month (PMPM) | \$275 | \$300 | \$325 |
| Average Number of Insured Members | 4,106 | 4,118 | 4,378 |
| Paid Premiums (in \$000) | \$13,550 | \$14,825 | \$17,075 |
| Paid Claims (in \$000) | \$11,125 | \$12,750 | \$13,950 |
| IBNR Balance at end of period (in \$000) | \$125 | \$625 | \$1,300 |
| Pooled Premiums (in \$000) | \$1,152 | \$1,260 | \$1,451 |
| Pooled Claims (in \$000) | \$275 | \$550 | \$625 |

| Additional information | |
|---|---|
| Paid Premium PMPM from Jan 1, 2019 to Dec 31, 2019 | \$325.00 |
| Pooled Premium PMPM from Jan 1, 2019 to Dec 31, 2019 | \$30.25 |
| Pooled Premium PMPM from Jan 1, 2020 to Dec 31, 2020 | \$33.00 |
| Expected number of insured members for the period from Jan 1, 2020 to Dec 31, 2020 | 4,450 |

## Part d (3 points)

Calculate the renewal rate for January 1, 2020 to December 31, 2020. Show your work.

### Explanation

Using the fully credible 2018 experience:

2018 Paid Premiums (\$14,825) – Pooled Premiums (\$1,260) = Experience Premiums (13,565)

Paid 2019 Premium PMPM (325.00) – Pooled Premium PMPM (27.62) = 2019 Experience Rate (297.38)

Experience Premiums (13,565) x 2019 Experience Rate (297.38)/2018 Experience Rate (274.50) = Adjusted Premiums (14,696)

Paid Claims (12,750)-Pooled Claims (550) + Change in IBNR (500) = Incurred Claims (12,700)

Incurred Claims (12,700) x 2019 Trend (1.067) x 2020 Trend (1.055) = 14,296

Trended Claims (14,296)/Adjusted Premiums (14,696) = Loss Ratio 97.3%

Loss Ratio (97.3%) x Credibility 100% = 97.3%

General Admin + Profit Margin + Taxes + etc. = 1 - 0.155 = Target Loss Ratio 84.5%

Weighted Loss Ratio (97.3%) / Targeted Loss Ratio (84.5%) - 1 = Renewal Rate Increase (15.1%)

Base Rate 2019 (297.38) \* Renewal Rate Increase (15.1%) + 2020 Pooled Premium (\$33) = Paid Premium 2020 (\$375.37)

Renewal Rate Increase (15.5%) = 2020 Paid Premium (\$375.37) / 2019 Paid Premium (\$325.00) - 1

### Examiner Report

Many candidates received partial credit on part (d). Although trend assumptions were provided in the case study, credit was given for any reasonable trend assumption used in the calculation. Credit was given for each correct step taken regardless of whether earlier steps were missed.

## Part e (1 point)

Recommend whether or not Abeesee should move to a self-insured plan. Justify your response.

### Explanation

Yes, Abeesee should move from an insured basis to a self-insured basis. Abeesee has an experience rate lower than the manual rate, so this group can obtain some savings on premiums based on its own experience. Abeesee would gain some flexibility in plan design, and can avoid some retention items, i.e. the insurer profit margin and premium tax.

### Examiner Report

Candidates generally did well on part (e) with many earning full credit. Credit was given for appropriate rationale for recommendations, including responses not mentioned below. Candidates were able to earn credit regardless of their recommendation if proper justification for the recommendation was provided.
