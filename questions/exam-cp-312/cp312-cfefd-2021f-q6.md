---
id: "cp312-cfefd-2021f-q6"
exam: "Exam CP-312"
originally_exam: "Exam CFEFD"
topic: "Model Efficiency"
learning_objective: "Cash Flow Models for Long-Term Insurance Business"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Model+Efficiency
  - Concepts/Model+Validation
points: 11
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:0cd6d7dc796cf81a49323c5eba3cff6168b8aad7306638628a039b10b3011294
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 59–61, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 103–105, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
    - "SOA, CP 312 curated past exam workbook, tab CFEFD F21 Q6c and Sol Q6c, sha256:626ef294abd610819944d009b1a1307d96623ea0630f9b2523ff60d432760885 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-cfefd-2021f-q6.md
---

**Question 6 pertains to the Case Study.**

The SOA has taken this sitting's case study off its site. Its [current one](https://www.soa.org/globalassets/assets/files/edu/2026/cfe-201/2026-fall-cfe-201-case-study.pdf) covers the same companies, but its figures may differ.

Snappy (Case Study Section 7) has a block of simple non-participating whole life policies that contains significant mortality and interest rate risks. As the valuation actuary at Snappy, you use an old spreadsheet-based software for the insurance liability valuation, which runs slowly for large quantities of data. The model assumptions contain multiple dimensions and interdependencies.

Regulations require Snappy to run four deterministic sensitivities. To perform these sensitivity tests, you want to create a polynomial model that uses policy characteristics observed directly from policy data to approximate the reserves of the full model.

The polynomial model is in the form

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp312-cfefd-2021f-q6-1.png)

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx), tab *CFEFD F21 Q6c*.

## Part a (1 point)

Describe the following parameters.

(i) $\beta _{k}$

(ii) $X_{k}$()

(iii) y(s)

(iv) $r_{N}$(s)

### Explanation

(i) βk - the kth parameter of the proxy model to be estimated

(ii) Xk() - element of features to be included for the kth parameter

(iii) y - result produced by the heavy model. In this case this is the reserve calculated.

(iv) rN(s) - the value of the Nth risk driver for the sth observation

### Examiner Report

Candidates should explain and relate answers to the case study to receive the full points. The spreadsheet part of the question does not need to be explained if done correctly but will help in getting partial credits.

Successful candidates should be able to dissect and explain the meaning of the function

## Part b (2 points)

Explain the following considerations behind developing the proxy model for Snappy:

(i) Formula structure

(ii) Data selection

### Explanation

The key consideration for the formula structure is to construct a model that can adequately reproduce the behavior of a more complex model when subjected to variation in a number of different risk parameters. In this case, Snappy needs to create a model that can estimate reserves under stress scenarios, but faster than the current model.

**Data Selection:**

The key consideration for the data selection is that the sample used for calibration should be representative of the data. It should be enough to cover all cases, but not too much that it defeats the purpose of proxy modeling. Because the model needs to estimate reserves for the whole block, and the population will not change between the reserve run and the sensitivity runs, all Whole Life policies should be included to train the model.

### Examiner Report

For full credit, the answer should relate to the case study.

## Part c (4 points)

You determined the formula structure of the proxy model to be as follows:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp312-cfefd-2021f-q6-2.png)

Where Age Function is:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp312-cfefd-2021f-q6-3.png)

Using the data provided in the Excel spreadsheet:

Calibrate the parameters of the proxy model using the unweighted Least Squares method. Show your work.

### Explanation

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-excel.xlsx), tab *CFEFD F21 Sol Q6c*.

### Examiner Report

This is answered in the spreadsheet. This question does not need to be explained if done all steps correctly, but commentary will help in getting partial credits.

## Part d (4 points)

Your supervisor does not understand how the proxy model can be used to satisfy reporting requirements and believes additional validation work is required.

(i) Explain four shortcomings of using this proxy model approach for required sensitivities.

(ii) Recommend two changes to your modeling process to improve its robustness. Justify your response.

### Explanation

(i) The four shortcomings of using proxy model approach to calculate sensitivities are

a. With proxy model another model is ultimately created, which brings in additional model risk. Model due diligence needs to be performed, including reviewing its design, data, assumption, intended use, results and limitation.

b. If the model is used for reporting purpose, it likely will go through vigorous balance and check, validation, consistency checks process. Principles and methods need to set out to withstand audit queries.

c. The proxy model is going to be less accurate than the full model and may need to justify and explain the difference.

d. This proxy model uses features that are directly observed from policy data and hence has limited use on sensitivity testing. One obvious shortcoming of this proxy model is the inability to test mortality and interest rate. Since the result using the heavy model relies on various assumptions coming from policyholder features, the proxy model built using the risk parameter relationships or calibration may not work if using a different set of data.

(ii) Two recommended changes to improve the robustness of the model are

a. In order for the model to be useful, it needs to be maintained and calibrated regularly. Guideline needs to be created on how to maintain and calibrate the model, including data selection process for meaningful calibration and avoid under-/over-fitting.

b. The proxy model should be used to back test with heavy model's calculation to see how accurately it would've predicted changes in reserves.

### Examiner Report

Response should surround additional work required to incorporate the proxy model into production environment. Since ABC is currently using Excel, moving valuation to a better platform should generally be a cost-effective and efficient solution.
