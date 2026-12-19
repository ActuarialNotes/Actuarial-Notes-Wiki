# Answerability: Exam P-1 (SOA)

Run `answerability-20261219-040801-p` · 3 questions checked of 3 attempted · cost $0.06

Each question's official solution was broken into the knowledge it uses (by a model that saw no study page), and each item was looked for on the pages the vault gives for the question. An item counts as taught only if a quote of the teaching passage is really on the page; the check is done in code. *Answerable* is necessary, not sufficient: a page can hold the formula and still not teach it well.

| Verdict | Questions | Share |
|---|---|---|
| **Answerable** — everything taught on a tagged page, one link away, on the exam's syllabus or on a prerequisite exam's page | 3 | 100% |
| **Untagged** — everything is in the vault, but some of it on a page neither tagged nor linked | 0 | 0% |
| **Gap** — something the solution uses is taught on no page | 0 | 0% |

Requirements: 9 — tagged 5 (56%), linked 3 (33%), syllabus 1 (11%), prerequisite 0 (0%), elsewhere 0 (0%), missing 0 (0%)
Not checked: 9 off syllabus.

## By sitting

A paper whose gaps far outrun the rest may test a reading the syllabus has since dropped.

| Sitting | Questions | Answerable | Untagged | Gap |
|---|---|---|---|---|
| Undated (samples and the vault's own) | 3 | 3 | 0 | 0 (0%) |

## Gaps, by the page that should teach them

Ranked by how many questions each page's gaps cost. The page is the one named for the item's concept; "no page" means the vault has no page by that name.

No gaps found.
## Tagging and linking gaps

The vault teaches what these questions need, but on a page the question isn't tagged with and its tagged pages don't link to. Adding the page to the question's `wiki_link` (or linking it from the tagged page) puts it in reach.

None.

## Taught only in a collapsed section

The passage that teaches these items sits inside a folded callout (a worked example, a table behind a toggle). A reader who skims never opens it.

| Page | Questions | Items |
|---|---|---|
| Probability Addition Rule | 1 | Percentages of a group who exhibit a characteristic can be treated as probabili… |

## Every question

<details><summary><code>p-001</code> · answerable</summary>

Tagged pages: Set Theory, Inclusion-Exclusion Principle

| Item | Kind | Status | Where |
|---|---|---|---|
| Inclusion-exclusion for three events: P(A∪B∪C) = P(A)+P(B)+P(C) − P(A∩B) − P(A∩C) − P(B∩C) + P(A∩B∩C). | formula | tagged | Inclusion-Exclusion Principle: “& P(E \cup F \cup G) \\ … + P(E \cap F \cap G)” |
| The probability that none of several events occurs equals 1 minus the probability of their union, since the complement of a union is the ev… | fact | tagged | Set Theory: “"Neither" is the complement of the union, so $P(\text{neither}) = 1 - P(E \cup F)$.” |
| Percentages of a group who exhibit a characteristic can be treated as probabilities that a randomly selected member does, so probability ru… | fact | linked | Probability Addition Rule (collapsed): “Over a year, 30% of an insurer's policyholders file a property claim, 20% file a liability claim an…” |

</details>

<details><summary><code>p-002</code> · answerable</summary>

Tagged pages: Set Theory, Probability Addition Rule

| Item | Kind | Status | Where |
|---|---|---|---|
| Inclusion-exclusion for two events: P[A ∪ B] = P[A] + P[B] − P[A ∩ B], so P[A ∩ B] = P[A] + P[B] − P[A ∪ B]. | formula | tagged | Probability Addition Rule: “$$P(E \cup F) = P(E) + P(F) - P(E \cap F)$$” |
| The complement rule: P[E^c] = 1 − P[E], so the probability of a union equals 1 minus the probability of the complement of the union. | fact | linked | Set Operations: “$$P(E^c \cap F^c) = 1 - P(E \cup F)$$” |
| De Morgan's law: the complement of a union equals the intersection of the complements, (A ∪ B)^c = A^c ∩ B^c, so 'neither A nor B' is the c… | fact | tagged | Set Theory: “$$(E \cup F)^c = E^c \cap F^c$$” |

</details>

<details><summary><code>p-003</code> · answerable</summary>

Tagged pages: Set Theory, Probability Addition Rule

| Item | Kind | Status | Where |
|---|---|---|---|
| Inclusion-exclusion for two events: P[A ∪ B] = P[A] + P[B] − P[A ∩ B]. | formula | tagged | Probability Addition Rule: “$$P(E \cup F) = P(E) + P(F) - P(E \cap F)$$” |
| An event and its complement have probabilities summing to 1: P[B] + P[B'] = 1. | fact | syllabus | Axioms of Probability: “For example, an event $E$ and its complement $E^c$ are mutually exclusive and together make up $S$.…” |
| For any events A and B, A ∩ B and A ∩ B' are disjoint and their union is A, so P[A ∩ B] + P[A ∩ B'] = P[A] (law of total probability). | fact | linked | Set Operations: “$$P(E) = P(E \cap F) + P(E \cap F^c)$$” |

</details>

Nothing here edits the vault. A gap is fixed from the syllabus reading, in general form — never by copying the question's own numbers onto the page — and the edited page is fact checked again (docs/verification.md).
