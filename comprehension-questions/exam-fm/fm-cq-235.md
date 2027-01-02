---
id: "fm-cq-235"
exam: "Financial Mathematics"
topic: "Cash Flow Matching"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Cash+Flow+Matching
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:e28ca2572246d607840dfb03cedbb5b65f8a9e8a9b350f33eb0b5257ed572f38
  sources:
    - "Texas Tech University, interest theory slides, chapter 11, cash flow matching, PDF p.16, sha256:07ed0bcc80554b26c0f1e9aa45ac79393afeb8b50f12b3ee49801c2eaa63e1de — https://www.math.ttu.edu/hongwei/Slide-ch-11s.pdf"
    - "Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, cash flow matching, p.35, sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-235.md
---

A company owes \$2,000 in 1 year and \$3,000 in 2 years. Which assets cash flow match these liabilities?

- A) Bonds paying \$2,000 in 1 year and \$3,000 in 2 years
- B) Bonds paying \$5,000 in total, all at the end of year 2
- C) Bonds with the same present value as the two liabilities
- D) Bonds with the same present value and duration as them

## Explanation

The assets must pay the liability cash flows in amount and timing at every date, $A_t = L_t$ for every $t$. Only bonds paying \$2,000 at time 1 and \$3,000 at time 2 do that.

**Why not the others**

- **B** matches the total and misses the timing. Nothing is paid when the first liability falls due.
- **C** matches a value today. A change in rates can leave such an asset short when a later liability is due.
- **D** matches a value and a duration today. The payments still need not fall on the liability dates.
