---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:32a3eb3ff0c3b934c2fa868c379c5cf79e50c41b313d1cf030c12b1921423c3f
  sources:
    - "Ontario, Drug Interchangeability and Dispensing Fee Act, R.S.O. 1990, c. P.23, ss. 4 and 7, sha256:a113a2b467aeb1bf3a22bd54af1e9415f47675de7cb4c8d7f3f1dd7fef81e899 — https://www.ontario.ca/laws/docs/90p23_e.doc"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Drug Substitution.md
---

**Drug Substitution** is the replacement of a prescribed drug by another that costs less, by the pharmacist or under the rules of a drug plan. It is a main tool of cost control in a [[Pharmacy Benefit|drug plan]].

Three kinds differ in how close the substitute is to the original:

| Kind | The substitute | Who decides |
| :--- | :--- | :--- |
| Generic | The same active ingredient, strength and form, from another manufacturer | The pharmacist, or the plan's rule |
| Biosimilar | A highly similar version of a biologic drug | The prescriber, often after the plan ends cover of the original |
| Therapeutic | A different ingredient that treats the same condition | The prescriber must change the prescription |

> [!example]- Which kind of substitution is each of these? {Example}
> - A pharmacist fills a prescription for a brand-name statin with another maker's version of the same molecule. This is **generic** substitution.
> - A plan stops paying for an original insulin and pays for a highly similar one. This is a **biosimilar** switch.
> - A plan asks the doctor to try an older blood pressure drug from another class first. This is **therapeutic** substitution.

## The pharmacist's rules

Provincial law decides what a pharmacist may do. In Ontario, the *Drug Interchangeability and Dispensing Fee Act* works this way:

- The provincial formulary lists products designated as **interchangeable**.
- A pharmacist may dispense an interchangeable product in place of the one prescribed, and must do so if the patient asks for it.
- The pharmacist must tell the patient about the right to ask for it.
- A prescriber's written direction of no substitution must be followed.
- When an interchangeable product is supplied, its price is limited to that of the least expensive one in the pharmacy's stock. The limit doesn't apply if the patient asks for a particular product, or if the prescription says there must be no substitution.

The Act covers interchangeable products only, and does not authorize a pharmacist to make a therapeutic substitution.

## The plan's rules

A plan can limit what it pays, whatever is dispensed.

- **Regular generic substitution** pays up to the generic price, unless the prescriber writes that there must be no substitution.
- **Mandatory generic substitution** pays up to the generic price in every case, sometimes with an exception for a proven medical reason.
- **Therapeutic (reference) pricing** pays up to the price of a chosen drug in the class.

With $c$ the plan's coinsurance, $P_B$ the brand price and $P_G$ the generic price, a mandatory plan pays $c\,P_G$. A member who insists on the brand pays

> $$P_B - c\,P_G$$

> [!example]- What do the plan and the member pay under each rule? {Example}
> A brand-name drug costs $\$120$ and its generic $\$45$. The plan pays 80%. The prescriber has written "no substitution" at the member's request, and the member takes the brand.
>
> > [!answer]-
> > - With no substitution rule, the plan pays $0.80 \times 120 = \$96$ and the member $\$24$.
> > - Under regular generic substitution the prescriber's note is accepted, so the result is the same.
> > - Under mandatory substitution the plan pays $0.80 \times 45 = \$36$ and the member $120 - 36 = \$84$.
> > - A member who takes the generic pays $0.20 \times 45 = \$9$.

## Public plans

Public drug plans use the same tools. Ontario's pays the lowest listed price among interchangeable products. Provinces have moved patients from original biologics to biosimilars by ending cover of the original for most users. A private plan that does not follow can receive claims from people the public plan no longer covers for the original drug.

> [!trap] Assuming the prescriber's note binds the plan
> "No substitution" tells the pharmacist what to dispense. Whether the plan pays the brand price depends on the plan's own rule, and under mandatory substitution it does not.
