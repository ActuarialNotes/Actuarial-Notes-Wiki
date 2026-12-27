---
id: "cia-f3pc-2025s-q5"
exam: "Exam F3PC"
topic: "Stress Testing"
learning_objective: "Stress and scenario testing"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Stress+Testing
  - Concepts/FCT
  - Concepts/Lognormal+Distribution
  - Concepts/Peer+Review
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-pc-cia2
  content_hash: sha256:91c653afeb16f4d24fb2087bd99b33d388ce39b0e590440fa8cd70514e2450b0
  sources:
    - "CIA Exam F3PC April 2025 paper, Q5, pp. 8-9, sha256:a053b7f9f5957bda1ad3e15fe10f0a8b56d9311e85ad8a2eee275bbc177cd768 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Exam.pdf"
    - "CIA Exam F3PC April 2025 sample solutions, Q5, sha256:1573658ee964da66c94bd5928adc25d04444be98eb3ff215a2e7fec73269e39f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Sample%20Solutions.pdf"
    - "CIA Exam F3PC April 2025 sample solutions workbook, Q5 tabs, sha256:3daabf4f3564277062242994d3a47319183838bcd0e67123af7cd50f84a8a7fb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=F3PC%20Sample%20Solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/cia-f3pc-2025s-q5.md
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

You wish to design a solvency scenario that tests the impact of a high loss ratio in the forecast period.

**(i)** (0.5 points) Describe two potential events that would lead to a sudden high loss ratio. Please use the textbox in Brightspace to provide your answer.

**(ii)** (1 point) Perform all necessary calculations to produce the assumptions for the solvency scenario. Please use the tab "F3PC Q5(a)(ii)" in the worksheet to provide your answer.

**(iii)** (1.5 points) Explain the design of the scenario, outlining all assumptions, including ripple effects and possible management actions. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

1. Major weather catastrophe. For example a hail storm hitting a major city.

2. Hyperinflation event: Costs for repair and replace skyrocket due to excess inflation.

**(ii)**

| Year | Ln(losses) |  |  | LN(losses) |  |  |
|---|---|---|---|---|---|---|
| 2005 | 12.29 |  | Avg | 12.41 |  |  |
| 2006 | 11.97 |  | SD | 0.4335662217 |  |  |
| 2007 | 12.20 |  | Threshold % | 0.95 |  |  |
| 2008 | 12.66 |  | Threshold \$ | 13.12514457 |  |  |
| 2009 | 11.89 |  |  | Losses |  |  |
| 2010 | 11.42 |  | Threshold \$ | \$501,393 |  |  |
| 2011 | 12.18 |  |  |  |  |  |
| 2012 | 11.93 |  |  |  |  |  |
| 2013 | 12.60 |  |  |  |  |  |
| 2014 | 12.41 |  | Forecast year | 2025 | 2026 | 2027 |
| 2015 | 12.75 |  | Projected earned premium | 800,000 | 825,000 | 855,000 |
| 2016 | 13.08 |  | Avderse losses | 501,393 | 501,393 | 501,393 |
| 2017 | 12.46 |  |  |  |  |  |
| 2018 | 12.68 | Adverse | Loss ratio | 63% | 61% | 59% |
| 2019 | 12.77 |  |  |  |  |  |
| 2020 | 12.99 |  |  |  |  |  |
| 2021 | 12.28 |  |  |  |  |  |
| 2022 | 12.91 |  |  |  |  |  |
| 2023 | 11.98 |  |  |  |  |  |
| 2024 | 12.78 |  |  |  |  |  |

Above are the projected loss ratios under the adverse scenario

**(iii)**

Assumptions: major hail storm hits major city, increasing claim frequency . Inflation also increases (say to 6% instead of the Bank of canada target of 2%). this results in losses representing 95% percentile losses relative to historical.

Ripple effects: potential insolvency of one or more reinsurers, loss of reinsurance for remainder of term, increase in insurance contract liabilities, forced sale or liquidation of assets.

Management corrections: Review reinsurance held coverage terms, implement rate increses, restrict writing in hazard prone areas.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The 501,393 is the 95th percentile of past losses in dollars, held flat for all three years. The book has grown, so the scenario gets milder each year (63%, 61% and 59% of premium). Fitted to the past loss ratios instead, the 95th percentile is 74.1%, or losses of about 592,498, 611,014 and 633,233.

## Part b (1 point)

Please use the textbox in Brightspace to provide your answers to the following questions:

Your colleague suggests using a normal distribution instead.

Provide two reasons to support using either a normal distribution or a lognormal distribution.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

- Normal distribution makes less sense because it is symmetric. Lognormal skews off to the right, which represents adverse loss scenarios so that we can better understand tail risk (not just normal operating conditoins.)
- Normal allows for negative losses, lognormal is >0 losses (makes intuitive sense).

## Part c (1 point)

Your colleague suggests supplementing your analysis of SICC's loss ratios with industry-wide data and obtained the last 30 historical years of losses and premiums on a half-year basis. Identify two considerations related to the use of industry-wide data and describe an adjustment that could be applied to reflect each of the considerations.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

It must be verified that the industry data are based on regions where the claims are comparable to those of the organization. If that is not the case, depending on whether the regions of the external data are more or less exposed to severe claims, a multiplicative adjustment to the industry loss ratio can be made in order to use it. The portfolio must also be compared

To prevent seasonality from having an impact on the analysis, the semi-annual data should be combined to be annual so that they can be used in the same format as the internal data. The average of the data over a year can make it possible to obtain them on a good basis.

> [!quote]- Original answer (French)
>
> Il faut vérifier que les données de l'industrie sont basées sur des régions où les sinistres sont comparables à ceux de l'organisation. Si ce n'est pas le cas, selon si les régions des données externes sont plus ou moins exposées à des sinistres graves, un ajustement multiplicatif au ratio de perte de l'industrie peut être effectué pour l'utiliser. Il faut aussi comparer le portefolio
>
> Pour éviter que la saisonnalité ait un impact sur l'analyse, les données semestrielles devraient être combinées pour être annuelles afin d'être utilisées dans le même format que les données internes. La moyenne des données sur une année peut permettre de les obtenir sur une bonne base.

## Part d (1 point)

Your colleague believes that his thorough review of the scenario, along with his independence from the work itself, eliminates the need for an external peer reviewer to review this scenario. He argues that your manager, the AA, is reviewing your work as well, so two FCIA reviewers are more than sufficient. Furthermore, your colleague notes that SICC management will share the FCT report with its external audit firm, who will also have an FCIA review the FCT as part of the annual audit engagement.

Comment on the appropriateness of your colleague's view and support your view.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

As recommended by good practice, reviews and audits should be made by people that were independent to the work. They should also be independent of the managers since there could be some conflicts of interest. There is clearly a conflict of interest for my colleague as he responds to the same manager and probably has to gain that the project moves on. However, he is right to say that the peer reviewer should be an FICA. But in addtion to being FICA, the peer reviewer should have similar experience to the AA. Next, an external audit is a good thing, but a peer review would need to challenge at a more granular level the assumptions and methods used, while the auditor should only assess the overall adequacy. With all that being said, an independent peer reviewer would still be required.
