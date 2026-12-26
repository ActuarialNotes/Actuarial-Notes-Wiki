---
id: "cia-acia-capstone-2024f-q3"
exam: "Exam ACIA-CAPSTONE"
topic: "Kaplan-Meier Estimator"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multi-part
no_solution: true
year: 2024
session: Fall
wiki_link:
  - Concepts/Kaplan-Meier+Estimator
  - Concepts/Life+Annuity
  - Concepts/Survival+Model
  - Concepts/Censoring
points: 25
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-26
  last_checked_by: agent:validate-v1
  content_hash: sha256:f737c9ed93dd691213fae4ee66200d9482d5bc7cac960e7036bb69e3414440ba
  sources:
    - "CIA ACIA Capstone Exam, September 2024 paper, Question 3, p.9-10, sha256:3f18b295e34b1604533198a9a5321f30f2cc09a7a63616e0ded87acd9ade16ca — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616952&fid=616953"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/cia-acia-capstone-2024f-q3.md
---

*Common Question 3*

You work for Green Insurance Company on a team developing life insurance products for areas with high air pollution. Green Insurance Company measures this pollution by an index whose average value in Canada is 100. For a location whose index is $Q$, your team

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2024f-q3-1.png)

## Part a (10 points)

You are provided with a spreadsheet (see "Sept 2024 ACIA-C, Common Question 3.xlsx") and the following assumptions to price a 25-year term annuity due:

- The life table (see spreadsheets "Assumptions" and "Life table" in the Excel workbook) is based on Gompertz's law of mortality with $B= 0.0003$, $c= 1.07$, and there is no select period.

- The annuity benefit is $b=$ \$5,000 per year.

- The effective annual interest rate is 6% per year.

- There are no expenses.

At issue of this policy, determine the additional single gross premium your company should charge to a 40-year-old person living in a region whose index is $Q= 100$ compared to the single gross premium for a person of the same age living in an area whose index is $Q= 150$. You are expected to evaluate this additional premium under the equivalence principle and to submit your calculations by uploading a completed copy of the attached spreadsheet ("Calculations (a)" tab). In the Brightspace textbox, write a 200-word email to your manager, Carlos, to communicate your results.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part b (15 points)

An alternative model was also constructed to estimate the survival function using the Kaplan-Meier estimator. Consider a small cohort study designed to study the time to death in a location whose index is $Q= 120$. It involves 20 participants who are 40 years of age and older; they are enrolled over a five-year period and are followed for up to 25 years until:

- they die;

- the study ends; or

- they drop out of the study (lost to follow-up).

If a participant enrolls after the study starts, their maximum follow-up time is less than 25 years (i.e., if a participant enrolls three years after the study starts, their maximum follow-up time is 22 years). The data are provided on the spreadsheet "Data" of the workbook "Sept 2024 ACIA-C, Common Question 3.xlsx."

Using this small database, Carlos asks you to calculate the Kaplan-Meier estimator for the survival function. Enter your calculations in the spreadsheet "Kaplan-Meier." You should treat the problem as though it were in discrete time, with events happening only at endpoints of intervals. Then, use this estimator to calculate the single gross premium for the following product:

- Five-year deferred 15-year term annuity due with no select period sold to a 40-year-old person living in a region where the index is $Q= 120$.

- The annuity benefit is \$1,000 per year for the first five years and then increases to \$4,000 per year for the next 10 years.

- The effective annual interest rate is 6% per year.

- There are no expenses.

- Evaluation is done under the equivalence principle.

Please complete the tab "Calculations (b)" of the Excel workbook you downloaded above and submit your answer by uploading a completed copy of the provided Excel file.

### Explanation

No answer yet. The CIA published this paper without solutions.
