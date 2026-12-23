---
id: "gh201c-ghvrc-2023f-q1"
exam: "Exam GH-201C"
originally_exam: "Exam GHVRC"
topic: "Completion Factor Method"
learning_objective: "Reserving"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Completion+Factor+Method
  - Concepts/Claim+Reserve
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:654ab7116e4975e0af3174adc38e9691c44970f53d734b9e8206d143daa9eb52
  sources:
    - "SOA Exam GH 201-C curated past questions, GH VRC, Fall 2023, Q1, pp. 37-38, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH VRC, Fall 2023, Q1, pp. 60-63, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "SOA Exam GH 201-C curated workbook, tabs GH VRC Fall 23 #1, GH VRC Fall 23 #1 Data Exh 1, GH VRC Fall 23 #1 Data Exh 2, GH VRC Fall 23 #1 Data Exh 3, GH VRC Fall 23 #1 SOLUTION, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghvrc-2023f-q1.md
---

You are the valuation actuary for ABC Insurance Company.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH VRC Fall 23 #1*, *GH VRC Fall 23 #1 Data Exh 1*, *GH VRC Fall 23 #1 Data Exh 2*, *GH VRC Fall 23 #1 Data Exh 3*.

## Part a (2 points)

(i) Describe the Tabular method, Examiner's method, and Factor method.

(ii) Explain for which lines of business it is appropriate to use each method.

### Explanation

(i)

**Tabular method –**

Under this method, a reserve is computed for each claim (rather than for the block as a whole), using a table of expected recovery and mortality rates. The actuary projects future benefits expected to be paid to the claimant, and then determines the present value of those benefits, discounting for recovery and mortality (using the tabular rates) as well as for interest.

**Examiner's method –**

Under this method, claim department or other qualified personnel are asked to estimate the remaining claim payments expected on known claims, based on the characteristics of each claim.

**Factor method –**

This method is generally used for reserves that are easily estimated due to a short lag or run off period. Utilizes historical factor (percent of premium, claims PMPM factor etc.) to project future ultimate claims.

(ii)

**Tabular method –**

This method is used for long term products such as long term disability and long term care.

**Examiner's method –**

This method can be used for the following types of products:

- Short Term Medical Products to estimate very large catastrophic claims.

- Short Term Disability and Hospital Income where the present value of amounts not yet due is easily estimated and not particularly impacted by termination rates or other contingencies.

**Factor method –**

This method is used for Group Life and Medical Products.

### Examiner Report

Commentary listed underneath question component.

Most candidates were able to describe the three methods, but had difficulty in part ii) of identifying appropriate lines of business for the examiner's method and factor method.

## Part b (3 points)

In the Excel spreadsheet, Exhibit 1 provides paid claims by incurred month for four scenarios.

Recommend whether the development method is appropriate for each scenario. Justify your answer.

### Explanation

Table 1

- No, the development method is not appropriate.

The lag patterns are not consistent in the progression of claims from incurred date to ultimate date. The claim pattern is too erratic to use the development method.

Table 2

- Yes, the development method is appropriate.

The lag patterns appear to be consistent with smaller amounts of paid claims in later lag periods. The duration appears to be within a 1-year timespan which is considered a shorter duration. Claim levels indicate that this is a large enough block of business to deem credible.

Table 3

- No, the development method is not appropriate.

It is not clear when the ultimate date will be or what the ultimate claims amount will be in order to calculate the completion factors to be used in the development method

Table 4

- No, the development method is not appropriate.

While lag patterns appear consistent, the problem is the block appears to be either growing rapidly or has issues with credibility. It is unclear is the current payment pattern will hold in later months with higher claim volume.

### Examiner Report

Most candidates received partial credit on this section.

Table 4 presented a challenge to many candidates as they looked only at the lag patterns and not the claims volume that was changing significantly. Some candidates did not provide a recommendation, but instead gave pros and cons. If no recommendation was given, then no points were awarded for that scenario.

## Part c (1 point)

Guidance from your chief actuary is that there must be a minimum of 10 months of claim payments when using the development method.

In the Excel spreadsheet, Exhibit 2 provides paid claims by incurred month with large paid claims removed.

Recommend the incurred month to be used as the basis for an age-to-ultimate development factor reserve. Show your work and justify your answer.

### Explanation

January has an unusual payment in month 12 that does not seem to be representative of the other months.

The chief actuary requires at least 10 months to be used, which eliminates using May through December.

Recommend using Feb as it has the most months of data otherwise.

### Examiner Report

Most candidates did well on this section. Below is a solution, but other selected months with appropriate justification that met the Chief actuary's criteria are acceptable.

## Part d (2 points)

Calculate the IBNR as of January 31, 20X2 using your recommendation from (c). Show your work.

### Explanation

Using February as the basis, with lag 12 as ultimate:

| Lag | February cumulative paid | Percent of ultimate |
|---|---|---|
| 1 | 2,000 | 19.48% |
| 2 | 5,250 | 51.14% |
| 3 | 7,300 | 71.12% |
| 4 | 8,525 | 83.05% |
| 5 | 9,125 | 88.89% |
| 6 | 9,500 | 92.55% |
| 7 | 9,730 | 94.79% |
| 8 | 9,940 | 96.83% |
| 9 | 10,065 | 98.05% |
| 10 | 10,190 | 99.27% |
| 11 | 10,215 | 99.51% |
| 12 | 10,265 | 100.00% |

Ultimate = paid to date / percent of ultimate, and reserve = ultimate - paid to date.

| Incurred month | Paid to date | Percent of ultimate | Ultimate claims | Reserve |
|---|---|---|---|---|
| Jan 20X1 | 14,900 | 100.00% | 14,900 | 0 |
| Feb 20X1 | 10,265 | 100.00% | 10,265 | 0 |
| Mar 20X1 | 10,445 | 99.51% | 10,496 | 51 |
| Apr 20X1 | 9,680 | 99.27% | 9,751 | 71 |
| May 20X1 | 9,695 | 98.05% | 9,888 | 193 |
| Jun 20X1 | 9,520 | 96.83% | 9,831 | 311 |
| Jul 20X1 | 9,470 | 94.79% | 9,991 | 521 |
| Aug 20X1 | 9,365 | 92.55% | 10,119 | 754 |
| Sep 20X1 | 8,955 | 88.89% | 10,074 | 1,119 |
| Oct 20X1 | 8,900 | 83.05% | 10,717 | 1,817 |
| Nov 20X1 | 6,550 | 71.12% | 9,210 | 2,660 |
| Dec 20X1 | 5,075 | 51.14% | 9,923 | 4,848 |
| Jan 20X2 | 2,625 | 19.48% | 13,473 | 10,848 |
| Total |  |  |  | **23,192** |

The SOA's full working is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH VRC Fall 23 #1 SOLUTION*.

### Examiner Report

The solution in the attached excel file is based on having chosen February as the reserve month. Other solutions are acceptable based on the month recommended in part c. See excel file.

## Part e (2 points)

In the Excel spreadsheet, Exhibit 3 provides new information regarding reported unpaid large claims. Assume all large claims have been reported and the discharge date for all members is December 31, 20X2.

The Medical Director of ABC Health Insurance Company has reviewed the medical conditions for each member in the hospital and provided you the following information:

| Hospital | Contract Terms |
|---|---|
| A | 60% Percent of Charges |
| B | 40% Percent of Charges |
| C | \$4,000 Average Cost Per Day |
| D | \$2,500 Average Cost Per Day |

Additionally, there is a financial arrangement that caps insurer liability at \$300,000 per member per year.

Calculate the total case reserve for the members in Exhibit 3. Show your work.

### Explanation

| Mbr ID | Hosp | A) Billed Amt | B) Admit Date in 20X2 | C) = 12/31- B) LOS | D) = Hosp A and B Discount | E) = Hosp C and D Cost per day | F) = A)\*D) + C)\*E) Expected Claims | G) = Min \$300k, F) per member With Financial Limit Applied |
|---|---|---|---|---|---|---|---|---|
| 1 | A | \$944,647 | 9/1 | | 0.6 | | \$566,788.20 | \$300,000.00 |
| 2 | B | \$928,492 | 9/1 | | 0.4 | | \$371,396.80 | \$300,000.00 |
| 3 | C | \$505,729 | 11/1 | 60 | | 4000 | \$240,000.00 | \$240,000.00 |
| 4\* | B | \$501,205 | 9/1 | | 0.4 | | \$200,482.00 | \$200,482.00 |
| 4\* | D | \$849,032 | 11/1 | 60 | | 2500 | \$150,000.00 | \$99,518.00 |
| 5 | A | \$747,554 | 9/1 | | 0.6 | | \$448,532.40 | \$300,000.00 |
| 6 | B | \$948,928 | 9/1 | | 0.4 | | \$379,571.20 | \$300,000.00 |
| 7 | C | \$524,505 | 10/1 | 91 | | 4000 | \$364,000.00 | \$300,000.00 |
| 8 | D | \$819,454 | 10/1 | 91 | | 2500 | \$227,500.00 | \$227,500.00 |
| 9 | C | \$530,468 | 10/1 | 91 | | 4000 | \$364,000.00 | \$300,000.00 |
| 10 | D | \$943,329 | 9/1 | 121 | | 2500 | \$302,500.00 | \$300,000.00 |
| 11 | A | \$696,121 | 11/1 | | 0.6 | | \$417,672.60 | \$300,000.00 |
| 12 | B | \$816,868 | 9/1 | | 0.4 | | \$326,747.20 | \$300,000.00 |
| 13 | C | \$946,993 | 9/1 | 121 | | 4000 | \$484,000.00 | \$300,000.00 |
| 14 | D | \$658,236 | 10/1 | 91 | | 2500 | \$227,500.00 | \$227,500.00 |
| 15 | A | \$850,079 | 11/1 | | 0.6 | | \$510,047.40 | \$300,000.00 |
| 16 | B | \$868,005 | 9/1 | | 0.4 | | \$347,202.00 | \$300,000.00 |
| 17 | C | \$845,355 | 9/1 | 121 | | 4000 | \$484,000.00 | \$300,000.00 |
| 18 | D | \$639,030 | 10/1 | 91 | | 2500 | \$227,500.00 | \$227,500.00 |
| 19 | C | \$557,874 | 9/1 | 121 | | 4000 | \$484,000.00 | \$300,000.00 |
| 20 | D | \$550,065 | 10/1 | 91 | | 2500 | \$227,500.00 | \$227,500.00 |
| | | | | | | | Total = | \$5,650,000 |

Mbr 4 has 2 hospital stays so the second visit is capped at \$300K - \$200,482 = \$99,518.00

### Examiner Report

Since the contract terms for Hospital C and D are based on an average cost per day, the length of stay for members at those hospitals needs to be calculated in the actual number of days. Some candidates used 30 days for all months instead of the calendar days that each month has. Also, if the length of stay below plus 1 was used, then this was an acceptable answer. Many candidates did not apply the stop loss correctly for member 4 to limit the financial limit to \$300,000 across both hospital stays.
