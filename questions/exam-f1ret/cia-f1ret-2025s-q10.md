---
id: "cia-f1ret-2025s-q10"
exam: "Exam F1RET"
topic: "Maximum Funding Valuation"
learning_objective: "Income tax legislation and regulation"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Maximum+Funding+Valuation
  - Concepts/Designated+Plan
  - Concepts/Pension+Adjustment
  - Concepts/Multi-Employer+Plan
  - Concepts/Surplus+Ownership
points: 9.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:cfec43d4e76ddc860f0a5812ee3fe358a2c0443761a991614c898ab22f70d9cd
  sources:
    - "CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q10, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf"
    - "CIA, F1RET June 2025 sample solutions (workbook), Q10b and Q10c, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx"
    - "CIA, F1RET June 2025 sample solutions (written), Q10d, sha256:9b6c91da2f740eb055b28ead784655add280dd8679e67b080464725c207dbae0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Sample%20Solutions.pdf"
    - "Income Tax Regulations, C.R.C., c. 945, subsections 8301(6) and (7), 8515(4) and (7), and 8516(2) and (3), sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/cia-f1ret-2025s-q10.md
---

Consider the following assertions regarding the maximum funding valuation (MFV) approach applicable to an Ontario registered defined benefit (DB) plan, which is a Designated Plan in accordance with the Income Tax Act:

A. The actuarial liabilities and the current service costs under the MFV are estimated using the projected accrued benefit method.

B. The value of the assets under the MFV can never match the value of assets under the going concern valuation.

C. The post-retirement mortality assumption under the MFV for the restricted funding member is 100% of the 1983 group annuity mortality (GAM) table. For the spouse of the restricted funding member, it is 80% of the GAM table.

D. An individual is a specified individual if

**(i)** the individual is connected at any time with a participating employer under the plan and

**(ii)** the individual's total remuneration for the year exceeds 2.5 times the yearly maximum pensionable earnings (YMPE) for the year.

## Part a (1 point)

Verify and discuss the accuracy of each of the above statements. Please use the textbox in Brightspace to provide your answer.

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part.*

**A. Accurate.** Under paragraph 8515(7)(a) of the Income Tax Regulations, a maximum funding valuation uses the projected accrued benefit method for both the actuarial liabilities and the current service costs.

**B. Not accurate.** The maximum funding valuation takes assets at fair market value on the valuation date (paragraph 8515(7)(h)). A going concern valuation may use market value or a smoothed value. If it uses market value, the two are the same, so "never" is wrong.

**C. Not accurate.** For a restricted-funding member, the mortality rate at each age is 80% of the average of the male and female rates in the 1983 Group Annuity Mortality Table (subparagraph 8515(7)(f)(i)). It isn't 100% of the table. For any other member, it is 80% of the rate for the member's own sex. The rules set no separate mortality rate for a spouse. They assume that the member will be married, when the pension starts, to a person of the same age (subparagraph 8515(7)(e)(iv)).

**D. Not accurate.** The two conditions are right, but they are joined by "or" (subsection 8515(4)). Meeting either one is enough:

- the individual was connected with a participating employer at any time in the year, or
- the individual's remuneration for the year from participating employers, and from employers that don't deal at arm's length with them, was more than 2.5 times the YMPE.

An owner with a small salary is therefore a specified individual, and so is a highly paid employee who owns no shares.

Sources: [Income Tax Regulations, C.R.C., c. 945](https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml), subsections 8515(4) and 8515(7).

## Part b (4 points)

You have gathered the following financial information from the end-of-the-year balance sheet of a designated pension plan:

| Balance sheet items | Going concern valuation | Maximum Funding Valuation | Solvency valuation |
|---|---|---|---|
| Assets | \$1,495,000 | \$1,380,000 | \$1,380,000 |
| Actuarial liabilities | \$1,150,000 | \$1,063,750 | \$1,495,000 |
| Surplus/(deficit) | \$345,000 | \$316,250 | (\$115,000) |
| Excess surplus | \$57,500 | \$50,313 | |
| Current service cost | | | |
| Year 1 | \$24,200 | \$19,800 | |
| Year 2 | \$25,300 | \$20,900 | |
| Year 3 | \$26,400 | \$22,000 | |

The plan is 100% funded by the employer. Based on the information above:

Determine eligible employer contributions for years 1, 2 and 3. Please use the "F1RET Q10b" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

The excess surplus must be applied to our contributions for each of the years until it is used up

|  | GC - contr. | MFV -contr. |
|---|---|---|
| Year 1 | \$0 | \$0 |
| Year 2 | \$0 | \$0 |
| Year 3 | \$18,400 | \$12,387 |

Since MFV contr.< GC contr. we must contribute on the MFV basis

> [!quote]- Original answer (French)
>
> On doit appliqué le surplus excédentaire à nos cotisations de chacune des années jusqu'à ce qu'il soit épuisé
>
> |  | GC - cot | MFV -cot |
> |---|---|---|
> | Year 1 | \$0 | \$0 |
> | Year 2 | \$0 | \$0 |
> | Year 3 | \$18,400 | \$12,387 |
>
> Puisque cot MFV< cot GC on doit cotiser sur la base MFV

## Part c (1.5 points)

Participant 1 participates in a DB multi-employer pension plan (MEPP). To calculate the Pension Adjustment (PA) under this MEPP, you have gathered the following information about Participant 1's employment for the most recent year:

| Participant 1's employment information Number of months | First employer in the MEPP | Second employer in the MEPP |
|---|---|---|
| | 6 | 6 |
| employed | | |
| Actual earnings | \$30,000 | \$50,000 |
| YMPE for the year | \$68,500 | \$68,500 |

You are told that the benefit earned for a year is proportional to A, where:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f1ret-2025s-q10-1.png)

And

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f1ret-2025s-q10-2.png)

Calculate the PA for Participant 1. Please use the "F1RET Q10c" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

Reminder: in a MEPP the offset of 600 is also weighted by service

Since we annualize the earnings we must weight by service

|  | ER1 | ER2 | Total |
|---|---|---|---|
| X | \$900 | \$1,028 | \$1,928 |
| Y | 0 | 630 | \$630 |
| Benefit | \$450 | \$829 | \$1,279 |
| PA | \$3,750 | \$7,159 | \$10,909 |

> [!quote]- Original answer (French)
>
> Rappel: dans un MEPP le offset de 600 est aussi pondéré selon le svc
>
> Comme on anualise les earnings on doit pndérer par le svc
>
> |  | ER1 | ER2 | Total |
> |---|---|---|---|
> | X | \$900 | \$1,028 | \$1,928 |
> | Y | 0 | 630 | \$630 |
> | Benefit | \$450 | \$829 | \$1,279 |
> | PA | \$3,750 | \$7,159 | \$10,909 |

## Part d (3 points)

A sponsor is evaluating the funding of a traditional DB plan. The plan shows surplus on-going concern and solvency bases, and the sponsor is considering surplus distribution.

Explain four factors that the sponsor would consider in the decision to distribute surplus. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

When it says distribute the surplus, I assume it means distributing it to the participants. (because the employer could, under certain conditions, make a withdrawal of surplus or have a contribution holiday...)

The employer must first see whether the plan's provisions and the applicable laws require certain actions (ITA and regulators). It could consider distributing the surplus by increasing the benefits of active members and/or retirees (subject to the ITA maximum). It should look at whether the surplus is attributable to a particular group so as not to increase everyone's benefits, which would not be fair to the particular group that would be funding the others.

> [!quote]- Original answer (French)
>
> Quand on dit distribué l'excédent je suppose qu'on veut dire le distribuer aux participants. (car l'employeur pourrait sous certaines conditions faire un retrait du surplus ou avoir un congé de cotisations...)
>
> L'employeur doit voir si premièrement les dispositions du régime et les lois applicables exigent certaines actions (LIR et organismes de réglementation). Il pourrait considérer distribuer l'excédent en augmentation les prestations aux membres actifs et/ou retraités (sujet à maximum de la LIR). Il devrait regarder si le surplus est attribuable à un groupe en particulier pour ne pas augmenter les prestations de tous et que ce ne soit pas équitable pour le groupe en particulier qui financerait les autres.
