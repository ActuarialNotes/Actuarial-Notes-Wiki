---
id: "gh201c-ghvrc-2024f-q1"
exam: "Exam GH-201C"
originally_exam: "Exam GHVRC"
topic: "Claims Processing Changes"
learning_objective: "Reserving"
difficulty: medium
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Claims+Processing+Changes
  - Concepts/Claim+Reserve
  - Concepts/Completion+Factor+Method
  - Concepts/Seasonality
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a03a0cc3a9854a359409492ec60cc8a911743ee6a4c1020063667efcc428e1bc
  sources:
    - "SOA Exam GH 201-C curated past questions, GH VRC, Fall 2024, Q1, pp. 41-43, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2024, Q1, pp. 70-73, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "SOA Exam GH 201-C curated workbook, tabs GH VRC Fall 24 #1 DATA, GH VRC Fall 24 #1 SOLUTION, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghvrc-2024f-q1.md
---

You are a valuation actuary for Enchancia Managed Care (EMC).

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH VRC Fall 24 #1 DATA*.

## Part a (1 point)

Define the following terms:

(i) Valuation date

(ii) Incurral date

(iii) Reporting date

(iv) Reporting lag

(v) Payment lag

### Explanation

Valuation date = the date on which reserves are estimated

Incurral date = the date on which an event either causes a reserve or a liability. Can either be the date of death, disability, medical service, or other insured event. Any claim incurred before the valuation date generates a reserve.

Reporting date = the date on which the claim is reported

Reporting lag = the time between the incurral date and the reporting date

Payment lag = the time between the incurral date and the payment date

### Examiner Report

This question is mainly aimed to test candidates the methods of estimation for claim reserves. To receive maximum points, candidates need to assess the appropriateness of both reserving methods for part (c) and explain the impact on both IBNR methodology and estimate for part (d).

Candidates generally did well on this part. The common mistakes include candidates confusing the service date with the incurral date and misinterpretation of the payment lag.

## Part b (3 points)

EMC previously only sold large group major medical policies but has expanded its offerings to include small group major medical policies beginning January 20X2.

You are given the following methodology to calculate IBNR for the small group block:

- Use the loss ratio method for the two most recent incurred months.
- Use the development method for payment for all other incurred months.
- Factors should be based on the arithmetic average of the large group development factors from claims incurred in calendar 20X1.
- The small group pricing loss ratio is 80%.
- The large group pricing loss ratio is 85%.

In the Excel spreadsheet, you are provided claim and membership information for the small and large group blocks.

Calculate the incurred but not reported (IBNR) claims on the emerging small group block as of June 20X2. Show your work.

Large group cumulative paid claims, by months from the incurral month to the paid month (\$000s). Claims do not change after month 4.

| Incurral month | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Jan 20X1 | 50 | 98 | 119 | 122 | 126 |
| Feb 20X1 | 55 | 58 | 58 | 78 | 87 |
| Mar 20X1 | 51 | 93 | 114 | 119 | 128 |
| Apr 20X1 | 52 | 89 | 116 | 121 | 125 |
| May 20X1 | 53 | 53 | 54 | 65 | 74 |
| Jun 20X1 | 55 | 75 | 82 | 88 | 96 |
| Jul 20X1 | 60 | 84 | 88 | 95 | 95 |
| Aug 20X1 | 62 | 87 | 99 | 106 | 110 |
| Sep 20X1 | 58 | 72 | 92 | 113 | 115 |
| Oct 20X1 | 65 | 86 | 104 | 128 | 129 |
| Nov 20X1 | 49 | 50 | 71 | 71 | 79 |
| Dec 20X1 | 50 | 76 | 92 | 113 | 115 |

Small group cumulative paid claims, by paid month (\$000s):

| Paid month | Jan 20X2 | Feb 20X2 | Mar 20X2 | Apr 20X2 | May 20X2 |
|---|---|---|---|---|---|
| Jan 20X2 | 100 |  |  |  |  |
| Feb 20X2 | 196 | 89 |  |  |  |
| Mar 20X2 | 295 | 193 | 90 |  |  |
| Apr 20X2 | 393 | 294 | 190 | 111 |  |
| May 20X2 | 492 | 398 | 292 | 219 | 120 |

Small group membership and premium, 20X2:

|  | January | February | March | April | May |
|---|---|---|---|---|---|
| Members | 1,000 | 1,050 | 1,025 | 1,075 | 1,100 |
| Premium PMPM | \$500 | \$505 | \$510 | \$525 | \$550 |

### Explanation

From the SOA's solutions workbook, tab *GH VRC Fall 24 #1 SOLUTION*:

Large group development factors (month to month):

| Paid Month | Jan 20X1 | Feb 20X1 | Mar 20X1 | Apr 20X1 | May 20X1 | Jun 20X1 | Jul 20X1 | Aug 20X1 | Sep 20X1 | Oct 20X1 | Nov 20X1 | Dec 20X1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Jan 20X1 |  |  |  |  |  |  |  |  |  |  |  |  |
| Feb 20X1 | 1.9600 |  |  |  |  |  |  |  |  |  |  |  |
| Mar 20X1 | 1.2143 | 1.0545 |  |  |  |  |  |  |  |  |  |  |
| Apr 20X1 | 1.0252 | 1.0000 | 1.8235 |  |  |  |  |  |  |  |  |  |
| May 20X1 | 1.0328 | 1.3448 | 1.2258 | 1.7115 |  |  |  |  |  |  |  |  |
| Jun 20X1 | 1.0000 | 1.1154 | 1.0439 | 1.3034 | 1.0000 |  |  |  |  |  |  |  |
| Jul 20X1 |  | 1.0000 | 1.0756 | 1.0431 | 1.0189 | 1.3636 |  |  |  |  |  |  |
| Aug 20X1 |  |  | 1.0000 | 1.0331 | 1.2037 | 1.0933 | 1.4000 |  |  |  |  |  |
| Sep 20X1 |  |  |  | 1.0000 | 1.1385 | 1.0732 | 1.0476 | 1.4032 |  |  |  |  |
| Oct 20X1 |  |  |  |  | 1.0000 | 1.0909 | 1.0795 | 1.1379 | 1.2414 |  |  |  |
| Nov 20X1 |  |  |  |  |  | 1.0000 | 1.0000 | 1.0707 | 1.2778 | 1.3231 |  |  |
| Dec 20X1 |  |  |  |  |  |  | 1.0000 | 1.0377 | 1.2283 | 1.2093 | 1.0204 |  |
| Jan 20X2 |  |  |  |  |  |  |  | 1.0000 | 1.0177 | 1.2308 | 1.4200 | 1.5200 |
| Feb 20X2 |  |  |  |  |  |  |  |  | 1.0000 | 1.0078 | 1.0000 | 1.2105 |
| Mar 20X2 |  |  |  |  |  |  |  |  |  | 1.0000 | 1.1127 | 1.2283 |
| Apr 20X2 |  |  |  |  |  |  |  |  |  |  | 1.0000 | 1.0177 |

Calculate the arithmetic average of the lag 3 and 4 development factors

| Lag | Arithmetic Avg |
|---|---|
| 3 | 1.131 |
| 4 | 1.057 |

Calculate the completion factors for lags 3 and 4,  since lag 5 is 100% complete

| Lag | Completion Factor | Comment |
|---|---|---|
| 3 | 0.8368 | Lag 4 Completion / Lag 3 Development |
| 4 | 0.9464 | Lag 5 Completion / Lag 4 Development |
| 5 | 1 | LG experience shows 100% completion at lag 5 |

Calculate the ultimate for each small group cell as of June 20X2. Then subtract the ultimate by the paid to calucate IBNR.

| Incurral Month | Lag | Total Paid | Completion Factor | Ultimate | IBNR | Comment |
|---|---|---|---|---|---|---|
| Jan 20X2 | 5 | \$492 | 1 | \$492 | \$0 | LG experience shows 100% completion at lag 5 |
| Feb 20X2 | 4 | \$398 | 0.9464 | \$421 | \$22.55 | Use the development method, using the Lag 4 calculation |
| Mar 20X2 | 3 | \$292 | 0.8368 | \$349 | \$56.95 | Use the development method, using the Lag 3 calculation |
| Apr 20X2 | 2 | \$219 | 0.4850 | \$452 | \$232.50 | Use the Loss Ratio Method. The ultimate claims expected equals Membership * Premium * Pricing Loss Ratio. |
| May 20X2 | 1 | \$120 | 0.2479 | \$484 | \$364.00 | Use the Loss Ratio Method. The ultimate claims expected equals Membership * Premium * Pricing Loss Ratio. |
| **Total** |  |  |  |  | **\$676.00** | Small Group IBNR Estimate as of June 20X2: \$675,996 |

### Examiner Report

Some candidates failed to recognize that the claims provided are cumulative. Another portion where candidates struggled was the proper use of the loss ratio method.

## Part c (1 point)

Assess whether the methodology prescribed is appropriate in this situation. Justify your response.

### Explanation

The loss ratio method can be applied in situations in which historical claims costs are not available and in which pricing loss ratios may be deemed to be more appropriate. For new blocks of business without credible history, the loss ratio method may be the best estimate until other information is available to adjust the assumptions

Completion factors in durations 3-4 makes sense, since the completion factors are more credible. Typically, completion factors below 40% to 70% are replaced with other projected fully incurred cost per member estimates or blended under a credibility-weighted approach. Completion factors below 40% to 70% are subject to greater estimation error.

### Examiner Report

Candidates struggled on this question. The intent of the question was to understand if candidates understood the appropriate use of both the loss ratio and development methods. Few candidates mentioned that completion factors that were not high enough should not be used due to lower credibility. Other reasonable answers were also accepted.

## Part d (3 points)

Explain how the following situations may affect your IBNR methodology and estimate:

i. EMC installs a new claim adjudication system which accelerates reporting and payment times.

ii. A pandemic causes widespread and sustained closures of medical offices.

iii. The small group block becomes subject to a risk adjustment mechanism.

iv. The small group block only offers high-deductible health plans.

v. EMC experiences an increase in the proportion of its total claims that are inpatient claims.

vi. EMC changes its provider reimbursements from a fee-for-service model to a capitation model.

### Explanation

(i) New adjudication system:

A change in computer systems may be preceded by a speed up in claim processing time as the processing area cleans up its inventory of unpaid claims in anticipation of the computer change. During the system change itself, unanticipated bugs or errors may emerge that slow processing time and create claim backlogs. May need to pick different CFs as a result.

(ii) Pandemic causes medical office closure:

Expect ultimate claims to be significantly lower. May not want to use unadjusted development factors created during the timeframe of office closures for future reporting periods when claims volume returns to status quo.

(iii) Small group subject to risk adjustment:

May be a speed-up of claims processing before the risk adjustment data submission cutoff date in order to increase risk scores. Take caution when applying completion factors or using completion data in future reporting periods.

(iv) Small group block offers only HDHPs:

May see seasonal pattern in paid claims, where paid claims in early durations are much lower because the deductible has not yet been met. Consider adjusting completion factors to account for this seasonality.

(v) Greater proportion of claims are inpatient:

Inpatient claims tend to complete more slowly since they are more complex and take time for the actual claim to complete (i.e., bed days). Other claims, like outpatient and Rx, tend to complete faster because they are more likely to be electronically submitted and processed in real time. EMC may want to decrease the completion factors to account for the longer duration inpatient claims.

(vi) Change from FFS to capitation:

Under capitation, providers are totally compensated by the negotiated capitation rate, so there are no claims to be reported or reserves held for.

### Examiner Report

Candidates struggled to identify both the impact to the methodology and the resulting change in estimate. Many candidates failed to identify the impact due to risk adjustment or changing the provider reimbursement method.
