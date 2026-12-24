---
id: "ila201i-ilalfmc-2024s-q7"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "IFRS 17"
learning_objective: "International Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/IFRS+17
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:504e2998a0725773855fc468aa0b3e70f93c7c6a5d7dc9b6c6a452fe8aa8c996
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 126–127, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 223–226, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs S24 7b i Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2024s-q7.md
---

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx), tab *S24 7b i Question*.

## Part a (4 points)

Critique the following statements with respect to IFRS 17. Justify your response.

A. For products with asymmetrical cash flows, the risk adjustment should include a provision to account for this risk.

B. Cash flows that are assumed to vary with assumptions related to financial risk should be projected using returns on assets backing the cash flows.

C. Insurance contracts have the same contractual service margin (CSM) at initial recognition when measured with either the variable fee approach or the general measurement model. The CSM will be different in subsequent periods under the two approaches.

D. The ceded risk adjustment will always be proportional to the direct risk adjustment.

### Explanation

A. Incorrect.

Under IFRS 17, it would be included in the estimate of future fulfillment cash flows rather than the risk adjustment under IFRS 17. Risk adjustment is for non-financial risks under IFRS 17. The actuary should also determine if the adjustment due to asymmetry of the cashflows is material or not.

B. Incorrect.

These cash flows would be projected consistent with observable market prices under IFRS 17 and reported as part of the estimates of future cash flows.

Possible approaches include deterministic projection with implied market rates, or stochastic modelling under either a risk-neutral or real world with deflators framework. IFRS 17 does not prescribe the methodology to value the cost of options and guarantees. judgement is required to determine the technique that best meets the objective of consistency with observable market variables in specific circumstances.

C. Correct.

Subsequent measurement differs under the two approaches: GMM recognizes the interest accretion on the CSM measured using locked-in rates. VFA adjusts the CSM for changes in the entity's share of fair value, which implicitly reflects interest accretion, and is measured using current rates.

D. Partially correct.

Where the price of reinsurance is proportional to the level of risk being ceded from the direct entity's perspective, the ceded RA would be proportional to the direct RA, and the direct RA would be unaffected by the presence of reinsurance unless the reinsurance affects the level of compensation required on the direct contract.

When the price of reinsurance is not proportional to the level of risk being ceded from the direct entity's perspective, then the ceded RA may not be proportional to the direct RA.

### Examiner Report

This question tested the candidates' knowledge of IFRS17

For statement A, most candidates correctly identified that risk adjustment is for non-financial risks only; however, most candidates did not identify that the asymmetry of cashflows should not be part of risk adjustments.

For statement B, most candidates did not identify that returns on assets backing the cashflows should not be used under IFRS 17.

Most candidates correctly critiqued statement C.

Most candidates did not correctly critique statement D. Most candidates mentioned some high-level differences such as risk of non-performance or accounting mismatches without adequately explaining how it would affect the proportionality of the reinsurance.

## Part b (4 points)

You are given the following information for a potential 50% coinsurance arrangement.

Assume the net risk adjustment is calculated and apportioned between the direct and ceded amounts on the basis of the amount insured.

(i) (3 points) Complete the following chart in the Excel spreadsheet:

| | Direct | Ceded | Net |
|---|---|---|---|
| PV Premium | | 1,250 | (1,695) |
| PV Claims | | (1,250) | 1,250 |
| Best estimate liability | | 0 | |
| Risk adjustment | | (320) | 320 |
| CSM before reinsurance offset | | | 125 |
| Reinsurance offset (Loss Recovery Component) | | | |
| CSM after reinsurance offset | | | |
| CSM after zero floor | | | |

(ii) (1 point) Recommend whether to proceed with the 50% coinsurance arrangement. Justify your response.

### Explanation

(i)

| | Direct | Ceded | Net |
|---|---|---|---|
| PV Premium | (2,945) | 1,250 | (1,695) |

| PV Claims | 2,500 | (1,250) | 1,250 |
| BEL | (445) | 0 | (445) |
| RA | 641 | (320) | 320 |
| CSM before reinsurance offset | (195) | 320 | 125 |
| Reinsurance Offset | 98 | (98) | 0 |
| CSM after reinsurance offset | (98) | 223 | 125 |
| CSM after zero floor | 0 | 223 | 223 |

PV direct premium = net prem - ceded prem = (1,695) - 1,250 = (2,945)

PV direct claims = net claim - ceded claim = 1,250 - (1,250) = 2,500

Direct BEL = net - ceded = net prem + net claim - ceded = (1,695) + 1,250 - 0 = (445)

Direct RA = net RA - ceded RA = 320 - (320) = 640

Direct CSM before reins offset = net - ceded = 125 - (RA) = 125 - 320 = (195)

Direct reins offset = 50%\*direct CSM = 98

Ceded reins offset = net - direct = 0 - 98 = (98)

Direct CSM after reins = CSM before reins – reins offset = (195)- 98 = (98)

Ceded CSM after reins = CSM before reins – reins offset = 320- (98) = 223

Direct CSM after zero floor = 0

Ceded CSM after zero floor = Ceded CSM after reins offset = 223

Net CSM after zero floor = ceded CSM after zero floor = 223

(ii) The company should proceed, as the reinsurance arrangement changes the contract from onerous to profitable.

### Examiner Report

Most candidates correctly calculated the Direct PV Premium, Direct PV Claims, BEL, RA, and CSM before reinsurance offset.

Most candidates calculated the reinsurance offset incorrectly. The most common mistake was to set the Ceded reinsurance offset to be 50% of Direct CSM, when the correct calculation should be: Direct reins offset = 50%\*direct CSM = 97.7. Ceded reins offset = net - direct = 0 - 97.7 = (97.7).

Another common mistake was that the Net CSM after zero floor was set equal to the Net CSM after reins offset when the correct calculation should be that Net CSM after zero floor = Ceded CSM after zero floor.

Most candidates' calculations led to them correctly stating that the reinsurance arrangement is beneficial to the company, but to receive full credit, candidates must also identify that the reinsurance turned the contract from onerous to profitable.
