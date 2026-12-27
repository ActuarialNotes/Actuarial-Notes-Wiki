---
id: "ila201u-ilalfmu-2023s-q2"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "GAAP"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/GAAP
  - Concepts/Reserve
  - Concepts/Indexed+Annuity
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9286692c7f493a0128b26bb9e45605062b998643c1192ed516b76d0eb8295305
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 58-59, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 90-93, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2023s-q2.md
---

## Part a (2 points)

Describe the key considerations when classifying the following GAAP reserves of a fixed index annuity (FIA) with a guaranteed lifetime withdrawal benefit:

(i) Market risk benefits

(ii) Embedded derivatives

### Explanation

(i) GLWB is a Market Risk Benefit (MRB); accounted under fair value

Two-fold criteria for a feature to be an MRB: 1) It must protect the policyholder from, and 2) expose the insurer to, "other than nominal" capital market risk.

Criteria Details:

a) Protection refers to the transfer of a loss in, or shortfall (difference between account balance and benefit amount) of, the policyholder's account balance from the policyholder to the insurer, with such transfer exposing the insurer to capital market risk that would otherwise have been borne by the policyholder.

b) Protection does not include death benefit component of a life insurance policy (difference between account balance and death benefit amount). This condition does not apply to an investment or an annuity contract (including an annuity contract classified as an insurance contract).

c) A nominal risk, explained in paragraph 944-20-15-21, is a risk of insignificant amount or that has a remote probability of occurring. An MRB is presumed to expose insurer to other-than-nominal capital market risk if benefit would vary more than an insignificant amount in response to capital market volatility.

(ii) The chosen index(es) within the fixed indexed annuity are embedded derivatives; accounted under fair value

Once MRBs are identified, the remainder is evaluated to determine whether it contains an embedded derivative or meets definition of a stand-alone derivative.

Criteria Details:

a) It contains an underlying and one or more notional amounts or payment provisions

b) It does not require an initial net investment to enter into the contract

c) The terms of the contract permit or require net settlement or allows delivery of an asset of similar value

### Examiner Report

This question tested the candidates' knowledge of US GAAP valuation principles.

This question tested the candidates' knowledge of MRBs and EDs. Most candidates recognized that a "guaranteed lifetime withdrawal benefit" (GLWB) is an MRB. Most candidates recognized that chosen indexes in the FIA will result in an ED. Some candidates recognized that an MRB and ED are both valued at fair value. Order is important per ASU 2018-12 on identifying any MRBs first, then evaluate and identify any remaining ED. Candidates could receive full credit without including any items under "Criteria Details" below. They are available for partial credit and further describe applicable criteria.

## Part b (4 points)

For a 5-year point-to-point FIA without living benefits, you are given:

| Option budget | 4.0% |
|---|---|
| Guaranteed value first year load | 12.5% |
| Guaranteed minimum interest rate | 1.5% |
| Risk-free interest rate | 2.0% |
| Discount rate | 2.5% |

There are no lapses other than 100% lapse at the end of year 5.

| Yr | Mortality | Persistency | Index Credit | Undecremented Index AV | Undecremented Guaranteed Value | Decremented Index AV | Decremented Guaranteed Value |
|---|---|---|---|---|---|---|---|
| 0 | | 1.00000 | | 1,000,000 | 875,000 | 1,000,000 | 875,000 |
| 1 | 0.1% | 0.99900 | 40,800 | 1,040,800 | 888,125 | 1,039,759 | 887,237 |
| 2 | 0.3% | 0.99600 | 42,465 | 1,083,265 | 901,447 | 1,078,935 | 897,844 |
| 3 | 0.5% | 0.99102 | 44,197 | 1,127,462 | 914,969 | 1,117,341 | 906,755 |
| 4 | 0.7% | 0.98409 | 46,000 | 1,173,462 | 928,693 | 1,154,788 | 913,914 |
| 5 | 0.9% | 0.97523 | 47,877 | 1,221,340 | 942,624 | 1,191,086 | 919,274 |

Calculate the following GAAP liabilities at the end of year 2 using the option budget method:

(i) Value of embedded derivative

(ii) Host value

Show all work.

### Explanation

Table of Calculated Values

| Year | (1) Death | (2) Maturity | (3) Guaranteed Benefit | (4) Excess Benefit | (5) VED | (6) Host CF | (7) IRR | (8) Host Value |
|---|---|---|---|---|---|---|---|---|
| 0 |  |  |  |  | 233,518 | 766,482 | 5.09% | 766,482 |
| 1 | 1,000 | 0 | 875 | 125 | 238,063 | (875) |  | 804,606 |
| 2 | 3,119 | 0 | 2,662 | 458 | 242,367 | (2,662) |  | 842,888 |
| 3 | 5,395 | 0 | 4,489 | 905 | 246,309 | (4,489) |  | 881,287 |
| 4 | 7,821 | 0 | 6,347 | 1,474 | 249,761 | (6,347) |  | 919,782 |
| 5 | 10,393 | 1,210,946 | 966,584 | 254,756 | 0 | (966,584) |  | 0 |

(1) Death (t) = Undecremented Index AV (t-1) \* Persistency (t-1) \* Mortality (t)

Note: Persistency provided is cumulative (Lx), mortality is annual (qx)

Alternatively: Death (t) = Decremented Index AV (t-1) \* Mortality (t)

(2) Maturity (5) = Undecremented Index AV (5) – Death (5), otherwise 0

(3) Guaranteed Benefit (t) = {Death (t) + Maturity (t)} \* {Undecremented Guaranteed Value (t-1) / Undecremented Index AV (t-1)}

(4) Excess Benefit (t) = Death (t) + Maturity (t) – Guaranteed Benefit (t)

Split is:

- Excess Benefit → Value of Embedded Derivative (VED), Risk-Free Interest Rate
- Guaranteed Benefit → Host Value, Solved IRR

(5) VED (t) = {VED (t+1) + Excess Benefit (t+1)} / (1+ Risk-Free Interest Rate)

Risk-Free Interest Rate is given as 2.00%

Note: Solve recursively as VED (5) = 0, work backward from 4 to 0

(6) Host CF (0) = Premium – VED (0)

Host CF (t>0) = – Guaranteed Benefit (t)

(7) IRR (Host Cash flows) = 5.09%

(8) Host (0) = Premium – VED (0)

Host (t>0) = Host (t-1) \* (1 + IRR) + Host CF (t)

Reasonableness checks:

- VED is growing toward Excess Benefit (5) as benefit concentrates there
- IRR is within a reasonable range
- Host is growing toward Guaranteed Benefit (5) as benefit concentrates there

(i) VED (2) = 242,367

(ii) Host (2) = 842,888

> [!note] Editor's note
> The maturity value in item (2) is too high. Only 97.523% of the contracts are still in force at the end of year 5, so it is 1,191,086, the decremented value in the question's table, not 1,210,946. With it, the embedded derivative at the end of year 2 is \$238,463 and the host value is \$839,872.

### Examiner Report

This question tested the candidates' knowledge of VED and Host Value. Some candidates correctly calculated the death benefit, while few candidates correctly calculated the maturity benefit (it was frequently omitted leading to a very small VED and Host). Many candidates correctly split the total benefit into guaranteed benefit (covered by the host) and excess benefits (covered by the ED). Few candidates used the risk-free interest rate for VED calculation. Few candidates correctly created Host Cash Flows for an IRR calculation and then correctly used the IRR to calculate the Host Values. Some candidates attempted to calculate year 2 values from years 0-2 only (ignoring the rest of the years), which does not result in a correct calculation for VED or Host Value.
