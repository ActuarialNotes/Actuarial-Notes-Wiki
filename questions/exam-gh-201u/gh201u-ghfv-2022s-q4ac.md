---
id: "gh201u-ghfv-2022s-q4ac"
exam: "Exam GH-201U"
originally_exam: "Exam GHFV"
topic: "Reserve"
learning_objective: "Reserving"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Reserve
  - Concepts/Claim+Reserve
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9219b534a208f461a7c263f2b31465e670c231663b65e6729ef559094fb3c1b2
  sources:
    - "Exam GH 201-U curated past exam questions, pp. 44-45, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 62-63, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghfv-2022s-q4ac.md
---

You are the lead reserving actuary at Family Insurance Company (FIC), a small health insurance company whose primary market is selling Affordable Care Act (ACA)-compliant insurance.

Recently, a new type of head lice has emerged which causes more severe reactions due to secondary infections. Most kids infected need to be treated with antibiotics, while a few have also required hospitalization. Unfortunately, there is no treatment to stop the spread of these lice, and schools across the country have switched to remote learning. As a result, many parents have also been required to switch to working from home.

## Part a (1 point)

Describe three different ways to incorporate conservatism into Incurred But Not Reported (IBNR) estimates.

### Explanation

- Implicit Conservatism
  - Apply actuarial judgement within the IBNR calculation to reflect higher than normal claim costs in the most recent months due to the lice outbreak.
- Explicit Conservatism
  - Apply an additional percentage load to the IBNR to account for the additional uncertainty due the lice outbreak. This would be above any normal explicit conservatism that is applied each period.
- Case Reserve
  - Establish a fixed dollar amount reserve outside the normal IBNR which is calculated by taking the number of expected incurred lice claims times the average amount paid minus the claims paid to date

### Examiner Report

Many candidates did quite well in identifying ways to incorporate conservatism into IBNR reserves but needed to better apply knowledge correctly to the scenario provided.

Candidates generally did well on this part of the question. Additional credit may be earned for relevant descriptions not identified in the list below.

## Part b (1 point)

Recommend which method from (a) FIC should use for the ACA business. Justify your answer.

### Explanation

A Case Reserve should be used since it can be established outside the normal IBNR process and easily tracked and explained to regulators and auditors. I would recommend that this case reserve be calculated as [number of members < 18] x [infection rate assumption] x [avg claim cost]. FIC can quantify the number of its current members who are less than 18 years old, and historical industry trend (or other credible resources) could be used it help set the infection rate as the average claim cost

### Examiner Report

Candidates generally did well in selecting a method for incorporating conservatism and justifying why. Additional credit may be awarded for recommendations not identified in the list below.

## Part c (1 point)

Your team has compiled the following information about the ACA business.

| | Year 1 | Year 2 | Year 3 |
|---|---|---|---|
| Premium PMPM | \$598 | \$600 | \$626 |
| Claims PMPM | \$481 | \$540 | \$513 |
| Marketing Expense PMPM | \$55 | \$50 | \$52 |
| Claims Department Expense PMPM | \$15 | \$25 | \$26 |
| FIC's Salaries | \$47,640,000 | \$60,150,000 | \$67,080,000 |
| Discount Rate | 0% | 0% | 0% |
| Number of Members | 198,500 | 200,500 | 215,000 |

Calculate the Premium Deficiency Reserve (PDR) that should be recorded at 12/31/Year 2. Show your work.

### Explanation

PDR for 12/31/2021 is based on the 2022 forecast

PDR = Claims + Expenses – Premium

PDR = [Claims PMPM] \* Members\*12 +[Marketing Expense PMPM] \* Members\*12+ [Claims Department PMPM] \* Members \*12 + Salaries – [Premium PMPM] \* Members \*12

PDR = \$513\*215,000\*12 + \$52\* 215,000\*12 + \$26\* 215,000\*12 + \$67,080,000 - \$626\* 215,000\*12 = (\$23,220,000)

A PDR less than 0 means no PDR is needed.

Recorded PDR at 12/31/2021 = \$0

### Examiner Report

Many candidates failed to annualize numbers or incorporate salaries into the calculation
