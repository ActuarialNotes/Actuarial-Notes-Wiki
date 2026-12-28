---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-28
  last_checked_by: agent:validate-v1
  content_hash: sha256:8ea2befba31cbf906a977a934e07934dbdff56a49a3fa361693a8a41216ff329
  sources:
    - "Siegrist, Probability, Mathematical Statistics, and Stochastic Processes (randomservices.org), Foundations > Sets: elements and membership, a set is completely determined by its elements, subset, empty set, list form and predicate form, union, intersection, disjoint, complement relative to a universal set, read 2026-12-28, sha256:88ae6adae225bb78dcf149c6e9807cc4de3d615bf803a343f73b387d3729824a — https://www.randomservices.org/random/foundations/Sets.html"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2 Review of Set Theory: probability is defined and calculated for sets; listing in curly brackets, ordering does not matter, sets defined by a property, read 2026-12-28, sha256:7dd29c90ec20251cb175c5c6375f249df369e92b2c6c0a09836d12ae77fe2ef3 — https://www.probabilitycourse.com/chapter1/1_2_0_review_set_theory.php"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2.2 Set Operations: union, intersection, complement, difference, disjoint sets, read 2026-12-28, sha256:febcbde9d6cbe6c9f25d401420ee9ab23697ea41ccbf66e35f88601f2357582a — https://www.probabilitycourse.com/chapter1/1_2_2_set_operations.php"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2.3 Cardinality: |A| is the number of elements of a finite set, read 2026-12-28, sha256:95b85d04bc6fdb3cbf4c9a2e40212a62dcfe11d8121eb99c0afb6ef13a032014 — https://www.probabilitycourse.com/chapter1/1_2_3_cardinality.php"
    - "Grinstead & Snell, Introduction to Probability (2nd rev. ed., 2006 GNU FDL version), §1.2 Def. 1.1 events are subsets of the sample space; subset, union, intersection, complement (pp.18, 21, PDF pp.26, 29), read 2026-12-28, sha256:763eab9894983ddfd6cd7f84685548d1515a9326a2d9fd015474534460551a5e — https://math.dartmouth.edu/~prob/prob/prob.pdf"
    - "SOA, Probability Exam (Exam P) syllabus, January 2027, Topic 1 General Probability, learning outcomes a-g (PDF p.2), read 2026-12-28, sha256:252d07fc2b3be499bdee55caaf40f5bd610c2d9593bee2f0428b6614d4e14e2a — https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf"
    - "Pishro-Nik, Introduction to Probability, Statistics, and Random Processes (probabilitycourse.com), §1.2 Review of Set Theory: A={x : x satisfies some property}, ':' pronounced 'such that'; intervals written by a rule, read 2026-12-28, sha256:7dd29c90ec20251cb175c5c6375f249df369e92b2c6c0a09836d12ae77fe2ef3 — https://www.probabilitycourse.com/chapter1/1_2_0_review_set_theory.php"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Set.md
---

> [!why] Why sets come first
> A set is for saying exactly which results you mean. "A high number" on a die could mean 5 or 6, or it could mean 4, 5 or 6. The set $\{5, 6\}$ can be read only one way. A probability is always the probability of a set of results, so sets come first.

A **Set** is a collection of distinct objects, called its elements. A set is written between braces, by listing its elements or by giving a rule for them. The set of even numbers on a die is

> $$E = \{2, 4, 6\}$$

A rule is needed when the elements can't all be listed. The set of losses above 400 is $\{x : x > 400\}$, read "all $x$ such that $x$ is greater than 400".

An object is either in a set or not in it. The number 4 is an element of $E$, written $4 \in E$. The number 5 is not, written $5 \notin E$.

The number of elements in a set $E$ is written $|E|$. Here $|E| = 3$.

Order and repeats don't change a set, so $\{6, 2, 4\}$ is the same set as $\{2, 4, 6\}$. The set with no elements is the **empty set**, $\varnothing$.

> [!example]- A die is rolled. What is the set of numbers greater than 4, and how many elements does it have? {Example}
> - The numbers on a die are 1, 2, 3, 4, 5 and 6.
> - The ones greater than 4 are 5 and 6, so the set is $\{5, 6\}$.
> - It has 2 elements. The number 4 is not one of them, because 4 is not greater than 4.

## Subsets

A set $E$ is a **subset** of a set $S$ when every element of $E$ is also an element of $S$. This is written

> $$E \subseteq S$$

> [!example]- Let $S$ be the set of numbers on a die. Are $\{2, 4, 6\}$ and $\{6, 7\}$ subsets of $S$? {Example}
> - The numbers on a die are $S = \{1, 2, 3, 4, 5, 6\}$.
> - 2, 4 and 6 are all in $S$, so $\{2, 4, 6\} \subseteq S$.
> - 7 is not in $S$, so $\{6, 7\}$ is not a subset of $S$.

## Complement

The **complement** of a set $E$ inside a larger set $S$ is the set of everything in $S$ that is not in $E$. It is written

> $$E^c$$

> [!example]- Let $S$ be the set of numbers on a die and $E = \{2, 4, 6\}$. What is $E^c$? {Example}
> - The numbers on a die are $S = \{1, 2, 3, 4, 5, 6\}$.
> - Taking out 2, 4 and 6 leaves $E^c = \{1, 3, 5\}$.

## Union and intersection

The **union** of two sets $E$ and $F$ is the set of everything in $E$, in $F$ or in both. It is written

> $$E \cup F$$

The **intersection** of $E$ and $F$ is the set of everything in both. It is written

> $$E \cap F$$

Two sets with no element in common are **disjoint**. Their intersection is the empty set, $E \cap F = \varnothing$.

[[Set Operations]] gives the other ways of combining sets, and [[Set Theory]] gives the laws they follow.

> [!example]- How many people have at least one policy, and how many have both? {Example}
> Ana, Ben and Cal have auto policies. Cal and Dee have home policies.
>
> > [!answer]-
> > - Let $E$ be the people with auto, Ana, Ben and Cal, and $F$ the people with home, Cal and Dee.
> > - At least one policy is the union $E \cup F$, which holds Ana, Ben, Cal and Dee. So $|E \cup F| = 4$.
> > - Both policies is the intersection $E \cap F$, which holds only Cal. So $|E \cap F| = 1$.

> [!trap] Counting a shared element twice
> Adding $|E| + |F|$ in the example gives $3 + 2 = 5$, because Cal is counted once in each set. The union lists Cal once, so it has 4 elements.
