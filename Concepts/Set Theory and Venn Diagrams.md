---
verification:
  status: stale
  confidence: null
  last_checked: 2026-09-28
  last_checked_by: agent:validate-v1
  content_hash: sha256:99918c66bbab438f4d6927fce22f5331cb9718c9fbc6aedfeea4728d4530f55f
  sources:
    - "SOA, Probability Exam (Exam P) syllabus, November 2026, Topic 1 General Probability, learning outcome 1a (PDF p.2), sha256:bed27462961aa988fc66c90fefa34af47ea324e2ab9109889c4e4f8f78d97397 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Set Theory and Venn Diagrams.md
---

**Set Theory and Venn Diagrams** are two ways of describing [[Event|events]]. [[Set Theory|Set theory]] writes an event as a subset of the [[Sample Space|sample space]] $S$, and a [[Venn Diagram|Venn diagram]] draws each event as a circle inside a rectangle for $S$. The Exam P syllabus names them in General Probability learning outcome 1a: "Define set functions, Venn diagrams, sample space, and events."

The event that neither $E$ nor $F$ occurs is the region of the Venn diagram outside both circles, the complement of the union. By the [[Axioms of Probability#The complement rule|complement rule]], its probability is

> $$P\big((E \cup F)^c\big) = 1 - P(E \cup F)$$

- $P(E \cup F)$ is given by the [[Probability Addition Rule|addition rule]].

## When the overlap is not given

When $P(E \cap F)$ is not given, the union and so the probability of neither are only bounded. The union is largest when $E$ and $F$ are [[Mutually Exclusive Events|mutually exclusive]], and smallest when [[Set Theory#An event inside another|one event is inside the other]]. The probability of neither lies in the range

> $$1 - \min\big(1,\ P(E) + P(F)\big) \le P\big((E \cup F)^c\big)$$

> $$P\big((E \cup F)^c\big) \le 1 - \max\big(P(E),\ P(F)\big)$$

> [!example]- What values can the probability that a client has neither policy take? {Example}
> 40% of an agent's clients have an auto policy and 50% have a homeowners policy. Some clients may have both.
>
> > [!answer]-
> > - Let $E$ be "has an auto policy" and $F$ be "has a homeowners policy", so $P(E) = 0.40$ and $P(F) = 0.50$.
> > - If no client has both, the union is $0.40 + 0.50 = 0.90$ and the probability of neither is $0.10$.
> > - If every auto client also has a homeowners policy, the union is $0.50$ and the probability of neither is $0.50$.
> > - Any overlap between these two gives a value between them, so the probability of neither is between $0.10$ and $0.50$.

> [!trap] One end of the range given as the answer
> When the question says some may be in both events, the overlap is unknown. Treating the events as mutually exclusive gives only the smallest probability of neither, $0.10$ above. The answer is the whole range.
