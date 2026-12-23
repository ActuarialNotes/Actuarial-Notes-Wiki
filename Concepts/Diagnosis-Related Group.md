---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:19115640cec9c11f9ac84a3f4c696156f3adf7d023ce1ffaaf3d38d2eaaf30df
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Diagnosis-Related Group.md
---

A **Diagnosis-Related Group** (DRG) is a category of hospital inpatient stays that are clinically similar and use similar resources. The hospital is paid one amount for a stay in the group, whatever the stay actually cost.

The payment for a stay is

> $$\text{Payment} = B \times W$$

- $B$ is the hospital's base rate, set by [[Medicare]] or agreed in a contract.
- $W$ is the relative weight of the DRG. It compares the average resources used by its cases with the average for all cases.

> [!example]- A DRG's weight is 1.6 and the base rate is $\$7{,}000$. What is paid for a 3-day stay and a 6-day stay? {Example}
> - The payment is $7{,}000 \times 1.6 = \$11{,}200$ for the 3-day stay.
> - It is also $\$11{,}200$ for the 6-day stay, since length of stay is not in the formula.
> - The hospital bears the cost of the extra days.

## How a stay is assigned

Software called a grouper assigns each stay to one DRG. Medicare uses Medicare Severity DRGs (MS-DRGs), which depend on:

- the principal diagnosis, the condition found after study to be chiefly responsible for the admission,
- up to 24 additional [[ICD-10]] diagnoses, some of which count as a complication or comorbidity (CC) or a major one (MCC),
- up to 25 procedures performed during the stay, and
- for a few groups, the patient's age, sex and discharge status.

A family of MS-DRGs often has the same main condition or procedure and separate weights for stays with an MCC, with a CC and with neither. The weights are updated each year.

> [!example]- What does recording one more diagnosis do to this payment? {Example}
> A family has illustrative weights of 1.0 without a CC, 1.3 with a CC and 1.9 with an MCC. The base rate is $\$7{,}000$. A chart review adds a diagnosis that is a CC to a stay that had none.
>
> > [!answer]-
> > - The payment before is $1.0 \times 7{,}000 = \$7{,}000$.
> > - The payment after is $1.3 \times 7{,}000 = \$9{,}100$.
> > - The payer pays $\$2{,}100$ more for the same care. [[Medical Coding#Coding and reimbursement|Medical Coding]] shows the effect across all of a hospital's stays.

## Medicare's base rate

Medicare adjusts the base rate for local wages:

> $$B = B_{\text{std}}\,\big[L \times WI + (1 - L)\big]$$

- $B_{\text{std}}$ is the standard base rate.
- $L$ is the labor-related share.
- $WI$ is the wage index of the hospital's area.

Teaching hospitals and hospitals with many low-income patients receive percentage additions. An outlier payment is added for an unusually costly stay, to protect the hospital from a large loss. New technologies can also bring an added payment until the weights reflect their cost. Physicians are paid separately for their services during the stay.

> [!example]- What does Medicare's formula pay for this stay? {Example}
> The standard base rate is $\$6{,}500$, of which 62% is labor related. The wage index is 1.10 and the weight is 1.8. These figures are illustrative.
>
> > [!answer]-
> > - The adjusted base rate is $6{,}500\,(0.62 \times 1.10 + 0.38) = \$6{,}903$.
> > - The payment is $6{,}903 \times 1.8 = \$12{,}425$, before any additions.

## DRGs in a private contract

Commercial and Medicaid plans also pay by DRG. The parties can use Medicare's weights or recalibrate them, since weights built from Medicare's costs may not suit services such as maternity. A contract may also include:

- a maximum number of days, with a per diem after it,
- carve-outs for specialty drugs and implants,
- a stop-loss for a single costly case, and
- a rule on whether readmissions are paid.

> [!example]- What base rate keeps the plan's cost the same when it moves from a percentage of charges? {Example}
> A plan pays a hospital 60% of billed charges. Last year it paid $\$4.8$ million for 400 stays whose average DRG weight was 1.5.
>
> > [!answer]-
> > - The stays carry a total weight of $400 \times 1.5 = 600$.
> > - The base rate that pays the same total is $4{,}800{,}000/600 = \$8{,}000$.
> > - After the change, a rise in the hospital's list prices no longer raises the plan's cost. A rise in the average weight does.

## Incentives

A DRG rewards the hospital for shorter stays and lower cost within a stay. It doesn't limit the number of admissions. It also gives a reason to discharge early, to admit again, and to record more diagnoses, so payers watch readmissions and the average weight. [[Provider Reimbursement]] compares DRGs with the other payment methods.

> [!trap] Counting DRG weights once per claim line
> A DRG applies to the whole stay. A stay with five service lines still has one weight, so add the weights by stay.
