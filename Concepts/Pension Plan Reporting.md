---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:2ce1e55e9a76dd1ab06b1abd80937821dccb691c6db5a9a4252ba3428d4c47fb
  sources:
    - "Ontario Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 9, 12, 20, consolidation from November 30, 2026, sha256:5bb4264054d549d73f8050b322468ddd9ec756541ba4dcdad79bf0da08e2e282 — https://www.ontario.ca/laws/statute/90p08"
    - "Ontario Regulation 909 (General) under the Pension Benefits Act, ss. 2, 3, 7.0.3, 13, 14, 18, 29, 76, consolidation from July 1, 2026, sha256:7a6dd4efa9d80dc62434382b2f2f5114fff72fc9d8564e9db1ea949be4ff2652 — https://www.ontario.ca/laws/regulation/900909"
    - "Pension Benefits Standards Act, 1985, s. 12, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml"
    - "OSFI Instruction Guide, Preparation of Actuarial Reports for Defined Benefit Pension Plans, ss. 1.1, 2.9, sha256:ab37298ddb2886b8b77cbb6f71e08c0975f45e92f1cc71b7b79407725c6b9b76 — https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/preparation-actuarial-reports-defined-benefit-pension-plans"
    - "CIA Standards of Practice (effective April 1, 2026), ss. 3260.01-3260.33, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
    - "CIA Educational Note, Guidance on Selection and Disclosure of Plausible Adverse Scenarios (2023), definition of plausible adverse scenario and worked examples, sha256:6c7f1a01c18fa1316a077c0987e6dd7bc4a77b179ab4691628e237285c61c175 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36269&fid=17105"
    - "Income Tax Regulations (C.R.C., c. 945), ss. 8301, 8512, consolidation current to November 12, 2026, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Pension Plan Reporting.md
---

**Pension Plan Reporting** is the filing of valuation reports, returns and statements that shows a regulator, the tax authority and the members how a [[Registered Pension Plan|registered pension plan]] is run and funded. The administrator is responsible for the filings. An actuary prepares the valuation reports and certificates.

## Filings

These are the main filings for an Ontario plan, from the Pension Benefits Act (as of November 30, 2026) and Regulation 909 (as of July 1, 2026).

| Filing | Due |
|---|---|
| Application to register, and the initial valuation report | 90 days after the plan is established |
| Application to register an amendment | 60 days after the amendment |
| Report on the cost of an amendment (cost certificate) | Six months after the date the amendment had to be submitted |
| Valuation report | At least every three years, nine months after the valuation date |
| Annual information return | Nine months after the fiscal year-end, or six for a plan with only defined contribution benefits |
| Financial statements | Six months after the fiscal year-end |
| Certificate for a contribution holiday | First 90 days of the fiscal year |
| Wind-up report | Six months after the effective date of the [[Plan Termination\|wind-up]] |

An auditor's report goes with the financial statements of a [[Defined Benefit Plan|defined benefit]] plan with $\$10$ million or more of assets. A defined benefit plan also files an assessment certificate for the Pension Benefits Guarantee Fund.

**More frequent valuations.** The next Ontario valuation date is within one year instead of three if the solvency ratio is below 0.85, or if the employer has elected to leave plant closure or layoff benefits out of the solvency liabilities.

**Federal plans.** Under the Pension Benefits Standards Act, 1985 valuation reports, the annual return and financial statements are due six months after the plan year-end. [[OSFI]] expects a valuation every year. A plan whose last solvency ratio was 1.20 or more, or a designated plan, can wait up to three years.

**Tax filings.** The Canada Revenue Agency receives amendments, and the actuary's recommendation behind employer contributions. The plan also reports members' pension adjustments under the [[Income Tax Act]].

> [!example]- When are this plan's next valuation and filings due? {Example}
> An Ontario defined benefit plan has a calendar fiscal year. Its valuation as at December 31, 2025 shows solvency assets of $\$41$ million and solvency liabilities of $\$50$ million. An amendment improving benefits is made on March 1, 2026.
>
> > [!answer]-
> > - The valuation report is due nine months after the valuation date, by September 30, 2026.
> > - The solvency ratio is $41/50 = 82\%$, below 85%, so the next valuation date is no later than December 31, 2026.
> > - The application to register the amendment is due within 60 days, by April 30, 2026.
> > - The report on its cost is due six months later, by October 30, 2026.
> > - Financial statements for 2026 are due by June 30, 2027, and the annual information return by September 30, 2027.

## The valuation report

The CIA's [[Standards of Practice]] (April 2026) say what an external report on funding must contain. The main items are:

- **Purpose and dates.** The report names the client and users and gives the calculation date, the report date and the next calculation date.
- **Inputs.** It describes the membership data and the tests on it, the plan's provisions including pending amendments, and the assets by major category.
- **Basis.** It gives the assumptions, methods and margins for each valuation, and explains changes from the last report.
- **Funded status.** It shows the [[Going-Concern Valuation|going-concern]], [[Hypothetical Wind-Up Valuation|hypothetical wind-up]] and [[Solvency Valuation|solvency]] results that apply.
- **Service cost.** It gives the cost until the next valuation, or the rule for calculating it.
- **Contributions.** It gives advice on funding until the next valuation, with the smallest and largest amounts the law allows.
- **Changes.** It splits the gains and losses since the last valuation by source.
- **Sensitivity.** It shows the effect of a discount rate 1% lower on the going-concern liability and service cost, and on the wind-up or solvency liability.
- **Incremental cost.** It gives the cost for the wind-up or solvency valuation.
- **[[Subsequent Events|Subsequent events]].** It describes them and how they were treated.

The report has to be detailed enough for another actuary to judge whether the valuation is reasonable.

Regulation 909 adds Ontario items, such as the provision for adverse deviations, the schedule of [[Funding Rule|special payments]], the transfer ratio and the benefits left out of the solvency liabilities.

## The four opinions

The actuary gives four statements in one section of the report, in this order:

1. The membership data are sufficient and reliable for the purpose of the valuation.
2. The assumptions are appropriate for that purpose.
3. The methods are appropriate for that purpose.
4. The report was prepared, and the opinions given, in accordance with accepted actuarial practice in Canada.

A cost estimate sent by email can also be an external report. Leaving out the purpose, the data, the assumptions or the reasons for changing them falls short of the standards.

## Plausible adverse scenarios

A plausible adverse scenario is a bad outcome with a real chance of happening in the short term, generally between 1 in 10 and 1 in 20. The report shows the effect of each on the going-concern funded status and service cost.

| Scenario | Assets | Liabilities and service cost |
|---|---|---|
| Interest rates fall | Fixed income rises | Rise, as far as the discount rate depends on bond yields |
| Asset values fall | Fall | No change |
| Members live longer | No change | Rise |
| Contribution base shrinks, for a plan with fixed contributions | Less is paid in later | The report shows whether contributions still meet the funding requirement |

The scenarios are not required for:

- a designated plan whose members are all connected with the employer
- a plan not registered under a pension benefits standards act
- a valuation extrapolated from an earlier report

> [!example]- Which risk does each of these scenarios test? {Example}
> The base case has assets of $\$90$ million, a liability of $\$100$ million and a service cost of $\$8.0$ million. Three scenarios give these results in millions of dollars.
>
> | Scenario | Assets | Liability | Service cost |
> |---|---|---|---|
> | 1 | 94 | 113 | 9.2 |
> | 2 | 79 | 100 | 8.0 |
> | 3 | 90 | 103 | 8.2 |
>
> > [!answer]-
> > - Scenario 1 raises both assets and liability, so it is a fall in interest rates. The deficit grows from $\$10$ million to $\$19$ million.
> > - Scenario 2 changes only the assets, so it is a fall in asset values. The deficit is $\$21$ million.
> > - Scenario 3 changes only the liability and service cost, so it is longevity. The deficit is $\$13$ million.

## Reports to members

Members receive their own statements every year, on leaving and before retirement. [[Plan Member Rights#Information|Plan member rights]] lists what each must show and when.

> [!trap] Counting every deadline from the same date
> Valuation reports run from the valuation date and returns from the fiscal year-end. The cost certificate runs from the date the amendment had to be submitted for registration.
