---
id: "cp311-cfesdm-2022s-q3"
exam: "Exam CP-311"
originally_exam: "Exam CFESDM"
topic: "Simulation Modeling"
learning_objective: "Decision Modeling and Optimization"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Simulation+Modeling
  - Concepts/Stakeholder
  - Concepts/Decision+Analysis
points: 23
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:924d3e46e65019fcddeb507cdbe84cb6671118a787c71b63d5091d18f75d8867
  sources:
    - "SOA, CP 311 Curated Past Exam Questions, p. 52, sha256:fea92d911a4f1c5a91865eaf72c9c2a0215a3edbb4c17f7a27f5991e9c116402 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-311-questions.pdf"
    - "SOA, CP 311 Curated Past Exam Solutions, pp. 87-92 of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf"
    - "SOA, CP 311 curated past exam workbook, tabs S22 Q3(c) and S22 Q3(e), sha256:971627d931c22476a8f4262e3e7c1327f355c87ce5861b4bf84dcf955a975aa2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-excel.xlsx"
  open_findings: 2
  open_critical: 0
  log: .verify/questions/exam-cp-311/cp311-cfesdm-2022s-q3.md
---

Case Study Spring 2022 [The SOA's case study for this sitting](https://www.soa.org/globalassets/assets/files/edu/2022/fall/exams/spring-2022-exam-cfesdm-case-study.pdf)

Information on Big Ben Bank can be found in Section 5 of the Case Study.

Big Ben is considering providing financing under the solar energy subsidy program described in section 5.4 of the case study. Stakeholders of the program may be in 1 of 3 categories:

I. Capital market stakeholders

II. Product market stakeholders

III. Organizational stakeholders

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-excel.xlsx), tab *S22 Q3(c)*, *S22 Q3(e)*.

## Part a (3 points)

List the stakeholders that are in each category (I through III). Justify your answers.

### Explanation

I. Capital market stakeholders

The company, Big Ben or RPPC: Shareholders and debtholders of the company essentially provide the capital necessary to invest in the project. They also share the embedded risk in the project.

II. Product market stakeholder

Homeowners: They are customers of Big Ben, as they will be borrowing from the bank to pay for their solar panels.

Solar Panel Providers: They are the customers of Big Ben and will depend on Big Ben for processing financing when selling solar panels to customers.

Electric Utilities: In this case, the utilities are stakeholders since homeowners can only pay back the loan if utility companies purchase electricity from them.

III. Organizational Stakeholders

Big Ben employees and management will have a stake in the success of the solar energy program.

### Examiner Report

Commentary listed underneath question component.

Many candidates received partial points on Part a. Only a few candidates were able to identify all three groups accurately and received full points.

## Part b (1 point)

Big Ben has developed a model to evaluate the investment.

Assume each annual loan repayment per \$1,000 of financing is calculated as follows for each of the 20 years during which the financing is in place:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp311-cfesdm-2022s-q3-1.png)

Where (for any given year):

- EEP is units of the Excess Energy Production produced by the solar panels.
- RP is the Retail Price per unit of energy.
- U is an indicator variable denoting whether the Utilities companies participated in the program.
- EEP, RP, and U are independent of each other, and independent across time.

The model assumes the following probability distributions for the above variables, based on observed national averages from 5 years ago. This data is also provided in the Excel file for this question.

| EEP (units) | Prob |
|---|---|
| 25 | 5% |
| 50 | 20% |
| 75 | 50% |
| 100 | 20% |
| 125 | 5% |

| RP (\$/unit) | Normal |
|---|---|
| μ | 0.55 |
| σ | 0.20 |

| U (Yes/No) | Prob |
|---|---|
| Yes (U=3) | 80% |
| No (U=1) | 20% |

Calculate the expected annual loan repayment. Show your work.

### Explanation

Expected Repayment = Expected [EEP] x Expected [RP] x Expected [U]

= 75 x 0.55 x (3 x 0.8 + 1 x 0.2)

= 107.25

### Examiner Report

Most candidates were able to set up the expected value of EEP and RP correctly but only few candidates identified U as a Bernoulli Distribution. Partial points were awarded for the setup of the different components of the expected payments.

## Part c (2 points)

Calculate the standard deviation of the annual loan repayment. Show your work.

### Explanation

Variance [Repayment] = Expected [Payment^2] – Expected [Payment]^2

= Expected [EEP^2 x 9 x RP^2 x U^2] – 99^2

= 6125 x 9 x (Variance [RP] + Expected [RP]^2) x (Variance [U] + Expected [U]^2) – 99^2

= 6125 x 0.3425 x (9 x 0.8 + 1 x 0.2) – 107.25^2

= 4021.25

Standard Deviation [Repayment] = SQRT(Variance [Repayment)]

= 63.4133

### Examiner Report

Candidates did poorly on Part C as most had a hard time correctly calculating the standard deviation for loan repayments. Most of the candidates incorrectly calculated Variance of EEP, RP and U independently. Partial points were awarded for each component of the calculation below.

## Part d (2 points)

Explain why a simulation model is a useful tool to evaluate this investment.

### Explanation

There is a lot of non-linearity in the return profile, driven by the convolution of multiple random variables that result in variability in a given payment for a given year. Moreover, the overall transaction IRR is a non-linear calculation on a sequence of 20 such random outputs, resulting in a highly non-linear result overall. The use of simulation allows the modeler to delineate complex outputs such as this transaction IRR calculations into tractable variables to model.

### Examiner Report

Points were awarded for answers that were relevant to the question and case study. Most candidates were able to receive at least partial points however full points were only awarded for candidates that were able to justify their response.

## Part e (5 points)

You are provided simulated values in the same format as above, corresponding to each year in one scenario modelled by Big Ben. This data is also provided in the Excel file for this question.

| Year | EEP, drawn from U(0,1) | RP, drawn from N(0,1) | U, drawn from U(0,1) | Payment |
|---|---|---|---|---|
| 1 | 0.80 | (0.02) | 0.12 | |
| 2 | 0.59 | (1.20) | 0.05 | |
| 3 | 0.44 | (0.57) | 0.34 | |
| 4 | 0.52 | (0.41) | 0.69 | |
| 5 | 0.24 | 0.86 | 0.58 | |
| 6 | 0.04 | 0.14 | 0.52 | |
| 7 | 0.24 | 1.82 | 0.08 | |
| 8 | 0.16 | 0.09 | 0.30 | |
| 9 | 0.74 | (1.00) | 0.33 | |
| 10 | 0.63 | 0.26 | 0.22 | |
| 11 | 0.68 | 0.74 | 0.90 | |
| 12 | 0.26 | 0.24 | 0.01 | |
| 13 | 0.26 | (1.50) | 0.65 | |
| 14 | 0.64 | 1.11 | 0.30 | |
| 15 | 0.55 | 0.29 | 0.32 | |
| 16 | 0.41 | 0.62 | 0.84 | |
| 17 | 0.99 | 1.09 | 0.83 | |
| 18 | 0.82 | 0.54 | 0.18 | |
| 19 | 0.66 | (0.61) | 0.03 | |
| 20 | 0.72 | 1.44 | 0.44 | |

(i) Calculate the simulated payment amount for each year in the above scenario.

(ii) Calculate the Internal Rate of Return (IRR) to Big Ben with respect to the investment under this scenario.

### Explanation

An example of how to map each randomly generated number to a variable in each distribution:

0.18 in EEP = 50

-0.75 in RP = 0.55 - 0.75\*0.2 = 0.4

0.60 in U = 1

Expected [Repayment] = 50 x 0.4 x 3 x 1 = 60

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp311-cfesdm-2022s-q3-2.png)

IRR = 6.81%

### Examiner Report

Most candidates were able to set up the first two distributions (EEP and RP) correctly but had a difficult time setting up the third distribution (U). Some candidates also struggled in identifying the loan amount of \$1,000 to be used in the IRR calculation. Partial points were awarded if the Payment was calculated incorrectly but the IRR calculation was set up correctly.

## Part f (2 points)

Your analyst repeats the above procedure over 1000 trials to construct the following IRR distribution:

![IRR distribution, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp311-cfesdm-2022s-q3-3.png)

Recommend two risk measures Big Ben should consider when evaluating this investment. Justify your recommendation.

### Explanation

Value at Risk / TVaR – articulates the potential returns at a specified extreme tail scenario, useful for downside risk management of Big Ben.

Probability of negative return – allows Big Ben to analyze how principal protected the investment is.

### Examiner Report

Candidates did well on this part of the question. Most candidates were able to provide acceptable risk measures, but only received full points if they provided explanation on how it would apply to Big Ben.

## Part g (2 points)

Explain how the simulation output can be used to help Big Ben decide whether or not invest.

### Explanation

Simulation output provides decision maker with comprehensive range of possible outcomes, so that probabilities may be assigned to various scenarios, to inform risk-adjusted decision making rather than single deterministic analysis. It provides insight into tail risk so that appropriate risk management responses can be developed. When part of a larger simulation engine, can easily add positions to exiting portfolio / build in relevant hedging effects, etc. so that portfolio accumulations, diversifications, hedge effectiveness can all be better understood for optimal decision making.

### Examiner Report

Most candidates received partial points for reasonable answers. However, full points were only awarded for good supporting justification to their answers.

## Part h (3 points)

Assume no relevant factors have been omitted from the model.

(i) Identify two shortcomings of the simulation model used by Big Ben.

(ii) Recommend two enhancements to the model that address your findings in part (i). Justify your recommendation.

### Explanation

- The payment is not floored at zero which is unrealistic – there is no scenario where the bank would have to put additional funds toward the project as presently defined.
- The variables do not vary/correlate over time which is may not be realistic as underlying drivers (e.g., weather, energy markets, utilities willingness to participate, etc.) may have cyclical or autocorrelated features.
- The variables are assumed to be independent which may not be realistic as it is likely that the retail price would influence the utilities' willingness to participate, for example.
- The Bank does not reflect any potential salvage value of the solar panel after the 20-year period, which may be a factor.

### Examiner Report

Most candidates were able to identify the shortcomings of the simulation model. Full points were awarded only when justifications were provided.

## Part i (3 points)

Assume the model does not capture all relevant factors:

(i) Identify two additional factors Big Ben should consider in its analysis. Justify your answer.

(ii) Describe how each additional factor identified in part (i) could affect Big Bank's investment decision. Justify your answer.

### Explanation

- Should consider within an ERM / portfolio context; what is an appropriate rate of return / downside risk for this type of investment given the underlying risk drivers relative to other Bank investments?
- The deal model is based on \$1000 of solar panel financing but is not necessarily scalable to a larger portfolio. In reality, the underlying risk factors are highly correlated / systemic across all such loans (e.g., energy prices) so the law of large numbers doesn't necessarily apply here. The model does not provide any insight on how to diversify the book of loans.
- Potential synergies with other products (e.g., can solar panel financing be embedded in the bank's mortgage process).

### Examiner Report

Most candidates were able to identify additional factors and did well on this question.
