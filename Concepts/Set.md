---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:bc6dc0fa54e9fa6c9e7da7c06743217edbf5e8390ca204f453e99a300a9ace4e
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Set.md
---

> [!why] Why sets come first
> A set is for saying exactly which results you mean. "A high number" on a die could mean 5 or 6, or it could mean 4, 5 or 6. The set $\{5, 6\}$ can be read only one way. A probability is always the probability of a set of results, so sets come first.

A **Set** is a collection of distinct objects, called its elements. A set is written by listing its elements between braces. The set of even numbers on a die is

> $$E = \{2, 4, 6\}$$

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
