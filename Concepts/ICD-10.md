---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:ab14824d1d003dc690710cec304eb5c166e8602c467bb92b909715ebd4365f9b
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/ICD-10.md
---

**ICD-10** is the tenth revision of the International Classification of Diseases, the code set that records why a patient received care. In the U.S. it has two parts. ICD-10-CM codes diagnoses in every setting, and ICD-10-PCS codes procedures on hospital inpatients.

U.S. claims have used ICD-10 for services since October 1, 2015, when it replaced ICD-9. The rule applies to every party covered by [[HIPAA]], not only those that bill [[Medicare]] or Medicaid.

## The structure of a diagnosis code

An ICD-10-CM code has three to seven characters:

1. The first three characters are the category, such as E11 for type 2 diabetes.
2. The fourth, fifth and sixth characters add detail, such as the cause, the site or the complication.
3. The seventh character is required for some codes. For most injuries, A marks active treatment, D marks routine care during healing, and S marks a later effect of the injury.

When a code needs a seventh character but has fewer than six, the letter X fills the gaps. A code must be reported to the full number of characters it has. A three-character category can be reported only when it isn't divided further.

> [!example]- An injury code ends in A in March and in D in May. Were there two injuries? {Example}
> - A shows that the patient was receiving active treatment in March.
> - D shows routine care for the same injury while it healed in May.
> - Only one injury is shown, so an actuary counting injuries should not count the D claim as a new one.

## Diagnosis codes and procedure codes

| | ICD-10-CM | ICD-10-PCS |
|---|---|---|
| Records | Diagnoses | Procedures |
| Used by | All providers, in all settings | Hospitals, for inpatients only |
| Length | Three to seven characters | Seven characters |

Physicians and outpatient departments report procedures with [[Current Procedural Terminology]] instead. The diagnoses and procedures on an inpatient claim together decide its [[Diagnosis-Related Group|diagnosis-related group]].

## Finding members with a condition

[[Care Management Program|Care management]] and [[Health Risk Adjustment|risk adjustment]] use diagnosis codes to decide who has a condition. The rule for reading the codes affects the count:

- A diagnosis on a laboratory claim often shows what is being tested for. The claim doesn't give the result, so laboratory claims are normally left out.
- One outpatient claim may record a suspected condition. A rule that needs two claims on different dates leaves out a condition that was suspected once and then ruled out.
- Drug claims rarely carry a diagnosis. Drug codes can add members who fill a prescription for the condition but have no medical claim for it.

> [!example]- Which of these members should be counted as diabetic? {Example}
> The rule is one inpatient claim or two outpatient claims on different dates with a code in E11, with laboratory claims left out.
>
> | Member | Claims with an E11 code |
> | :--- | :--- |
> | 1 | One hospital stay |
> | 2 | Three laboratory claims |
> | 3 | Office visits in March and September |
> | 4 | One office visit |
>
> > [!answer]-
> > - Member 1 qualifies on the hospital stay.
> > - Member 2 doesn't qualify, since the tests may have been ordered to rule diabetes out.
> > - Member 3 qualifies on two visits.
> > - Member 4 doesn't qualify. A drug claim for diabetes would support adding this member.
> > - Two of the four are counted. Counting every E11 code would have given four.

## Changes to the codes

New codes take effect each October 1, and some on April 1. The effect on data depends on the change:

- A new code can make a condition appear that was recorded under a general code before.
- The change from ICD-9 to ICD-10 broke every series defined by diagnosis codes. CMS published general equivalence mappings to connect the two, and stopped updating them a few years after the change.
- One ICD-9 code can map to many ICD-10 codes, so a condition should be defined by a list of codes for each period and tested on data from both sides of the change.

> [!example]- Did this condition become more common? {Example}
> A plan's claims show 41 members per 1,000 with a condition in the year before ICD-10 and 50 in the year after. When the ICD-10 list is mapped back to the ICD-9 definition, 42 per 1,000 meet it in the second year.
>
> > [!answer]-
> > - On the same definition, the rate rose from 41 to 42, or 2.4%.
> > - The other 8 per 1,000 come from the wider list of codes.
> > - Using $50/41 - 1 = 22\%$ as a trend would project a coding change into future cost.

> [!trap] Treating a diagnosis code as a confirmed disease
> A code on one claim can be a suspected condition, a test or an error. Decide how many claims, of which type, are needed before a member is counted.
