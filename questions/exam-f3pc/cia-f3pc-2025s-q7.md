---
id: "cia-f3pc-2025s-q7"
exam: "Exam F3PC"
topic: "Regulatory Capital"
learning_objective: "Risk measurement and assessment"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Regulatory+Capital
  - Concepts/MCT
  - Concepts/Capital+Required
  - Concepts/Supervisory+Target+Capital+Ratio
  - Concepts/Internal+Target+Capital+Ratio
points: 6.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-cia
  content_hash: sha256:b071fdf9150592ab367752c9da59e061f2706d5926b7415a7792836a08e134ec
  sources:
    - "CIA Exam F3PC April 2025 paper, Q7, pp. 11-12, sha256:a053b7f9f5957bda1ad3e15fe10f0a8b56d9311e85ad8a2eee275bbc177cd768 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Exam.pdf"
    - "CIA Exam F3PC April 2025 sample solutions, Q7, sha256:1573658ee964da66c94bd5928adc25d04444be98eb3ff215a2e7fec73269e39f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Sample%20Solutions.pdf"
    - "CIA Exam F3PC April 2025 sample solutions workbook, Q7 tabs, sha256:3daabf4f3564277062242994d3a47319183838bcd0e67123af7cd50f84a8a7fb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=F3PC%20Sample%20Solutions.xlsx"
    - "OSFI, Minimum Capital Test Guideline (2025), chapters 1, 4 and 5, sha256:c9e2f9936a1a923ae85542d3be934bef36fa8f2aa45e80d11f70893d45596093 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/minimum-capital-test-guideline-2025"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/cia-f3pc-2025s-q7.md
---

You are tasked with filling out the minimum capital test (MCT) quarterly return worksheets for Sunnyside Insurance Company (Sunnyside). Sunnyside:

- Writes low limits commercial property and general liability insurance for small businesses
- Has no exposure to earthquake or nuclear catastrophe risks
- Does not utilize reinsurance
- Measures its insurance contracts under the premium allocation approach

The reserving team provided you with the data in the following table.

| Line of business | Liability for incurred claims: liability for insured claims | Liability for incurred claims: risk adjustment | Unexpired coverage for insurance contracts issued: unexpired coverage | Unexpired coverage for insurance contracts issued: risk adjustment | Premiums received in the past 12 months |
|---|---|---|---|---|---|
| Commercial property | 1,281,250 | 31,250 | 435,625 | 10,625 | 5,430,000 |
| General liability | 3,807,375 | 232,375 | 1,597,500 | 97,500 | 8,000,000 |
| Average duration | 1.88 | | 1.90 | | |

Sunnyside's asset portfolio is made up of term deposits and Canadian corporate bonds only. The finance team provided investment data in the following table.

| Assets | Fair value | Duration |
|---|---|---|
| Term deposits | 20,000 | 0.25 |
| Canadian corporate bonds | 2,000,000 | 1.95 |

Sunnyside's accounting team provided you with information for determining capital available and a partially completed page 10.00 that includes completed credit risk and operational risk details.

| Contributed surplus | 1,210 |
|---|---|
| Retained earnings | 1,800 |
| Accumulated other comprehensive income | 300 |
| Intangible assets (computer software) | 10 |
| Qualifying category B and C instruments | 0 |

Sunnyside's internal target is set at the greater of 30 basis points above the supervisory target capital, or the capital required at (VaR) (99%).

## Part a (2.5 points)

The MCT ratio is expressed as a percentage of the capital available over the capital required. In 400 words or less, describe the components of capital required. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The following elements are needed to get the capital required in an MCT calculation:

Capital required: Insurers' minimum capital requirements are calculated on a consolidated basis and determined as the sum of the capital requirements at the target level for each risk component, less the diversification credit, divided by 1.5.

- Sum of
  - Insurance risk:
- Liability for incurred claims and unexpired coverages
- Reinsurance held with unregistered insurer's
- Earthquake and nuclear catastrophe reserve
  - Market risk:
- Interest rate
- Foreign exchange
- Equity
- Real estate
- Right-of-use assets
- Other market exposures
  - Credit risk:
- Counterparty default for balance sheet
- Counterparty default for off-balance sheet exposures
- Collateral held for unregistered reinsurance and self-insured retention (SIRs)
  - Operational risk:
- Usually, a factor of the risk above
- Less
  - Diversification
- Divided by 1.5

Insurance risk is the risk arising from the potential for claims or payouts to be made to policyholders or beneficiaries. Exposure to this risk results from the present value of losses being higher than the amounts originally estimated.

Market risk arises from potential changes in rates or prices in various markets such as for interest rates, foreign exchange rates, equities, real estate, and other market risk exposures. Exposure to this risk results from trading, investing, and other business activities, which create on- and off-balance sheet positions.

Credit risk is the risk of loss arising from a counterparty's potential inability or unwillingness to fully meet its contractual obligations due to an insurer. Exposure to this risk occurs any time funds are extended, committed, or invested through actual or implied contractual agreements. Components of credit risk include loan loss/principal risk, pre-settlement/replacement risk and settlement risk. Counterparties include issuers, debtors, borrowers, brokers, policyholders, reinsurers and guarantors.

Operational risk is the risk of loss resulting from inadequate or failed internal processes, people and systems or from external events. Exposure to operational risk results from either day-to-day operations or a specific, unanticipated event.

Diversification credit: Because losses arising across some risk categories are not perfectly correlated with each other, a company is not likely to incur the maximum possible loss at a given level of confidence from each type of risk simultaneously. Consequently, an explicit credit for diversification is permitted between the sum of credit and market risk requirements, and the insurance risk requirement so that the total capital required for these risks is lower than the sum of the individual requirements for these risks.

## Part b (4 points)

**(i)** (2 points) Compare and contrast minimum capital, supervisory target capital and internal capital target. Please use the textbox in Brightspace to provide your answer.

**(ii)** (2 points) Provide the required regulatory capital levels as set by OSFI, and any actions that an institution should take if capital levels are breached. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

MCT establish standards for measuring specific insurer risks and for aggregating these results to calculate the amount of an insurer's regulatory capital needed to support these risks (this is the capital requirement). Then, the minimum required capital is the minimum levels of capital necessary for an insurer to cover the risks specified in the Capital Guidelines. The Supervisory targets are target levels of capital necessary for an insurer to cover the risks specified in the Capital Guidelines as well as to provide a margin for other risks. It is greater than the minumum capital required. Finally, an insurer should develop its own internal capital targets to reflect its specific risks which is the target levels of capital, determined as part of an insurer's ORSA, needed to cover all the risks of the insurer, including the risks specified in the Capital Guidelines. The Minimums and Supervisory Targets are based upon simplifying assumptions applicable on an industry-wide basis, and are not tailored to individual insurers' risk profiles. Accordingly, an insurer should not unduly rely on these regulatory capital measures but should conduct its Own Risk and Solvency Assessment (ORSA) and, based on this process, determine its own capital needs.

**(ii)**

For P&C insurers, the minimum required capital is 100% of the capital requirements while the supervisory targets are setted at 150% of the capital requirements.

If an insurer's Capital Resources approached, or were to fall below, the Minimums, OSFI would be very concerned about the ongoing viability of the insurer and/or the level of risk to policyholders and creditors

An insurer whose Capital Resources approach or fall below the Supervisory Targets will attract increased supervisory attention, which would generally include an early warning intervention status (stage 1).

In both case, OSFI expect the insuer to take actions that can successfully address difficulties and bring back the capital available above the required threshold.

For internal targets, if an insurer capital levels fall below its Internal Targets, or is anticipated to happen within two years, the insurer should inform OSFI promptly and provide plans on how it expects to manage the risks and/or restore its Capital Resources levels to its Internal Targets within a relatively short period of time.
