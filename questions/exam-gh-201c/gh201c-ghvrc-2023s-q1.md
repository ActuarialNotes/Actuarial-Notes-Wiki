---
id: "gh201c-ghvrc-2023s-q1"
exam: "Exam GH-201C"
originally_exam: "Exam GHVRC"
topic: "Claim Reserve"
learning_objective: "Reserving"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Claim+Reserve
  - Concepts/Completion+Factor+Method
  - Concepts/Credibility
points: 12
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:319fe5e4400c41079c6da6dcdc468d0d5cf7538b66fb4ce82ceb9e346b8c8b71
  sources:
    - "SOA Exam GH 201-C curated past questions, GH VRC, Spring 2023, Q1, pp. 32-33, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2023, Q1, pp. 46-53, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "SOA Exam GH 201-C curated workbook, tabs GH VRC Spring 23 #1, GH VRC Spring 23 #1 Data, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghvrc-2023s-q1.md
---

Canadian insurance company XYZ has offered group life and long-term disability (LTD) coverages for decades. In January 20X1, the company started to offer accidental death and dismemberment (AD&D), short term disability (STD), and supplemental health coverage to their existing clients.

As an actuarial analyst, you are asked to prepare reserve calculations for all lines of business.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH VRC Spring 23 #1*, *GH VRC Spring 23 #1 Data*.

## Part b (2 points)

List and describe the types of claim reserves and claim liabilities required in regulatory statements.

### Explanation

Points were awarded based on providing the list and describing each type of reserve, up to the maximum points allocated for the question.

**Due and unpaid (D&U)**

Liabilities for claims that have been reported, adjudicated and processed but final payment has not been recorded as of the valuation date.

D&U are typically fairly small in relation to overall reserves. They may be estimated using historical averages.

**In Course of Settlement (ICOS)**


Liabilities for claims reported, received but not yet adjudicated or paid as of the valuation date.

**Incurred but not reported (IBNR)**


Liabilities for claims that are anticipated but have not been reported as of the valuation date. This is typically a very large accrual for health insurance. A wide range of estimation techniques can be applied to estimate this liability.

**Loss Adjustment Expenses (LAE)**

Liabilities for the administrative costs associated with the adjudication of unpaid claims.

Usually developed as a percentage of the unpaid claims liability.

**Present value of amounts not yet due, or Unaccrued**

This reserve covers claims that were incurred on or before the valuation date which have not accrued as of the valuation date.

These are most commonly done on a seriatim basis.

**Resisted Claims**

May vary from carrier to carrier, however, generally include claims for which known litigation situation exists

**Outstanding Accounting Feed**


Amounts acknowledged as payments, but for which no check has been cut as at the valuation date. Overlaps with Due and Unpaid definitions

**Other extended benefits**

May include deferred maternity benefits where claim payments after the valuation date are known but not yet due.

### Examiner Report

Generally, candidates performed well on this question, especially the first three sections.

Candidates generally performed very well on this question. Some candidates listed other types of reserves, but were generally able to get part marks if these reserves contained concepts related to claim reserves or liabilities.

## Part c (3 points)

(i) List and describe basic techniques to estimate claim reserves.

(ii) Recommend reserve methods for each of XYZ's products. Justify your answer.

### Explanation

(i)

**Factor method**

- This method is generally used for reserves that are easily estimated due to a short lag or run off period.

**Lag method (or development method)**

This method assumes the historical lag pattern can predict the payment patterns for claims that have been incurred but not yet paid. The method provides an estimate of the ultimate aggregate fully incurred payment for all claims in a time period.

**Tabular method**

For products such as group long term disability (LTD) insurance, where benefits can be paid for many years on a single claim, industry practice and regulatory standards require the use of a tabular method to compute reserves.

**Average Size Claim method**

The claim reserve for reported claims is estimated by reviewing claim sizes for previously closed claims. The total reported reserve is then calculated as the estimated average size multiplied by the number of reported claims, less any payments made on these claims prior to the valuation date.

**Loss Ratio method**

The reserve under this method is based on earned premium times an estimated loss ratio minus paid claims.

**Projection Methods**

1. Develop projected incurred claims cost per unit of exposure.

2. Multiply this value times the exposure base for each period being estimated.

3. Subtract known paid claims.

Can assume the claims cost used in pricing as an estimate.

**Examiner's method or Case reserves**

Generally, these estimates are based on doctors' statements and past history for such claims. This method is often used to estimate the liability arising from claims subject to lawsuits. In that case, the legal department should be involved in the process.

(ii)

**Life**

- Factor method is appropriate given the company has sufficient historical experience to establish a credible factor
- Waiver of Premium reserves can leverage the Tabular method

**AD&D**

- Given the relatively minimal historic experience, the Loss Ratio method would be most suitable

**STD**

- Given the relatively minimal historic experience, the Loss Ratio method would be most suitable

**LTD**

- The Tabular method is best suited for long term reserves associated with Long Term Disability

**Supplemental Health Plan**

- Given the relatively minimal historic experience, the Loss Ratio method would be most suitable
- While potentially not fully credible, the lag method can also be reviewed and potentially credibility weighted

### Examiner Report

Generally candidates performed well on this part.

## Part d (4 points)

In the Excel spreadsheet, you are provided with the historical supplemental health paid claims since the coverage became effective in January 20X1.

Calculate the total incurred health claims from January 20X2 to June 20X2 using an average of the most recent six months' age-to-age factors. Show your work.

### Explanation

Step 1 Calculate Cumulative claims

**Cumulative Claims by payment months**

| Incurral month | Prior | Jun 20X1 | Jul 20X1 | Aug 20X1 | Sep 20X1 | Oct 20X1 | Nov 20X1 | Dec 20X1 | Jan 20X2 | Feb 20X2 | Mar 20X2 | Apr 20X2 | May 20X2 | Jun 20X2 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Jan 20X1 | 97 | 97 | 97 | 97 | 97 | 97 | 97 | 97 | 97 | 97 | 97 | 97 | 97 | 97 |
| Feb 20X1 | 231 | 243 | 243 | 243 | 243 | 243 | 243 | 243 | 243 | 243 | 243 | 243 | 243 | 243 |
| Mar 20X1 | 384 | 491 | 532 | 534 | 534 | 534 | 534 | 534 | 534 | 534 | 534 | 534 | 534 | 534 |
| Apr 20X1 | 97 | 407 | 737 | 916 | 969 | 969 | 969 | 969 | 969 | 969 | 969 | 969 | 969 | 969 |
| May 20X1 | 49 | 366 | 703 | 832 | 948 | 989 | 989 | 989 | 989 | 989 | 989 | 989 | 989 | 989 |
| Jun 20X1 | 0 | 112 | 668 | 820 | 952 | 1005 | 1010 | 1010 | 1010 | 1010 | 1010 | 1010 | 1010 | 1010 |
| Jul 20X1 | 0 | 0 | 124 | 691 | 815 | 919 | 995 | 1015 | 1030 | 1030 | 1030 | 1030 | 1030 | 1030 |
| Aug 20X1 | 0 | 0 | 0 | 106 | 746 | 892 | 989 | 1042 | 1051 | 1051 | 1051 | 1051 | 1051 | 1051 |
| Sep 20X1 | 0 | 0 | 0 | 0 | 161 | 751 | 880 | 966 | 1031 | 1072 | 1072 | 1072 | 1072 | 1072 |
| Oct 20X1 | 0 | 0 | 0 | 0 | 0 | 99 | 733 | 1026 | 1089 | 1093 | 1093 | 1093 | 1093 | 1093 |
| Nov 20X1 | 0 | 0 | 0 | 0 | 0 | 0 | 101 | 636 | 957 | 1035 | 1101 | 1115 | 1115 | 1115 |
| Dec 20X1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 103 | 726 | 920 | 1036 | 1114 | 1137 | 1137 |
| Jan 20X2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 105 | 686 | 979 | 1071 | 1128 | 1147 |
| Feb 20X2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 117 | 669 | 900 | 1072 | 1137 |
| Mar 20X2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 135 | 719 | 1021 | 1116 |
| Apr 20X2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 163 | 739 | 934 |
| May 20X2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 131 | 734 |
| Jun 20X2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 165 |

**Development factors by payment month**

| Incurral month | Prior | Jun 20X1 | Jul 20X1 | Aug 20X1 | Sep 20X1 | Oct 20X1 | Nov 20X1 | Dec 20X1 | Jan 20X2 | Feb 20X2 | Mar 20X2 | Apr 20X2 | May 20X2 | Jun 20X2 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Jan 20X1 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 |
| Feb 20X1 | 1.00 | 1.05 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 |
| Mar 20X1 | 1.00 | 1.28 | 1.08 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 |
| Apr 20X1 | 1.00 | 4.20 | 1.81 | 1.24 | 1.06 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 |
| May 20X1 | 1.00 | 7.47 | 1.92 | 1.18 | 1.14 | 1.04 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 |
| Jun 20X1 |  |  | 5.96 | 1.23 | 1.16 | 1.06 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 |
| Jul 20X1 |  |  |  | 5.57 | 1.18 | 1.13 | 1.08 | 1.02 | 1.01 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 |
| Aug 20X1 |  |  |  |  | 7.04 | 1.20 | 1.11 | 1.05 | 1.01 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 |
| Sep 20X1 |  |  |  |  |  | 4.66 | 1.17 | 1.10 | 1.07 | 1.04 | 1.00 | 1.00 | 1.00 | 1.00 |
| Oct 20X1 |  |  |  |  |  |  | 7.40 | 1.40 | 1.06 | 1.00 | 1.00 | 1.00 | 1.00 | 1.00 |
| Nov 20X1 |  |  |  |  |  |  |  | 6.30 | 1.50 | 1.08 | 1.06 | 1.01 | 1.00 | 1.00 |
| Dec 20X1 |  |  |  |  |  |  |  |  | 7.05 | 1.27 | 1.13 | 1.08 | 1.02 | 1.00 |
| Jan 20X2 |  |  |  |  |  |  |  |  |  | 6.53 | 1.43 | 1.09 | 1.05 | 1.02 |
| Feb 20X2 |  |  |  |  |  |  |  |  |  |  | 5.72 | 1.35 | 1.19 | 1.06 |
| Mar 20X2 |  |  |  |  |  |  |  |  |  |  |  | 5.33 | 1.42 | 1.09 |
| Apr 20X2 |  |  |  |  |  |  |  |  |  |  |  |  | 4.53 | 1.26 |
| May 20X2 |  |  |  |  |  |  |  |  |  |  |  |  |  | 5.60 |
| Jun 20X2 |  |  |  |  |  |  |  |  |  |  |  |  |  | NA |

**Completion Factors**

| Lag Mth | Development factor | Completion factor |
|---|---|---|
| 8 | 1.000 | 1.000 |
| 7 | 1.000 | 1.000 |
| 6 | 1.002 | 1.000 |
| 5 | 1.016 | 0.998 |
| 4 | 1.054 | 0.981 |
| 3 | 1.108 | 0.931 |
| 2 | 1.371 | 0.840 |
| 1 | 5.794 | 0.613 |
| 0 | NA | 0.106 |

**Incurred Claim by Month**

| Incurral month | Paid to Date | Lag Mth | Completion Factor | Total Incurred |
|---|---|---|---|---|
| Jan 20X2 | 1147 | 5 | 0.998 | 1150 |
| Feb 20X2 | 1137 | 4 | 0.981 | 1159 |
| Mar 20X2 | 1116 | 3 | 0.931 | 1199 |
| Apr 20X2 | 934 | 2 | 0.840 | 1111 |
| May 20X2 | 734 | 1 | 0.613 | 1198 |
| Jun 20X2 | 165 | 0 | 0.106 | 1560 |
| 20X2 Total |  |  |  | 7376 |

### Examiner Report

Candidates whom were able to calculate the correct incurred claims were able to get full marks even if they did not specifically calculate all steps in the model solution (i.e. calculate incurred claims from age to ultimate factors as opposed to completion factors). Candidates were also not required to perform all of the calculations below, as long as they performed enough calculation to derive the response. Some areas that candidates generally lost marks were not leveraging the most recent period and six months' of age-to-age factors for averaging.

## Part e (1 point)

Critique the use of the development method in part (c).

### Explanation

i) Development method works best if the following conditions are met:

1. Ability to record incurred date and payment date of each claim.

2. Consistent lag patterns.

3. Incurred periods should have a relatively short duration.

4. Sufficient volume of business

5. Requires either earned premium or exposed contract counts to assist in the calculation

ii) XYZ's health block does not meet criteria 2. 4. And unclear on 5. Significant business growth is observed in 2021 and 2022. The runoff pattern is not stable.

iii) Estimates for ultimate claims for months below the threshold are often based on an alternative estimate of the average incurred claim cost per contract or member. Two common methods of developing the alternative estimates are

1. an estimate based on the trend in claim cost (claim dollars per unit of exposure, such as PMPM), or an estimate based on applying an assumed loss ratio (ratio of incurred claims to earned premium) to earned premium.

### Examiner Report

In order to receive full marks, candidates were required to confirm all the necessary requirements for development method to be suitable, critique how that applies in this situation, and recommend some potential alternatives to improve.

## Part f (2 points)

Calculate the Incurred But Not Paid (IBNP) reserve as of June 30, 20X2 by applying both credibility weights and an alternative method. State your assumptions and show your work.

### Explanation

**Calculate Loss Ratio**

| | Paid to Date | Earned Premium | Loss Ratio |
|---|---|---|---|
| Jan 20X1 | 97 | 150 | 65% |
| Feb 20X1 | 243 | 350 | 69% |
| Mar 20X1 | 534 | 750 | 71% |
| Apr 20X1 | 969 | 900 | 108% |
| May 20X1 | 989 | 1200 | 82% |
| Jun 20X1 | 1010 | 1300 | 78% |
| Jul 20X1 | 1030 | 1400 | 74% |
| Aug 20X1 | 1051 | 1400 | 75% |
| Sep 20X1 | 1072 | 1500 | 71% |
| Oct 20X1 | 1093 | 1500 | 73% |
| Nov 20X1 | 1115 | 1700 | 66% |
| Dec 20X1 | 1137 | 1800 | 63% |

Loss Ratio = Sum of Paid to Date / Sum of Earned Premium = 74%

Calculate Incurred Claims based on LR Method

| | Paid to Date | Earned Premium | Expected Incurred |
|---|---|---|---|
| Jan 20X1 | 1147 | 1750 | 1297 |
| Feb 20X2 | 1137 | 1700 | 1260 |
| Mar 20X2 | 1116 | 1750 | 1297 |
| Apr 20X2 | 934 | 1750 | 1297 |
| May 20X2 | 734 | 1800 | 1334 |
| Jun 20X2 | 165 | 1800 | 1334 |

**Credibility-Blended Estimate**

| | Paid to Date | Completion Factor | Incurred (Development) | Incurred (Loss Ratio) | Incurred (Blended with Completion Factor) |
|---|---|---|---|---|---|
| Jan 20X1 | 1147 | 0.998 | 1150 | 1297 | 1150 |
| Feb 20X2 | 1137 | 0.981 | 1159 | 1260 | 1160 |
| Mar 20X2 | 1116 | 0.931 | 1199 | 1297 | 1205 |
| Apr 20X2 | 934 | 0.840 | 1111 | 1297 | 1141 |
| May 20X2 | 734 | 0.613 | 1198 | 1334 | 1250 |
| Jun 20X2 | 165 | 0.106 | 1560 | 1334 | 1358 |

**IBNP**

Total Paid = 15573

Total Incurred = 17605

IBNP = 2032

### Examiner Report

Some candidates did not consider an alternative method for this part of the question and considered alternative smooth techniques within the development method. Points were awarded for either Loss Ratio or Projection Method alternatives, although Loss Ratio method is described below. In order to get full marks, candidates were required to provide a reason for their determination of the credibility formula.
