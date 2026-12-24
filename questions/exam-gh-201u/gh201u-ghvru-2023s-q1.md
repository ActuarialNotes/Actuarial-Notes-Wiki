---
id: "gh201u-ghvru-2023s-q1"
exam: "Exam GH-201U"
originally_exam: "Exam GHVRU"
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
  content_hash: sha256:e6ee43e957e3f4d5306d85aee39bf333f2bc7b8862fd9f7f4ed9e130aedcd8b2
  sources:
    - "Exam GH 201-U curated past exam questions, pp. 28-29, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 34-38, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
    - "Exam GH 201-U curated past exam workbook, tabs LO1 Q11 and A11, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghvru-2023s-q1.md
---

Canadian insurance company XYZ has offered group life and long-term disability (LTD) coverages for decades. In January 20X1, the company started to offer accidental death and dismemberment (AD&D), short term disability (STD), and supplemental health coverage to their existing clients.

As an actuarial analyst, you are asked to prepare reserve calculations for all lines of business.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx), tab *LO1 Q11*.

## Part a (2 points)

List and describe the types of claim reserves and claim liabilities required in regulatory statements.

### Explanation

Points were awarded based on providing the list and describing each type of reserve, up to the maximum points allocated for the question.

**Due and unpaid (D&U)**

Liabilities for claims that have been reported, adjudicated and processed but final payment has not been recorded as of the valuation date.

D&U are typically fairly small in relation to overall reserves. They may be estimated using historical averages.

**In Course of Settlement (ICOS)**

Liabilities for claims reported, received but not yet adjudicated or paid as of the valuation date.

**Incurred but not reported (IBNR)**

Liabilities for claims that are anticipated but have not been reported as of the valuation date.

This is typically a very large accrual for health insurance. A wide range of estimation techniques can be applied to estimate this liability.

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

## Part b (3 points)

(i) List and describe basic techniques to estimate claim reserves.

(ii) Recommend reserve methods for each of XYZ's products. Justify your answer.

### Explanation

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

## Part c (4 points)

In the Excel spreadsheet, you are provided with the historical supplemental health paid claims since the coverage became effective in January 20X1.

Calculate the total incurred health claims from January 20X2 to June 20X2 using an average of the most recent six months' age-to-age factors. Show your work.

### Explanation

See the accompanying Excel file for the full solution.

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
| 20X2 Total | | | | 7376 |

### Examiner Report

Candidates who were able to calculate the correct incurred claims were able to get full marks even if they did not specifically calculate all steps in the model solution (i.e. calculate incurred claims from age to ultimate factors as opposed to completion factors). Candidates were also not required to perform all of the calculations below, as long as they performed enough calculation to derive the response. Some areas that candidates generally lost marks were not leveraging the most recent period and six months' of age-to-age factors for averaging.

## Part d (1 point)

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

1. an estimate based on the trend in claim cost (claim dollars per unit of exposure, such as PMPM), or

2. an estimate based on applying an assumed loss ratio (ratio of incurred claims to earned premium) to earned premium.

### Examiner Report

In order to receive full marks, candidates were required to confirm all the necessary requirements for development method to be suitable, critique how that applies in this situation, and recommend some potential alternatives to improve.

## Part e (2 points)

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

IBNP = 2031

### Examiner Report

Some candidates did not consider an alternative method for this part of the question and considered alternative smooth techniques within the development method. Points were awarded for either Loss Ratio or Projection Method alternatives, although Loss Ratio method is described below. In order to get full marks, candidates were required to provide a reason for their determination of the credibility formula.
