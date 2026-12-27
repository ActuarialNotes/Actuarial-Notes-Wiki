---
id: "capstone-an-002"
exam: "Exam ACIA-CAPSTONE"
topic: "Permutation"
learning_objective: "A1. Probability"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Permutation
  - Concepts/Sample+Space
  - Concepts/Probability
points: 3
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c1b
  content_hash: sha256:4460bfb2f455ebefa1822610f9759825f59c92c025312b960b0beb63342e89b5
  sources:
    - "Siegrist (randomservices.org), Combinatorial Structures, sha256:63ef90fd651593defb33d7772ecbe92f6198b6b655219a5cb726c76cdc393ccb — https://www.randomservices.org/random/foundations/Structures.html"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-002.md
---

After a storm, an adjuster will inspect 3 of 7 damaged buildings, one after another. Two of the 7 are a school and a library. The 3 buildings and the order of the visits are chosen at random. The adjuster records which building is visited first, second and third.

## Part a (1 point)

How many outcomes are in the sample space? Give a whole number.

### Answer
210

### Explanation

An outcome is an ordered arrangement of 3 of the 7 buildings, so the number of outcomes is

$$
{}_{7}P_{3} = 7 \times 6 \times 5 = \mathbf{210}
$$

- An answer of 35 is $\binom{7}{3}$. It counts which buildings are visited and ignores the order, which the adjuster records.
- An answer of 343 is ${}7 \times 7 \times 7$. It lets the same building be visited more than once.

## Part b (2 points)

Calculate the probability that the school is visited first and the library is also visited. Give your answer to four decimal places.

### Answer
0.0476

### Explanation

Count the outcomes in the event. The school takes the first visit. The library takes the second or the third visit, which is 2 choices, and any of the other 5 buildings takes the remaining visit:

$$
\begin{align*}
|E| &= 1 \times 2 \times 5 \\
&= 10 \\
P(E) &= \frac{10}{210} \\
&= \mathbf{0.0476}
\end{align*}
$$

- An answer of 0.0238 puts the library second only, and misses the 5 outcomes with the library third.
- An answer of 0.1429 is $\frac{1}{7}$, the probability that the school is first, with nothing said about the library.
