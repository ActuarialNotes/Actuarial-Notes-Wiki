---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:55b53ef55db8a1ef50e6c089a50acaeaaf24d8e835facc7f94b4b6556ccc291c
  sources:
    - "Justice Canada, Canada Labour Code, R.S.C. 1985, c. L-2, ss. 239.2 and 256, sha256:91159c8df7dadc1815582a3349893dbc4c01a5c56aaf665c67a331d6379ad73e — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/L-2.xml"
    - "Assuris, home page — https://assuris.ca/"
    - "CLHIA, Guideline G4, Coordination of Benefits, sha256:965f5c51321ea5a79b1be2baab85f9844f1e5e68a74399f85145c28fb1ae6491 — https://edge.sitecorecloud.io/canadianlif6db0-clhiae7ca-prodc652-d83e/media/Project/CLHIA/CLHIA/Documents/Public/Guidelines/en/G4.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Self-Insurance.md
---

**Self-Insurance** is an arrangement in which an organization pays its own losses from its own funds instead of paying an insurer a premium to take the risk. An employer that self-insures a benefit plan promises the benefits itself and pays the claims as they fall due, or sets money aside for them.

The self-insurer saves the insurer's risk charge and profit, and keeps the money until claims are paid. It takes on the variation in claims, so self-insurance suits losses that are frequent, small and predictable for its size.

> [!example]- Which benefits should an employer with 600 members self-insure? {Example}
> - Dental and short-term disability claims are frequent and small, so 600 members make the yearly total predictable. They suit self-insurance.
> - Drug claims are mostly small, but one specialty drug can cost more than all the others together. They can be self-insured with [[Stop-Loss Insurance|stop-loss insurance]].
> - Life insurance claims are rare and large. In most years 600 members have no death or one, so the cost swings widely and is better insured.
> - Long-term disability claims are rare and can run to age 65. The promise is also only as good as the employer, so it is better insured, and a federally regulated employer must insure it.

## Administrative services only

Under an **administrative services only (ASO)** contract, an insurer or another administrator pays the claims with the employer's money and charges a fee. The plan member may see the insurer's name on the card and the claim form, but the insurer has not promised the benefit.

Compared with an insured plan, the employer's yearly cost is

> $$\text{ASO cost} = \text{claims paid} + \text{fees} + \text{stop-loss premium}$$

An insured premium also includes a charge for risk, and a reserve for claims incurred but not yet reported. An employer moving from insured to ASO pays few claims in the first weeks, because claims incurred before the change belong to the insurer. It owes the claims run-off when it ends the plan.

> [!example]- What does the change to ASO save in this employer's first year? {Example}
> An employer's insured dental premium is $\$500{,}000$. It expects claims incurred in a year of $\$420{,}000$, of which 8% are paid after the year ends. The ASO fee is 6% of claims paid.
>
> > [!answer]-
> > - Claims paid in the first year are $420{,}000 \times 0.92 = \$386{,}400$.
> > - The fee is $0.06 \times 386{,}400 = \$23{,}184$.
> > - The first-year cost is $386{,}400 + 23{,}184 = \$409{,}584$, which is $\$90{,}416$ below the premium.
> > - Of that saving, $\$33{,}600$ is only the claims not yet paid. The employer still owes them.
> > - In a steady year the cost is $420{,}000 \times 1.06 = \$445{,}200$, a saving of $\$54{,}800$.

## Legal position in Canada

A self-insured plan is a promise by the employer, so insurance law does not protect its members the way it protects insured ones.

- No insurer owes the benefit. If the employer becomes insolvent, disabled members can be left as creditors of the employer.
- Assuris, which protects policyholders of a failed life insurer, covers insurance policies and not an employer's promise.
- Human rights, employment and [[Privacy Law|privacy law]] apply to the plan whether or not it is insured.
- The CLHIA's guideline on [[Coordination of Benefits|coordination of benefits]] applies to insured and uninsured plans alike.

Section 239.2 of the *Canada Labour Code*, added in 2012, requires an employer under federal jurisdiction, such as a bank, an airline or a telecommunications company, to insure any long-term disability plan it provides with an insurer licensed under provincial law. An employer that breaks the rule can be fined up to $\$250{,}000$. People already receiving benefits when the section came into force could stay in the uninsured plan.

> [!trap] Reading an insurer's name on the claim form as insurance
> Under an ASO contract the insurer processes claims and the employer pays them. Whether a member is insured depends on who promised the benefit, which the plan's description has to say.
