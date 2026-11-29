---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:a74cddd6b1ffd530657202bc12f56ca1869d8525497b531233c3b331be09dd58
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Social Choice Theory.md
---

**Social Choice Theory** is the study of collective decision procedures and mechanisms. It is a cluster of models and results about combining individual inputs, such as votes, preferences or judgments, into a collective output, such as a group's [[Decision-Making|decision]]. It asks how a group can choose an outcome from a set of options, and how a committee or an electorate can reach a coherent collective preference from its members' preferences.

> $$R = F(R_1, R_2, \ldots, R_n)$$

- $R_i$ is individual $i$'s preference ordering, a complete and transitive ranking of the alternatives.
- The combination of the $n$ individual orderings is called a profile.
- $F$ is the preference aggregation rule. It assigns a social preference to each profile.
- $R$ is the social preference relation, the group's ranking of the alternatives.

The standard example of a rule is pairwise majority voting. One alternative is socially preferred to another if at least as many individuals prefer it as prefer the other.

> [!example]- What social ranking does pairwise majority voting give these three committee members? {Example}
> Member 1 ranks $x$ above $y$ above $z$. Member 2 ranks $y$ above $x$ above $z$. Member 3 ranks $x$ above $z$ above $y$.
>
> > [!answer]-
> > - $x$ against $y$: members 1 and 3 prefer $x$, so $x$ wins 2 to 1.
> > - $y$ against $z$: members 1 and 2 prefer $y$, so $y$ wins 2 to 1.
> > - $x$ against $z$: all three prefer $x$.
> > - The social ranking is $x$ above $y$ above $z$.

## Condorcet's paradox

Majority preferences can be intransitive even when every individual's preferences are transitive. A Condorcet winner is an alternative that beats, or ties with, every other alternative in pairwise majority contests. When the majority preferences form a cycle, there is no Condorcet winner.

> [!example]- Three voters rank candidates A, B and C as below. Is there a Condorcet winner? {Example}
> Voter 1 ranks A above C above B. Voter 2 ranks B above A above C. Voter 3 ranks C above B above A.
>
> > [!answer]-
> > - Voters 1 and 2 prefer A to C, so A beats C.
> > - Voters 1 and 3 prefer C to B, so C beats B.
> > - Voters 2 and 3 prefer B to A, so B beats A.
> > - The majorities form a cycle, A over C over B over A, so no candidate is a Condorcet winner.

## Arrow's impossibility theorem

Kenneth Arrow proposed five conditions on a preference aggregation rule:

1. **Universal domain.** The rule accepts every logically possible profile of complete and transitive individual orderings.
2. **Ordering.** The social preference is complete and transitive, so it has no Condorcet cycles.
3. **Weak Pareto principle.** When every individual strictly prefers $x$ to $y$, so does society.
4. **Independence of irrelevant alternatives.** The social preference between $x$ and $y$ depends only on the individual preferences between $x$ and $y$.
5. **Non-dictatorship.** No single individual always determines the social preference, whatever the others prefer.

Arrow's theorem (1951) states that, with more than two alternatives, no preference aggregation rule satisfies all five conditions. Pairwise majority voting satisfies every condition except ordering.

> [!example]- A committee's rule makes the chair's ranking the committee's ranking on every vote. Which of Arrow's conditions does it break? {Example}
> - The chair's ranking is complete and transitive, so the social ranking is too, and ordering holds.
> - If every member prefers $x$ to $y$, the chair does too, so the weak Pareto principle holds.
> - The chair alone always determines the social preference, so the rule breaks non-dictatorship.

## Voting systems

The first two of these voting systems use rankings, and the last two ask voters for ratings:

1. **Plurality rule.** Alternatives are ranked by how many individuals most prefer each of them.
2. **Borda count.** Each voter gives an alternative a score by its rank. With $k$ alternatives, the top one scores $k$, the next $k-1$, and so on. The alternative with the largest total wins.
3. **Approval voting.** Each voter approves of as many or as few alternatives as they wish. The alternatives with the most approvals win.
4. **Majority judgment.** Each voter grades every alternative, for instance from A to E. An alternative's collective grade is the median of its grades.

Plurality rule and the Borda count both break independence of irrelevant alternatives.

> [!example]- Which option wins this vote of 100 members under plurality rule, and which under the Borda count? {Example}
> 34 members rank $x$ above $y$ above $z$, 33 rank $y$ above $z$ above $x$, and 33 rank $z$ above $y$ above $x$.
>
> > [!answer]-
> > - Plurality: $x$ is the top choice of 34 members, against 33 each for $y$ and $z$, so $x$ wins.
> > - Borda, with 3 points for first, 2 for second and 1 for third: $x$ scores $34 \times 3 + 66 \times 1 = 168$, $y$ scores $34 \times 2 + 33 \times 3 + 33 \times 2 = 233$ and $z$ scores $34 \times 1 + 33 \times 2 + 33 \times 3 = 199$. $y$ wins.
> > - $y$ beats $x$ 66 to 34 and $z$ 67 to 33, so $y$ is the Condorcet winner. Plurality chose $x$, which a majority ranks below each of the others.

> [!example]- Five judges grade an option A, B, B, E and E. What is its collective grade under majority judgment? {Example}
> - The median of the five grades is the third, B.
> - The option's collective grade is B.

> [!trap] Assuming a group's majority ranking is transitive because each member's is
> Every voter can rank the options consistently while the majorities still form a cycle. Check each pair of options before naming a majority winner.
