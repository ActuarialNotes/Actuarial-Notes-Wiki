---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-28
  last_checked_by: agent:validate-v1
  content_hash: sha256:2aecaf075041d1d92966921844f0bfcb3a04eb15ddfc95f3107db42e74f1dfb4
  sources:
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Foundations > Combinatorial Structures: n^(k)=n(n−1)…(n−k+1), n!=n^(n); race of 10 horses 720; round table (n−1)!; permutations with indistinguishable objects n!/(n1!…nk!); seating and bookshelf exercises with objects kept together (men together 2880=5!·4!, math books together 4,838,400=8!·5!), read 2026-12-19, sha256:63ef90fd651593defb33d7772ecbe92f6198b6b655219a5cb726c76cdc393ccb — https://www.randomservices.org/random/foundations/Structures.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Finite Sampling Models > The Matching Problem: #{X_i=i for all i in J}=(n−j)! for |J|=j, read 2026-12-19, sha256:6c44b9152bd3fe3f4e53e442c55bb21d299ee229e7ae996e5bb893b424b2857f — https://www.randomservices.org/random/urn/Matching.html"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §3.1 Thm 3.1 n!, Def 3.2 and Thm 3.2 k-permutations (PDF p.88), read 2026-12-19, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §2.1.3 P^n_k=n!/(n−k)!, 0!=1, read 2026-12-19, sha256:0b6aa79edcdb1f64fb781d34dbf16c70b354545310613a3c8cc634a72726edaa — https://www.probabilitycourse.com/chapter2/2_1_3_unordered_without_replacement.php"
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 outcome b (PDF p.2), read 2026-12-19, sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Foundations > Counting Measure: complement rule #(A^c)=#(S)−#(A), read 2026-12-28, sha256:5452d93c0efc1a5cba566a87a302ec1c51f2c8a8bb613a44d99fb02dfc0a7489 — https://www.randomservices.org/random/foundations/Counting.html"
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Foundations > Combinatorial Structures: seating exercise with four men kept together among eight people, 2,880=5!·4!, read 2026-12-28, sha256:63ef90fd651593defb33d7772ecbe92f6198b6b655219a5cb726c76cdc393ccb — https://www.randomservices.org/random/foundations/Structures.html"
    - "SOA, Probability Exam (Exam P) syllabus, January 2027, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-28, sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Permutation.md
---

![[Media/Figures/Permutation.svg|340]]

A **Permutation** is an ordered arrangement of distinct objects. The number of permutations of $k$ objects chosen from $n$ distinct objects, ${}_{n}P_{k}$, is

> $${}_{n}P_{k} = n \times (n-1) \times \cdots \times (n-k+1)$$

> $${}_{n}P_{k} = \frac{n!}{(n-k)!}$$

- $n!$, read "$n$ factorial", is $n \times (n-1) \times \cdots \times 2 \times 1$, with $0! = 1$.
- $k \le n$.

> [!example]- In a race with 10 runners, how many ways are there to award gold, silver and bronze medals? {Example}
> - Any of the 10 runners could win gold. Once gold is awarded, there are 9 remaining runners who could win silver, then 8 who could win bronze.
> - ${}_{10}P_{3} = 10 \times 9 \times 8 = 720$.

> [!example]- A 4-digit PIN is chosen at random, each digit from 0 to 9. What is the probability that its 4 digits are all different? {Example}
> - The sample space is every 4-digit PIN. Digits may repeat, so $|S| = 10^4 = 10{,}000$.
> - A PIN with all digits different is an ordered arrangement of 4 of the 10 digits, so $|E| = {}_{10}P_{4} = 10 \times 9 \times 8 \times 7 = 5{,}040$.
> - The [[Probability|probability]] is $P(E) = \frac{5{,}040}{10{,}000} = 0.504$.

## Permutations of all $n$ objects

When all $n$ objects are arranged, $k = n$ and the number of permutations is

> $${}_{n}P_{n} = n!$$

## Arrangements with repeated objects

When the $n$ objects are not all distinct, arranging identical objects among themselves produces no new arrangement. If there are $r$ types of object, the number of distinct arrangements of all $n$ is

> $$\frac{n!}{n_1!\, n_2! \cdots n_r!}$$

- $n_i$ is the number of identical objects of type $i$, with $n_1 + n_2 + \cdots + n_r = n$.

> [!example]- How many distinct arrangements are there of the letters in LOSS? {Example}
> - There are $n = 4$ letters: one L, one O and two S's.
> - Swapping the two S's gives the same arrangement, so divide the $4!$ arrangements by $2!$.
> - There are $\frac{4!}{1!\,1!\,2!} = \frac{24}{2} = 12$ distinct arrangements.

## Permutations that leave some objects in place

The number of permutations of $n$ distinct objects that leave a specified set of $k$ objects in their original positions is

> $$(n-k)!$$

The other $n-k$ objects can be arranged in any order.

## Arrangements around a circle

The number of distinct arrangements of $n$ distinct objects around a circle, counting arrangements that differ only by a rotation as the same, is

> $$(n-1)!$$

Seat one object anywhere, then arrange the other $n-1$ relative to it.

## Objects that must be adjacent

When $k$ particular objects must be adjacent, glue them into a single block. The block and the other $n-k$ objects are $n-k+1$ units to arrange, and the objects inside the block can be ordered in $k!$ ways, so the number of arrangements is

> $$(n-k+1)! \times k!$$

## Arrangements that do not have a property

The arrangements that have a property and the ones that do not together make up all the arrangements. So the number without the property is the total less the number with it:

> $$\text{without} = \text{total} - \text{with}$$

This is useful when the arrangements with the property are easier to count.

> [!example]- Five people, including Ana and Ben, stand in a line. In how many orders are Ana and Ben not next to each other? {Example}
> - There are $5! = 120$ orders in total.
> - Ana and Ben are adjacent in $4! \times 2! = 48$ of them.
> - They are apart in the other $120 - 48 = 72$ orders.
