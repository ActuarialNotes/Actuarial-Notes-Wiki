---
id: "ila201u-ilalfmu-2022s-q4"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Principles-Based Reserving"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Principles-Based+Reserving
  - Concepts/Equity-Linked+Insurance
points: 11
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8a71542298dc83e77e1c5a5be52f1718e7c5541cc3ab5782b2ffbee9429c8d3c
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 105-107, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 155-158, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
    - "NAIC, Valuation Manual, 2022 Edition, VM-20 Section 6 (pp. 20-21 to 20-26) and VM-21 Sections 6 and 12 (pp. 21-30 to 21-39, 21-76 and 21-77), sha256:803e9c23ae8a26abf8bdfda8452cb7bedbd223bc6ad90454d6cff7bea19e0023 — https://content.naic.org/sites/default/files/pbr_data_valuation_manual_2022_edition.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2022s-q4.md
---

XYZ Life, a US based company, started selling variable annuity (VA) products with guaranteed minimum death benefits (GMDB) in 2010. They currently offer two versions of the GMDB riders: a 5% roll-up guarantee and a return of premium guarantee. No other GMxBs are offered on XYZ's VA products. Rider fees are collected as a constant percent of account value.

## Part a (3 points)

You are given the following graph of expected rider revenues and cost by policy year for the return of premium GMDB.

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ila201u-ilalfmu-2022s-q4-1.png)

Critique the following statements:

A. If the assumed volatility increased, the rider cost line would steepen causing the calculated reserve to decrease.

B. If the corresponding graph was created for the 5% rollup GMDB, both the revenue and cost lines would increase over time due to the higher level of risk.

C. It is unnecessary to use the full stochastic model to measure the cost of the return of premium GMDB since the guaranteed amount never changes.

### Explanation

A. When volatility increases, there are more scenarios with higher increases in death benefits. It is correct that the cost curve will steepen. However, because the revenue curve is not as sensitive to volatility, the reserve increases as the cost curve steepens.

B. It is correct that the 5% rollup GMDB will cause the cost line to increase over time due to the higher level of risk because 5% rollup is more costly than return of premium benefit. However, the revenue line will most likely stay relatively similar to the revenue line for return of premium GMDB, because the GMDB design doesn't affect the account value and corresponding fees (since rider fees are collected as a percentage of account value).

C. The statement is incorrect. It is important to use full stochastic model to measure the cost of return of premium GMDB. There is a mismatch between revenue and cost of the guarantee, and volatility and policyholder behavior magnify this mismatch. Using a deterministic model based on historical returns would underestimate the cost of the guarantee.

### Examiner Report

The question tested the candidates' understanding of the risks underlying a product and how such risks drive costs and reserves.

This part of the question tested the candidates' knowledge of the risks of GMxBs and the implications for costs, revenue and reserves. It requires understanding of the risks of different types of guarantees, and the drivers of costs and reserves.

Candidates generally did well on statement C, but struggled with statements A and B. Common mistakes were related to understanding underlying reasons for the effects of inputs, such as volatility.

## Part b (3 points)

XYZ needs to update their statutory reserve calculations to meet the requirements for the 2020 revisions to VM-21.

Describe which factors will cause the following prescribed assumptions in VM-21 to vary with respect to XYZ's VA products with GMDB:

(i) Full surrender rate

(ii) Partial surrender rate

(iii) Mortality rate

### Explanation

(i) The prescribed full surrender rate is based on a standard table, and will vary with

- Whether the contract is in the surrender charge period
- Whether the GMDB is in the money and the level it is in-the-money (ITM)

(ii) The prescribed partial surrender rate is based on the type of guarantee

- Return of premium GMDB has no guaranteed growth rate
- 5% rollup GMDB has a guaranteed growth rate and has a lower prescribed rate

(iii) For GMDB, the mortality factors vary only by attained age.

### Examiner Report

This part of the question tested the candidates' knowledge of the principle-based valuation of variable annuities based on the 2019 revisions to VM-21. This part of the question required demonstrating knowledge of the prescribed assumptions to be used in determining the Prescribed Projection Amount.

A common mistake was responses that were not specific to statutory reserving, and more specifically to the prescribed assumptions under VM-21.

## Part c (2 points)

Describe two methods that are available to XYZ if they choose not to use the Direct Iteration Method.

### Explanation

Given that the products do not contain any guaranteed living benefits, and only contain the GMDBs, they are eligible for an alternative method that is a non-stochastic, factor-based approach under VM-21 as well. This could be computationally simpler than the NAER and direct iteration methods.

The NAER method involves projecting asset and liability cash flows, then discounting them at the net asset earned rate on additional assets.

### Examiner Report

This part of the question tested the candidates' knowledge of the different approaches to calculating statutory reserves for variable annuities. It requires understanding of the conditions under which certain methods may be acceptable to use.

It was common for candidates to only list one method.

## Part d (3 points)

You are given the following Standard Projection calculations for five policies at the model point level and at the aggregate level:

| | GPVAD | Present value of net liabilities | Cash surrender value |
|---|---|---|---|
| Policy 1 | 20 | 210 | 200 |
| Policy 2 | 10 | 190 | 180 |
| Policy 3 | 0 | 200 | 220 |
| Policy 4 | 50 | 295 | 250 |
| Policy 5 | 6 | 155 | 150 |
| Aggregate | 75 | 1050 | 1000 |

Determine which of the two methods for quantifying the impact of aggregation in the standard projection described in the AAA practice note "Implementation of Requirements for Principle-Based Reserves for Variable Annuities – 2021 Edition of VM-21" has a larger impact.

### Explanation

Method 1:

Ʃ $\mathrm{GPVAD}_{\mathrm{policy}}$ - $\mathrm{GPVAD}_{\mathrm{Aggregate}}$

Take the sum of the individual GPVAD: 20 + 10 + 0 + 50 + 6 = 86

Aggregate GPVAD: 75

Impact of aggregation for Method 1 = 86 – 75 = 11

Method 2:

Ʃ max(CSV, PV of Net Liab) – Ʃ PV of Net Liab

For each policy, take the greater of CSV and PV of Net Liability:

| CSV | PV of Net Liability | Max(CSV,PV of Net Liabiltiy) |
|---|---|---|
| 210 | 200 | 210 |
| 190 | 180 | 190 |
| 200 | 220 | 220 |
| 295 | 250 | 295 |
| 155 | 150 | 155 |
| Total | 1,050 | 1,070 |

Impact of aggregation for Method 2: 1070 - 1050 = 20

Since 20 > 11, Method 2 has the greater impact.

> [!note] Editor's note
> In the Method 2 table, two headings are swapped. The column headed CSV holds the present value of net liabilities, and the next holds the cash surrender value. The results don't change.

### Examiner Report

This part of the question required candidates to understand the Standard Projection and the impact of aggregation, and why different methods may produce different impacts.

The candidates who were successful were able to apply the methods described in this practice note and not just performance of an impact calculation.
