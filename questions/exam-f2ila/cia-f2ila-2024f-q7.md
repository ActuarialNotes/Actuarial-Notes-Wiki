---
id: "cia-f2ila-2024f-q7"
exam: "Exam F2ILA"
topic: "Lapse"
learning_objective: "Relationship between the product features, risks, assumptions, and modelling"
difficulty: hard
type: multi-part
no_solution: true
year: 2024
session: Fall
wiki_link:
  - Concepts/Lapse
  - Concepts/Mortality
  - Concepts/Premium+Payment+Pattern
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-26
  last_checked_by: agent:validate-v1
  content_hash: sha256:53c1e35265b3336d4c94c6fa251d1f8776c59ecf55c4d22c8004391e59e7669e
  sources:
    - "CIA FCIA Exam 2-ILA, November 2024, exam paper, Question 7, p.18-19, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=617032&fid=617033, sha256 58651797607049a9d999192f55607e207393d83d11412a12044c3a67d582d3ba"
    - "CIA FCIA Exam 2-ILA, November 2024, Excel files, answer sheet 7a, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=628787&fid=628788, sha256 d5d3edc4c9ff2852990a718fe274fa78ecd007d4ce774be893edc581f7fa052f"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/cia-f2ila-2024f-q7.md
---

You are a manager in the corporate actuarial team at ILA Life. You have been asked to work on a peer review for ILA Life's new product, a 10-year term renewal product (Term 10). You have been asked to focus your review on the deteriorated mortality rate assumptions for the post-level term period.

Your supervisor, Amy, just had a meeting with the pricing team to kick off the peer review. Following the meeting, Amy received the comprehensive data about the product specifications and pricing assumptions, and sent you the following email:

Email

We are working on the calculation of the deteriorated mortality rates in the post-level term period for the new 10-year renewal term product (Term 10). This product is scheduled to be issued to a group of male non-smokers at age 50. It includes a level premium in the first 10 years and has a so-called premium jump to annual renewal term structure, starting from policy year 11. You are given the following details for policy year 11:

- The total lapse rate is 87.5%.
- The underlying lapse rate is 7.5%.
- The selective proportion is 85%.
- The period of the grading-off function is 10 years and G(1) = 1.
- The mortality level parameter (R) is 0.2.

Here is the list of methods to reflect deteriorated mortality:

- Becker-Kitsos method (BK)
- CIA valuation technique paper #2 (VTP2)
- Dukes-MacDonald method #1 (DM1)
- Dukes-MacDonald method #2 (DM2)

I've also included the CIA 97-04 mortality table in the attached Excel file. Let's assume that the best estimate mortality assumption is 100% of the CIA 97-04 table, there is no grace period, and the total number of lives in the cohort is 1,000 initially. You are given this table:

| Age | Duration | Cohort (persister) | Deaths (persister) | Calculated mortality rate\* | Relative mortality\*\* |
|---|---|---|---|---|---|
| 60 | 11 | | | | |
| 61 | 12 | | | | |
| 62 | 13 | | | | |
| 63 | 14 | | | | |
| 64 | 15 | | | | |
| 65 | 16 | | | | |
| 66 | 17 | | | | |
| 67 | 18 | | | | |
| 68 | 19 | | | | |
| 69 | 20 | | | | |

\*The mortality rate calculated by each method.

\*\*The ratio of the calculated mortality rate over the attained age mortality rate.

Please complete this table based on the four methods and explain two areas we should consider when using deteriorated mortality rates.

Thanks!

Amy

## Part a (7 points)

Using both the Brightspace textbox and the attached Excel file to provide your response, answer Amy's questions.

| CIA 97-04 Mortality Table |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Issue Age / Policy Year | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | ULT |
| 45 | 0.45 | 0.63 | 0.75 | 0.88 | 1.00 | 1.14 | 1.29 | 1.45 | 1.64 | 1.87 | 2.14 | 2.46 | 2.86 | 3.33 | 3.91 | 4.61 | 5.29 | 6.07 | 6.95 | 7.95 | 9.06 | 10.28 |
| 46 | 0.48 | 0.67 | 0.80 | 0.93 | 1.07 | 1.22 | 1.38 | 1.57 | 1.79 | 2.06 | 2.38 | 2.76 | 3.23 | 3.79 | 4.48 | 5.29 | 6.07 | 6.95 | 7.95 | 9.06 | 10.28 | 11.62 |
| 47 | 0.51 | 0.71 | 0.85 | 0.99 | 1.14 | 1.31 | 1.49 | 1.71 | 1.97 | 2.29 | 2.66 | 3.12 | 3.67 | 4.34 | 5.14 | 6.07 | 6.95 | 7.95 | 9.06 | 10.28 | 11.62 | 13.08 |
| 48 | 0.54 | 0.75 | 0.91 | 1.06 | 1.23 | 1.41 | 1.63 | 1.89 | 2.19 | 2.56 | 3.01 | 3.55 | 4.21 | 4.99 | 5.90 | 6.95 | 7.95 | 9.06 | 10.28 | 11.62 | 13.08 | 14.67 |
| 49 | 0.57 | 0.80 | 0.97 | 1.14 | 1.32 | 1.54 | 1.79 | 2.09 | 2.46 | 2.89 | 3.42 | 4.06 | 4.83 | 5.72 | 6.76 | 7.95 | 9.06 | 10.28 | 11.62 | 13.08 | 14.67 | 16.37 |
| 50 | 0.60 | 0.85 | 1.04 | 1.23 | 1.44 | 1.69 | 1.99 | 2.35 | 2.77 | 3.29 | 3.92 | 4.66 | 5.54 | 6.55 | 7.72 | 9.06 | 10.28 | 11.62 | 13.08 | 14.67 | 16.37 | 18.21 |
| 51 | 0.64 | 0.91 | 1.12 | 1.34 | 1.59 | 1.88 | 2.23 | 2.65 | 3.15 | 3.77 | 4.49 | 5.35 | 6.34 | 7.49 | 8.80 | 10.28 | 11.62 | 13.08 | 14.67 | 16.37 | 18.21 | 20.17 |
| 52 | 0.68 | 0.98 | 1.21 | 1.47 | 1.76 | 2.10 | 2.51 | 3.01 | 3.61 | 4.32 | 5.15 | 6.12 | 7.25 | 8.53 | 9.98 | 11.62 | 13.08 | 14.67 | 16.37 | 18.21 | 20.17 | 22.27 |
| 53 | 0.73 | 1.07 | 1.33 | 1.63 | 1.97 | 2.37 | 2.85 | 3.44 | 4.13 | 4.95 | 5.90 | 7.00 | 8.25 | 9.68 | 11.28 | 13.08 | 14.67 | 16.37 | 18.21 | 20.17 | 22.27 | 24.50 |
| 54 | 0.79 | 1.17 | 1.48 | 1.82 | 2.22 | 2.69 | 3.26 | 3.94 | 4.74 | 5.67 | 6.74 | 7.97 | 9.36 | 10.94 | 12.70 | 14.67 | 16.37 | 18.21 | 20.17 | 22.27 | 24.50 | 26.87 |
| 55 | 0.87 | 1.29 | 1.65 | 2.05 | 2.52 | 3.08 | 3.74 | 4.52 | 5.42 | 6.47 | 7.67 | 9.04 | 10.58 | 12.31 | 14.23 | 16.37 | 18.21 | 20.17 | 22.27 | 24.50 | 26.87 | 29.38 |
| 56 | 0.95 | 1.44 | 1.86 | 2.32 | 2.87 | 3.52 | 4.28 | 5.17 | 6.19 | 7.36 | 8.70 | 10.21 | 11.90 | 13.79 | 15.89 | 18.21 | 20.17 | 22.27 | 24.50 | 26.87 | 29.38 | 32.04 |
| 57 | 1.06 | 1.62 | 2.10 | 2.65 | 3.29 | 4.03 | 4.90 | 5.90 | 7.04 | 8.35 | 9.82 | 11.48 | 13.33 | 15.39 | 17.67 | 20.17 | 22.27 | 24.50 | 26.87 | 29.38 | 32.04 | 34.84 |
| 58 | 1.19 | 1.83 | 2.40 | 3.03 | 3.76 | 4.61 | 5.59 | 6.71 | 7.98 | 9.43 | 11.05 | 12.86 | 14.88 | 17.11 | 19.57 | 22.27 | 24.50 | 26.87 | 29.38 | 32.04 | 34.84 | 37.78 |
| 59 | 1.34 | 2.09 | 2.74 | 3.47 | 4.30 | 5.26 | 6.35 | 7.60 | 9.01 | 10.60 | 12.37 | 14.35 | 16.54 | 18.95 | 21.60 | 24.50 | 26.87 | 29.38 | 32.04 | 34.84 | 37.78 | 40.88 |
| 60 | 1.52 | 2.39 | 3.13 | 3.96 | 4.90 | 5.98 | 7.20 | 8.58 | 10.13 | 11.87 | 13.80 | 15.95 | 18.31 | 20.92 | 23.76 | 26.87 | 29.38 | 32.04 | 34.84 | 37.78 | 40.88 | 45.72 |
| 61 | 1.72 | 2.72 | 3.57 | 4.51 | 5.57 | 6.77 | 8.12 | 9.64 | 11.34 | 13.23 | 15.34 | 17.66 | 20.21 | 23.01 | 26.06 | 29.38 | 32.04 | 34.84 | 37.78 | 40.88 | 45.72 | 52.76 |
| 62 | 1.96 | 3.10 | 4.06 | 5.12 | 6.30 | 7.63 | 9.12 | 10.78 | 12.64 | 14.70 | 16.98 | 19.48 | 22.22 | 25.22 | 28.49 | 32.04 | 34.84 | 37.78 | 40.88 | 45.72 | 52.76 | 61.01 |
| 63 | 2.22 | 3.52 | 4.61 | 5.79 | 7.10 | 8.57 | 10.20 | 12.02 | 14.04 | 16.27 | 18.72 | 21.42 | 24.36 | 27.57 | 31.06 | 34.84 | 37.78 | 40.88 | 45.72 | 52.76 | 61.01 | 70.64 |
| 64 | 2.51 | 3.99 | 5.21 | 6.52 | 7.97 | 9.58 | 11.36 | 13.34 | 15.53 | 17.94 | 20.58 | 23.47 | 26.63 | 30.05 | 33.77 | 37.78 | 40.88 | 45.72 | 52.76 | 61.01 | 70.64 | 81.81 |
| 65 | 2.83 | 4.50 | 5.86 | 7.31 | 8.90 | 10.67 | 12.61 | 14.76 | 17.12 | 19.72 | 22.55 | 25.65 | 29.02 | 32.67 | 36.62 | 40.88 | 45.72 | 52.76 | 61.01 | 70.64 | 81.81 | 94.80 |

### Explanation

No answer yet. The CIA published this paper without solutions.
