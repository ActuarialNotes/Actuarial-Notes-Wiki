---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-26
  last_checked_by: agent:validate-agent
  content_hash: sha256:f05dc28aedafc3b3c98bf07d8d01ac78758f98019125fd77cb30bffd709d9e69
  sources:
    - "Schedule Assessment Guide, GAO-16-89G (US GAO, 2015), critical path, total float, baseline schedule, sha256:ab3257eb8fe500d286a001c12d74dd074cdbf105003efb072f3370410235bfce — https://www.gao.gov/assets/gao-16-89g.pdf"
    - "Cost Estimating and Assessment Guide, GAO-20-195G (US GAO, 2020), PDF pp.219-220, 258-264: earned value, cost and schedule variance, sha256:3da138baff731d39b2962d3ea1e3bba19415fe9b67171807d1a1492feca770a9 — https://www.gao.gov/assets/gao-20-195g.pdf"
    - "Watt, Project Management, 2nd ed. (BCcampus), ch. 2, definition; triple constraint, sha256:ab11b4d06a8a1807ae4554b031346d1d46de89cd50e4fa99147ebe7887a654b5 — https://opentextbc.ca/projectmanagement/chapter/chapter-2-what-is-a-project-project-management/"
    - "Watt, Project Management, 2nd ed. (BCcampus), ch. 3, risk; responsibilities; closing and handover, sha256:e954ee2e8308092af54d91e1c90db56d5330964569c6a0a891d813a4d89b3d20 — https://opentextbc.ca/projectmanagement/chapter/chapter-3-the-project-life-cycle-phases-project-management/"
    - "Watt, Project Management, 2nd ed. (BCcampus), ch. 4, scope, scope creep, authorizing changes, sha256:076026cf87150682b53e099232500b54d18c673ea10e45574236e535240883b8 — https://opentextbc.ca/projectmanagement/chapter/chapter-4-framework-for-project-management"
    - "Watt, Project Management, 2nd ed. (BCcampus), ch. 8, parts of the plan, sha256:685a5f045b0c771c10fd77f4faa3b473f8700cd10ca78a6e384d2d3aefc512f1 — https://opentextbc.ca/projectmanagement/chapter/chapter-8-overview-of-project-planning-project-management/"
    - "Watt, Project Management, 2nd ed. (BCcampus), ch. 10, milestones, sha256:8433146f9e4bfee85089129f03f08e081f00330fc9de78345d9b493a35b798b8 — https://opentextbc.ca/projectmanagement/chapter/chapter-10-project-schedule-planning-project-management/"
    - "Watt, Project Management, 2nd ed. (BCcampus), ch. 18, acceptance; lessons learned, sha256:f477672afa90398a6acc27cf2fc53f634ddbbe5e7c118369bf87ecde4479f7fa — https://opentextbc.ca/projectmanagement/chapter/chapter-18-project-completion-project-management/"
    - "Watt, Project Management, 2nd ed. (BCcampus), ch. 19, recognizing the team, sha256:26824b7f218b196807351668affc798654dba27d9b8a9b5e656da3de84898a62 — https://opentextbc.ca/projectmanagement/chapter/chapter-19-celebrate/"
    - "DMAC Learning Objectives (Society of Actuaries, 2026), pp.3-4, Implement Decision, sha256:385e9f848ae0dae0f846f7f37a25a836ac807b44c16a2549f10eeb8797ec3c64 — https://www.soa.org/globalassets/assets/files/edu/dmac-objectives.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Project Management.md
---

**Project Management** is the use of knowledge, skills and tools to plan a project, carry it out and measure its progress. A project is temporary work with a defined goal, start and end. In the [[Integrated Decision-Making Process]], a project plan is used to implement the decision.

A project plan covers:

1. **Scope.** What will be delivered, and what won't.
2. **Activities.** The work divided into tasks, and who is responsible for each.
3. **Schedule.** The order, duration and dates, with milestones.
4. **Resources and budget.** The people, equipment and money.
5. **Risks.** What could go wrong, and the response.
6. **Communication.** Who needs to be told what about the project.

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

Actual progress is compared with a **baseline**, the agreed plan that the project is managed against. Comparing the money spent with the budget doesn't show whether the project is on track. The value of the work done has to be compared with both the plan and the cost, which is called **earned value management**.

> [!example]- A 10-month, $\$500{,}000$ project has spent $\$250{,}000$ after 5 months, with 40% of the work finished. How is it doing? {Example}
> - Suppose that the work was planned evenly over the 10 months.
> - Work budgeted at $0.50 \times 500{,}000 = \$250{,}000$ was planned by now, and $\$250{,}000$ has been spent, so spending looks on plan.
> - The work done was budgeted at $0.40 \times 500{,}000 = \$200{,}000$.
> - The project is behind schedule by $\$50{,}000$ of work, and $\$50{,}000$ over budget for the work completed.

## Balancing scope, time and cost

A change to one of scope, time and cost affects the others. If the scope grows, the project needs more time or money. If the budget is cut, the scope or the quality may have to be reduced. A request to change the scope should be recorded, checked for its effect on cost and schedule, and authorized. Small additions that nobody manages are called **scope creep**.

## Finishing

A project ends with formal acceptance of the result, a handover to the people who will run it, and a review of what went well and what didn't. The team's work should be recognized and celebrated. The results of the decision still have to be monitored ([[Monitoring Results]]).

> [!trap] Speeding up a task that isn't on the critical path
> In the example above, writing the training in 2 weeks instead of 4 leaves the project at 11 weeks. Extra resources shorten the project only if they shorten a task on the critical path.
