---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:c875241f1d50dec4c12695ae5f79493780b3691c59410ff4223048971f465158
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Current Procedural Terminology.md
---

**Current Procedural Terminology** (CPT) is the set of five-character codes that physicians and other health professionals use to report the services and procedures they perform. The American Medical Association maintains it, and an independent editorial panel decides on changes. Federal rules under [[HIPAA]] make it a standard code set for physician services.

CPT has three categories of code:

| Category | Form | Use |
|---|---|---|
| I | Five digits, 00100 to 99499 | Procedures and services, ordered by type and anatomy |
| II | Alphanumeric | Supplemental tracking codes for measuring quality |
| III | Alphanumeric, temporary | New and developing technology and procedures |

A separate group of codes covers laboratory tests offered by a single laboratory or licensed to several.

A CPT code says what was done. The [[ICD-10|ICD-10]] diagnosis code on the same claim line says why. A professional claim has one line for each service, and a modifier can add detail such as whether only the professional or only the technical part of the service was provided.

> [!example]- What does this claim line tell an actuary? {Example}
> A physician's claim line shows CPT 99213 with diagnosis code E11.9.
>
> > [!answer]-
> > - Codes 99211 to 99215 are office visits for an established patient, so the service was an office visit.
> > - E11 is the category for type 2 diabetes, so the visit was for diabetes.
> > - The line counts as one office visit in a [[Utilization|utilization]] study and as evidence of diabetes when chronic members are identified.

## Evaluation and management codes

Visits are reported with evaluation and management codes, which start with 99. The range shows the setting:

| Codes | Service |
|---|---|
| 99202–99205 | Office visit, new patient |
| 99211–99215 | Office visit, established patient |
| 99221–99239 | Hospital inpatient and related care |
| 99242–99245 | Office or other outpatient consultation |
| 99281–99288 | Emergency department |

Within a range, a higher code is a more involved visit and carries a higher fee. A move toward higher codes therefore raises cost per visit with no change in the fee schedule or the number of visits.

> [!example]- How much did the average cost of a visit rise, and why? {Example}
> The fees are $\$110$ for 99213 and $\$150$ for 99214 in both years. Last year a plan paid for 1,200 visits at 99213 and 900 at 99214. This year the counts are reversed.
>
> > [!answer]-
> > - Last year's cost was $1{,}200(110) + 900(150) = \$267{,}000$, or $\$127.14$ a visit.
> > - This year's cost is $900(110) + 1{,}200(150) = \$279{,}000$, or $\$132.86$ a visit.
> > - The average rose 4.5% with no change in fees or visits.
> > - The cause is a change in the mix of codes. Patients may be sicker, or physicians may be coding the same visits higher.

## CPT and HCPCS

The Healthcare Common Procedure Coding System (HCPCS) has two levels. Level I is CPT. Level II covers what CPT leaves out, such as ambulance services, durable medical equipment and supplies. A Level II code is a letter and four digits, and the Centers for Medicare & Medicaid Services (CMS) maintains it.

A procedure done during a hospital stay is reported by the hospital with [[ICD-10#Diagnosis codes and procedure codes|ICD-10-PCS]]. The surgeon reports the same procedure with CPT.

## Payment by code

Fee schedules set a price for each code. Medicare gives every code relative value units and multiplies them by a conversion factor, as on [[Provider Reimbursement#Fee-for-service|Provider Reimbursement]]. Many private contracts pay a percentage of the Medicare fee.

> [!example]- What does a 20% bonus on evening office visits cost? {Example}
> A plan expects 5,000 visits at an average fee of $\$108$ under codes 99211 to 99215 and 2,000 emergency visits under codes 99281 to 99285. It will pay 20% more for office visits in the evening, which are 12% of office visits.
>
> > [!answer]-
> > - Only the office visit codes qualify, so the emergency visits are left out.
> > - Evening office visits are $0.12 \times 5{,}000 = 600$.
> > - The bonus costs $600 \times 0.20 \times 108 = \$12{,}960$.

## When codes change

The panel meets three times a year to consider new and revised codes. When a code is split, merged or deleted, a series counted by code breaks even though care has not changed. An actuary maps the old codes to the new ones, or groups codes into service categories that are stable from year to year, before measuring [[Medical Cost Trend|trend]].

> [!trap] Using CPT codes to find inpatient hospital procedures
> The hospital's inpatient claim carries ICD-10-PCS codes. A search of hospital inpatient claims for a CPT code will miss the procedures, though the surgeon's own claim will show them.
