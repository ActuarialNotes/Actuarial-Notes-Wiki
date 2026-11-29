---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:5390415735f5944fb499d47f948ec85f5071245bb3fae5eda9351407b303c36b
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Agent.md
---

An **Agent** is a person authorized to act on behalf of another person, called the principal. A principal-agent relationship can be created on purpose, or by implication through the principal's actions. An agreement the agent makes binds the principal if it was within the agent's authority.

The agent's authority comes in three forms:

1. **Express authority.** The principal grants it, in an agency agreement or by clear instructions. It covers what the principal asked for and the steps needed to do it.
2. **Implied authority.** It comes from the principal's conduct, such as the agent's job title, or the principal's failure to object to the agent's past actions. It never covers what the principal expressly prohibited.
3. **Apparent authority.** A third party reasonably infers, from the principal's conduct, that the agent may act for the principal. It binds the principal even where the principal told the agent not to do the act.

Express and implied authority are the two forms of actual authority.

> [!example]- An insurer tells its agent not to bind any property risk above \$5 million. The agent binds a \$6 million warehouse anyway. Is the insurer bound? {Example}
> - The agent had no actual authority. The insurer expressly prohibited the act, so there is no implied authority either.
> - The insurer appointed the agent to bind coverage, and the limit was not known to the applicant, who could reasonably infer that the agent could bind it.
> - The agent had apparent authority, so the insurer is bound.

## Insurance agents

In insurance, an agent legally represents the [[Insurer|insurer]], and a broker represents the buyer. Both are [[Insurance Producer|insurance producers]]. Using the insurer's forms, an agent can bind the insurer before the policy is issued. The authority an agent binds the insurer within is part of [[Insurance Law#Agency, waiver and estoppel|insurance law]].

> [!example]- A customer buys a policy through an independent agent who represents several insurers. Whom does the agent legally represent? {Example}
> - An agent legally represents the insurer, even an independent agent who represents several.
> - As a practical matter the agent also represents the customer, but legally the agent represents the insurer.

## Intelligent agent

In artificial intelligence, an intelligent agent is a system that receives percepts from its environment and performs actions. Each agent implements a function that maps the sequence of percepts it has received to an action. A simple reflex agent acts on what it senses at the moment. A more sophisticated agent also keeps an internal model of the outside world. Two or more agents that make a decision together form a multi-agent system, the subject of [[Collaboration]].

> [!example]- Which of these two claim-review programs is a simple reflex agent? {Example}
> The first program flags a claim for review when its reported amount is above \$50,000. The second also flags a claimant's third claim in a year.
>
> > [!answer]-
> > - The first program acts only on the claim in front of it, so it is a simple reflex agent.
> > - The second must keep a record of each claimant's earlier claims. That record is an internal model of the outside world, so it is the more sophisticated agent.

## Agent-based model

An agent-based model simulates the behaviour of many discrete individuals, each following its own local rules. No global equation governs how the individuals move. Agent-based models are most common in the social and behavioural sciences, and in epidemiology and ecology. Schelling's segregation model is an example. Its agents are squares of two colours on a chess board, each with a preference about having squares of its own or the other colour nearby. Both strong and mild preferences for similar neighbours produced fully segregated grids after several rounds.

> [!example]- Which of these two models of an epidemic is agent-based? {Example}
> One model sets each person's chance of catching the disease from the people they meet each day. The other projects the number infected from one equation for the whole population.
>
> > [!answer]-
> > - The first model specifies each individual's behaviour by local rules, so it is agent-based.
> > - The second is governed by a global equation, so it is not.

> [!trap] Treating an insurer as bound only by what it authorized
> An insurer can be bound by an agent's act it never authorized, and even one it prohibited, if the applicant reasonably believed the agent could do it. Check apparent authority before deciding the insurer is not bound.
