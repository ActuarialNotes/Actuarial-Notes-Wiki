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
answer: "B"
points: 1
---

Six claim files are processed in a random order. Three are auto, two are property and one is liability. A manager's log shows only the line of business of each file, in the order processed. Every distinct log is equally likely.

Calculate the probability that the three auto files are processed one after another.

- A) 0.10
- B) 0.20
- C) 0.40
- D) 0.50
- E) 0.60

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

The answer is **B**.

**Why not the others**

- **A** counts 6 arrangements with the auto files together, dividing $4!$ by 4 instead of by $2!$.
- **C** counts all $4! = 24$ arrangements of the block and the other files, as if the two property files could be told apart in the log.
- **D** compares the 3 auto files with the 6 files. That is the chance that any one position holds an auto file.
- **E** counts $4! \times 3! / 4 = 36$ arrangements, treating the auto files as different in the event but alike in the sample space.
