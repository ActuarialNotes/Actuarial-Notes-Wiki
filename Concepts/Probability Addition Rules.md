---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:1519d3a0b43f45a150e398c5aa58291d1374550874fa4cf1fb821cefcb16f647
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Probability Addition Rules.md
---

The **Probability Addition Rules** are the rules that give the [[Probability|probability]] of a union of [[Event|events]], the probability that at least one of them occurs. There are three, from the simplest case to the most general:

1. **Mutually exclusive events.** When no two events have an outcome in common, the probability of their union is the [[Mutually Exclusive Events#Probability of a union of mutually exclusive events|sum of their probabilities]].
2. **Any two events.** The [[Probability Addition Rule|probability addition rule]] adds the two probabilities and subtracts the probability that both occur.
3. **Three or more events.** The [[Inclusion-Exclusion Principle|inclusion-exclusion principle]] adds the single events, subtracts the pairs, adds back the triples, and so on.

Each rule is the one before it with the overlaps accounted for. When the events have no overlap, the second and third rules reduce to the first.

> [!example]- A fair die is rolled. Let $E$ be "1 or 2", $F$ be "5 or 6" and $G$ be "even". What are $P(E \cup F)$ and $P(E \cup G)$? {Example}
> - $E$ and $F$ have no outcome in common, so they are mutually exclusive and $P(E \cup F) = \frac{2}{6} + \frac{2}{6} = \frac{4}{6}$.
> - $E$ and $G$ share the outcome 2, so $P(E \cap G) = \frac{1}{6}$.
> - By the [[Probability Addition Rule|addition rule]], $P(E \cup G) = \frac{2}{6} + \frac{3}{6} - \frac{1}{6} = \frac{4}{6}$.
> - Both probabilities are $\frac{2}{3}$.
