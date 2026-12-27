---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us
  content_hash: sha256:c51a0ca271f36b7adcccf9470b2ed085e9db04e02046b78383c0c7e73298e905
  sources:
    - "Federal Rules of Civil Procedure, Rule 23(a), (b)(3), (c)(2), (c)(3) and (e), sha256:848b4a4a20bd575075cc7a03503b84063ceed7a0cd6dfd8727605b88def50f49 — https://www.govinfo.gov/content/pkg/USCODE-2023-title28/pdf/USCODE-2023-title28-app-federalru-dup1-rule23.pdf"
    - "28 U.S.C. § 1332, § 1332(d)(2), (5) and (6), sha256:b8746a7e5fa99850b433edddb3a3bcb43ee74fee7a5a058e3edc201f6988cf7b — https://www.govinfo.gov/content/pkg/USCODE-2023-title28/pdf/USCODE-2023-title28-partIV-chap85-sec1332.pdf"
    - "British Columbia, Class Proceedings Act, RSBC 1996 c. 50, s. 4(1), sha256:fa273e307fac523c08d2d661095a5d9dbab7e082ce8b4133829c7576eb2d45bf — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96050_01"
    - "Law Commission of Ontario, Class Actions, 2019, PDF pages 13, 22 to 24, 47, 54, 86 and 134, sha256:0e72f7c026ddef317c52d491c20d58808fa11f93cf77f50a5b9bd9c88d8ba0be — https://www.lco-cdo.org/wp-content/uploads/2019/07/LCO-Class-Actions-Report-FINAL-July-17-2019.pdf"
    - "SOA, Tort Law study note, section 6.2, PDF pages 63 to 65, sha256:5316698581bb73d51dbcfb9a74ea92254fed6fc2b018253e2b26abc346ca2a6f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-tort-law.pdf"
    - "Allstate Insurance Company, 2025 statutory notes, PDF pages 47 and 48, sha256:a5e27827a681eccff1593a306558d276acd3525b6fe814dc6ca82fa1022c4f50 — https://www.allstatecorporation.com/resources/allstate/attachments/about/2025-4th-quarter-aic-quarterly-statutory-info.pdf"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques, PDF page 201, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
    - "CIA, Financial Condition Testing educational note, PDF page 48, sha256:5502a6c0c143d68852377d0e92c15559af43b28ed56481dd75c4faf5edf5d3e0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36179&fid=16915"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Class Action.md
---

![[Media/Figures/Class_Action.svg|340]]

A **Class Action** is a proceeding in which one representative plaintiff sues on behalf of a class of people with common claims, binding every class member who does not opt out. It turns many claims too small to litigate individually into a single action large enough to litigate, and it exposes an insurer to a practice rather than to an event.

A class action must first be certified. A court in British Columbia, for example, certifies it only if it finds:

1. Pleadings that disclose a cause of action.
2. An identifiable class of two or more people.
3. Common issues.
4. That a class proceeding is the preferable procedure.
5. A suitable representative plaintiff.

These are in section 4 of the province's [Class Proceedings Act](https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96050_01). Certification decides whether the case goes on as a class action. It doesn't decide who wins. The [Law Commission of Ontario](https://www.lco-cdo.org/wp-content/uploads/2019/07/LCO-Class-Actions-Report-FINAL-July-17-2019.pdf) estimated in 2019 that about 73% of Ontario's contested certification motions had succeeded at least in part. Of 30 Ontario cases decided on their merits, 16 favoured the class.

## Class actions against insurers

An insurer can be sued over a practice it applies to many policyholders, since the shared practice gives the class its common issues. Allstate's [notes to its 2025 statutory statements](https://www.allstatecorporation.com/resources/allstate/attachments/about/2025-4th-quarter-aic-quarterly-statutory-info.pdf) describe class actions, most of them not certified, over:

- deducting depreciation on labour and sales tax from homeowners claims,
- underpaying total-loss vehicle claims,
- the limits paid under uninsured and underinsured motorist coverage,
- collecting and using data on driving behaviour.

A liability insurer can also be involved through a policyholder that is the defendant. For example, [[Directors and Officers Liability Insurance|directors and officers insurance]] can cover a company sued by its shareholders. Securities cases were the most common class actions filed in Ontario from 1993 to early 2018, at 16%, followed by competition and product liability cases at 15% each.

## Reserving a class action

A class action is hard to reserve for three reasons:

1. **Its average claim isn't comparable with others.** [[Estimating Unpaid Claims Using Basic Techniques (Friedland - 2010)|Friedland]] warns that averaging slip-and-fall claims with a class action that groups thousands of injured people gives a figure with little meaning.
2. **The result depends on court decisions.** Allstate's note says that the outcome of its cases can't be predicted, and that an unfavorable one could cost more than the amount it has accrued.
3. **It can reach back.** The CIA's guidance on [[CIA Educational Note - Financial Condition Testing (2023)|financial condition testing]] lists class actions that take effect retroactively as an adverse scenario for the liability for incurred claims.

> [!example]- How should this class action be reserved? {Example}
> An insurer is a defendant in a certified class action alleging it improperly deducted depreciation on $60{,}000$ replacement-cost claims over six years. The average alleged underpayment is $\$1{,}400$. Counsel assesses a $35\%$ probability that liability is established and estimates that, if it is, $70\%$ of class members would ultimately be paid.
>
> > [!answer]-
> > - The maximum exposure is $60{,}000 \times \$1{,}400 = \$84{,}000{,}000$.
> > - If liability is found, the payout is $0.70 \times \$84{,}000{,}000 = \$58{,}800{,}000$.
> > - The expected value is $0.35 \times \$58{,}800{,}000 = \$20{,}580{,}000$, plus defence costs, which are payable whatever the outcome and material in an action of this size.
> > - The outcome is about $\$0$ with probability $0.65$ and $\$59$ million with probability $0.35$, so the $\$20.6$ million expected value will never actually be paid, and the actuarial report should say so.
> > - There is no triangle for this. The estimate is legal judgement quantified, and it should be labelled as such.
> > - The [[Risk Adjustment for Non-Financial Risk|risk adjustment]] should be large, because a confidence level derived from a smooth distribution would badly understate a binary $\$59$ million exposure.
> > - If $\$59$ million would threaten the [[MCT]] ratio, the case also belongs in the [[FCT]] as an adverse scenario.

## Class actions in Canada

Quebec introduced class actions in 1978 and Ontario in 1992, and every Canadian jurisdiction now permits them. They are less common than in the United States, although Ontario averaged more than 100 new cases a year in the years before 2018. Class actions are among the [[Tort Litigation|tort litigation]] trends an actuary follows.

The rules differ by province. In the Law Commission of Ontario's 2019 comparison:

- **Evidence needed for certification.** Quebec asks for the least, then Ontario, then British Columbia and Alberta. The U.S. federal rule is the most rigorous.
- **Legal costs.** In Ontario the losing side normally pays part of the winner's costs. In British Columbia each side normally bears its own from the certification application on. Quebec limits costs to a modest tariff.

Canadian law permits contingency fees with few restraints, much as U.S. law does. The history and the comparison with the United States are in section 6.2 of the study note [[Tort Law – Topics for General Insurance Actuaries (SOA - 2025)|Tort Law]].

## Class actions in the United States

[Rule 23](https://www.govinfo.gov/content/pkg/USCODE-2023-title28/pdf/USCODE-2023-title28-app-federalru-dup1-rule23.pdf) of the Federal Rules of Civil Procedure governs class actions in federal court. Every class must meet four conditions:

1. The class is so numerous that joining all its members as parties is impracticable.
2. There are questions of law or fact common to the class.
3. The representative parties' claims or defenses are typical of the class's.
4. The representative parties will fairly and adequately protect the interests of the class.

The action must also be one of the types the rule allows. In one of them, the court must find that the common questions predominate over questions affecting only individual members, and that a class action is superior to the other ways of deciding the dispute. Members of this type of class are sent notice and may ask to be excluded, and the judgment binds those who don't. A certified class's claims can be settled only with the court's approval.

State courts hear class actions under their own rules. A federal court can also hear one if the class has at least 100 members, more than $\$5$ million is in dispute and any plaintiff class member is a citizen of a different state from any defendant ([28 U.S.C. § 1332(d)](https://www.govinfo.gov/content/pkg/USCODE-2023-title28/pdf/USCODE-2023-title28-partIV-chap85-sec1332.pdf)).

> [!trap] Reading the expected value as a central estimate
> A class action's expected value is a probability-weighted average of a near-zero outcome and a large one. Neither outcome is near the expected value, so state the two outcomes and their probabilities beside it.
