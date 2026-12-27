---
id: "ila201u-ilalfmu-2020f-q9"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Statutory Accounting Principles"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Statutory+Accounting+Principles
  - Concepts/Principles-Based+Reserving
  - Concepts/No-Lapse+Guarantee
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b2f9b65d42ec14c1d4dd16d9f8613242fdc283fc3240e77175dd02b064346916
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 177-178, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 266-269, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2020f-q9.md
---

ABC is a life insurance company specializing in Universal Life products with Secondary Guarantees (ULSG). Similar to many of its peers, company ABC cedes its ULSG business to a captive reinsurer to lessen reserve strains.

## Part a (3 points)

Compare and contrast these two ULSG designs: stipulated premium design and shadow account design.

### Explanation

Similarity:

i. They both provide guarantees that the universal life policy will not terminate.

ii. The input/assumption used for calculations for both of these designs (such as interest rate, charges) are established when the policy is issued.

iii. It's common to see both designs providing coverage for a defined time period, i.e. first 20 policy years.

Differences:

i. The benefit trigger/base are different--one is contingent on stipulated premium being paid periodically, and the other one is contingent on shadow account remain positive.

ii. The stipulated premium design expires when partial withdrawal or loans are taken, while the shadow account design does not.

iii. Benefit trigger/base used for stipulated premium design (premium paid) is also used for death benefit or CSV calculation. However, benefit trigger/base used for the shadow account design (shadow account value) is not used for death benefit or CSV calculation.

iv. A policy could have multiple shadow account coverages over different guaranteed periods. However, it is not common to have multiple stipulated premium coverages.

### Examiner Report

This question tested the candidates' knowledge of the valuation of universal life secondary guarantees.

Candidates were generally able to identify one similarity (provide guarantee that the policy stays in force) and one difference (stipulated premium design requires to pay stipulated premium and shadow account design requires shadow account AV>0). Some candidates mentioned the assumption for both designs were different from base and established at issue. Few candidates mentioned the design was provided for a definite time period or expiry date for partial withdrawal and loan.

## Part b (4 points)

On the valuation date, ABC will follow Actuarial Guideline 48 for the first time. You are given the following values as of the valuation date:

| UL CRVM | 2,400 |
|---|---|
| AG 38 | 4,500 |
| Actuarial Method Reserve | 1,350 |
| Economic Reserve | 980 |

Calculate the impact on:

(i) Reserve credit

Show all work, including writing out relevant formulas used in any calculations.

(ii) Redundant Reserve (Financed Reserve)

Show all work, including writing out relevant formulas used in any calculations.

### Explanation

i. Reserve credit = ceded reserve = AG 38 - UL CRVM

The calculation method is the same pre and post AG 48.

Therefore, moving to AG 48 has no impact on reserve credit calculation.

ii. Pre AG 48

Redundant Reserve = AG 38 - UL CRVM - Economic Reserve

= 4500 - 2400 - 980

= 1120

Post AG 48

Redundant Reserve = AG 38 - UL CRVM - Actuarial Method Reserve

= 4500 - 2400 - 1350

= 750

The impact = 750 - 1120

= -370

The impact is a reduction on redundant reserve of \$370.

### Examiner Report

Candidates generally did not do well on this part of the question. Common errors include:

- Determining that moving to AG48 has impact on reserve credit.
- Not mentioning pre AG 48 and post AG 48 for part ii
- Only calculating Post AG 48 or Pre AG 48 redundant reserve for part (ii).
- Mixing up the formula between reserve credit and redundant reserve.

## Part c (3 points)

Critique the following statements related to ULSG:

(i) AG 48 only applies to ULSG carriers utilizing captive reinsurance.

(ii) Actuarial Method Reserve is calculated as VM-20 Reserve.

(iii) Other security assets used to back the excess of AG 38 reserve over AG 48 reserve cannot be used as primary security assets to back AG 48 reserve, and vice versa.

(iv) For AG48, no exclusions are permitted from the Stochastic Reserve only.

### Explanation

(i) AG 48 is not limited to carriers with captive structures.

Reinsurers does not meet the specified exemptions reinsures policies with Regulation XXX/AG 38 reserves will be subject to AG 48 as well.

(ii) It is calculated as modified VM-20 reserve where when calculating the net premium reserve component, a factor is applied when calculating actuarial method reserve for AG 48 purpose. Modified VM-20 reserve = max(NPR\*factor, Deterministic Reserve, Stochastic Reserve).

(iii) The former is correct- other security cannot be used as primary security.

However, primary security can be used as other security, so the latter part is incorrect.

(iv) Exclusions are also not permitted for Deterministic reserve.

Stochastic exclusion may be allowed for the current AG48.

### Examiner Report

For part (i) most candidates realized that AG 48 is not limited to carriers with captive structures

For part (iii) some candidates incorrectly explained the different types of security assets.

Candidates generally did well in parts (ii) and (iv).

Full credit was awarded to candidates who provided adequate rationale for their responses.
