---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us
  content_hash: sha256:d5f7fd3953b929d4278c6d70f6d1868ba7810ad936efaceb44f35215f1ff4151
  sources:
    - "Insurance Companies Act (Canada), Department of Justice XML, ss. 357, 360(2), 363, 364, 369 and 370(2), sha256:cbada01408adbdfa3a30b676e395f64f87ac7d5c9bd68ab7209b1eded9e077f1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-11.8.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Duty to Report.md
---

![[Media/Figures/Duty_to_Report.svg|340]]

The **Duty to Report** is the [[Appointed Actuary]]'s statutory obligation under the [[Insurance Companies Act]] to report any matter that, in the actuary's opinion, has material adverse effects on the financial condition of the insurer and requires rectification. The report goes to ([Insurance Companies Act](https://laws-lois.justice.gc.ca/eng/acts/I-11.8/FullText.html), s. 369):

1. **The CEO and CFO**, in writing.
2. **The directors**, who get a copy at once.
3. **[[OSFI]]**, which gets a copy if, in the actuary's opinion, suitable action is not being taken. The actuary tells the directors that it was sent.

Only the step to OSFI depends on what the company does about the matter. What the actuary may not do is stop when an answer is unsatisfactory.

> [!example]- What does the Appointed Actuary do when the CFO refuses this correction? {Example}
> In November the Appointed Actuary concludes that a contract booked as reinsurance does not transfer significant [[Risk Transfer|insurance risk]] and must be accounted for as a deposit. Correcting it would reduce [[Capital Available]] by $\$45$ million and take the [[MCT]] ratio from $166\%$ to $141\%$, below the $150\%$ supervisory target. The CFO responds that the auditors are comfortable and no change will be made.
>
> > [!answer]-
> > - The matter was raised with the CFO, and the answer that no change will be made is a decision, not a resolution.
> > - A $25$-point overstatement of the capital ratio, taking it from above the supervisory target to below it, is a material adverse effect on financial condition, and it requires rectification.
> > - The actuary therefore reports in writing to the CEO and CFO and sends the directors a copy at once, setting out the risk transfer analysis, the $\$45$ million effect and the resulting ratio.
> > - The auditors' comfort does not settle it, because section 369 turns on the actuary's own opinion.
> > - If suitable action is not taken, the actuary must send OSFI a copy of the report and tell the directors.
> > - Independently of the escalation, if the financial statements reflect the contract improperly, the actuary cannot give an unqualified [[Statement of Actuarial Opinion]].

## The trigger

The trigger is a matter that, in the actuary's opinion, has material adverse effects on the financial condition of the company and requires rectification. It is not limited to reserve deficiencies. An improperly accounted reinsurance contract, a projected [[MCT]] breach, a data failure that prevents a reliable valuation, or a governance failure preventing the actuary from doing the work can all qualify.

## Civil immunity

Section 370 of the [Insurance Companies Act](https://laws-lois.justice.gc.ca/eng/acts/I-11.8/FullText.html) protects the actuary from civil liability for a report of adverse matters made in good faith. Without it, the duty would expose the actuary to suit by the company they are required to report on. It does not protect an actuary who says nothing.

## Resignation and the successor actuary

The company must notify OSFI of a change in the appointment. An actuary who resigns or is removed shall give the directors and OSFI a written statement of the circumstances and reasons (s. 363), which makes a dismissal over a valuation disagreement visible.

A new actuary may not accept the appointment before requesting and receiving that statement, unless no reply comes within 15 days (s. 364). An appointment that breaks this rule is void.

> [!trap] Resigning to avoid reporting
> Resigning does not keep the matter quiet. The actuary must still give the directors and OSFI the reasons in writing.
