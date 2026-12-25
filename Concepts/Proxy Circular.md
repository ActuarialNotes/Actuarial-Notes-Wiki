---
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:14f153d62ebf5168c631562aa680ff989f41528b8260b1f27debca1b8765a9fe
  sources:
    - "Form 51-102F6, Statement of Executive Compensation, consolidation to June 30, 2015, sections 1.2, 1.3(6), 3.1, 5.1 and 6.1, sha256:5e58346dcd3b55f3cbc6da56ab7f9ef3afe1b93b5168fd2ccff7de8e8909c1a8 — https://www.osc.ca/sites/default/files/2020-09/rule_20150630_51-102f6_unofficial-consolidation.pdf"
    - "National Instrument 51-102, consolidation effective September 22, 2026, sections 9.1 and 9.3.1, sha256:5bfbd04f49bd9125aa09c998ff12749ad231fe096bf07e6c657e3f81341fa53d — https://asc.ca/-/media/ASC-Documents-part-1/Regulatory-Instruments/2026/09/6302928--51-102-NI-Consolidation-Eff-September-22-2026.pdf"
    - "Alberta Securities Commission, instrument page for National Instrument 51-102, which lists the June 30, 2015 consolidation of Form 51-102F6 as current, form sha256:51193327ece73643650de1f2e87a042c1214b8dc76b376145bcfda6b0057d0fe — https://asc.ca/securities-law-and-policy/regulatory-instruments/51-102"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Proxy Circular.md
---

A **Proxy Circular** is the document a corporation's management sends to shareholders with the notice of a meeting, when it asks them to let someone else vote their shares. A *proxy* is that authority to vote. The circular tells shareholders what they will vote on and gives them the facts to decide. For a public company, it is also where [[Executive Compensation|executive pay]] is disclosed.

Under the Canada Business Corporations Act, management must send a form of proxy with the meeting notice, and nobody may ask for proxies on management's behalf without a management proxy circular. A shareholder who campaigns against management generally sends a **dissident's proxy circular**.

## Whose pay is disclosed

Form 51-102F6, the Canadian securities regulators' form, covers the **named executive officers** (NEOs):

1. Anyone who was chief executive officer or chief financial officer during the year.
2. The three most highly paid other executive officers at year-end who earned more than $\$150{,}000$. Pension value and severance are left out of that test.
3. Anyone who would have been in the second group but had left by year-end.

The rules on this page were read in the regulators' consolidation to June 30, 2015. The Alberta Securities Commission still listed it as the current version on December 25, 2026.

> [!example]- Who are the named executive officers at this company? {Example}
> The company has a chief executive, a chief financial officer who was replaced in June, and five other executive officers at year-end. Their total pay, without pension value or severance, was $\$420{,}000$, $\$390{,}000$, $\$310{,}000$, $\$145{,}000$ and $\$140{,}000$. A sixth officer earned $\$350{,}000$ and left in November.
>
> > [!answer]-
> > - The chief executive and *both* people who were chief financial officer during the year are NEOs.
> > - The three highest paid others at year-end earned $\$420{,}000$, $\$390{,}000$ and $\$310{,}000$, all more than $\$150{,}000$.
> > - The officer who left earned $\$350{,}000$, which would have put her in the top three. She is an NEO as well.
> > - The company reports seven people.

## The summary compensation table

For each NEO, the table gives three years of salary, share-based awards, option-based awards, incentive pay not based on shares, pension value and other pay, with a total. Awards are shown at their fair value on the grant date. A discussion explains the goals of the program and how each amount was decided.

## Pension disclosure

The company also shows how the [[Defined Benefit Obligation|defined benefit obligation]] (DBO) for each NEO moved, using the assumptions in its financial statements. The change is split in two:

> $$\text{DBO}_1 = \text{DBO}_0 + \Delta^{\text{comp}} + \Delta^{\text{non-comp}}$$

- $\text{DBO}_0$ and $\text{DBO}_1$ are the obligation at the start and the end of the year.
- $\Delta^{\text{comp}}$ is the **compensatory change**: service cost less the member's own contributions, plan changes, and the effect of pay that differed from the estimate.
- $\Delta^{\text{non-comp}}$ is everything else: interest on the opening obligation, changes in assumptions, and the member's contributions.

The compensatory change is the *pension value* in the summary compensation table. This is the figure an actuary is usually asked for.

> [!example]- What pension value is reported for this executive? {Example}
> In $\$$ thousands, an executive's DBO was 2,400 at the start of the year and 2,430 at the end. Service cost was 130, of which 20 was paid by the executive's own contributions. A larger raise than assumed added 90. Interest was 120. A higher discount rate reduced the DBO by 310.
>
> > [!answer]-
> > - The compensatory change is $(130 - 20) + 90 = 200$, which is reported as pension value.
> > - The non-compensatory change is $120 + 20 - 310 = -170$.
> > - Check: $2{,}400 + 200 - 170 = 2{,}430$.
> > - Reporting the total change of 30 would hide most of what the executive earned.

## Payments on leaving

The circular describes each contract or plan that would pay an NEO on resignation, dismissal, retirement or a change in control. It gives the triggers, how the payment is decided, any conditions such as a promise not to compete, and an estimate of the extra amount. The estimate assumes that the event happened on the last business day of the year, at that day's share price.

> [!trap] Reporting the drop in the obligation as negative pay
> A higher discount rate can shrink an executive's obligation in a year when the pension earned was large. The effect of the discount rate is non-compensatory and never reduces the pension value.
