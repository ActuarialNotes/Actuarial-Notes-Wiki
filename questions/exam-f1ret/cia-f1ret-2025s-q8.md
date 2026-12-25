---
id: "cia-f1ret-2025s-q8"
exam: "Exam F1RET"
topic: "Traditional Unit Credit Method"
learning_objective: "Retirement benefits and pension mathematics"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Traditional+Unit+Credit+Method
  - Concepts/Early+Retirement
  - Concepts/Pension+Disclosure+Requirements
  - Concepts/Pension+Minimum+Standards
  - Concepts/Pension+Adjustment
points: 9
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:8f02670201d81862cc0575c0f35922ae99e37b16e92168ff9d07b5fad283f172
  sources:
    - "CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q8, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf"
    - "CIA, F1RET June 2025 sample solutions (workbook), Q8a and Q8b, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx"
    - "CIA, F1RET June 2025 sample solutions (written), Q8c to Q8e, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf"
    - "Ontario, R.R.O. 1990, Regulation 909, sections 40, 41 and 44, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc"
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, sections 26 to 29 — https://www.ontario.ca/laws/statute/90p08"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-f1ret/cia-f1ret-2025s-q8.md
---

An employer in a developing nation is offering a defined benefit (DB) pension to its employees, with the following provisions and assumptions:

| Table 1: Plan provisions | |
|---|---|
| Normal retirement age (NRA) | 65 |
| Retirement benefit at NRA | \$35 per month for each year of service |
| Early retirement age | 61 |
| Early retirement benefit | Accrued benefit reduced by 6% for each year by which commencement of payments precedes the normal retirement age. |

| Table 2: Probability of early retirement Age x | Probability of retirement at x |
|---|---|
| 61 | 0.5 |
| 62 | 0.4 |
| 63 | 0.3 |
| 64 | 0.2 |
| 65 | 1 |

| Table 3: Actuarial assumptions | |
|---|---|
| Valuation interest rate | 6% |
| Pre-retirement deaths and terminations | None |
| Monthly annuity due for age 61 | 10.5 |
| Monthly annuity due for age 62 | 10.1 |
| Monthly annuity due for age 63 | 9.8 |
| Monthly annuity due for age 64 | 9.6 |
| Monthly annuity due for age 65 | 9.25 |

## Part a (2 points)

Calculate the unit credit actuarial liability for an active plan member at age 61 with 16 years of service as of the valuation date of December 31, 2024. Please use the "F1RET Q8a" tab in the Excel sheet to provide your answer.

| Table 1: Plan provisions |  |
|---|---|
| Normal retirement age (NRA) | 65 |
| Retirement benefit at NRA | \$35 dollars per month for each year of service |
| Early retirement age | 61 |
| Early retirement benefit |  |

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote partly in French; their answer as the CIA published it is below.*

|  | Age x= 61 | Age(k) | B(x)k | Comm. Age (r) | Red.(k) | Actuarially equivalent reduction | k-xPx | qk(r) | qk(w) | v^(r-x) | ä12r | AL(r)/year |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| I assume decrements at the start of the year |  | 61 | 6,720 | 61 | 0.76 | 0.6978 | 1 | 0.5 | 0 | 1 | 10.5 | 26,813 |
|  |  | 62 | 6,720 | 62 | 0.82 | 0.7690 | 0.5 | 0.4 | 0 | 0.9433962264 | 10.1 | 10,501 |
|  |  | 63 | 6,720 | 63 | 0.88 | 0.8400 | 0.3 | 0.3 | 0 | 0.88999644 | 9.8 | 4,642 |
|  |  | 64 | 6,720 | 64 | 0.94 | 0.9090 | 0.21 | 0.2 | 0 | 0.839619283 | 9.6 | 2,138 |
|  |  | 65 | 6,720 | 65 | 1 | 1.0000 | 0.168 | 1 | 0 | 0.7920936632 | 9.2 | 8,272 |

AL 2024-12-31 =: 52,366

> [!quote]- Original answer (French)
>
> |  | Age x= 61 | Age(k) | B(x)k | Comm. Age (r) | Red.(k) | Red equiv actuariell | k-xPx | qk(r) | qk(w) | v^(r-x) | ä12r | AL(r)/year |
> |---|---|---|---|---|---|---|---|---|---|---|---|---|
> | J'assume des décrément de début d'année |  | 61 | 6,720 | 61 | 0.76 | 0.6978 | 1 | 0.5 | 0 | 1 | 10.5 | 26,813 |
> |  |  | 62 | 6,720 | 62 | 0.82 | 0.7690 | 0.5 | 0.4 | 0 | 0.9433962264 | 10.1 | 10,501 |
> |  |  | 63 | 6,720 | 63 | 0.88 | 0.8400 | 0.3 | 0.3 | 0 | 0.88999644 | 9.8 | 4,642 |
> |  |  | 64 | 6,720 | 64 | 0.94 | 0.9090 | 0.21 | 0.2 | 0 | 0.839619283 | 9.6 | 2,138 |
> |  |  | 65 | 6,720 | 65 | 1 | 1.0000 | 0.168 | 1 | 0 | 0.7920936632 | 9.2 | 8,272 |
>
> AL 2024-12-31 =: 52,366

## Part b (1 point)

The employer is considering modifying the benefit formula to the following final-year compensation plan:

| Table 4: Final-year compensation plan Normal retirement benefit | 1.0% of final year's compensation for each year of service |
|---|---|
| Salary as of valuation date | \$60,000 |
| Salary rate of increase | 2.50% per year |

Note: All other relevant information, including the participant and the actuarial information, remains the same.

Calculate the ratio of the actuarial present value of benefits for this plan to that of the prior plan. Please use the "F1RET Q8b" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote partly in French; their answer as the CIA published it is below.*

|  |  |  |  |  |  |  |  |  |  |  |  |  | Old | New |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Age(k) | Svc(k) | B(k) - Old | Salary | B(k) - New | k-xPx | qk(w) | qk(r) | Red.(k) | Actuarial red. | Age payments start (r) | v^(r-x) | ä12r | PVFB(r)/year | PVFB(r)/year |
| 61 | 16 | 6720 | 60000 | 9600 | 1 |  | 0.5 | 0.76 | 0.6977967986 | 61 | 1 | 10.5 | 26,812.80 | \$38,304.00 |
| 62 | 17 | 7140 | 61500 | 10455 | 0.5 |  | 0.4 | 0.82 | 0.7689582543 | 62 | 0.9433962264 | 10.1 | 11,157.26 | \$16,337.42 |
| 63 | 18 | 7560 | 63037.5 | 11346.75 | 0.3 |  | 0.3 | 0.88 | 0.8400476602 | 63 | 0.88999644 | 9.8 | 5,222.29 | \$7,838.10 |
| 64 | 19 | 7980 | 64613.4375 | 12276.55312 | 0.21 |  | 0.2 | 0.94 | 0.9090015723 | 64 | 0.839619283 | 9.6 | 2,539.41 | \$3,906.67 |
| 65 | 20 | 8400 | 66228.77344 | 13245.75469 | 0.168 |  | 1.0 | 1 | 1 | 65 | 0.7920936632 | 9.2 | 10,339.67 | \$16,304.38 |

PVFB Old plan=

56,071.44

PVFB New plan=

\$82,690.57

Ratio=

147%

> [!quote]- Original answer (French)
>
> |  |  |  |  |  |  |  |  |  |  |  |  |  | Old | New |
> |---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
> | Age(k) | Svc(k) | B(k) - Old | Salaire | B(k) - New | k-xPx | qk(w) | qk(r) | Red.(k) | Red actu. | Age début pmt (r) | v^(r-x) | ä12r | PVFB(r)/year | PVFB(r)/year |
> | 61 | 16 | 6720 | 60000 | 9600 | 1 |  | 0.5 | 0.76 | 0.6977967986 | 61 | 1 | 10.5 | 26,812.80 | \$38,304.00 |
> | 62 | 17 | 7140 | 61500 | 10455 | 0.5 |  | 0.4 | 0.82 | 0.7689582543 | 62 | 0.9433962264 | 10.1 | 11,157.26 | \$16,337.42 |
> | 63 | 18 | 7560 | 63037.5 | 11346.75 | 0.3 |  | 0.3 | 0.88 | 0.8400476602 | 63 | 0.88999644 | 9.8 | 5,222.29 | \$7,838.10 |
> | 64 | 19 | 7980 | 64613.4375 | 12276.55312 | 0.21 |  | 0.2 | 0.94 | 0.9090015723 | 64 | 0.839619283 | 9.6 | 2,539.41 | \$3,906.67 |
> | 65 | 20 | 8400 | 66228.77344 | 13245.75469 | 0.168 |  | 1.0 | 1 | 1 | 65 | 0.7920936632 | 9.2 | 10,339.67 | \$16,304.38 |
>
> PVFB Old plan=
>
> 56,071.44
>
> PVFB New plan=
>
> \$82,690.57
>
> Ratio=
>
> 147%

## Part c (2 points)

The Department of Finance of this developing nation is looking to improve the legislation regarding the disclosure of information to members of a pension fund. The government is interested in adopting the following disclosures:

**(i)** The annual retirement benefit statement

**(ii)** The actuarial valuation statement

**(iii)** The investment policy statement

**(iv)** The survivor benefit statement

Perform the following tasks, drawing from the Canadian experience and the illustrative participant details in question (a). Please use the textbox in Brightspace to provide your answers to the following questions:

**(i)** (1 point) Discuss the usefulness of each proposed disclosure (i. to iv.), and recommend at least four other potential disclosures (other than basic member information).

**(ii)** (1 point) Discuss the usefulness of any additional disclosure the government of this nation may consider and/or explain why the four disclosures mentioned above are sufficient.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

**(i)** annual pension benefit statement is very important for informing participants of their entitlements each year. the statement of actuarial valuations is important to ensure that the actuarial valuation complies in particular with Canadian actuarial practice. makes it possible to provide the information essentially on the plan's provision and to do so in compliance with the laws and the plan's provisions. the investment policy statement is essential for setting up the investment of the pension fund but also various other elements such as the discount rate assumption and for ensuring that the investing complies with the rules of the laws and with the "conservative" approach. The survivor benefit statement is essential to let survivors know their entitlements following the participant's death. Additional potential disclosures: statement when the plan is amended, annual information return for the plan, statement in the event of marriage breakdown, statement to the participant on termination of employment, statement to the participant on retirement.

**(ii)** No solutions deemed sufficient were available.

> [!quote]- Original answer (French)
>
> **(i)** relevé annuel des prestations de retraite est très important pour communiquer annuellement aux participants leurs droits. l'énoncé des évaluations actuarielles est important afin d'assurer que l'évaluation actuarielle est conforme notamment à la pratique actuarielle canadienne. permet de fournir les renseignements essentiellement sur le provision du régime et ce dans la conformité des lois et dispositions du régime. l'énoncé de la politique de placement est essentielle pour mettre en place la placement de la caisse de retraite mais également divers autres éléments tels que l'hypothèse de taux d'actualisation et s'assurer que l'investissement respecte les règles des lois et de l'approche "conservatrice". Le relevé des prestations aux survivants est essentiel pour permettre aux survivants de connaitre leurs droits suite au décès du participant. Divulgations potentielles additionnelles : énoncé lors de modifications au régime, déclaration annuelle des renseignements du régime, relevé en cas de rupture du mariage, relevé au participant à la cessation d'emploi, relevé au participant départ à la retraite.
>
> **(ii)** No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The answer the CIA published stops before this point.*

**(ii)** The four statements aren't enough. They tell members what they have earned and how the plan is invested, but they don't cover the times when a member has to make a choice or when the plan's promise is at risk. Ontario's rules suggest these additions.

1. **A termination statement.** A member who leaves needs the amount of the deferred pension, its commuted value, the transfer options and the deadline for choosing. In Ontario it also gives the terms of any indexation, bridge and death benefits.

2. **A retirement statement, given before the pension starts.** The member in part (a) can retire at 61 with a reduction of 6% for each year before 65. That choice, like the choice of a survivor's pension, can't usually be undone. Ontario requires the statement at least sixty days before the retirement date.

3. **The plan's funded status, in plain words.** The full actuarial report is long and technical. Ontario's annual statement shows the transfer ratio and explains what it means for the member's benefits. This matters most where no guarantee fund would make up a shortfall.

4. **A notice of amendments.** Members should hear about a change that reduces future benefits before it takes effect, so that they can object or plan for it.

5. **The right to inspect documents.** Members should be able to read the plan text, the actuarial reports and the investment policy on request. The yearly statement then stays short, and anyone who wants the detail can have it.

Each extra statement costs the administrator time and money. A developing country could start with the first three, because they are tied to decisions that can't be reversed.

Sources: [Ontario, R.R.O. 1990, Regulation 909: General](https://www.ontario.ca/laws/regulation/900909), sections 40, 41 and 44; [Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8](https://www.ontario.ca/laws/statute/90p08), sections 26 to 29.

## Part d (2 points)

The Department of Finance of this country is also enhancing the regulation of private pensions. You are now preparing a communication that the department would share with the various sponsors of private benefit plans in the nation. In this communication, you wish to introduce key regulatory provisions to various sponsors, such as rules for funding retirement benefits.

The purpose of the overall communication to sponsors is to increase acceptance of the forthcoming regulations and the security of pension benefits. Based on your experience and knowledge of the Canadian environment:

Propose and justify four additional rules that the Department of Finance should include in its communication. Please use the textbox in Brightspace to provide your answer. The Department of Finance looks to Canada for inspiration and considers implementing tax deferred vehicles such as the registered retirement savings plan (RRSP).

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

1. Promote adequate funding

a. Minimum required contributions

**(i)** Adjusted for surplus / severe deficits

**(ii)** Include NC

**(iii)** Amortize g/l, assumption changes, plan changes

2. Recommended funding target

a. Minimum: termination approach, supplemented by

b. Ongoing approach

3 Promote adequate wind-up provisions

a. Protect benefits

b. Priority creditor rights for members

c. Address distribution of surplus

4. Strengthen Going concern funding regime by recognize long term nature of pension plans

## Part e (2 points)

Explain why the Department of Finance would implement a pension adjustment system. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

It is a question of parity. PAs make it possible to reduce the RRSP room of those who have private plans. Without them, those who belong to these plans can shelter more money from tax than those who don't have one.

> [!quote]- Original answer (French)
>
> C'est pour une question de parité. Les PA permettre de réduire l'espace REER de ceux qui ont des regimes privé. Si on en a pas ceux qui font parti de ces regimes peuvent mettre plus d'argent à l'abri de l'impot que ceux qui n'en ont pas.
