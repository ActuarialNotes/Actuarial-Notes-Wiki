---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-26
  last_checked_by: agent:validate-agent
  content_hash: sha256:fcc6c1c582de1a46cff54d1e4146902f518ac19f281749d3d3edb65ce2b56499
  sources:
    - "SOA, Fundamentals of Actuarial Practice (FAP) Descriptions and Objectives (2020), pp. 5-6, 13, 17; sha256:e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf"
    - "GAO-12-208G, Designing Evaluations (2012), Ch. 1-2, PDF pp. 10, 14-18; sha256:6fd1daa673e3426449e80affb3f6f7095db84007acc269ca58e3a47fb8264d7d — https://www.gao.gov/assets/gao-12-208g.pdf"
    - "Centers for Medicare & Medicaid Services, Five Whys Tool for Root Cause Analysis, p. 1; sha256:dda6c6a7f8910e9ed4f9f22893f9775c0119cdf9d4cc2bcc2011fabb0b614022 — https://www.cms.gov/medicare/provider-enrollment-and-certification/qapi/downloads/fivewhys.pdf"
    - "IAIS, Insurance Core Principles and ComFrame (December 2024), ICP 14.10.2, PDF p. 173; sha256:a380ef874c62e97932f4151abbb1b4f60623cb8b4171bf3769b2fcdbd32547f9 — https://www.iais.org/uploads/2025/06/IAIS-ICPs-and-ComFrame-December-2024.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Problem Definition.md
---

**Problem Definition** is the stage of an actuarial project in which the actuary finds out what the real problem is and what risks it carries. *Define the Problem* is the first of the three stages of the [[Actuarial Control Cycle|actuarial control cycle]] in the SOA's Fundamentals of Actuarial Practice (FAP) module. *Design the Solution* and *Monitor the Results* follow.

The module's case study reviews a business problem in four steps before any model is defined:

1. **Identify the risks** ([[Risk Identification]]).
2. **Identify the external forces** ([[External Force]]).
3. **Identify the [[Stakeholder|stakeholders]]** and their issues.
4. **Understand the business problem** as it has been defined.

The constraints come next, when the model itself is defined. They include the available data, and the time and money there is for the work.

> [!example]- A pension sponsor asks, "How can we cut this year's contribution?" What might the real problem be? {Example}
> - The request is about the size of one payment.
> - The sponsor may be short of cash this year, or may be unable to bear contributions that swing from year to year.
> - If cash is short, the answer may be a different payment schedule, within what the law allows.
> - If the swings are the problem, the answer may lie in the investments or the plan design.

## Finding the real problem

The module describes identifying risks as looking below the surface, which helps to define the real problem. Two guides from outside actuarial work suggest how to do it.

The U.S. Government Accountability Office's guide to designing evaluations starts from the fact that a first request is often very broad:

- Talk to the person who asked, to find out their priorities.
- Ask what criteria or expectations they will judge the result against.
- Ask other stakeholders how they see the matter.
- Turn the request into questions that are clear, specific and possible to answer with the time and money available.

The **Five Whys** method, described by the U.S. Centers for Medicare & Medicaid Services, starts from the problem and asks why it happened. It asks why again of each answer until it reaches the root cause. Correcting a root cause should stop the problem from coming back.

> [!example]- A health insurer reports that claims rose 12% last year. What should be asked before raising premiums? {Example}
> Membership rose 5%, and the average cost per member rose by the rest.
>
> > [!answer]-
> > - Cost per member rose $1.12/1.05 - 1 = 6.7\%$, so part of the increase is only growth.
> > - The next question is why cost per member rose: price, use of services, or a change in who is insured.
> > - If the new members are older, the question may be whether the rates by age are right, rather than the overall level.

## Why it matters

The later stages work on the problem as defined. A model can calculate correctly and still not help, because it answers a different question. The GAO's guide advises agreeing on the questions with the person who asked before the design is complete.

The definition also has to cover the risks. Suppose an insurer defines the problem of a savings product as "price the expected claims". That leaves out policyholders who surrender early, and the number who do may depend on economic conditions.

> [!trap] Defining the problem as the missing solution
> "We need a new model" states a solution. A question shouldn't assume its own answer. Ask what the present model can't do, and whether a new one would fix it.
