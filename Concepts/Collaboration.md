---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:ab8b0a1dad9f0e64bd91f73edac8d77f954a91f102ea2cef7702bc58cc83ccde
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Collaboration.md
---

**Collaboration** is two or more [[Agent#Intelligent agent|agents]] working together to reach one decision. A group of software agents that makes decisions together is a multi-agent system. [[Social Choice Theory|Social choice theory]] can provide the tools for those joint decisions, even when the agents differ and each may pursue its own interest.

A collaborative decision has two phases:

1. **Communication.** The agents share information and arguments, and their preferences can change as a result.
2. **Voting.** Each agent states its preferences, and an aggregation rule combines them into one collective choice.

> [!example]- Which phase of a collaborative decision is each step here? {Example}
> Three pricing models exchange their loss forecasts. Each then ranks four rate options, and the Borda count picks one.
>
> > [!answer]-
> > - Exchanging the loss forecasts is communication. It can change how each model ranks the options.
> > - Ranking the options and applying the Borda count is voting.

## Communication before the vote

Group deliberation can lead the members to judge the options on one shared dimension, such as a scale from lowest rate to highest. Their preferences may then become single-peaked. Each member has a most preferred position on the scale, and likes other positions less the farther they are from it. When every member's preferences are single-peaked, majority preferences cannot form a cycle. With an odd number of members, the median member's favourite option is then the [[Social Choice Theory#Condorcet's paradox|Condorcet winner]]. Experiments that recorded preferences before and after group deliberation are consistent with this effect.

> [!example]- Which rate change wins a majority vote of these five members after deliberation? {Example}
> The members agree to judge three rate changes on one scale: 2%, 5% and 8%. Their favourites are 2%, 5%, 5%, 8% and 8%, and each likes an option less the farther it is from their favourite.
>
> > [!answer]-
> > - Every member's preferences are single-peaked on the scale, so the majority preferences cannot cycle.
> > - Ordered on the scale, the favourites are 2%, 5%, 5%, 8%, 8%. The median member's favourite is 5%.
> > - 5% beats 2% with the votes of the four members whose favourite is 5% or 8%, and beats 8% with the three whose favourite is 2% or 5%. It is the Condorcet winner.

## Collaboration in a team

The same two phases appear when people decide together. In the SOA's [[Decision-Making#Decision-making in a team|Integrated Decision-Making Process]], a team gathers information and sets criteria for each option in Investigate Options, and then reaches and confirms a shared decision in Make Decision.

> [!trap] Treating the vote as the whole decision
> The aggregation rule only combines the preferences the agents bring to it. What they share beforehand can change those preferences, and with them the result.
