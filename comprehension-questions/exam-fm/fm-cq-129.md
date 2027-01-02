---
id: "fm-cq-129"
exam: "Financial Mathematics"
topic: "Arithmetic Progression"
learning_objective: "Annuities/Cash Flows with Non-Contingent Payments"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Arithmetic+Progression
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:7cb399b91c6094b82dc5cfd70c592a8c8a66489a5d37e7b118dbe9f53efc3c74
  sources:
    - "Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), arithmetic annuities, slide 51, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-129.md
---

A lease pays \$1,000 at the end of year 1 and \$50 more each year. It is valued as a level annuity plus 50 times the increasing annuity whose payments are 1, 2, ..., $n$. What must the level annuity pay?

- A) \$950
- B) \$1,000
- C) \$1,050
- D) \$1,100

## Explanation

Fifty times the increasing annuity already pays \$50 with the first payment, so the level part is $P - Q$, which is 1,000 - 50 = 950. The $k$th payment is 950 plus 50 times $k$.

**Why not the others**

- **B** counts the first increase twice. The first payment would be \$1,050.
- **C** adds the increase to the first payment where it should be taken off.
- **D** adds two increases to the first payment.
