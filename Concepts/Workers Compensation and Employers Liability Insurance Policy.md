---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5b311c44344097efd4224b8d76c48cb1dc65711ba27929d09e5e48cbabe2506a
  sources:
    - "General Insurance: U.S. Policies and Coverages (SOA study note GI-302, May 2025), section 9, sha256:e710307fdd99bb5b8d1f534597eae47a161787c3052c94806455c5b81a1db61d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-302-study-note-us-policies.pdf"
    - "WC 00 00 00 C (Ed. 1-15), Workers Compensation and Employers Liability Insurance Policy (North Carolina Rate Bureau copy), sha256:859f3b76b855df640165823d0b23014c8393b22c8fe86c943e81718110794050 — https://webha.ncrb.org/Portals/0/ncrb/workers%20comp%20services/WC%20Endorsements/WC_00_00_00_C.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Workers Compensation and Employers Liability Insurance Policy.md
---

A **Workers Compensation and Employers Liability Insurance Policy** is the standard United States policy that pays an employer's obligations for employees hurt or made ill by their work. It combines two coverages, because the [[Workers Compensation Insurance|workers compensation]] law answers most injury claims but not all of them. One policy form is used across the country, and it takes its benefits from each state's law. It consists of the **information page**, a general section, six parts and any endorsements:

| Part | What it does |
| --- | --- |
| General section | Says what makes up the contract, who is insured, and what "state" and "workers compensation law" mean |
| One: Workers compensation | Pays the benefits the law requires, with no dollar limit |
| Two: [[Employers Liability Insurance]] | Pays damages the employer owes outside the compensation law, up to the limits, and defends the employer |
| Three: Other states | Extends the policy to work begun in listed states after it starts |
| Four: Duties if injury occurs | Tells the employer what to do after an injury |
| Five: Premium | Says how the premium is calculated, estimated and audited |
| Six: Conditions | Inspection, long-term policies, transfer, cancellation and who acts for the insureds |

> [!example]- Which part of the policy answers each question? {Example}
> 1. A machinist loses a finger. Who pays the medical bills and the scheduled benefit?
> 2. The machinist's wife sues the employer for loss of companionship.
> 3. The machinist sues the maker of the press, and the maker sues the employer for a share.
> 4. The insurer asks for payroll records eight months after the policy began.
> 5. The employer pays the machinist \$5,000 of its own accord and asks for it back.
>
> > [!answer]-
> > - Question 1: Part One. The state's law sets the benefits, whoever was at fault.
> > - Questions 2 and 3: Part Two. Neither claimant is limited to the compensation law's benefits.
> > - Question 4: Part Five. The insurer has the right to audit the records.
> > - Question 5: Part Four. A payment the employer takes on voluntarily is at its own cost.

## Information page

The information page does the work of a declarations page:

| Item | Content |
| --- | --- |
| 1 | The insured, its type of organization, and workplaces other than its mailing address |
| 2 | The policy period |
| 3.A | States where Part One applies |
| 3.B | Limits for Part Two: each accident, disease policy limit and disease each employee |
| 3.C | Other states for Part Three |
| 3.D | Endorsements and schedules |
| 4 | Classifications, estimated payroll, rates, estimated premium, minimum premium and expense constant |

## Part One and Part Two

Part One pays medical costs, disability income after a waiting period, rehabilitation and death benefits, along with the cost of defending a claim for them. The employer is responsible for any extra amount the law imposes because the employer:

- Committed serious misconduct.
- Employed someone in violation of the law.
- Failed to comply with a health or safety law.
- Discharged, coerced or discriminated against an employee in violation of the compensation law.

Part Two is needed because some claims escape the compensation law. [[Employers Liability Insurance#Why employers liability insurance is needed|These include]] suits by family members, suits by third parties the employee has sued, and suits by workers the law doesn't cover. Its exclusions keep it to that purpose. Among them are anything the compensation law requires, liability assumed by contract, intentional injury, fines and penalties, and damages for discrimination or termination.

| | Part One | Part Two |
| --- | --- | --- |
| Basis of payment | Statute, without fault | Legal liability |
| Paid to | Injured employee or dependents | Whoever proves damages against the employer |
| Dollar limit | None in the policy | Each accident, disease policy and disease each employee |

In North Dakota, Ohio, Washington and Wyoming, only the state fund sells workers compensation, so an employer there buys employers liability as an endorsement to its [[Commercial General Liability|general liability]] policy.

## Premium

Part Five sets the premium for each classification as its rate times the premium basis, which is usually **remuneration**, the payroll:

> $$\text{Premium} = \max\!\left(\sum_i r_i \times \frac{\text{Payroll}_i}{100},\ \text{Minimum premium}\right)$$

- $r_i$ is the rate per $\$100$ of remuneration for classification $i$.

The information page shows an estimate. The final premium uses the actual payroll, which the employer must record and the insurer may audit. An expense constant is charged as well, a fixed fee for issuing and servicing the policy.

> [!example]- A contractor estimates payroll of $\$1{,}200{,}000$ for carpenters at a rate of $\$12.40$ and $\$400{,}000$ for office staff at $\$0.35$. Carpenter payroll turns out to be $\$1{,}500{,}000$. What does it owe after the audit? {Example}
> - The estimated premium is $12.40 \times 12{,}000 + 0.35 \times 4{,}000 = 148{,}800 + 1{,}400 = \$150{,}200$.
> - The final premium is $12.40 \times 15{,}000 + 0.35 \times 4{,}000 = 186{,}000 + 1{,}400 = \$187{,}400$.
> - The contractor owes another $\$37{,}200$, before experience rating and other adjustments.

## Employer's duties after an injury

The employer must tell the insurer as soon as possible, and must also:

1. Provide the immediate medical care the law requires.
2. Give the names and addresses of the injured and of witnesses.
3. Pass on legal papers promptly.
4. Cooperate in the investigation, settlement and defense.
5. Do nothing that would interfere with the insurer's right to recover from others.
6. Make no voluntary payment, except at its own cost.

## Endorsements

Endorsements fit the countrywide form to one state's law or one employer's needs. Each is numbered WC xx xx xx. The first pair is where it applies, with 00 for countrywide and a number for each state. The second pair is its type, such as 03 for other coverages and exclusions, 04 for premium and 05 for retrospective premium. The third pair identifies the form.

> [!trap] Looking for a Part One limit on the information page
> The limits in Item 3.B belong to Part Two alone. Part One has no dollar limit. It pays whatever the compensation law requires.
