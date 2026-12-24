---
id: "cia-f3pc-2025s-q11"
exam: "Exam F3PC"
topic: "Operational Risk"
learning_objective: "Risk categories and risk identification"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Operational+Risk
  - Concepts/Catastrophe+Modelling
  - Concepts/Model+Validation
  - Concepts/Data+Issues
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-cia
  content_hash: sha256:504235426396c8a86e7b092e342b6ef3e3d1f295293f0e17d7d777f6a8ccbc90
  sources:
    - "CIA Exam F3PC April 2025 paper, Q11, pp. 15, 17, sha256:a053b7f9f5957bda1ad3e15fe10f0a8b56d9311e85ad8a2eee275bbc177cd768 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Exam.pdf"
    - "CIA Exam F3PC April 2025 sample solutions, Q11, sha256:1573658ee964da66c94bd5928adc25d04444be98eb3ff215a2e7fec73269e39f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Sample%20Solutions.pdf"
    - "CIA Exam F3PC April 2025 sample solutions workbook, Q11 tabs, sha256:3daabf4f3564277062242994d3a47319183838bcd0e67123af7cd50f84a8a7fb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=F3PC%20Sample%20Solutions.xlsx"
    - "OSFI, Guideline B-10, Third-Party Risk Management, sha256:2c7005d8cade481475ee94c09adb87dad7366709c22baec5856a667ee6401e26 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/third-party-risk-management-guideline"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/cia-f3pc-2025s-q11.md
---

You are an actuary working in the risk team for Coast Guard Insurance Company (CGIC), which writes property and marine business in coastal areas. CGIC relies on its economic capital model (ECM) for its own risk and solvency assessment (ORSA), specifically to determine its own value of needed capital. The ECM team is responsible for the parameterization and running of the ECM each year.

For the upcoming fiscal year, the risk team, which is independent of the ECM team, will conduct model validation of the ECM for two components of insurance risk: reserve risk and catastrophe (CAT) risk. The plan is for the risk team to validate the ECM's underwriting risk exclusive of CAT risk next year.

CGIC's risk appetite statement, which is approved by the board of directors, articulates the expectation that economic capital for insurance risk is based on VaR(99%) of its aggregate loss distribution.

As you begin the ECM validation exercise, you observe the following:

- CGIC experienced a significant increase in the number of large CAT property claims in recent years, mostly attributable to hurricanes and other climate-related events.

- The ECM includes large CAT property claims in both reserve risk and CAT risk.

You hold separate meetings with the members of the ECM team responsible for reserve risk and those responsible for CAT risk to learn more about their modelling processes. The notes from these meetings are provided below.

**CGIC ECM team – reserve risk meeting**

- CGIC ECM team performs reserve risk modelling in-house.
- Include development triangles, which are used in the ECM, include all property claims including CAT claims.
- Believe that it is important to include CAT claims to reflect their unique development characteristics.
- The risks of large property claims (including CAT and non-CAT) are included in the calculations of reserving risk.
- view that separate CAT risk modelling for ECM purposes only captures events that are not included in historical data.

**CGIC ECM team – CAT risk meeting**

- CGIC ECM team primarily relies on the results from CAT risk modelling performed externally by the reinsurance broker using the vendor model.
- ECM team also considers a simplified CAT model built in-house.
- Believe that new CAT risks should be captured as part of CAT risk in the ECM as the claims meet CGIC's threshold of large losses and the losses occurred as a result of single CAT events.
- Disagree with the reserving team's belief that CAT risk modelling should only consider events not in historical data.

Due to the increased frequency of CAT claims, the ECM team decided to determine insurance risk capital at VaR(99.5%) instead of VaR(99%) as was the historical practice.

Although it was not mentioned during your meeting with those involved in the modelling work, you decide to conduct research on the third-party CAT model vendor, Tail Risk Analytics (TRA), and discover the following:

- TRA is a CAT modelling company headquartered in Bermuda.
- TRA operates a small office in Bermuda, and employees have the flexibility to work remotely from anywhere, including outside of Bermuda.

- According to TRA's website, it has a long-standing agreement with a consulting firm that regularly reviews and provides feedback on its proprietary models to enhance their quality. While this is public information, CGIC was not explicitly made aware of the relationship.

- TRA offers its clients access to its proprietary models on a read-only basis once every three years, starting from the third year after the beginning of the agreement, to conduct a full risk assessment of the models being used.

## Part a (3 points)

Regarding the agreement with TRA:

**(i)** (0.75 points) Identify three concerns. Please use the textbox in Brightspace to provide your answer.

**(ii)** (0.75 points) For each concern, reference the relevant principle from OSFI Guideline B-10: Third-Party Risk Management. Please use the textbox in Brightspace to provide your answer.

**(iii)** (1.5 points) For each concern, propose an action that CGIC should take to mitigate the concern. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** , (ii)

- The third party is a small office. The insurer should then evaluate the third party risk related to this third party. The insolvency or financial disruption of the third party could result in failure to provide the required catastrophe model outputs
  - Principle 10: The FRFI should monitor its third-party arrangements to verify the third party's ability to continue to meet its obligations and effectively manage risks.
- The model can only be assessed after 3 years, on read-only basis. The significantly limit the ability of the insurer to assess controls at the third party. Also, it limits the understanding of the models. It is important to understand to model to evaluate if it fits the needs of the insurer (geographical mix, model used, thresholds, ...) and for the insurer to evluate the implied risks.
  - Principle 3: The FRFI should identify and assess the risks of a third-party arrangement before entering the arrangement and periodically thereafter.
- CGIC was not awarded of the consulting firm that regularly reviews and provides feedback on its proprietary models to enhance their quality. It is important for the insurer to know which subcontractor proceed to this review in order for the insurer to be able to assess the risks related to this subcontractor review.
  - Principle 5: The FRFI is responsible for identifying, monitoring and managing risk arising from subcontracting arrangements undertaken by its third parties.

**(iii)**

- The FRFI should establish processes to confirm regularly that the residual risk of their third-party arrangements, individually and in aggregate, remains within the FRFI's risk appetite. To facilitate this outcome, the FRFI should establish and report metrics and associated thresholds to alert Senior Management when a threshold is being approached as well as triggers for invoking the FRFI's escalation process.
- The FRFI should conduct risk assessments prior to entering into the third-party arrangement and regularly throughout the lifecycle of the arrangement, including renewal, at a frequency and scope proportionate to the level of criticality. He should require its third party to provided the required information.
- The FRFI should assess risks arising from third-party subcontractors that could impact the FRFI including identify and understand the third party's subcontracting practices.

## Part b (3 points)

Discuss both the challenges and practical considerations with respect to the three following items if CGIC were to perform all the CAT risk modelling in-house. Please use the textbox in Brightspace to provide your answer.

**(i)** (1 point) Data availability and quality

**(ii)** (1 point) Internal skillset

**(iii)** (1 point) Validation procedures

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

CAT modelling does require a large amount of data, and although the company has incurred CAT events in recent history, using internal data alone would likely not be enough. Especially since the data needed also needs to be on a very granular basis (e.g. geographical). They would need to consider getting additional data from a third party source and reviewing to ensure that it aligns with the companies business strategies and data assumptions

**(ii)**

CAT modelling requires extensive expertise, generally from actuaries, data scientists, meteorologists and other variety of experts. They would need to consider hiring these experts or creating a separate team dedicated to CAT modelling if they have the resources in house but it is divided

**(iii)**

Validating a CAT model can be difficult due to its low frequency nature and limited historical data. Not only that because it leads to extreme severity events, validation needs to be robust. CGIC would have to establish a strong model governance framework to ensure that there are extensive validation procedures, peer reviews, sensitivity tests and documentation if it were to do this in-house
