---
id: "cia-f1ret-2025s-q9"
exam: "Exam F1RET"
topic: "Standards of Practice"
learning_objective: "Professionalism and standards of practice relative to plan funding"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Standards+of+Practice
  - Concepts/Margin+for+Adverse+Deviations
  - Concepts/Economic+Scenario+Generator
  - Concepts/Data+Quality
  - Concepts/Actuarial+Communication
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret-b
  content_hash: sha256:5f83526008c9b2afbd74ecfc26d78bf34d7cf93e722d719165d7749792b7c92a
  sources:
    - "CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q9, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf"
    - "CIA, F1RET June 2025 sample solutions (written), Q9, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf"
    - "CIA, Standards of Practice (revised April 1, 2026), subsection 1440 and paragraph 3260.18, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/publications/226011e/"
    - "Ontario, R.R.O. 1990, Regulation 909, section 11.2, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/cia-f1ret-2025s-q9.md
---

The risk management committee of a defined benefit (DB) pension plan has hired you to assess the current and future solvency position of the pension plan over a three-year horizon. The objective of the risk management committee is to enhance its practices by proposing to the sponsors a target funding level with an optimal asset allocation.

Your work, your reports and any communications you address to the risk committee must comply with the CIA standards of practice. To start the work, you have requested the relevant information concerning the most recent pension valuation and received the following:

| Table 1: Plan information | |
|---|---|
| Valuation date | December 31, 2024 |
| Types of valuation performed | Going concern and solvency |
| Auditor's report on the most recent valuation | Available |
| Number of participants in the most recent valuation | 100 |
| Retirement age | 65 |
| Joint retirement benefit | Yes |
| Retirement benefit formula | Career average type |
| Inflation protection included | Yes |

The company has also shared the following information regarding its current modelling approach:

| Table 2: Asset and liability model as of December 31, 2024 | |
|---|---|
| Asset portfolio as of December 31, 2024 | 60% equities and 40% bonds |
| Asset model | Deterministic approach whereby each asset earns a fixed return throughout the future (three-year projection) |
| Asset return assumption | Estimated from historical data |
| Liability model | The value of the liability is the actuarial present value of a deterministically projected pension obligation |
| Projected pension obligation | Deterministic projection: Salary growth is 4% and rate of inflation is 3% |
| Discount rate approach | Fixed rate for the three-year projection period, based on a building block approach |

## Part a (3 points)

Please use the textbox in Brightspace to provide your answers to the following questions:

**(i)** (1 point) Assess the appropriateness of the current modelling approach outlined in Table 2 for performing the task of enhancing the risk management practices.

**(ii)** (1.25 points) Recommend an appropriate modelling framework suitable for performing the task. Justify your recommendation, and provide key characteristics of this modelling framework.

**(iii)** (0.75 points) Provide three reasons why the modelling framework you have just recommended would require extra diligence.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** This model is fine as a deterministic model, but this only shows one possible scenario. A stochastic model for pension projections is better, as you get a distribution of outcomes that better show a Plans current status.

Another benefit of stochastic pension projections is you can create boundaries where benefits can be improved. See NB risk sharing plans.

**(ii)** A stochastic model would be better as stated above.

You could take the deterministic model presented, change Asset model, return assumptions, projected pension obligation and discount rate assumptions as follows:

Asset model - Fixed returns are changed to be variable and based on Economic Scenario Generator (ESG)

Return assumptions - Can be variable with mean reversion to estimates from historical data.

Projected pension obligation - Salary scale and inflation should be stochastic and variable.

Discount rate assumptions - this would change as a result of the above being stochastic. Since the building block approach would change the expected returns depending on the ESG.

**(iii)** Stochastic models are generally black box models, it is usually quite difficult to understand the models output.

I find it particularly hard to justify to my bosses using a stochastic model, as it is usually easier and more intuitive to them to use a deterministic one.

Stochastic models require a great deal more checking of inputs and output distributions. Usually checking the spread of a distribution will give an indication of whether the model is correct or not.

## Part b (0.75 points)

It is now valuation time as of December 31, 2025, and you are ready to implement your recommended modelling framework (if any).

Your actuarial student has estimated the going concern discount rate using the building block approach as per Table 2 (updating the input information for the current valuation). In fact, the student has based the estimation of the discount rate on the average historical returns of the portfolio of 60% equities and 40% bonds as of December 31, 2025. You also observe that:

1. The actuarial student has implicitly assumed that the term of the liabilities is the same as the average term of the bonds, when in fact the liabilities have a much higher duration than the bonds.

2. The actuarial student has assumed that the discount rate is static throughout the projection period in all economic environments.

Comment on the accuracy of the above discount rate and address any shortcomings. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The discount rate would not be affected by the duration mismatch change in 1.

The static discount rate is fine for the deterministic model, however for the stochastic model proposed, the DR should change based on the economic scenario in the model.

## Part c (1.25 points)

Due to a severe recent cyberattack, the sponsors have lost all information about two participants who turned 65 since the last valuation (December 31, 2024) and must now be included in the current valuation (December 31, 2025) as retired members. The sponsors have, however, recovered all the historical and pension data on the 100 current participants, including auditor's reports and historical salary information.

After further inquiries, the sponsors have responded that they cannot recover the missing information on these two participants until after a couple of months past the dateline for reporting the valuation to the board. This means that you are expected to complete the valuation at December 31, 2025, without the data on these two new retirees.

Please use the textbox in Brightspace to provide your answers to the following questions:

**(i)** (0.25 points) Explain the actuary's responsibility regarding the full audit of the data to perform the valuation as of December 31, 2025.

**(ii)** (1 point) Outline and explain four key actuarial responsibilities with regards to insufficient data.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** The actuary would test the sufficiency and reliability of (i.e., validate) the data as may be appropriate for the work but is not normally required to perform a detailed audit and is not responsible for discovering falsified or misleading data.

**(ii)**

1. Disclose Limitations

2. Disclose assumptions used to clean up data

3. Disclose tests performed for adequacy

4. Disclose sufficiency of Data

## Part d (0.75 points)

Based on your response above, you consider these options:

A. You may decline to perform the work because of the missing data.

B. You may perform the work and communicate how you have handled the missing data.

Indicate and justify your chosen course of action (A or B), by including any analytical supports, arguments and comments. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

I chose option B, considering it is 2 out of 100 members, the level of materiality there is quite small.

We should use averages for those two members and disclose this in our report. This will not be materially different than having the two members and as long as we disclose the fact we are using estimated data, we are compliant with ASOP.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - An actuary working in Canada complies with the CIA Standards of Practice. The Actuarial Standards of Practice (ASOPs) are the U.S. standards. Subsection 1440 covers data that can't be made sufficient and reliable, and paragraph 3260.18 asks the actuary to describe any assumptions used for insufficient membership data.

## Part e (1.25 points)

A colleague remarks that your prospective analysis relies heavily on best-estimate assumptions without any provision for adverse deviation (PfAD).

Please use the textbox in Brightspace to provide your answers to the following questions:

**(i)** (0.25 points) Explain the rationale for the PfAD.

**(ii)** (1 point) Outline and explain four determinants for the level of PfAD of a DB retirement plan.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** The PfAD is prescribed in section 11.2 of Regulation 909, and provides for an additional level of funding on top of existing normal cost and going concern funding requirements

Creates a margin for unexpected outcomes on Plan Funding. Margin is intended to be fair, as the less risky a plan the less PfAD is applied.

**(ii)** Asset Allocation - Higher Equity creates more PfAD as more risky investment than Fixed income

Liability Duration - greater duration creates greater PfAD (if greater than benchmark discount rate)

Open or Closed Plan - Open plans are less risky and therefore less PfAD. New entrants help fund older entrants.

Plan Discount Rate - Higher discount rate means higher PfAD, (if greater than benchmark discount rate).
