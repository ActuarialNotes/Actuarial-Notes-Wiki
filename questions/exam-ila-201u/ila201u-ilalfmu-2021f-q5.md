---
id: "ila201u-ilalfmu-2021f-q5"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Commissioners Reserve Valuation Method"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Commissioners+Reserve+Valuation+Method
  - Concepts/Universal+Life+Insurance
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:544d4b923c1a5380e36e151ae9e0db27abaaf31cc68cd39ca088e823fadca5b1
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 127-129, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 193-196, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2021f-q5.md
---

*Parts (b), (c) are no longer on this exam and left out.*

## Part a (6 points)

You are given the following for an indexed universal life insurance policy issued on 12/31/2016:

| Participation Rate (PR) | 75% |
|---|---|
| Participation Cap (PC) | 10% |
| Participation Floor (PF) | 1.5% |
| Participation Margin (PM) | 0.5% |
| Option cost on the issue date (expressed as a percentage of the indexed portion of the fund value) | 3.0% |
| Historical moving average option cost (expressed as a percentage of the indexed portion of the fund value) | 2.5% |
| Statutory valuation interest rate | 4.0% |
| Actuarial Guideline 36 reserve method | Implied Guaranteed Rate Method (IGRM) |

The S&P 500 Index had the following values on the shown dates:

| 12/31/2016 | 2,252 |
|---|---|
| 12/31/2017 | 2,684 |
| 12/31/2018 | 2,791 |
| 12/31/2019 | 3,231 |
| Maximum between 12/31/2016 and 12/31/2019 | 3,248 |
| Minimum between 12/31/2016 and 12/31/2019 | 2,245 |

Calculate the following rates to be applied to the indexed portion of the fund balance:

(i) Indexed credited interest rate applied at the end of 2019 using the Point-to-Point Method with a 3 year participation period.

(ii) Indexed credited interest rate applied at the end of 2019 using the High-Water Mark Method with a 3 year participation period.

(iii) Indexed credited interest rate applied during the initial participation period in the calculation of the guaranteed maturity fund values

(iv) Indexed credited interest rate applied after the initial participation period in the calculation of the guaranteed maturity fund values

Show all work.

### Explanation

(i)

$$\text{credited rate}=\max\left(PF,\ \min\left(PC,\ PR\times\left(\frac{I_{2019}}{I_{2016}}-1\right)-PM\right)\right)$$

Where PF = participation floor = $(1+1.5\%)^{3}-1$ = 0.0457

PC = participation cap = $(1+10\%)^{3}-1$ = 0.3310

PR = participation rate = 75%

PM = participation margin = $(1+0.5\%)^{3}-1$ = 0.0151

$$\text{credited rate}=\max\left(0.0457,\ \min\left(0.3310,\ 0.75\times\left(\frac{3231}{2252}-1\right)-0.0151\right)\right)=0.3110$$

(ii)

$$\text{credited rate}=\max\left(PF,\ \min\left(PC,\ PR\times\left(\frac{I_{max}}{I_{2016}}-1\right)-PM\right)\right)$$

Where PF = participation floor = $(1+1.5\%)^{3}-1$ = 0.0457

PC = participation cap = $(1+10\%)^{3}-1$ = 0.3310

PR = participation rate = 75%

PM = participation margin = $(1+0.5\%)^{3}-1$ = 0.0151

$$\text{credited rate}=\max\left(0.0457,\ \min\left(0.3310,\ 0.75\times\left(\frac{3248}{2252}-1\right)-0.0151\right)\right)=0.3166$$

(iii) During the initial participation period, the indexed credited interest rate is determined using the following formula:

$$ic_0^{IGRM}=ic_0^{G}+oc_0\times(1+Si)$$

Where $ic_0^{G}$ is the guaranteed credited rate (the participation floor in this case) of 1.5%

$oc_0$ is the option cost of 3.0%

$Si$ is the statutory valuation rate of 4%.

$$ic_0^{IGRM}=1.5\%+3.0\%\times(1+4.0\%)=4.62\%$$

(iv) After the initial participation period, the indexed credited interest rate is determined using the following formula:

$$ic_0^{IGRM}=ic_0^{G}+oc_{MA}\times(1+Si)$$

Where $ic_0^{G}$ is the guaranteed credited rate of 1.5%

$oc_{MA}$ is the moving average option cost of 2.5%

$Si$ is the statutory valuation rate of 4%.

$$ic_0^{IGRM}=1.5\%+2.5\%\times(1+4.0\%)=4.10\%$$

### Examiner Report

This question tested the candidates' understanding of an indexed UL contract and the steps in calculating the statutory reserve for an indexed UL policy.

Few candidates received full credit on this part of the question, but most candidates were able to demonstrate a good understanding of the components required to calculate the interest rates credited to a universal life policy fund.

For parts (i) and (ii), a common mistake was the omission of the 3-year participation period in the calculation of the participation cap and/or floor. Some candidates annualized the index return or calculated the index return from 2018 to 2019 only. Candidates that did not account for the participation floor or that did not compound the margin still received full credit.

For parts (iii) and (iv), partial credit was received if candidates used guaranteed rates different from the participation floor.
