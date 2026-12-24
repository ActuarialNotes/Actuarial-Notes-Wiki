---
id: "gh201u-ghvru-2024s-q4"
exam: "Exam GH-201U"
originally_exam: "Exam GHVRU"
topic: "Reserve"
learning_objective: "Reserving"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Reserve
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a74a555e82309af3f0adcb8d224caf073f275b039b4cb14d8fb6d6bf7ecf7cbb
  sources:
    - "Exam GH 201-U curated past exam questions, pp. 37-38, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 52-54, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
    - "Exam GH 201-U curated past exam workbook, tabs LO1 Q15 and A15, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghvru-2024s-q4.md
---

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx), tab *LO1 Q15*.

## Part a (1 point)

State the formula for the premium deficiency reserve (PDR) calculation.

### Explanation

PDR = PV of (Claims + expenses) – PV of (Premiums) – current Contract reserve – current Claim Reserve – current Premium Reserve

### Examiner Report

Many candidates got full credit for the PV of the claims, expenses and premium portions of this credit. A blank statement of change in reserve did not receive full credit, we were looking for specifying the 3 different reserves. Some candidates forgot to include the present value.

## Part b (2 points)

You are a valuation actuary at HGA insurance company which offers a broad spectrum of medical, long-term care (LTC), and long-term disability (LTD) products. Actual inflation is higher relative to any inflation assumption reflected in HGA's benefits and expenses.

Describe potential impacts from higher inflation to

(i) The contract reserve

(ii) The PDR

### Explanation

(i) Contract Reserve Impact:

a. A contract reserve is set up for policies in which level premiums are applied against claims that are anticipated to increase in later durations. So HGA likely set up a contract reserve for their LTC and LTD products; these products' benefits could be impacted by inflation (e.g., COLA). If the inflation is higher than originally assumed when setting the premiums and contract reserve, the reserve would be deficient

(ii)

Premium Deficiency Reserve Impact: HGA should perform a PDR calculation to determine if one needs to be set up (or increased) due to higher inflation. The following should be incorporated when performing this calculation:

a. Claims Trend: Anticipated increases in costs due to reasonably expected claims cost inflation should be included in the calculation

b. Expenses: The PDR should include fixed and indirect expenses along with incremental adjustments. Due to expenses increasing this has the potential of increasing the PDR

c. Impact from other Reserves: Per the PDR formula the PV of claims and contract reserves at the end of the deficiency period would need to be re-evaluated with adjusted assumptions.

d. Rate Increases Assumptions for future premium rate increases should be incorporated into PDR calculations. These increases should be reasonable relative to assumed claims trend, market competition, regulatory constraint, contractual limitations and company philosophies.

### Examiner Report

All candidates struggled with answering part (i) of this question in the manner that was intended. Alternate solutions were accepted for part (i) as long as candidates provided potential impacts of the higher inflation along with justification. Points were also rewarded for demonstrating they understand a contract reserve.

The answers for part (ii) were much more normally distributed. Many candidates discussed the increased claims costs and expenses. Top candidates identified the impact from changes in other reserves and impact from potential future rate increases

## Part c (3 points)

Assume the following:

- Discount rate is 0%
- All reserve balances are \$0 as of 12/31/20X2

Using the Health Reserves Guidance Manual (HRGM) grouping, your total PDR for 12/31/20X3 is \$1,200,000

In the Excel spreadsheet, you are provided data from HGA insurance company forecasts.

Calculate:

(i) Current total claim and contract reserve as of 12/31/20X3.

(ii) Gain/Loss for the 12/31/20X3 income statement after adjusting for reserves.

Show your work.

### Explanation

From the SOA's solutions workbook, tab *LO1 A15*:

|  | P&L |  |  |
|---|---|---|---|
|  | (Actual) | (Projected) | (Projected) |
| Line of Business | 12/31/20X3 | 12/31/20X4 | 12/31/20X5 |
| Individual Major Medical | \$300,000 | \$180,000 | \$318,000 |
| Group Major Medical | \$4,320,000 | \$4,440,000 | \$5,724,000 |
| Group Long Term Care | -\$2,200,000 | -\$750,000 | -\$336,000 |
| Group Vision | \$25,000 | \$21,000 | \$26,500 |
| Group Dental | -\$2,000 | -\$3,000 | -\$1,060 |
| Hospital Indemnity | \$150,000 | \$145,000 | \$174,900 |
| Major Medical Administrative Services Only (ASO) | -\$100,000 | -\$130,000 | -\$53,000 |
| Group Long Term Disability | -\$5,000 | -\$8,000 | \$0 |

| Grouped |  |  | PDR with out Reserves |  |
|---|---|---|---|---|
| MM | \$4,638,000 | \$6,067,440 | \$0 | <---- \$0 due to positive projection |
| Individual Major Medical | \$180,000 | \$318,000 |  |  |
| Group Major Medical | \$4,440,000 | \$5,724,000 |  |  |
| Group Vision | \$21,000 | \$26,500 |  |  |
| Group Dental | -\$3,000 | -\$1,060 |  |  |
| Hospital Indemnity | \$145,000 | \$174,900 | \$0 | <---- \$0 due to positive projection |
| Group Long Term Care | -\$750,000 | -\$336,000 | \$1,086,000 |  |
| Group Long Term Disability | -\$8,000 | \$0 | \$8,000 |  |

\$1,094,000: Total PDR with out Reserves

\$106,000.00: <--- implied reserve held at 12/31/20X3

| Gain / Loss at 12/31/20X3 | |
|---|---|
| \$2,488,000 | UW G/L before PDR and Reserve adjustment |
| \$106,000 | impact from the change in reserves held at EOY 20X3 and 20X2 |
| \$1,094,000 | impact from the change in PDR w/o reserves held at EOY 20X3 and 20X2 |
| \$1,288,000 | Total Gain / Loss net of impacts from reserves and PDR |

> [!note] Editor's note
> In (i), part (a)'s method subtracts current reserves from the deficiency of \$1,094,000. For the result to be \$1,200,000, the reserves would have to be -\$106,000. The \$106,000 follows only if the \$1,200,000 is the premium deficiency reserve and the claim and contract reserves together.

### Examiner Report

Few candidates were able to obtain full credit on this portion. Some were able to group the lines of business using the HRGM grouping method. Some candidates included ASO in the calculations and/or Hospital Indemnity in the Comprehensive Major Medical grouping which was incorrect. Partial credit was given for correct groupings or calculations. For part (i) some candidates included 2023 data which was incorrect and they lost points for that.

## Part d (1 point)

List eight items that should be disclosed in an actuarial communication for the reserves established in (c).

### Explanation

- Dates used in the analysis
- Significant limitations, if any, which constrained the actuary's asset or liability estimate analysis
- Specific significant risks/uncertainties, if any, with respect to whether actual results may vary from the asset or liability estimate
- Risk that provider insolvency may have a material effect on the risk-bearing entity's ultimate asset or liability
- Any follow-up studies actuary may have used in the development of the estimate of assets or liabilities
- any explicit provision for adverse deviation
- When updating a previous estimate, changes in assumptions, procedures, methods, or models that have a material impact on health benefit plan actuarial asset or liability estimate (and reasons for change)
- Any reliance on experts
- If any material assumption or method was prescribed by applicable law
- Reliance on other sources and thereby disclaims responsibility for any material assumption or method selected by a party other than the actuary
- If the actuary has otherwise deviated materially from the guidance of ASOP 42
- Disclosures consistent with ASOP 23 for reliance on data provided by others

### Examiner Report

Candidates generally performed pretty well on this part of the question. Full credit was awarded if they mentioned 7 of the bullets below.
