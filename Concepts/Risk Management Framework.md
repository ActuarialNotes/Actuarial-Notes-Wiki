---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:d133d8808457e05c460361c5293070f676163af9502033d1940f3d4def8405ef
  sources:
    - "IAIS, ICPs and ComFrame (November 2026), standard 8.1, sha256:3a1bfb840780f8b40b51e60190c360d6702e329ef94c08aaa3ba1a48898ec350 — https://www.iais.org/uploads/2026/11/IAIS-ICPs-and-ComFrame-November-2026.pdf"
    - "IAA, Note on ERM for Capital and Solvency Purposes (2009), sections 2, 5, sha256:df5d8adc95bf28ef134f5356304d72cf90a5822d1462b269e1d1722d63127e20 — https://actuaries.org/app/uploads/2025/04/Note_on_ERM.pdf"
    - "OSFI, Corporate Governance Guideline (2018), Risk Committee; Chief Risk Officer, sha256:ae12d81b9fbca0f8c1ce4e5f828935b11dfba046d5f1c66ab96a06ddf3ac7182 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/corporate-governance-guideline-2018"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Risk Management Framework.md
---

A **Risk Management Framework** is the set of policies, responsibilities, processes and reports through which an insurer manages all of its risks. The [[Risk Management Process|risk management process]] is the cycle of steps that people carry out, and the framework is what makes sure that the steps are carried out, by whom and within what bounds.

The IAIS's core principles for insurance supervision ask every insurer to have at least the first three of these parts:

| Part | What it settles |
| --- | --- |
| **Strategy** | The [[Risk Appetite|risk appetite]], set to fit the business strategy |
| **Policy** | How each material risk is managed within the appetite, and who is responsible |
| **Response to change** | How the insurer notices a change in its [[Risk Profile|risk profile]] and acts in time |
| **Process** | How risks are identified, assessed, monitored, mitigated and reported |
| **Review** | How the framework itself is checked and improved |

> [!example]- Which parts of a framework does this insurer lack? {Example}
> A life insurer has a board-approved risk appetite and a clear policy for each risk. Its limits date from five years ago. Since then it has begun to sell long-term guarantees, and nobody was asked to look at the limits again.
>
> > [!answer]-
> > - It has a strategy and policies.
> > - It lacks a way to respond to change. The new product altered its risk profile, and nothing led to a new assessment.
> > - It lacks a regular review, which would have found limits that were five years old.
> > - A new product should be assessed for risk before it is sold, and the limits updated at the same time.

## Who does what

OSFI's 2018 *Corporate Governance* guideline divides the work for a federally regulated insurer:

| Who | Role |
| --- | --- |
| Board | Approves the strategy, the risk appetite framework and the internal control framework, and challenges management |
| Board risk committee | Oversees risk management across the enterprise. All its members are non-executives |
| Senior management | Carries out the board's decisions and runs the insurer |
| Chief risk officer | Heads the risk function, which identifies, measures, monitors and reports risks independently of the business lines |
| Internal audit | Gives the board an objective view of whether controls work |

The [[Three Lines of Defense|three lines]] describe the same division from the side of the business: those who take a risk own it, a second group oversees them, and internal audit checks both.

> [!example]- Which of these arrangements breaks the division of roles? {Example}
> 1. The board approves each reinsurance treaty before it is signed.
> 2. The chief risk officer's bonus depends on sales of annuities.
> 3. The risk committee meets the chief risk officer without the chief executive present.
>
> > [!answer]-
> > - 1 does. The board sets the appetite and oversees, and management decides on single transactions within it.
> > - 2 does. The chief risk officer is meant to be independent of the business lines, and OSFI expects the pay not to be tied to their revenue.
> > - 3 does not. The chief risk officer should have unfettered access to the board or its committee.

## The feedback loop

A framework takes in information about how risks are changing and uses it to alter policies, limits and [[Risk Mitigation|mitigation]]. The International Actuarial Association's note on ERM gives three kinds of information:

- **Looking back:** unexpected losses, control failures and incidents.
- **The present:** movements in key risk indicators.
- **Looking forward:** risk assessments that allow for new plans and outside events, including [[Emerging Risk|emerging risks]].

> [!example]- How would the loop work when surrenders rise? {Example}
> A life insurer's surrender rate is an indicator with a trigger of 6% a year. It reaches 6.8%, while competitors offer higher interest rates.
>
> > [!answer]-
> > - The breach is reported to the risk function and to the owner of the product.
> > - They find the cause and assess the effect on liquidity and profit, including a further rise in rates.
> > - Management acts, for example by holding more liquid assets or changing the rate it credits.
> > - The risk function checks the result, and the insurer updates its trigger and its scenarios with what it learned.

## Proportion

A framework fits the nature, scale and complexity of the insurer. A small insurer may join its audit and risk committees and use simple measures. A global group needs common definitions and systems so that risks from many companies can be added together.

> [!trap] Mistaking documents for a framework
> A policy that nobody uses changes nothing. The test is whether decisions on products, investments and pay are made with the risk appetite in view.
