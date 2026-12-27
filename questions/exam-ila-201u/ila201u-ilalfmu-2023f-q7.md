---
id: "ila201u-ilalfmu-2023f-q7"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Principles-Based Reserving"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Principles-Based+Reserving
  - Concepts/Universal+Life+Insurance
  - Concepts/Statutory+Accounting+Principles
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:42d07f7099b7ed894ee3678eea22e217be9b4b876d4ac34ae3f9b174a6c85807
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 52-53, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 82-85, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
    - "NAIC Valuation Manual, 2022 edition, VM-20 Section 3.B.5.d, PDF pp. 47-48, sha256:803e9c23ae8a26abf8bdfda8452cb7bedbd223bc6ad90454d6cff7bea19e0023 — https://content.naic.org/sites/default/files/pbr_data_valuation_manual_2022_edition.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2023f-q7.md
---

BFB Life Insurance company has a block of universal life (UL) business issued between 2000-2022.

## Part a (2 points)

Compare the following under Universal Life Insurance Model Regulation and VM-20's Net Premium Reserve (NPR).

(i) Guaranteed Maturity Premium

(ii) r-ratio

(iii) Reserve calculation assumptions

(iv) Minimum reserve floor

### Explanation

(i) The Guaranteed Maturity Premium (GMP) is used to determine a premium that should be used within the UL Reserving calculation. The GMP in the UL Model Regulation is assumed to endow the fund value to equal the face amount at maturity. The GMP within NPR is assumed to the get the fund value to 0 at maturity instead.

(ii) The r-ratio is the ratio of the Guaranteed Maturity Fund (GMF) to the Actual Fund Value (FV), capped at 1 (r-ratio = max(1,GMF/FV)). This ratio calculated consistently within both regulation calculations.

(iii) The Mortality and Interest assumptions largely remained the same, where they are determined as of the Issue date of the underlying policy. Both reserve assumption also allows the use of an expense assumption. The NPR however, allows the use of a lapse assumption, depending on the underlying funding level, while UL Model Regulation does not allow it.

(iv) The minimum reserve floor remained the same within both regulations, where there is a Cash Value floor and the Cost of Insurance to the next paid-to-date.

> [!note] Editor's note
> In (ii), the r-ratio is $\min(FV/GMF, 1)$, the actual fund value over the guaranteed maturity fund, not $\max(1, GMF/FV)$. The SOA's Spring 2023 Question 7 uses it this way.

### Examiner Report

This question tested the candidates' ability evaluate the differences between valuation methods before and after VM-20 was effective.

Candidates generally did well on this part of the question. To receive full credit, candidates were required to compare both regulations. Candidates who only stated a fact about one regulation, without comparing it to the other, did not receive full credit.

## Part b (3 points)

Critique the following statements pertaining to BFB's business.

A. Under VM-20, mirror reserves are no longer required. Under VM-20, BFB can use their own experience-based mortality assumption as long as the mortality assumption credibility is above 99%.

B. When calculating the Deterministic Reserve, starting assets must be between 98% and 102% of modeled net reserves.

C. After VM-20 went into effect, the formulaic Net Premium Reserve (NPR) completely replaced CRVM

### Explanation

A. The first statement is true, but the second is not. Under VM20, as each insurance company has to use part of their own assumptions, a Cedant and a Reinsurer may have different assumptions. VM20 allows a company to use their own experience, if a minimum level of credibility is achieved. However, even if the credibility is close to 100%, a company is required to grade their own mortality assumption to an industry assumption, just at a later date.

B. This is not necessarily a true. If a company cannot demonstrate that their deterministic reserves are within 98% and a 102% of modeled net reserves, they need to provide reasonable assurances within the PBR report that they are still complaint and holding a sufficient reserve. This can involve additional testing, such as sensitivity testing.

C. This statement is false. There are a few situations where CRVM is still required. The first situation is for all policies issued pre-2017, as VM20 is not retroactive, so any policy issued prior to 2017 (or 2020 if elected for deferral), CRVM remains into effect. The second situation is when a Non-Term or UL Policy, issued after the operative date passes the Deterministic Exclusion Test, it will then use CRVM. A Whole Life policy would typically fall under this section.

### Examiner Report

For statement A, candidates generally recognized that VM-20 allowed a company to use their own assumption, if their credibility was above 20%. However, most candidates did not acknowledge that regardless of the level of credibility, a company has to grade to an industry standard.

Candidates generally did not do well critiquing statement B. Most candidates focused on the portion discussing net reserves, rather than within the ratio itself.

Most candidates did well critiquing statement C.

## Part c (2 points)

You are given:

| Present Values | In millions |
|---|---|
| Benefits with margins | 150 |
| Expenses with margins and commissions | 25 |
| Premiums with margins | 80 |
| Aggregate CRVM reserve | 120 |
| Aggregate AG38 reserve | 200 |
| Aggregate NPR reserve | 40 |

Calculate the following:

(i) VM-20 reserve, assume the information given is from policies issued in 2022.

*Item (ii), the AG-48 reserve, is no longer on this exam and left out.*

### Explanation

(i) VM20 Reserve = NPR + Max [0, (DR-NPR) ]

DR = Present Value of outflows with margins - Present Value of inflows with margins

DR = 150 + 25 - 80 = 95

NPR = 40

VM20 Reserve = 40 + Max [ 0, (95-40) ] = 95

### Examiner Report

Candidates generally did well on part (i) of the question. For part (i) of the question, credit was received if the appropriate formula was used.
