---
id: "ret301-retfrc-2024f-q5"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Plan Termination"
learning_objective: "Methods"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Plan+Termination
  - Concepts/Canadian+Pension+Legislation
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6d34223a9100b529f6d9f758beb8f7f7e5565d59cfe678ecdf29b8cea7ff1394
  sources:
    - "Exam RET 301 curated past exam questions, pp. 56-57, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 84-85, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "Exam RET 301 curated past exam workbook, tabs FRC-Fall24-Q5, FRC-Fall24-Q5Ans, FRC-Fall24-Q5-Rubric, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2024f-q5.md
---

Company ABC sponsors a defined benefit pension plan registered in Ontario and has decided to wind up the plan effective December 31, 2024.

You are given:

**Plan Provisions:**

| Retirement benefit | 1% up to the 3-year average YMPE plus 1.5% of the 3-year final average earnings above the 3-year average YMPE, multiplied by years of credited service |
|---|---|
| Normal form of payment | Life only, payable monthly in advance |
| Normal retirement age | 65 |
| Early retirement age | 55 |
| Earliest unreduced retirement age | 60 with 10 years of service |
| Early retirement reduction | Retirement prior to 10 years of service: actuarial reduction With 10 or more years of service: 6% per year from age 60 |
| Pre and post-retirement annual indexation | None |

**Wind-up Assumptions:**

| Form of benefit settlement elected by member | |
|---|---|
| Active under age 55 | 100% lump sum election |
| Active age 55 and older | 75% annuity purchase 25% lump sum election |
| Basis for benefits assumed to be settled through a commuted value | |
| Discount rate | 4.00% for the first 10 years, 4.50% thereafter |
| Basis for benefits assumed to be settled through the purchase of an annuity | |
| Discount rate | 5.00% |
| Plan termination expenses | \$50,000 |

**Participant Data at December 31, 2024:**

| Employee | Member A | Member B |
|---|---|---|
| Age | 50 | 58 |
| Earnings for 2022 | \$56,000 | \$94,000 |
| Earnings for 2023 | \$58,000 | \$97,000 |
| Earnings for 2024 | \$60,000 | \$100,000 |
| Service (years) | 3 | 11 |
| Province of employment | Ontario | Ontario |

**Additional Information:**

Market value of assets as at December 31, 2024: \$200,000

3-year average YMPE as at December 31, 2024: \$66,667

[Annuity purchase factors are provided in Excel]

[Commuted value factors are provided in Excel]

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx), tab *FRC-Fall24-Q5*, *FRC-Fall24-Q5-Rubric*.

## Part a (4 points)

Calculate the wind-up funded status of the plan as at December 31, 2024 and the contribution requirements for 2025.

### Explanation

From the SOA's workbook, tab *FRC-Fall24-Q5-Rubric*:

| | Member A | Member B |
|---|---|---|
| FAE3 | \$58,000 | \$97,000 |
| Average YMPE | \$66,667 | \$66,667 |
| Benefit | \$1,740 | \$12,338 |
| Grow in flag | N | Y |
| AP blending | 0% | 75% |

**Member A**

| Age | ERF | Benefit |
|---|---|---|
| 65 | 1.00 | \$1,740 |

**Member B**

| Age | ERF | Benefit |
|---|---|---|
| 58 | 0.88 | \$10,858 |
| 59 | 0.94 | \$11,598 |
| 60 | 1.00 | \$12,338 |
| 61 | 1.00 | \$12,338 |
| 62 | 1.00 | \$12,338 |
| 63 | 1.00 | \$12,338 |
| 64 | 1.00 | \$12,338 |
| 65 | 1.00 | \$12,338 |

AP liability = Benefit × AP factor and CV liability = Benefit × CV factor at each age. The final CV is the average of the maximum CV and the CV at the earliest unreduced age (EURA). WU liability = AP blending × Max AP + (1 - AP blending) × Final CV.

The cells of this tab that use the annuity factors print an error in the published workbook. The figures marked * below are worked out by Actuarial Notes from the SOA's method and the factors on tab *FRC-Fall24-Q5*. They agree with the deficit the SOA prints.

| | Member A | Member B |
|---|---|---|
| Max AP * | \$11,218 | \$162,633 |
| Max CV * | \$13,267 | \$179,820 |
| EURA CV * | \$13,267 | \$179,820 |
| Final CV * | \$13,267 | \$179,820 |
| WU liability * | \$13,267 | \$166,930 |

| Wind-up funded status | |
|---|---|
| Wind-up value of assets | \$200,000 |
| Wind-up expense | -\$50,000 |
| Total wind-up value of assets | \$150,000 |
| Wind-up liability * | \$180,197 |
| Unfunded wind-up liability | \$30,197 |

**Contribution requirement for 2025**

The administrator is required to make a deficit contribution of \$30,197 as a single lump sum payment.

Alternatively, the funding deficit may be amortized over five years rather than making one lump sum contribution, however, the plan is restricted from paying out commuted values or purchasing annuities until the deficit is fully funded.

### Examiner Report

Commentary listed underneath question component.

During the grading process, an issue was identified with the Excel file used by the candidates. The participant data in the Word file is at December 31, 2024, while in the Excel file, it is dated January 1, 2024.

Some candidates noticed this discrepancy and adjusted the credited service by adding one year. Since this discrepancy was an oversight, we have decided to accept both approaches: those that increased the credited service and those that did not. The final rubric reflects the December 31, 2024, valuation without increasing the credited service.

Overall, candidates performed well in calculating the pension benefits for both members and determined the funded position.

For Member A, candidates know to calculate member's liability and apply the right blending assumption to determine the winding up liability.

For Member B, to determine the windup liability, some candidates applied the blending percentage on member's CV and AP liability at each age from 58 to 65 instead of applying the blending at the final CV and AP liability. Some candidates incorrectly calculated the AP liability by applying 50% to AP liability at EURD and 50% at optimal age.

Most candidates correctly stated that the deficit needs to be funded for windup. However, the plan is also restricted from paying out commuted values or purchasing annuities until the deficit is fully funded, a point mentioned by only two candidates.

## Part b (4 points)

Describe the regulatory wind-up process in Ontario.

### Explanation

From the SOA's workbook, tab *FRC-Fall24-Q5-Rubric*:

- **Wind up decision:** The employer decides to windup the pension or the FSRA (Superintendent) can order the windup of the pension plan
- **Windup Notice:** The employer is required to notify the affected parties of the intent to windup the pension plan. Affected parties include current and former plan members, pensioners and beneficiaries, the union, FSRA and the trustee.
- **Plan provision:** The administrator must ensure the plan provision accurately reflects all recent and past amendments, including the application of grow-in and special benefits upon plan windup, as well as benefits related to the plan closure. It is essential that these provisions align with the plan documents previously filed with FSRA.
- **Board resolution and amendment:**
  - Adopt a Board resolution to terminate the defined benefit plan
  - If there is any benefit improvements in conjunction with the windup, an amendment need to be filed in advance of the windup process
- **Review and clean up data:**
  - To ensure accurate and complete data for settling benefit at windup, the following data audit steps should be taken:
    - Review each data element that impacts members' entitlements against the most recent member statements (annual statements for active and biennial inactive statement for deferred/pensioners)
    - Verify membership counts and demographic information, and reconcile these with the data from the previous valuation
    - Update any missing information in the data
    - Locate any missing members and those with outstanding benefits from the plan
    - Identify deferred vested members with grow-in rights
    - Confirm the survivorship of pensioners and beneficiaries
    - Collect current address and proof of ages
- **Windup valuation report (Key document):**
  - Within 6 months of the windup date, the plan administrator must file a windup report, prepared by the plan actuary. This report must comply with the regulations under the Pension Benefits Act of Ontario and including the following details:
    - The reason for the wind up and effective date
    - Assets and liabilities as of the windup date
    - Details of the benefits to be provided, including any additional benefits under the windup
    - The method of allocating and distributing assets of the plan and surplus
    - The proposed treatment of surplus or deficit
    - A listing of benefit entitlements for all members affected by the windup
    - The Ontario windup checklist (Superintendent's checklist)
- **Approval from FSRA:**
  - FSRA reviews the wind up report and supporting documents submitted by the plan administrator. If the documentation is incomplete, FSRA will contact the administrator to request additional information.
  - Once the report compiles with regulations, FSRA will recommend that the Superintendent approve it
- **Windup option statements:**
  - The administrator is required to issue statement that outlining each individual's benefits and the options available under the plan.
  - Active and deferred member can choose between a commuted value and annuity options and have 90 days to make their election, with the default option being a deferred annuity.
  - Members already receiving payments will be informed that an annuity will be purchased for them.
- **Benefit distribution:** Upon receiving FSRA's approval, the administrator has 60 days to distribute the benefits according to the elected option (either as lump sum payments or through annuity purchase) subject to any restriction imposed by the Superintendent
- **Annuity purchase:** The administrator must prepare the necessary data for the annuity purchase, send specifications to insurers, conduct due diligence on potential insurers and review sample contracts, assess the qualitative measures of the insurer and annuity purchase quotes, and transfer annuity purchase premiums to selected insurer
- **Plan funding:** The administrator needs to deposit any required deficit contribution to the pension fund according to the windup report
- **Final plan required government filings:** The administrator must file the final Annual Information Return (AIR), Pension Benefits Guarantee Fund Assessment Certificate (PBGF) and audited plan financial statements within 6 months after the windup date.
- **Surplus notice:**
  - Within 60 days after receiving windup approval, the administrator must issue a surplus notice to all affected parties, detailing the surplus amount and available distribution options. Affected parties have 90 days to elect their preferred option.
  - If the employer applies for a surplus sharing agreement between employer and members, the employer must demonstrate entitlement to the surplus under the plan's historical terms and secure the agreement of 2/3 of the affected parties (Consent from affected members from Quebec is not required)
- **Payment of surplus:** Administrator has 60 days to make surplus payment
- **Plan de-registration:** Administrator must provide written notice to FSRA and CRA within 30 days after final distribution of the assets and cancel plan registration

### Examiner Report

Most Candidates answered well regarding the implementation and completion of the windup reports well, including sending notice, optional statements, and outlining the details on preparing the windup report and benefit distribution after approval. However, many candidates overlooked the requirements for deficit funding and FSRA approval.

Only a few candidates mentioned key aspects such as de-registration of the plan after the windup is completed, the adoption of a formal resolution for the windup and the surplus notice and distribution.
