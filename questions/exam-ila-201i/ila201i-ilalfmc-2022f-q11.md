---
id: "ila201i-ilalfmc-2022f-q11"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "Regulatory Capital"
learning_objective: "Capital Management"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Regulatory+Capital
  - Concepts/Mortality+Risk
  - Concepts/Risk+Diversification
points: 13
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:71549b96647c9ce06dd618015908721249b01d0be20398b575e70622ef002a1d
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 89–92, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 160–163, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs F22 Q11(a) Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2022f-q11.md
---

## Part a (9 points)

MNG, a Canadian Life Insurance Company, has two blocks of individual life insurance policies, Business A and Business B.

You are given the following information:

Abbreviations:

PV: Present Value; BE: Best Estimate; BEL: Best Estimate Liability; CF: Cashflows

| Designation of risk | Business A | Business B |
|---|---|---|
| Mortality risk | Death-supported | Life-supported |
| Lapse risk | Lapse-supported | Lapse-sensitive |

| PVs at 5.3% discount rate | Business A | Business B |
|---|---|---|
| BE CF | 1,070 | -210 |
| Padded CF | 1,075 | -205 |

| Shock to BE mortality assumption in all policy years | BEL Business A | BEL Business B |
|---|---|---|
| +25% | 980 | -160 |
| +19.6% | 1,000 | -175 |
| +14.8% | 1,030 | -184 |
| -25% | 1,100 | -200 |
| -15% | 1,115 | -220 |
| -8.7% | 1,130 | -240 |
| 0% + 1 additional death per thousand | 1,069 | -200 |

| Shock to BE mortality improvement assumption | BEL Business A | BEL Business B |
|---|---|---|
| - 75% for 25 years, followed by -100% (i.e. no mortality improvement) thereafter. | 1,050 | -196 |
| +75% at all policy years | 1095 | -220 |

| Shock to BE lapse assumption | BEL Business A | BEL Business B |
|---|---|---|
| ±30% in all policy years | 1,085 | 15 |
| ±60% in the first year | 1,072 | -160 |
| ±30% in the first year | 1,071 | -180 |
| -40% in the first year | 1,080 | -245 |
| +20% in the first year followed by a permanent +10% in all subsequent policy years | 1,075 | -200 |
| An absolute addition of 20% to the lapse rate in the first policy year | 1,055 | -185 |

| Other Values | Business A | Business B |
|---|---|---|
| Standard deviation of the upcoming year's projected net death claims | 1.5 | 1.2 |
| The following year's net expected claims | 13 | 17 |
| Total net actuarial liability for all policies | 1,500 | -90 |
| Total net face amount for all policies | 1,100 | 10,600 |

(i) (4 points) Calculate the mortality risk solvency buffer for the company, without diversification credit between life-supported and death-supported business.

(ii) (2 points) Calculate the diversification credit between life-supported and death-supported business

(iii) (3 points) For the company:

- Calculate the lapse risk solvency buffer
- Calculate the expense risk solvency buffer

### Explanation

(i)

| | Business A | Business B |
|---|---|---|
| Mortality risk | Death-supported | Life-supported |
| Calculate the individual volatility component for Business A & B: | Required capital for volatility risk (RC\_vol) = 2.7 \* Standard deviation of the upcoming year's projected net death claims \* NAAR/net face amount | |
| | =2.7\*1.5\*(1100-1500)/1100 = -1.4727 | =2.7\*1.2\*(10,600-(-90))/10,600 = 3.2675 |
| Shock on base mortality for level risk | -15% | Min (25%, 11%+20% x RC\_vol /The following year's net expected claims) |
| | | =Min (25%, 11%+20%\*3.2675/17)=14.84% |
| Required capital for level risk | = 1115-1070 = 45 | = -184 - (-210) = 26 |
| Shock on mortality improvement for trend risk | +75% at all policy durations | - 75% for 25 years, followed by -100% (i.e. no mortality improvement) thereafter. |
| Required capital for trend risk | = 1095 - 1070 = 25 | = -196 - (-210) = 14 |
| Catastrophe Shock | 0% + 1 additional death per thousand | |
| Required capital for catastrophe risk for A&B | = 1069 -1070 = -1 | =-200-(-210) = 10 |
| Mortality risk solvency buffer for A & B | Mortality risk RC = sqrt(RCcat^2+RCvol^2)+RClevel+RCtrend | |
| | =sqrt((-1+10)^2+(-1.4727+3.2675)^2)+(45+26)+(25+14) = 119 | |

(ii)

| | Business A | Business B |
|---|---|---|
| Calculate the Required Capital | Required capital for level risk + Required Capital for trend risk | |
| | = 45+25 = 70 | = 26+14 = 40 |
| Calculate $\mathrm{RC}_{\mathrm{Aggregate}}$ | sqrt(Life Supp RC ^2 + Death Supp RC ^2 - 1.5\*LifeRC\*DeathRC) | |
| | =sqrt(40^2+70^2-1.5\*40\*70) = 48 | |
| Diversification Credit | =70+40-48 = 62 | |

(iii)

| | Business A | Business B |
|---|---|---|
| Lapse risk | Lapse-supported | Lapse-sensitive |
| Shock on lapse for level risk and trend risk | ±30% in all policy years | |
| Required capital for level risk and trend risk | =1085-1070 = 15 | =15-(-210) = 225 |
| Shock on lapse for volatility risk | ±60% in the first year - ±30% in the first year | |
| Required capital for volatility risk | =1072-1071 = 1 | = -160-(-180) = 20 |
| Shock on lapse for catastrophe risk | -40% in the first year | An absolute addition of 20% to the lapse rate in the first year only |
| Required capital for catastrophe risk | = 1080-1070 = 10 | =-185-(-210) = 25 |
| Lapse risk solvency buffer | = sqrt(RC vol^2 + RC cata^2) + RC level& trend | |
| | =sqrt(1^2+10^2)+15 = 25 | =sqrt(20^2+25^2)+225 = 257 |
| Lapse risk solvency buffer for the company | =25+257 = 282 | |

| Shock on expense | +20% in the first year followed by a permanent +10% in all subsequent policy years | |
|---|---|---|
| Expense risk solvency buffer | = 1075-1070 = 5 | =-200-(-210) = 10 |
| Expense risk solvency buffer for the company | = 5 +10 = 15 | |

### Examiner Report

This question tested the candidates' knowledge and application of LICAT.

Candidates generally did well on this part of the question. Candidates generally demonstrated understanding of the concepts of required capital and were able to apply the appropriate shocks to calculate the solvency buffer. However, many candidates were not able to calculate the individual volatility component correctly and determine the correct the level risk shock for Business B as it was a Life-supported business.

## Part b (4 points)

Assume that:

- All policies are individually underwritten Canadian life business
- Tax rate = 20%
- No change in negative reserve reduction limit

You are given the three following independent events:

- Event 1: Negative reserve changed from 1000 to 1200. No change in net reserve.
- Event 2: Credit spread PfAD increased by 20.
- Event 3: Interest rate PfAD increased by 30.

Describe the impact on the following for each independent event:

(i) Total LICAT ratio

(ii) Tier 1 capital ratio

### Explanation

Total LCAT Ratio:

- Event 1:

No impact on Total LICAT ratio as negative reserve is subtracted from Tier 1 available capital and added back to Tier 2 available capital. Hence, there is no impact to total available capital.

- Event 2:

Increase in credit spread PfAD results in an after-tax loss of \$20M x (1-20%) = \$16M. Credit spread PfAD is not included in the surplus allowance. Hence, no offsetting impact to the after-tax loss. This causes total LICAT ratio to decrease.

- Event 3:

Increase in risk-free PfAD results in an after-tax loss of \$30M x (1-20%) = \$24M, but 100% Risk-free rate PfAD is included in the surplus allowance for the total LICAT ratio calculation. Hence, the numerator in the LICAT formula is going to change by -\$24M + 100% x 30M = \$6M. Therefore, the Total LICAT ratio will increase.

Tier 1 Capital Ratio:

- Event 1:

Tier 1 ratio should decrease as negative reserves are deducted from Tier 1 available capital.

- Event 2:

Increase in credit spread PfAD results in an after-tax loss of \$20M x (1-20%) = \$16M. Credit spread PfAD is not included in the surplus allowance. Hence, no offsetting impact to the after-tax loss. This causes Tier 1 ratio to decrease.

- Event 3:

Increase in risk-free PfAD results in an after-tax loss of \$30M x (1-20%) = \$24M, but only 70% Risk-free rate PfAD is included in the surplus allowance for the Tier 1 ratio calculation. Hence, the numerator in the Tier 1 formula is going to change by -\$24M + 70% x 30M = (\$3M). Therefore, the Tier 1 ratio will decrease.

### Examiner Report

Candidates were generally able to quantify the impact under Event 1. Few candidates demonstrated enough knowledge on Events 2 and 3. A common error was not considering the tax impacts. One of the key concepts was to identify which PfAD should be included in the Surplus Allowance, but few candidates were able to make the correct decisions.
