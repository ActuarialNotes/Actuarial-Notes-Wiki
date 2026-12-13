---
id: "cia-f1pc-2025s-q3"
exam: "Exam F1PC"
topic: "On-Leveling"
learning_objective: "Pricing – overall rate level indication"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/On-Leveling
  - Concepts/Parallelogram+Method
  - Concepts/Overall+Rate+Level+Indication
  - Concepts/Rate+Change
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-13
  last_checked_by: agent:validate
  content_hash: sha256:53b958869df46ec94d4696b10a1f05636bea90ed5721e16bedd5398adca30d3d
  sources:
    - "CIA Exam F1PC Spring 2025 paper, Q3, pp. 5-6, sha256:f94c120b34326f11e6385a78cf6f0206ac1592f6e51b6dc203d5a8a2d09e650b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Exam.pdf"
    - "CIA Exam F1PC Spring 2025 sample solutions, Q3, sha256:ee512534f15a9c93d2466ac284bc35e628252d8039e959bf57c1f8f92503ae8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Sample%20Solutions.pdf"
    - "CIA Exam F1PC Spring 2025 answer workbook, Q3 tabs, sha256:b5bfc1ce86733541ec51246f95ba6f77985e90741b25371b1eacc5167028e953 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=MemberID-F1PC-Answer%20Sheet.xlsx"
    - "CIA Exam F1PC Spring 2025 sample solutions workbook, Q3 tabs, sha256:c0c390c1e06dde81171a113c0be7ab548a888de129475b8eef723d50671d6df6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=F1PC%20Sample%20Solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/cia-f1pc-2025s-q3.md
---

You are given the following information regarding Accurco Insurance Company, which is looking to uphold growth in annual premium revenue:

- Personal automobile policies are written on an annual basis.

- The proposed effective date of the rate change is October 1, 2025, and rates will be in effect for 12 months.

- The claims department underwent significant changes by hiring more experienced claim adjusters in 2023, which led to increased customer satisfaction.

- The rate change history is as follows:

  - -4% effective July 1, 2023

  - +5% effective October 1, 2024

- The selected premium trend is 1% per annum.

- The following historical data is provided:

| Calendar/ accident year | Earned premiums | Incurred losses and allocated loss adjustment expenses |
|---|---|---|
| 2022 | \$1,000,000 | \$400,000 |
| 2023 | \$1,200,000 | \$550,000 |
| 2024 | \$1,300,000 | \$650,000 |

- Selected loss development factors (LDFs) are as follows:

| Age to ultimate | Selected LDFs |
|---|---|
| 12-Ult | 1.200 |
| 24-Ult | 1.100 |
| 36-Ult | 1.050 |
| 48-Ult | 1.025 |
| 60-Ult | 1.010 |

- Selected annual trends (past and future): frequency: -2%; severity: +8%

- Projected expense ratios:

  - Unallocated loss adjustment expense (ULAE): 4% of ultimate losses and allocated loss adjustment expenses (ALAE)

  - Fixed expense ratio: 10% of premium

  - Variable expense ratio: 20% of premium

- Profit and contingencies provision: 6% of premium

## Part a (2.5 points)

**i.** (1.5 points) Calculate the on-level earned premiums for calendar years 2022, 2023 and
2024. Please use the "F1PC Q3ai" tab in the Excel sheet to provide your answer.

**ii.** (0.5 points) Briefly discuss the main assumption underlying your on-level calculations performed in (i). Please use the textbox in Brightspace to provide your answer.

**iii.** (0.5 points) Suggest a more precise method of calculating on-level earned premiums, and discuss data requirements. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

Assuming policies are written and earned evenly, the parallelogram method to on-level will be used.

|  |  |  |  | Weights |  |  |  |  |  |  |  |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Calendar/accident year | Rate Change | Effective Date of Rate Change | Rate Level Relative Value | A | B | C | D | E | F | G | Weighted Average Rates |
| 2022 | 0% |  | 1 | 1 |  |  |  |  |  |  | 1 |
| 2023 | -4% | July 1, 2023 | 0.96 |  | 0.875 | 0.125 |  |  |  |  | 0.995 |
| 2024 | 5% | October 1, 2024 | 1.008 |  |  |  | 0.125 | 0.84375 | 0.03125 |  | 0.9665 |

2022

2023

|  |  | 2024 |  |  |  |  |
|---|---|---|---|---|---|---|
|  |  | D |  |  |  |  |
|  |  |  | E |  |  |  |
|  |  |  | 0.960 |  | 1.008 |  |
|  | C |  |  | F |  | H |
| July 1, 2023 |  |  | October 1, 2024 |  |  |  |
| -4% Rate change |  |  | +5% Rate change |  |  |  |

2024

G

A

1

B

| Calendar/accident year | On-level factor | On-level earned premiums |
|---|---|---|
| 2022 | 1.0080 | \$1,008,000 |
| 2023 | 1.0131 | \$1,215,678 |
| 2024 | 1.0429 | \$1,355,820 |

**(ii)**

My assumptions are, for using the parallelogram method, that the policies are written evenly over the experience period and that the exposures are earned evenly over the policy term.

**(iii)**

A more precise method to use would be the extension of exposures method where every policy written are re-rated at current rates. For this we would need all the policies written in the years of the analysis (2022, 2023, and 2024) with all the variables used to calculate the premiums along with the current rate factors for these variables.

## Part b (4.5 points)

Calculate the indicated rate change, clearly showing all steps, and briefly document all assumptions and decisions. Please use the "F1PC Q3b" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

| AY | cdf | ult losses incl ALAE | trending period | trended losses incl ALAE | onlvl EP | trended onlvl EP | LR | weight |
|---|---|---|---|---|---|---|---|---|
| 2022 | 1.050 | 420,000.00 | 51 | 534578.0 | 1,008,000 | 1,051,541 | \$0.51 | 20% |
| 2023 | 1.100 | 605,000.00 | 39 | 727557.5 | 1,215,678 | 1,255,634 | \$0.58 | 35% |
| 2024 | 1.200 | 780,000.00 | 27 | 886251.0 | 1,355,820 | 1,386,517 | \$0.64 | 45% |

| trending period from 7/1/20XX to 10/1/2026 (avg acc dates) |  |
|---|---|
| frequency trend | -0.02 |
| severity trend | 0.08 |
| pure premium trend | 0.0584 |

premium trend: 0.01

| average LR | 0.5921136912 |
|---|---|
| ULAE | 0.04 |
| LR incl ULAE | 0.6157982389 |

| variable expenses | 0.2 |
|---|---|
| fixed expenses | 0.1 |
| profit | 0.06 |

PCR: 0.636618913

indicated rate change: -3.27%

assumptions:

- assuming the analysis is conducted on 12/31/2024

- assuming full credibility of data

- more weight on more recent years as they are probably more representative of future

## Part c (2 points)

Write Accurco's CEO a memo of approximately 150 words that includes the rationale for the proposed rate change, including three considerations in support of this rate change. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

As you might know, we have made a quick analysis of our situation in terms of ratemaking at Accurco.
With the data that was presented to us, I propose a rate change of -5% for the proposed effective date of October 1, 2025. The analysis made it clear that our premiums were a bit too high (around 8%) in regards to our losses and expenses. Since we have gone through significant changes in 2023 by hiring more experienced claim adjusters, our expenses might increase. By applying a 5% rate reduction, we will reduce premiums and attract new insureds as well as keeping a small buffer in case our expenses increase. It would be interesting to look out for more credible data such as competitors' data or industry data before making a final decision. This way, we would make sure everything is in order for October
2025. Thank you.
