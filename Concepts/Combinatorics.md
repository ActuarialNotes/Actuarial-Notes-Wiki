---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-28
  last_checked_by: agent:validate-v1
  content_hash: sha256:eb86f97cf8ddf8c2ecf383e8d727aa70330a144310334d4aff0dbafc9cf4824f
  sources:
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Foundations > Combinatorial Structures: multiplication principle; sampling formulas table n^k, n^(k), C(n,k), C(n+k−1,k) by order and replacement, read 2026-12-19, sha256:63ef90fd651593defb33d7772ecbe92f6198b6b655219a5cb726c76cdc393ccb — https://www.randomservices.org/random/foundations/Structures.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Finite Sampling Models > The Matching Problem: X uniform on permutations, P(X_j=x)=1/n, P(I_k=1|I_j=1)=1/(n−1); derangements b_n(0)=n!Σ(−1)^j/j! by inclusion-exclusion, (n−j)! permutations fixing a given j-set, read 2026-12-19, sha256:6c44b9152bd3fe3f4e53e442c55bb21d299ee229e7ae996e5bb893b424b2857f — https://www.randomservices.org/random/urn/Matching.html"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §3.1 counting technique in stages N=n1·…·nr (PDF pp.83-84); Thm 3.2 k-permutations (PDF p.88); hat check / no fixed point, n=4 value .375 (PDF pp.113-114), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §2.1.0 Counting (multiplication principle), read 2026-12-19, sha256:b2f4247899b992b2ccc18e945a42bf1ab52a41e1dab4343b4d77287703075cb3 — https://www.probabilitycourse.com/chapter2/2_1_0_counting.php"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §2.1.4 Unordered Sampling with Replacement C(n+k−1,k), read 2026-12-19, sha256:1bdd75ecc931e09f72a624cf13417e21a4e79ca2683f6f2e7e14780fd1da5990 — https://www.probabilitycourse.com/chapter2/2_1_4_unordered_with_replacement.php"
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 learning objective (discrete mathematics) and outcome b (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Games of Chance > Poker: C(52,5)=2,598,960 equally likely hands; four of a kind 624/2,598,960, read 2026-12-28, sha256:658f51ec0a92d757ee6d9358b634243bc5b2467fde162d1e82728c2bf40f5703 — https://www.randomservices.org/random/games/Poker.html"
    - "SOA, Probability Exam (Exam P) syllabus, January 2027, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-28, sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Combinatorics.md
---

![[Media/Figures/Combinatorics.svg|340]]

> [!why] What counting is for
> Combinatorics is for counting outcomes when there are too many to list. When outcomes are equally likely, a probability is one count divided by another. You can list the 6 outcomes of a die, but not the 2,598,960 hands of 5 cards from a 52-card deck. Counting shows that 624 of those hands have four of a kind, so the probability of being dealt four of a kind is 1 in 4,165.

**Combinatorics** is the branch of [[Discrete Mathematics|discrete mathematics]] that counts the ways to arrange, select or partition objects. In probability, combinatorics is used to count the number of outcomes in an [[Event|event]] $E$.

> [!idea] The idea
> How you count outcomes depends on two questions: does the order of the objects matter, and can an object be chosen more than once?

The number of ways to choose $k$ objects from $n$ distinct objects is:

|  | Without replacement | With replacement |
| --- | --- | --- |
| **Order matters** | [[Permutation]]: ${}_{n}P_{k} = \frac{n!}{(n-k)!}$ | $n^k$ |
| **Order does not matter** | [[Combination]]: $\binom{n}{k} = \frac{n!}{k!\,(n-k)!}$ | $\binom{n+k-1}{k}$ |

> [!example]- How many ways are there to choose 2 letters from $\{A, B, C\}$? {Example}
> - Order matters, without replacement: 6 outcomes, $AB$, $BA$, $AC$, $CA$, $BC$, $CB$.
> - Order does not matter, without replacement: 3 outcomes, $\{A, B\}$, $\{A, C\}$, $\{B, C\}$.
> - Order matters, with replacement: 9 outcomes, the 6 above plus $AA$, $BB$, $CC$.
> - Order does not matter, with replacement: 6 outcomes, $\{A, B\}$, $\{A, C\}$, $\{B, C\}$, $\{A, A\}$, $\{B, B\}$, $\{C, C\}$.

## The multiplication principle

The **multiplication principle** states that if an outcome is built in $k$ consecutive steps, with

- $m_1$ choices at the first step,
- $m_2$ choices at the second step,
- and so on, up to $m_k$ choices at the $k$th step,

then the total number of outcomes is

> $$m_1 \times m_2 \times \cdots \times m_k$$

> [!example]- If you have 5 shirts and 4 pairs of pants, how many outfits can you create? {Example}
> - There are $5 \times 4 = 20$ different outfits.

## Derangements

A **derangement** is a permutation of $n$ items with no fixed point: no item stays in its original position. The number of derangements of $n$ items is written $D_n$. By [[Inclusion-Exclusion Principle|inclusion-exclusion]] over the items that stay in place, it is

> $$D_n = n!\sum_{k=0}^{n}\frac{(-1)^k}{k!}$$

The probability that a random permutation of $n$ items has no fixed point is $D_n/n!$.

> [!example]- Four letters are put at random into their four addressed envelopes. What is the probability that no letter is in its own envelope? {Example}
> - The number of derangements is $D_4 = 4!\left(1 - 1 + \tfrac{1}{2} - \tfrac{1}{6} + \tfrac{1}{24}\right) = 9$.
> - There are $4! = 24$ ways to fill the envelopes.
> - The probability is $9/24 = 0.375$.

## Symmetry in a random arrangement

In a uniformly random seating or ordering, each person is equally likely to be in any position. So one person's position can be fixed without loss of generality; another given person is then equally likely to occupy each of the remaining positions.

> [!example]- Five people sit at random in a row of five seats. What is the probability that Ann and Bob sit next to each other? {Example}
> - Fix Ann's seat. Bob is equally likely to be in each of the other 4 seats.
> - If Ann is at an end (probability $\tfrac{2}{5}$), 1 of Bob's 4 seats is next to her. If Ann is in the middle three (probability $\tfrac{3}{5}$), 2 of them are.
> - The probability is $\tfrac{2}{5} \times \tfrac{1}{4} + \tfrac{3}{5} \times \tfrac{2}{4} = \tfrac{8}{20} = 0.4$.
