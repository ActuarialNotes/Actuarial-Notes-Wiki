---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:b6aa716734330cd4b1c622fd9ca1d88dca56413bfe1ddf49f03fc0c2be8f20c6
  sources:
    - "CIA, Risk Appetite practice resource document (Nov 2021), pp. 16-17, 21 (sections 6.3-6.4), sha256:6385094e6fb8cdc32c39ab9a712e53f46f180ed7abe1249423cf2924ee56119c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35931&fid=16289"
    - "OSFI, Corporate Governance guideline (2018), risk management oversight, sha256:c60a05ed78040ecbdb8fe6182dc63b9d8f4f5e39272faad1805a47c9eaa7509a — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/corporate-governance-guideline-2018"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Risk Monitoring.md
---

**Risk Monitoring** is the regular comparison of an organization's actual risks with its [[Risk Appetite|risk appetite]], [[Risk Tolerance|tolerances]] and [[Risk Limit|limits]], so that a breach or a worsening trend is found in time to act. It follows [[Risk Assessment|risk assessment]] and [[Risk Mitigation|mitigation]] in the [[Enterprise Risk Management|ERM]] cycle, and [[Risk Reporting|risk reporting]] carries its findings to the people who decide.

Each risk that matters needs five things settled in advance:

| Question | Example: net catastrophe exposure |
| --- | --- |
| What is measured? | The 1-in-200-year net loss as a percentage of capital |
| Against what? | A limit of 15%, with an early warning at 13% |
| How often? | Every quarter, and before any large new treaty or account |
| Who owns it? | The head of underwriting |
| What happens on a breach? | Escalation to the chief risk officer and a plan to return within the limit |

How often a measure is taken depends on how fast the risk moves. The CIA's guide to risk appetite notes that some risks are checked monthly or quarterly and others in close to real time.

## Status and outlook

A measure is judged on where it stands and on where it is going. The sample dashboard in the CIA's guide gives each limit both an assessment (acceptable, monitoring or exceeding) and an outlook (improving, unchanged or deteriorating).

> [!example]- What status and outlook should this catastrophe measure be given? {Example}
> The 1-in-200-year net loss was 10.0%, 11.2%, 12.6% and 14.1% of capital at the last four quarter ends. The early warning is 13% and the limit is 15%.
>
> > [!answer]-
> > - At 14.1%, the measure is above the warning and below the limit, so its status is monitoring.
> > - It rose by 1.2, 1.4 and 1.5 points, so the outlook is deteriorating.
> > - Another rise of 1.5 points would take it to 15.6%, a breach by the next quarter end.
> > - The owner should act now, for example by slowing growth in the peak zone or buying more [[Reinsurance|reinsurance]].

## When a limit is breached

A breach is identified, escalated and reported, and a plan brings the exposure back. Some limits allow a **cure period**, a set time in which to return within the limit. OSFI's 2018 *Corporate Governance* guideline expects the plan for a breach to be communicated to the board. Internal audit checks that breaches are being found, escalated and reported on time.

> [!example]- Which part of monitoring failed in each of these cases? {Example}
> 1. A reinsurer's share of recoverables passed its limit in March. The report showed it, but nobody was named to deal with it.
> 2. An insurer checks its foreign currency position once a year, and a new branch doubled it in a month.
> 3. A cyber exposure report has read "acceptable" for three years against a limit set before the insurer sold cyber cover.
>
> > [!answer]-
> > - Case 1: ownership and escalation. The measure and the limit worked.
> > - Case 2: frequency. The position can move faster than it is checked.
> > - Case 3: the limit itself is out of date. Limits are reviewed when the business changes, as well as on a fixed cycle.

A [[Key Risk Indicator]] adds an earlier signal, because it follows the causes of a risk and not only its size.
