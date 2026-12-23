---
id: "cia-f3pc-2025s-q6"
exam: "Exam F3PC"
topic: "FCT"
learning_objective: "Stress and scenario testing"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/FCT
  - Concepts/Stress+Testing
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-cia
  content_hash: sha256:c6ea198ad6819d636d97f4f2da017a4ffa81af31447d93133bc406dce3347a67
  sources:
    - "CIA Exam F3PC April 2025 paper, Q6, pp. 8, 10, sha256:a053b7f9f5957bda1ad3e15fe10f0a8b56d9311e85ad8a2eee275bbc177cd768 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Exam.pdf"
    - "CIA Exam F3PC April 2025 sample solutions, Q6, sha256:1573658ee964da66c94bd5928adc25d04444be98eb3ff215a2e7fec73269e39f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Sample%20Solutions.pdf"
    - "CIA Exam F3PC April 2025 sample solutions workbook, Q6 tabs, sha256:3daabf4f3564277062242994d3a47319183838bcd0e67123af7cd50f84a8a7fb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=F3PC%20Sample%20Solutions.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-f3pc/cia-f3pc-2025s-q6.md
---

You are an employee of Stable Insurance Company of Canada (SICC), a small personal property and casualty insurer. As a member of the actuarial team, you are assisting the work of the Appointed Actuary (AA), who is your manager, by running the high loss ratio adverse scenario for this year's financial condition testing (FCT). You have historical SICC data to rely on, along with the following assumptions and guidance provided to you by the AA:

- The table below summarizes the 20-year history of earned premiums and losses that are developed to ultimate levels and trended to the cost level associated with the average accident date of the forecast period.

- Losses and premiums are trended and developed to ultimate levels.
- Losses follow a lognormal distribution.
- A solvency scenario is considered adverse but plausible at the 95th percentile.
- No significant events have occurred in recent years, and business has been stable.

| Year | Losses | Earned premium |
|---|---|---|
| 2005 | 217,048 | 510,700 |
| 2006 | 157,814 | 524,300 |
| 2007 | 199,242 | 529,900 |
| 2008 | 315,910 | 542,800 |
| 2009 | 146,414 | 554,600 |
| 2010 | 91,425 | 575,000 |
| 2011 | 193,906 | 582,300 |
| 2012 | 152,143 | 589,700 |
| 2013 | 297,594 | 601,200 |
| 2014 | 244,858 | 609,100 |
| 2015 | 345,665 | 621,700 |
| 2016 | 477,495 | 655,000 |
| 2017 | 256,610 | 670,000 |
| 2018 | 322,230 | 690,000 |
| 2019 | 351,702 | 702,000 |
| 2020 | 439,440 | 715,700 |
| 2021 | 215,730 | 738,800 |
| 2022 | 404,560 | 747,800 |
| 2023 | 159,490 | 778,000 |
| 2024 | 353,793 | 781,000 |

The FCT base scenario follows SICC's business plan and has already been set up. The base scenario assumes that the loss ratios in the forecast period are equivalent to the all-year historical average, rounded to the nearest percentage.

Projected earned premiums over the forecast period are summarized in the following table.

| Forecast year | 2025 | 2026 | 2027 |
|---|---|---|---|
| Projected earned premium | 800,000 | 825,000 | 855,000 |

The AA of SICC provided guidance on how to perform the work, including how to derive key assumptions as well as the underlying data from which to derive key assumptions. A colleague, who is also an FCIA, will perform an independent review of the FCT, including the adverse loss ratio scenario, and will provide you with feedback and suggestions where applicable. This colleague is not involved with doing the work itself.

## Part a (3 points)

You wish to design a solvency scenario that tests the impact of a sudden increase in business volume in the forecast period.

**(i)** (0.5 points) Describe two potential events that would lead to a sudden change in business volume. Please use the textbox in Brightspace to provide your answer.

**(ii)** (0.5 points) Calculate the historical premium increases. Please use the tab "F3PC Q6(a)(ii)" in the worksheet to provide your answer.

**(iii)** (0.5 points) Comment on the historical premium increases calculated in (i). Please use the textbox in Brightspace to provide your answer.

**(iv)** (1.5 points) After reviewing historical increases, you judgmentally select a premium volume increase of 30%, representing the addition of a new block of business. Explain the design of the solvency scenario, outlining all assumptions, including ripple effects and possible management actions. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

1. Large competitor exits industry. Some new customers will come to SICC

2. Government requirement of new coverage: Customers who opted out of optional coverage before may now come for mandatory coverage.

**(ii)**

| Year | Earned premium | % increase |
|---|---|---|
| 2005 | 510,700 |  |
| 2006 | 524,300 | 2.7% |
| 2007 | 529,900 | 1.1% |
| 2008 | 542,800 | 2.4% |
| 2009 | 554,600 | 2.2% |
| 2010 | 575,000 | 3.7% |
| 2011 | 582,300 | 1.3% |
| 2012 | 589,700 | 1.3% |
| 2013 | 601,200 | 2.0% |
| 2014 | 609,100 | 1.3% |
| 2015 | 621,700 | 2.1% |
| 2016 | 655,000 | 5.4% |
| 2017 | 670,000 | 2.3% |
| 2018 | 690,000 | 3.0% |
| 2019 | 702,000 | 1.7% |
| 2020 | 715,700 | 2.0% |
| 2021 | 738,800 | 3.2% |
| 2022 | 747,800 | 1.2% |
| 2023 | 778,000 | 4.0% |
| 2024 | 781,000 | 0.4% |
|  | Avg increase | 2.3% |
|  | Total increase | 53% |

**(iii)**

Historical premium has increased an average of 2.3% per year. There was never a year over year decrease. This aligns roughly with 2% increases in inflation in Canada. Seems reasonable given the book of business is stable.

**(iv)**

Assume +15% from new customers due to competitor exit. Assume a further +15% in premium volume due to the now mandatory coverage.

Ripple effects: less favourable loss experience on new business, shift in porfolio mix since new business has different average premium and now we have a shift in mandatory to optinal coverage ratios. Increased reisnurance held costs.

Management actions: Undewrting actions (restrictions on new business) in unprofitable areas. Rate increases where possible. Review distribution channels, reduce advertising expenses.

## Part b (2 points)

In addition to the solvency scenario, your manager asked you to test a going concern scenario on business volume increase. Your manager did not provide any additional information.

**(i)** (0.5 points) Explain the key differences between a going concern scenario and a solvency scenario when testing an increase in business volume. Comment on the percentile ranking of the stressed assumption, the duration of the time horizon and whether the deterioration of the stressed assumption is sudden or gradual. Please use the textbox in Brightspace to provide your answer.

You now wish to design a going concern scenario that tests the impacts of business volume increase in the forecast period.

**(ii)** (0.75 points) Perform all necessary calculations to produce the assumptions for the going concern scenario. Please use the tab "F3PC Q6(b)(ii)" in the worksheet to provide your answer.

**(iii)** (0.75 points) Explain the design of the solvency scenario, outlining all assumptions, including ripple effects and possible management actions. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

- Going concern scenario is more likely to occur and/or less severe. It could include risks not considered in solvency scenarios. Going concern is at least the 90th percentile while adverse is at least 95th percentile. For the same risk, both can use the same time horizon and going concern can be a more gradual deterioration in the stressed assumption.

**(ii)**

| Rank | Year | Losses | Earned premium | YoY |
|---|---|---|---|---|
|  | 2005 | 217,048 | 510,700 |  |
| 14 | 2006 | 157,814 | 524,300 | 2.66% |
| 2 | 2007 | 199,242 | 529,900 | 1.07% |
| 13 | 2008 | 315,910 | 542,800 | 2.43% |
| 11 | 2009 | 146,414 | 554,600 | 2.17% |
| 17 | 2010 | 91,425 | 575,000 | 3.68% |
| 4 | 2011 | 193,906 | 582,300 | 1.27% |
| 5 | 2012 | 152,143 | 589,700 | 1.27% |
| 8 | 2013 | 297,594 | 601,200 | 1.95% |
| 6 | 2014 | 244,858 | 609,100 | 1.31% |
| 10 | 2015 | 345,665 | 621,700 | 2.07% |
| 19 | 2016 | 477,495 | 655,000 | 5.36% |
| 12 | 2017 | 256,610 | 670,000 | 2.29% |
| 15 | 2018 | 322,230 | 690,000 | 2.99% |
| 7 | 2019 | 351,702 | 702,000 | 1.74% |
| 9 | 2020 | 439,440 | 715,700 | 1.95% |
| 16 | 2021 | 215,730 | 738,800 | 3.23% |
| 3 | 2022 | 404,560 | 747,800 | 1.22% |
| 18 | 2023 | 159,490 | 778,000 | 4.04% |
| 1 | 2024 | 353793 | 781000 | 0.39% |

| 10th biggest premium increase YoY | Year | YoY premium increase |
|---|---|---|
| 10 | 2015 | 2.07% |
| 11 | 2009 | 2.17% |
| 12 | 2017 | 2.29% |
| 13 | 2008 | 2.43% |
| 14 | 2006 | 2.66% |
| 15 | 2018 | 2.99% |
| 16 | 2021 | 3.23% |
| 17 | 2010 | 3.68% |
| 18 | 2023 | 4.04% |
| 19 | 2016 | 5.36% |

18.000 · vaR90% · 4.04%

| Going concern | 2025 | 2026 | 2027 |
|---|---|---|---|
| Premiums | 812540.7863 | 845355.3514 | 879495.1369 |

**(iii)**

\*IF question means GOING CONCERN scenario\*

If solvency scenario is +30% premium increase, for Going concern we will assume a premium in-crease of 15% that gradually increases by 5% each year. Note: +5% each year is significantly than higher than the average 2.3% per year calculated on historical premium changes. We will assume +5% per year corresponds to a 90th percentile.

Projected losses would increased by 5% per year as well, commensurate with the business growth.

Ripple effects: shift in porfolio mix since new business has different average premium and now we have a shift in mandatory to optinal coverage ratios.

Corrective management actions: Undewriting actions (restrictions on new business) in unprofita-ble areas. Review distribution channels, reduce advertising expenses.

\*IF question means SOLVENCY scenario\*

Assume +15% from new customers due to competitor exit. Assume a further +15% in premium volume due to the now mandatory coverage.

Ripple effects: less favourable loss experience on new business, shift in portfolio mix since new business has different average premium and now we have a shift in mandatory to optional coverage ratios. Increased reinsurance held costs.

Management actions: Underwriting actions (restrictions on new business) in unprofitable areas. Rate increases where possible. Review distribution channels, reduce advertising expenses.
