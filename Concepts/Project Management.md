---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:32b79b075b89b3c173c9bbe4bf2e1c7c89747ca72a4d9677789e8f14554288e9
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Project Management.md
---

**Project Management** is planning, organizing and controlling a piece of work with a defined goal, start and end, so that it is completed on time, within budget and to the standard required. In the [[Integrated Decision-Making Process]], a project plan turns the decision into action.

A project plan contains:

1. **Scope.** What will be delivered, and what won't.
2. **Activities.** The work divided into tasks, each with an owner.
3. **Schedule.** The order, duration and dates, with milestones.
4. **Resources and budget.** The people, systems and money.
5. **Risks.** What could go wrong, and the response.
6. **Communication and monitoring.** Who gets progress reports, and how results are measured.

> [!example]- What is missing from the plan "Launch the new annuity by June. Budget $\$300{,}000$."? {Example}
> - It has a deliverable, a date and a budget.
> - It has no tasks, owners or milestones, so nobody can tell in March whether June is realistic.
> - It says nothing about risks, such as a delay in regulatory approval.

## The critical path

The **critical path** is the longest continuous sequence of activities in the schedule. Its length is the shortest time in which the project can be completed. A delay to an activity on it delays the finish. An activity off the path has **float**, the time it can slip without delaying the project.

> [!example]- How long does this project take, and which task can slip? {Example}
> | Task | Weeks | Must follow |
> | :--- | :---: | :--- |
> | A. Specify the system | 3 | |
> | B. Build the system | 6 | A |
> | C. Write the training | 4 | A |
> | D. Train the staff | 2 | B and C |
>
> > [!answer]-
> > - The path A, B, D takes $3 + 6 + 2 = 11$ weeks. The path A, C, D takes $3 + 4 + 2 = 9$ weeks.
> > - The critical path is A, B, D, and the project takes 11 weeks.
> > - Task C has a float of $6 - 4 = 2$ weeks.

## Tracking progress and cost

Actual progress is compared with a **baseline**, the plan agreed at the start. Money spent means little by itself. It has to be compared with the work done.

> [!example]- Halfway through a 10-month, $\$500{,}000$ project, $\$250{,}000$ has been spent and 40% of the work is finished. How is it doing? {Example}
> - Half the time and half the budget have been used, so spending looks on plan.
> - The work done was budgeted at $0.40 \times 500{,}000 = \$200{,}000$ and cost $\$250{,}000$.
> - The project is behind schedule, and $\$50{,}000$ over budget for the work completed.

## Balancing scope, time and cost

A change to one of scope, time and cost usually affects the others. If the scope grows, the project needs more time or money, or lower quality has to be accepted. Requests for changes should be written down with their effect on the plan, and approved before the work begins.

## Finishing

A project ends with a check that the result meets its goal, a handover to the people who will run it, and a review of what to do differently next time. Recognizing what the team achieved is part of finishing well. Monitoring continues after the project closes, as in [[Monitoring Results]].

> [!trap] Speeding up a task that isn't on the critical path
> In the example above, writing the training in 2 weeks instead of 4 leaves the project at 11 weeks. Extra resources help only if they shorten task A, B or D.
