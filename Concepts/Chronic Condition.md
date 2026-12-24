---
aliases:
  - Chronic Disease
  - Chronic Illness
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:34db9526bf7b5187519000ddb2bbd9a5354e14131985d7fa1e56b0ad8232e014
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Chronic Condition.md
---
A **Chronic Condition** is a long-term health condition that may not have a cure. Treatment slows it, relieves symptoms and prevents complications, so the cost continues from year to year. Asthma, diabetes and heart disease are examples. An acute condition, such as a heart attack or a broken bone, starts suddenly.

> [!example]- Which parts of this member's care are for chronic conditions? {Example}
> A member's claims for one year show insulin, two office visits for high blood pressure, a surgeon's bill for a broken wrist and a hospital stay for a heart attack.
>
> > [!answer]-
> > - Insulin treats diabetes, and high blood pressure is also long term. Both are chronic and will probably cost something again next year.
> > - The broken wrist is acute and should not recur.
> > - The heart attack was an acute event, but its most common cause is coronary artery disease, which is chronic. Expect medicines and heart care to continue.

## Common conditions

| Condition | What it is | Main treatments |
| :--- | :--- | :--- |
| Type 2 diabetes | Blood glucose is too high because the body makes too little insulin or doesn't use it well | Diet and exercise, oral medicines, insulin and other injections |
| High blood pressure (hypertension) | Blood pushes too hard on the artery walls, usually with no symptoms | Diet and exercise, one or more medicines |
| Coronary artery disease | Plaque narrows the arteries that supply the heart | Medicines for blood pressure, cholesterol and clots; angioplasty; bypass surgery |
| Heart failure | The heart can't pump enough blood for the body's needs | Medicines, less salt, implanted devices, sometimes a transplant |
| Chronic obstructive pulmonary disease (COPD) | Emphysema and chronic bronchitis, lung diseases that worsen over time | Stopping smoking, inhalers, oxygen, pulmonary rehabilitation |
| Asthma | The airways become inflamed and narrow | Avoiding triggers, a daily control medicine, a quick-relief inhaler |
| Chronic kidney disease | Damaged kidneys can't filter blood as they should | Medicines for blood pressure, glucose and cholesterol; dialysis or a transplant once the kidneys fail |
| Depression | A mood disorder that may need long-term treatment | Antidepressants, psychotherapy |

One condition often leads to another. Diabetes and high blood pressure are the most common causes of chronic kidney disease. Coronary artery disease, high blood pressure and diabetes can all lead to heart failure. A member may therefore have several conditions at once.

## Medical terms in claims and program reports

- An **exacerbation**, or flare-up, is a period when symptoms get worse than usual. A severe asthma attack can need emergency care.
- The **A1C** test measures average blood glucose over the past three months.
- **Spirometry** is a test of how well the lungs work.
- **Angioplasty** widens a blocked artery of the heart. It is also called percutaneous coronary intervention (PCI).
- **Coronary artery bypass grafting** (CABG) is surgery that makes a new path for blood around a blocked artery.
- **Dialysis** filters the blood when the kidneys have failed. Hemodialysis uses a machine, usually at a clinic several times a week. Peritoneal dialysis uses the lining of the abdomen.
- **Palliative care** relieves the symptoms and stress of a serious illness at any stage. **Hospice care** is care at the end of life.

## Finding members in claims

Claims carry no list of who has a condition, so an algorithm looks for evidence. The Chronic Conditions Warehouse of the Centers for Medicare & Medicaid Services (CMS) has algorithms for 30 conditions. For diabetes, asthma, COPD, hypertension and most of the others, a person is counted who has one of these in a two-year period:

- At least one inpatient, skilled nursing or home health claim with a listed [[ICD-10|ICD-10]] diagnosis code
- At least two hospital outpatient or professional claims with a listed code, at least one day apart

A heart attack is treated as an event. It needs one inpatient claim, and the period is one year.

> [!example]- Which of these members count as having diabetes under the CMS algorithm? {Example}
> The claims are for one two-year period, and E11 is the ICD-10 category for type 2 diabetes.
>
> | Member | Claims |
> | :--- | :--- |
> | 1 | One office visit coded E11.9 |
> | 2 | Office visits coded E11.9 in March and in October |
> | 3 | One hospital stay for pneumonia, with E11.9 as a secondary diagnosis |
> | 4 | Insulin every month, and no claim with a diabetes diagnosis |
>
> > [!answer]-
> > - Member 1 doesn't count. One professional claim is not enough.
> > - Member 2 counts, with two professional claims on different days.
> > - Member 3 counts. One inpatient claim is enough, and the code may be in any position.
> > - Member 4 doesn't count, because the algorithm uses only diagnosis codes. An algorithm that also reads pharmacy claims would find this member.

## Medical claims alone, or with pharmacy claims

A pharmacy claim often has no diagnosis, but the drug may show the condition. Adding pharmacy claims finds more members, and those found only by a prescription tend to be less severe. The count goes up and the average cost goes down.

> [!example]- How does adding pharmacy claims change the prevalence and the average cost of the group? {Example}
> A plan has 50,000 members. Medical claims identify 3,000 with hypertension, who cost $\$9{,}600$ a year on average. Pharmacy claims identify another 1,200, who cost $\$5{,}200$.
>
> > [!answer]-
> > - Prevalence rises from $3{,}000 / 50{,}000 = 6.0\%$ to $4{,}200 / 50{,}000 = 8.4\%$.
> > - The average cost falls from $\$9{,}600$ to $(3{,}000 \times 9{,}600 + 1{,}200 \times 5{,}200)/4{,}200 = \$8{,}343$.
> > - No member's health changed. A [[Care Management Program|care management program]] measured with one method before and the other after would show a false saving of 13% a member.

The same rule must therefore be used in every period of a study. [[Actuarially Adjusted Historical Control Methodology]] shows how the way members are identified changes the measured saving.

> [!trap] Treating a prescription as proof of one condition
> Some drugs treat several conditions. Medicines that lower blood pressure are also prescribed for coronary artery disease and chronic kidney disease, so a blood pressure drug alone doesn't show which one a member has.
