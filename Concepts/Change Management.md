---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:692c2b7db1b4557ecad5ab2c2d1e5f6c83c56e1358ca3ca7b7cb358fa508d588
  sources:
    - "OpenStax, Organizational Behavior, section 16.3, sha256:348be932aea2089f258e5d48fadaa33145caad6e06c92a8230355545a1ec863e — https://openstax.org/books/organizational-behavior/pages/16-3-managing-change"
    - "OpenStax, Organizational Behavior, section 16.2, sha256:2319a9de19038e60492b124eb3bb35f2f67b9bb6f0322953eb5a06f6feba7229 — https://openstax.org/books/organizational-behavior/pages/16-2-organizational-change"
    - "Sirkin, Keenan and Jackson, The Hard Side of Change Management, as published by the Brightline Initiative of the Project Management Institute, sha256:c19ed61a7d5df9730ed399ad42f05962a68cb9f8a55b1de13750ad8bf3669c81 — https://brightline.org/resources/the-hard-side-of-change-management"
    - "SOA, CP 311 Curated Past Exam Solutions, pp. 63-67 (DICE score) and 85-86 (five principles) of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf"
    - "SOA, CP 311 Model Solutions, March 2026, pp. 17-19, sha256:687b168b053bf1777866dad46547775b1c15b94f7efee954a9bc17ac2b478fdd — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp311-solution.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Change Management.md
---

**Change Management** is the planned process of moving an organization from its current way of working to a new one, and of helping the people affected to adopt it. A change can be to the organization's structure, its technology or its [[Organizational Behavior#Culture|culture]], and culture is among the hardest to change.

Lewin's model has three stages:

1. **Unfreeze.** Show why the current way no longer works, so that people are ready to leave it.
2. **Change.** Introduce the new way of working, with training and support.
3. **Refreeze.** Make the new way the normal one, through rules, rewards and habits.

It suits an organization that is stable before and after the change.

## Leading a change in eight steps

Kotter's model sets out what leaders do to carry an organization through a large change:

1. Create a sense of urgency.
2. Build a coalition with the power to lead the change.
3. Form a vision of the result.
4. Communicate the vision.
5. Remove the obstacles.
6. Create small, early wins.
7. Build on the improvements.
8. Anchor the change in the culture.

Both models are led from the top. The more complex the change, the more the employees need to take part in shaping it.

## The DICE score

The DICE score predicts from five measures whether a change project will succeed. Each measure is scored from 1 to 4 points, and a lower score is better:

> $$\text{DICE} = D + 2I + 2C_1 + C_2 + E$$

- $D$ is duration: the time to completion for a short project, or the time between milestone reviews for a longer one.
- $I$ is the integrity of the project team, meaning its ability to finish on time given its skills.
- $C_1$ is the commitment of senior management.
- $C_2$ is the commitment of the employees the change affects.
- $E$ is the effort the change demands of employees on top of their usual work.

| Score | Outlook |
| --- | --- |
| 14 or less | Likely to succeed |
| 15 or 16 | Uncertain |
| 17 or more | Likely to fail |

> [!example]- Which one repair helps this claims system project the most? {Example}
> An insurer is replacing its claims system. The project scores $D = 2$, $I = 3$, $C_1 = 2$, $C_2 = 3$ and $E = 2$. Management can afford either a stronger project team, which would cut $I$ to $1$, or a communication campaign for claims staff, which would cut $C_2$ to $1$.
>
> > [!answer]-
> > - The score today is $2 + 2(3) + 2(2) + 3 + 2 = 17$, so the project is likely to fail.
> > - The stronger team cuts the score by $2 \times 2 = 4$, to $13$.
> > - The campaign cuts the score by $2$, to $15$.
> > - The team is the better repair. It moves the project from likely to fail to likely to succeed.

The score adds its parts as if each acted alone and in a straight line. In practice they can interact. An executive with a personal stake in a project can have a much larger effect on the result than the score suggests.

## Changing with the culture

A strategy fails when the culture doesn't support it. Five principles guide a change in culture:

1. Match the strategy and the culture.
2. Focus on a few critical shifts in behaviour.
3. Honour the strengths of the existing culture.
4. Integrate formal measures, such as pay and reporting lines, with informal ones, such as respected colleagues who set an example.
5. Measure and monitor the change, through business performance, critical behaviours, milestones, and employees' underlying beliefs.

> [!example]- What is missing from this insurer's plan to make its staff focus on customers? {Example}
> The insurer changes the bonus plan to reward customer satisfaction, announces ten new behaviours, and will review profit after a year.
>
> > [!answer]-
> > - Ten behaviours are too many. It should choose the few that matter most, such as calling a claimant back the same day.
> > - The bonus is a formal measure. Nothing informal supports it, such as managers who model the behaviour.
> > - Nothing builds on what the staff already do well.
> > - Profit after a year measures only business performance. It should also track the behaviours, the milestones and what employees believe.

> [!trap] Adding the five DICE measures with equal weights
> The team's integrity $I$ and senior management's commitment $C_1$ each count twice. Employees' commitment $C_2$ counts once.
