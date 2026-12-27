---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:4ed47bae0bd0139dda1cefc576e70e53fb74c9322b020ea0470e1378fab5e0df
  sources:
    - "CIA, Risk Appetite practice resource document (Nov 2021), pp. 16-17 (section 6.3), sha256:6385094e6fb8cdc32c39ab9a712e53f46f180ed7abe1249423cf2924ee56119c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35931&fid=16289"
    - "OSFI, Guideline E-19, Own Risk and Solvency Assessment, Monitoring and Reporting, sha256:fc75a7cc09738606e39c12d1f0464dbcdad0d32829e2fc120edf99927c59f2a5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/own-risk-solvency-assessment"
    - "OSFI, Corporate Governance guideline (2018), risk reporting to the board, sha256:c60a05ed78040ecbdb8fe6182dc63b9d8f4f5e39272faad1805a47c9eaa7509a — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/corporate-governance-guideline-2018"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Risk Reporting.md
---

**Risk Reporting** is the regular communication of an organization's risks, measured against its [[Risk Appetite|risk appetite]], [[Risk Tolerance|tolerances]] and [[Risk Limit|limits]], to the people who must decide or oversee. [[Risk Monitoring|Monitoring]] finds the facts, and reporting puts them before someone who can act.

The content changes with the reader:

| Reader | What the report is for |
| --- | --- |
| Risk owner | Every measure for the risks they own, often and in detail |
| Senior management | Trends, breaches, capital against its targets and the actions under way |
| Board or its risk committee | Whether the insurer is within its appetite, the largest risks and the decisions needed |
| Regulator | The insurer's own assessment, such as its [[ORSA]] |

## A good report

The CIA's guide to risk appetite asks that a report be comprehensive, at the right level of detail for its reader, accurate, auditable, consistent with other management information, and forward-looking under both normal and stressed conditions.

> [!example]- What should the chief risk officer change in this board report? {Example}
> A 70-page report lists 240 measures in alphabetical order. The one breached limit, on a single reinsurer, is on page 52. All figures are at the last year end. The capital ratio shown differs from the one in the financial report, with no explanation.
>
> > [!answer]-
> > - Lead with the breach, its size, its owner and the plan to end it.
> > - Cut the detail to the measures the board oversees, and leave the rest with the risk owners.
> > - Add the outlook, including the result of a stress such as the failure of that reinsurer.
> > - Reconcile the capital ratio with the financial report, or explain the difference.

## Reporting to the board

OSFI's 2018 *Corporate Governance* guideline expects the chief risk officer to report regularly to the board, or its risk committee, on the insurer's risks against its appetite and limits. Where a limit is breached, the plan to deal with it is communicated to the board as well.

> [!example]- How should each of these four measures be shown to the board? {Example}
> | Measure | Limit | Last quarter | This quarter |
> | :--- | ---: | ---: | ---: |
> | Net 1-in-200 catastrophe loss, % of capital | At most 15% | 12% | 16% |
> | Largest reinsurer, % of recoverables | At most 30% | 22% | 28% |
> | [[MCT]] ratio | At least 190% | 215% | 214% |
> | Equities, % of invested assets | At most 12% | 11% | 9% |
>
> > [!answer]-
> > - Catastrophe loss: exceeding and getting worse. It goes first, with an owner and a plan.
> > - Largest reinsurer: within the limit but 2 points from it after a 6-point rise, so it is flagged as deteriorating.
> > - MCT ratio: acceptable, with no real change.
> > - Equities: acceptable and moving away from the limit, so one line is enough.

## The ORSA report

Under OSFI's Guideline E-19, an insurer documents its ORSA in a report at least once a year, and more often if its [[Risk Profile|risk profile]] or appetite changes. Senior management's regular reports should let it:

- judge the level and trend of material risks and their effect on capital
- judge how sensitive and reasonable the main assumptions are
- decide whether the insurer holds enough capital against its targets
- assess future capital needs.

> [!trap] Reporting only what can be measured
> Reputational and strategic risks often have no number, so they drop out of a report built from measures alone. Describe them in words beside the measured risks.
