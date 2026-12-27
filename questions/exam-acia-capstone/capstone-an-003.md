---
id: "capstone-an-003"
exam: "Exam ACIA-CAPSTONE"
topic: "Permutation"
learning_objective: "A1. Probability"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Permutation
  - Concepts/Combinatorics
  - Concepts/Probability
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk3
  content_hash: sha256:deaf1c68718b3189da14c51c6492f54e1eacf089b8526edee83253d7456ba460
  sources:
    - "Siegrist (randomservices.org), Combinatorial Structures, sha256:63ef90fd651593defb33d7772ecbe92f6198b6b655219a5cb726c76cdc393ccb — https://www.randomservices.org/random/foundations/Structures.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-003.md
---

Six claim files are processed in a random order. Three are auto, two are property and one is liability. A manager's log shows only the line of business of each file, in the order processed. Every distinct log is equally likely.

Calculate the probability that the three auto files are processed one after another.

- A) 0.05
- B) 0.10
- C) 0.20
- D) 0.40
- E) 0.50

## Explanation

Files from the same line look the same in the log, so the number of distinct logs is

$$
\frac{6!}{3!\,2!\,1!} = \frac{720}{12} = 60
$$

When the three auto files run together, treat them as one block. The block, the two property files and the liability file are 4 objects, two of them alike:

$$
\frac{4!}{2!} = 12
$$

$$
P = \frac{12}{60} = \mathbf{0.20}
$$

The answer is **C**.

**Why not the others**

- **A** counts only the logs that start with the three auto files, which is 3 of the 60. The run can start in any of the first four places.
- **B** counts 6 logs, dividing the 24 arrangements of the block and the other files by 4 instead of by 2.
- **D** counts all 24 arrangements of the block and the other files, as if the two property files could be told apart in the log.
- **E** compares the 3 auto files with the 6 files. That is the chance that any one position holds an auto file.
