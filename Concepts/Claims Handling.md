---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1gb
  content_hash: sha256:0fc837d92360c6107337d518e64e86ca7fd43b426020a409d9977a4099a8c6aa
  sources:
    - "British Columbia Public Service, Long Term Disability guide and application package, definition of total disability, sha256:df4594d904b77060feff144c6de6f0503248a4f5bf96f546de74c2b15cf76321 — https://www2.gov.bc.ca/assets/gov/careers/forms-tools/all-employees/complete_ltd_guide_and_application_package.pdf"
    - "Québec, 2021, chapter 25, section 102 and following, amending the private-sector privacy act, sha256:d334679d66bc7dc2bc85b0053adba4820410c7de7350ae53335684747518f2e9 — https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/LoisAnnuelles/en/2021/2021C25A.PDF"
    - "Privacy Commissioner of Canada, PIPEDA Case Summary 2005-293, sha256:3cd2a30f8d71cabcbd06c3fd0d8d52509a272c866ef06ba94acd0350e197c0d6 — https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2005/pipeda-2005-293/"
    - "Privacy Commissioner of Canada, PIPEDA Case Summary 2006-348, sha256:c7ed177dc303496a7af0900deb992147142bfb2a8d8b8f10b3053f6a1663ac56 — https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2006/pipeda-2006-348/"
    - "Privacy Commissioner of Canada, PIPEDA Case Summary 2007-383, sha256:31bb32bfffa64b88f15ea258ad0ad847775e619b70622b928adda969d0cb04be — https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2007/pipeda-2007-383/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Claims Handling.md
---
**Claims Handling** is the insurer's claims function: receiving each [[Claim|claim]], investigating it, deciding whether and how much the policy pays, and concluding it. The function has two goals: to keep the promise made in the [[Insurance Policy|insurance policy]] by paying covered losses fairly and promptly, and to support the insurer's profit goal by paying no more than the policy owes and controlling the cost of adjusting.

A claim moves through six activities, worked through one by one in the [[Claims Handling Process|claims handling process]]:

1. **Acknowledge and assign.** The insurer confirms that it received the claim and assigns it to a claims representative with the right authority and expertise. It may set an initial [[Case Reserves|case reserve]] at this stage.
2. **Identify the policy.** The representative confirms that a policy was in force on the date of loss and identifies its coverages, limits, [[Deductible|deductibles]] and endorsements. A question about coverage that emerges here can lead to a reservation of rights letter, which tells the insured that the insurer is investigating without giving up its right to deny coverage later.
3. **Contact the insured.** The representative contacts the insured, or the insured's representative, to explain the process and gather facts.
4. **Investigate and document.** The representative gathers statements, inspects damaged property, collects records and documents every step in the claim file.
5. **Determine cause of loss, liability and loss amount.** The representative applies the [[Coverage Analysis|coverage analysis]] framework to decide whether the cause of loss is covered, whether the insured is legally liable in a liability claim, and the amount owed after limits and deductibles.
6. **Conclude the claim.** The claim is then concluded by payment, by a denial explained in writing, or through negotiation, appraisal, mediation, arbitration or litigation when the parties disagree. Recoveries through [[Salvage and Subrogation|salvage and subrogation]] can reduce the net loss after payment.

The policy is identified and the facts investigated before cause of loss, liability and amount are determined. Settling the amount before confirming coverage risks paying a claim the policy doesn't cover, or waiving a defense. A reservation of rights is not a denial. It tells the insured the insurer may deny coverage later while it continues to investigate.

## Claims personnel

| Claims person | Works for | Typical use |
| :--- | :--- | :--- |
| Staff claims representative | The insurer, as its employee | The insurer's own claims |
| Independent adjuster | An adjusting firm, paid by the insurer by the claim | Remote areas, or after a catastrophe |
| Third-party administrator | Self-insurers, and sometimes insurers | Claims of a self-insured entity |
| Producer | The insurer, under delegated authority | Small claims |
| Public adjuster | The insured, for a fee | Presenting and negotiating the insured's claim against the insurer |

Staff claims representatives are the insurer's employees. Independent adjusters are hired by the claim, often in remote areas or after a catastrophe, and third-party administrators handle claims for self-insurers and sometimes for insurers. Producers may settle small claims under delegated authority, and public adjusters represent the insured against the insurer for a fee.

Claims are handled from the home office, regional offices and branch offices, with each claims person given settlement authority up to a limit. Larger or more complex claims go to more experienced staff or to the home office.

## Measuring claims performance

The closure rate, the share of reported claims that have been closed, is

> $$\text{Closure rate} = \frac{\text{Claims closed}}{\text{Claims reported}}$$

The average paid per closed claim is

> $$\text{Average paid} = \frac{\text{Paid on closed claims}}{\text{Claims closed}}$$

The ratio of adjusting cost to losses is

> $$\text{LAE ratio} = \frac{\text{LAE}}{\text{Losses}}$$

- $\text{LAE}$ is loss adjustment expense: the [[Allocated Loss Adjustment Expense|ALAE]] attributable to a claim, such as defense counsel and experts, and the [[Unallocated Loss Adjustment Expenses ULAE|ULAE]], the claims department's salaries and overhead spread over all claims.

The closure rate and LAE ratio are two of the measures used to judge a claims department, alongside average paid amounts, claims audits and customer satisfaction.

> [!example]- Which of these two claims branches is handling claims better? {Example}
> Two claims branches handle the same line:
>
> | Branch | Reported | Closed | Paid on closed ($) | LAE ($) |
> | :--- | ---: | ---: | ---: | ---: |
> | A | 1,200 | 1,140 | 6,840,000 | 720,000 |
> | B | 1,150 | 920 | 4,600,000 | 460,000 |
>
> > [!answer]-
> > - The closure rates are $1{,}140/1{,}200 = 95\%$ for A and $920/1{,}150 = 80\%$ for B.
> > - The averages paid per closed claim are $6{,}840{,}000/1{,}140 = \$6{,}000$ for A and $4{,}600{,}000/920 = \$5{,}000$ for B.
> > - The LAE ratios are $720{,}000/6{,}840{,}000 = 10.5\%$ for A and $460{,}000/4{,}600{,}000 = 10.0\%$ for B.
> > - Branch B looks cheaper on both average paid and LAE ratio, but it has closed only 80% of its claims.
> > - If the open claims are the larger and harder ones, Branch B's average will rise as they close.
> > - The measures have to be read together, and a claims audit of the open files would show which branch is handling claims better.

## Regulatory compliance

Most U.S. states have unfair claims settlement practices laws, based on an NAIC model act, that prohibit acts such as misrepresenting policy provisions, failing to acknowledge and act promptly on claim communications, refusing to pay without a reasonable investigation, and failing to settle in good faith once liability is reasonably clear ([[Unfair Claims Settlement Practices]]). Claims departments track timeliness, documentation and complaints against these standards, and regulators review files in market conduct examinations ([[State Market Conduct Regulation|market conduct regulation]]). Conduct that breaches the duty of good faith can also expose the insurer to bad faith damages beyond the policy limits.

## Life and disability claims

A death claim has a known amount, so there is usually no loss to measure. The work is to confirm that the death happened while the policy was in force, that the application was truthful, and who should be paid. A disability claim has to be proved again as it goes on, because the benefit stops when the insured recovers.

Ontario's *[Insurance Act](https://www.ontario.ca/laws/statute/90i08)* sets these rules for policies that aren't group insurance:

| | Death claim on a life policy | Claim on a disability policy |
| --- | --- | --- |
| What has to be shown | The death, the age of the life insured, the claimant's right to the money, and the beneficiary's name and age (section 203) | The start of the sickness or disability, the loss it caused, the claimant's right to payment and age (section 300) |
| Time limits for the claimant | Not set by section 203 | Written notice within 30 days and proof within 90 days, or as soon as reasonably possible up to one year |
| Time to pay | Within 30 days of receiving sufficient evidence | First income benefit within 30 days of proof, then at least every 60 days while the disability lasts |
| Checks by the insurer | The application, if the death is in the first two years ([[Policy Form Regulation#Life policies in Canada|contestable period]]) | Medical examinations as often as reasonably needed, and proof that the disability continues |

[Canadian regulators](https://www.ccir-ccrra.org/Documents/View/3450) also expect an insurer to have written claims procedures, tell claimants how long each step usually takes and how their claim stands, and explain a denial in plain language.

The claims department's experience goes back into pricing. A faster or slower approval of claims, or a change in how often disability claims are reviewed, changes the data that the next price is based on.

> [!example]- How should the insurer handle these two claims? {Example}
> 1. A life insured in Ontario dies of a heart attack 14 months after a $\$400{,}000$ policy was issued. The application asked about heart disease and the answer was no. The medical records show treatment for it two years before the application.
> 2. An insured on an individual disability policy stops work on March 1 and sends written notice on March 20. The insurer has the proof of claim on May 10.
>
> > [!answer]-
> > - **Claim 1.** The policy hadn't been in effect for two years during the insured's lifetime, so the insurer can still contest it. If the undisclosed treatment was material to its decision to insure, it can void the contract.
> > - Had the insured died after 30 months, the insurer would have had to prove fraud.
> > - The insurer should tell the beneficiary what it is investigating, and explain any denial in writing.
> > - **Claim 2.** The notice came within 30 days, and the proof within 90 days. If the claim is approved, the first benefit is due within 30 days of May 10, which is by June 9.
> > - The insurer can then ask for proof that the disability continues before each payment.

## Group disability claims

In a group plan the insurer or administrator decides each claim, using evidence from three people. The member describes the condition and the work, the employer confirms the job and earnings, and the physician reports the diagnosis, the treatment and what the member can't do. The adjudicator compares those limits with the plan's **definition of disability**. A diagnosis alone doesn't settle the claim, because two people with the same illness can have different limits and different jobs.

Many long-term plans use two definitions in turn:

| Period | Question for the adjudicator | Main evidence |
| --- | --- | --- |
| Own occupation, often the first two years | Can the member do the duties of their own job? | Medical limits against the duties of the job |
| Any occupation, after that | Can the member do other work that suits their education, training and experience? | Medical limits, a review of other jobs, and what those jobs pay |

A plan may add an earnings test to the second definition. British Columbia's [plan for its public service](https://www2.gov.bc.ca/assets/gov/careers/forms-tools/all-employees/complete_ltd_guide_and_application_package.pdf) asks whether the member could do a job that pays at least 75% of what their old job pays now.

While a claim is open, the adjudicator asks for new medical reports as the condition changes, supports a return to work, and reduces the benefit by income the plan offsets. If the claim is denied or ended, the member is told why and how to appeal.

> [!example]- Does this member still qualify when the definition changes? {Example}
> A plan covers a member's own occupation for 24 months. After that, a member is disabled only if they can't do any suitable job that pays at least 75% of the current pay of their old job. A warehouse worker with a permanent back injury has been paid for 24 months. The old job now pays $\$5{,}200$ a month. A vocational review finds two suitable jobs within the worker's limits, paying $\$3{,}700$ and $\$4{,}100$.
>
> > [!answer]-
> > - The worker still can't do the old job, but that is no longer the question.
> > - The test is $0.75 \times 5{,}200 = \$3{,}900$ a month.
> > - The first job pays less than that, so it doesn't end the claim.
> > - The second pays more. If the worker's education, training and experience fit it, the worker no longer meets the definition and benefits stop.
> > - The insurer should explain the decision and the way to appeal it.

### Claimants' privacy

A disability file holds medical records, which [[Privacy Law|privacy law]] treats as sensitive. The [federal act](https://laws-lois.justice.gc.ca/eng/acts/P-8.6/) and [Québec's private-sector act](https://www.legisquebec.gouv.qc.ca/en/document/cs/P-39.1) both limit what may be collected to what the purpose needs. In Québec, consent to share sensitive information must be express, given for a specific purpose and requested separately from other information.

- **Collection.** Ask for records about the condition claimed, and not the member's whole medical history.
- **The employer.** What it may be told depends on the member's consent. In [a 2005 case](https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2005/pipeda-2005-293/), the member had agreed that the insurer could share its assessment of the claim, his fitness to work and his functional abilities, and sharing them was allowed. In [a 2006 case](https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2006/pipeda-2006-348/), an insurer's employee mentioned a diagnosis to the employer's benefits administrator, and the disclosure was found inappropriate.
- **Benefits administrators.** The federal act also applies to a company that administers claims, as the case below shows.
- **Keeping records.** Restrict access to the people who work on the claim, and destroy the file when it is no longer needed.

In [one case](https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2007/pipeda-2007-383/), an administrator's rehabilitation officer sent the employer's health consultant quotations from a specialist's report. The member had signed a consent that didn't allow it. The Privacy Commissioner found the disclosure inappropriate, although it was made to arrange the member's return to work.

> [!trap] Confusing public and independent adjusters
> Independent adjusters and third-party administrators work for the insurer or self-insurer, while a public adjuster is hired by the insured. Confusing them reverses whose interest the adjuster represents.
