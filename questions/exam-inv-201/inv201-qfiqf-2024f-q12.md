---
id: "inv201-qfiqf-2024f-q12"
exam: "Exam INV-201"
originally_exam: "Exam QFIQF"
topic: "Indexed Annuity"
learning_objective: "Applications and Risks of Derivatives"
difficulty: medium
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Indexed+Annuity
  - Concepts/Embedded+Option
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9864e1d0b9801ab9187971d69fee1f0f92a36d31445fe9e2565a3c66f42431dd
  sources:
    - "SOA INV 201 curated past questions, Fall 2024, Question 12, PDF pp. 78-79, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf"
    - "SOA INV 201 curated past solutions, Fall 2024, Question 12, PDF pp. 165-168, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-201/inv201-qfiqf-2024f-q12.md
---

Your company is reviewing different product features for a Single Premium EIA

- Choice of Indexes: S&P 500 Price Return Index (S(T) is level of index at time T)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q12-1.png)

## Part a

Show that the guarantee rate is 1.25%.

### Explanation

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q12-2.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q12-3.png)

### Examiner Report

This question tests the candidates' ability to apply theories in quantitative finance to the valuation and risk management of a variable annuity with GMAB option. Specifically, a candidate needs to apply the properties of an equity return process following a Geometric Brownian Motion to derive the guarantee and cap rate under given contexts, price a GMAB option with cliquet feature, and critique on probabilistic statements based on differences in the risk neutral and real-world measures. Many candidates did not make an attempt for this question.

The candidates performed below average on this section. While many candidates were able to derive the return process under the participation feature, few candidates correctly derived the expression of the price expectation.

## Part b

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q12-4.png)

### Explanation

Using the results from part (a), we have:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q12-5.png)

### Examiner Report

The candidates did poorly on this section. Among the few reasonable attempts made on this question, common mistakes include having the inequality reversed and misinterpreting the definition of the guarantee rate.

## Part c

Derive the appropriate cap rate.

### Explanation

The question asks for the value of cap rate c such that

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q12-7.png)

> [!note] Editor's note
> The question asks for the nearest whole percent, so the cap is 14%, which part d uses.

### Examiner Report

The candidates performed poorly on this section. Few candidates correctly established the required probability expression.

## Part d

After further discussion, your team has decided to offer the product with a cliquet design, including the cap rate. The guarantee rate is 1.25%. You are given that

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q12-6.png)

Calculate the risk-neutral price for a 5-year cliquet EIA.

### Explanation

Let g denote the guarantee rate, we have

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q12-8.png)

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q12-9.png)

### Examiner Report

The candidates performed poorly on this section. Most of the candidates left it unanswered.

## Part e

Critique the following statement made by your analyst:

![As the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/inv201-qfiqf-2024f-q12-10.png)

### Explanation

Disagree with the statement. The cap rate was set such that the risk-neutral probability of the single year return hitting the cap is 10%. Actual observation will abide by the real-world measure, which should be higher than 10% given an appropriate risk premium.

### Examiner Report

The candidates performed poorly on this section. While many candidates pointed out that the statement is incorrect, very few were able to give the proper rationale based on the different nature of real-world vs. risk neutral measures.
