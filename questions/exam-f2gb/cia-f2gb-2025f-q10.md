---
id: "cia-f2gb-2025f-q10"
exam: "Exam F2GB"
topic: "Life Insurance Company Taxation"
learning_objective: "Insurance company taxation"
difficulty: hard
type: multi-part
year: 2025
session: Fall
wiki_link:
  - Concepts/Life+Insurance+Company+Taxation
  - Concepts/Tax+Reserve
  - Concepts/Investment+Income+Tax
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk2-f2gb
  content_hash: sha256:9df81ba22b4e5f339ac2a56d6c5930d4e43c8360f0317b29f4699e8131e781e8
  sources:
    - "CIA, Exam F2GB, Fall 2025, question paper, sha256:ec83b0e8af4be5130b65f32526e168ce09e8fa485502b099cd252df2c41d7689 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2-2025-2-GB-EQ-EN-FR.pdf"
    - "CIA, Exam F2GB, Fall 2025, sample solutions, sha256:9cefce48a621308130653afcf06309b66d878e55b50a80e57b9fd798d937183e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/Fall%202025%20F2GB%20Exam%20Sample%20Solutions_clean.pdf"
    - "CIA, Exam F2GB, Fall 2025, sample solutions workbook, sha256:cb9d557e1a606eaaa250643b40d4af979b55bc25b0c541a80b3c59dd636aaaef — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2GB%20Sample%20solutions.xlsx"
    - "Income Tax Act, sections 18, 111, 138, 140, 211 and 211.1, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml"
    - "Income Tax Regulations, sections 1400 to 1404, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml"
    - "SOA GH 201-C curated solutions, private drug plans and the RAMQ plan, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "Fall Economic Statement Implementation Act, 2022 (S.C. 2022, c. 19), sections 78 and 80, sha256:d690e14607d1639536f9eac63eda3d1c8424fb30a36753861044922309ab75d6 — https://www.parl.ca/DocumentViewer/en/44-1/bill/C-32/royal-assent"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2gb/cia-f2gb-2025f-q10.md
---

You are an FCIA who works in the corporate actuarial department at Phi Insurance (Phi).

You are given a segmented version of Phi's income statement and balance sheet from 2024 year-end, which is also available in the "F2GB Q10 Data" tab in the Excel answer sheet. These figures, which are split by life and health, are specifically related to Phi's experience rated refund (ERR) block of business.

**Income statement**

| Line item | In '000s Life | Health | Total |
|---|---|---|---|
| Premium income | 5,000 | 8,000 | 13,000 |
| Investment income | 400 | 600 | 1,000 |
| Total revenues | 5,400 | 8,600 | 14,000 |
| Investment income tax (IIT) | -40 | -60 | -100 |
| Claims incurred | -3,000 | -6,000 | -9,000 |
| Change in life and health reserves | -700 | -900 | -1,600 |
| ERR refund payments (to policyholders) | -300 | -500 | -800 |
| Total expenses | -4,040 | -7,460 | -11,500 |
| Net income (loss) | 1,360 | 1,140 | 2,500 |

**Balance sheet**

| Asset line item | In '000s Life | Health | Total |
|---|---|---|---|
| Cash and invested assets | 4,200 | 6,800 | 11,000 |
| Premium receivable reserves | 200 | 300 | 500 |
| Total assets | 4,400 | 7,100 | 11,500 |
| | In '000s | | |
| Liability line item | Life | Health | Total |
| Actuarial reserves | 3,000 | 4,500 | 7,500 |
| Reserves for pending claims | 300 | 175 | 475 |
| ERR reserve | 250 | 400 | 650 |
| Total liabilities | 3,550 | 5,075 | 8,625 |

## Part a (2 points)

Identify the items on Phi's income statement that could be recorded as deductions from its net income, and discuss whether any restrictions or special provisions apply for each item. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

Premium income and investment income are to be included in net income. Premium income includes net premiums (thus including assumed reinsurance premiums, but excluding ceded reinsurance premiums).

The investment income tax can be deducted from net income, unless Phi is in QC.

Claims paid (and not incurred) can be deducted from net income. Claims paid correspond to claims incurred + change in life and health reserves, so these two amounts can be deducted from net income.

Refunds paid to policyholders are deductible from net income if they will be paid to policyholders in the following 12 months or will be used to reduce premiums. If they are not eligible, it might be possible to deduct an experience rating refund reserve.

Policy acquisition expenses, expenses for interest paid to policyholders and prepaid expenses for reinsurance (so not necessarily total expenses) can be deducted from net income.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - Claims paid are claims incurred *less* the increase in claim reserves, not plus it. The conclusion that both amounts reduce income still holds: claims paid are deductible, and the increase in reserves is deductible up to the tax reserve.
> - The federal *Income Tax Act* lets a life insurer deduct its investment income tax with no exception for Québec (paragraph 138(3)(c)).

> [!quote]- Original answer (French)
>
> Les revenus de primes et les revenus de placement sont à inclure dans le revenu net. Les revenus de primes incluent les primes nettes (donc incluant les primes de réassurance acceptée, mais excluant les primes de réassurance cédée).
>
> L'impôt sur les revenus de placement peut être déduit du revenu net, sauf si Phi est au QC.
>
> Les réclamations payées (et non survenues) peuvent être déduites du revenu net. Les réclamations payées correspondent aux réclamations survenues + variation des réserves vie et santé, donc ces deux montants peuvent être déduits du revenu net.
>
> Les ristournes payées aux titulaires de polices sont déductibles du revenu net si elles seront versées aux titulaires dans les 12 mois suivants ou seront utilisées pour réduire les primes. Si elles ne sont pas admissibles, il pourrait être possible de déduire une réserve pour remboursement de tarification basée sur l'expérience.
>
> Les dépenses d'acquisition des polices, les dépenses d'intérêt versé aux titulaires de polices et les dépenses payées d'avance pour réassurance (donc pas nécessairement les dépenses totales) peuvent être déduites du revenu net.

## Part b (3 points)

With respect to the following balance sheet items, explain whether the item is deductible for tax purposes. Make sure to discuss any restrictions or special provisions that may be applicable. Please use the textbox in Brightspace to provide your answers.

**(i)** (1 point) Premium receivables

**(ii)** (1 point) ERR reserve

**(iii)** (1 point) Reserve for pending claims

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** Premium receivables: Insurers may not claim a reserve for doubtful debts in terms of premiums receivable for a life policy in Canada. But this doesn't apply to non-life policies. Therefore, it is not deductible for Life but it is deductible for Health.

**(ii)** ERR reserve: A deduction for experience rating refunds is not permitted in respect of amounts credited under participating life insurance policies.

**(iii)** Reserve for pending claims: Reserve for unpaid claims (including IBNR) is deductible. To my knowledge, this includes both reported but unpaid (pending) claims and IBNR, so this would be deductible.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - In (ii), the answer gives only the exception for participating policies. A refund is deductible if it is paid, credited without condition or applied to premiums in the year or within 12 months after it (subsection 140(1) and subparagraph 138(3)(a)(v)). An amount held against future claims doesn't meet that test. It is deductible only as part of the policy reserve, to the extent that the liabilities in Income Tax Regulations 1404(3), for life, and 1400(3), for health, include it.

## Part c (2 points)

Calculate the potential deductible amount for tax purposes of the ERR reserve. Please use the "F2GB Q10c" tab in the Excel answer sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

| Income statement |  |  |  |
|---|---|---|---|
|  | In '000s |  |  |
| Line item | Life | Health | Total |
| Premium income | 5,000 | 8,000 | 13,000 |
| Investment income | 400 | 600 | 1,000 |
| Total revenues | 5,400 | 8,600 | 14,000 |

| Investment income tax | -40 | -60 | -100 |
|---|---|---|---|
| Claims incurred | -3,000 | -6,000 | -9,000 |
| Change in life and health reserves | -700 | -900 | -1,600 |
| Refunds paid (to policyholders) | -300 | -500 | -800 |
| Total expenses | -4,040 | -7,460 | -11,500 |
| Net income (loss) | 1,360 | 1,140 | 2,500 |

| 650 | Minimum of a reasonable amount, 25% of annual premiums and the reported reserve |
|---|---|
| Therefore | \$650,000.00 |

| Balance sheet |  |  |  |
|---|---|---|---|
|  | In '000s |  |  |
| Asset line item | Life | Health | Total |
| Cash and investments | 4,200 | 6,800 | 11,000 |
| Premium receivable reserves | 200 | 300 | 500 |
| Total assets | 4,400 | 7,100 | 11,500 |

|  | In '000s |  |  |
|---|---|---|---|
| Liability line item | Life | Health | Total |
| Actuarial reserves | 3,000 | 4,500 | 7,500 |
| Reserves for pending claims | 300 | 175 | 475 |
| Reserve for refunds | 250 | 400 | 650 |
| Total liabilities | 3,550 | 5,075 | 8,625 |

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The answer's limit, the least of a reasonable amount, 25% of the premium for the last 12 months and the reported reserve, is in Income Tax Regulation 1401(1)(c.1). It covers group life insurance only, so it can't support the 400 for health. For life it gives 250 ('000s), because 25% of the premium is 1,250.
> - That limit is part of the base for the investment income tax (subsection 211.1(3) of the Act). It doesn't set the deduction from income. For taxation years beginning after 2022, the policy reserve that can be deducted is based on the IFRS 17 liabilities for remaining coverage and for incurred claims, under Regulation 1404(3) for life and 1400(3) for health. The refund reserve counts only to the extent that it is in those liabilities, which the question doesn't say.
> - A refund that is paid, credited without condition or applied to premiums in the year or within 12 months after it is deductible in its own right (subsection 140(1), and subparagraph 138(3)(a)(v) for life).

> [!quote]- Original answer (French)
>
> | État des résultats |  |  |  |
> |---|---|---|---|
> |  | En '000s |  |  |
> | Poste | Vie | Santé | Total |
> | Revenus de primes | 5,000 | 8,000 | 13,000 |
> | Revenus de placement | 400 | 600 | 1,000 |
> | Revenus totaux | 5,400 | 8,600 | 14,000 |
>
> | Impôt sur les revenus de placement | -40 | -60 | -100 |
> |---|---|---|---|
> | Réclamations survenues | -3,000 | -6,000 | -9,000 |
> | Variation des réserves vie et santé | -700 | -900 | -1,600 |
> | Ristournes payées (aux titulaires de polices) | -300 | -500 | -800 |
> | Dépenses totales | -4,040 | -7,460 | -11,500 |
> | Bénéfice (perte) net | 1,360 | 1,140 | 2,500 |
>
> | 650 | Minimum d'un montant raisonnable, 25% des primes annuelles et la réserve reported |
> |---|---|
> | Donc | \$650,000.00 |
>
> | Bilan |  |  |  |
> |---|---|---|---|
> |  | En '000s |  |  |
> | Poste d'actif | Vie | Santé | Total |
> | Encaisse et placements | 4,200 | 6,800 | 11,000 |
> | Réserves pour primes à recevoir | 200 | 300 | 500 |
> | Actif total | 4,400 | 7,100 | 11,500 |
>
> |  | En '000s |  |  |
> |---|---|---|---|
> | Poste de passif | Vie | Santé | Total |
> | Réserves actuarielles | 3,000 | 4,500 | 7,500 |
> | Réserves pour réclamations en suspens | 300 | 175 | 475 |
> | Réserve pour ristournes | 250 | 400 | 650 |
> | Passif total | 3,550 | 5,075 | 8,625 |

## Part d (1 point)

Assuming that the experience rating refund reserve adjustment is 0, determine whether the investment income tax shown in the income statement above was calculated correctly. If not, calculate the actual investment income tax. Please use the "F2GB Q10d" tab in the Excel answer sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

| ERRR Adj | 0 | = average of ERRR and Government of Canada bonds |
|---|---|---|
| ERRR Reserves |  |  |

1401 (1)(c) is included in investment income (lesser of reasonable amount and 25% of premium payable)

Investment Income Tax (IIT)

+ Life Investment Income

+/- Experience Rating Refund Reserve Adjustment

– Amounts reported to policyholders as includable in income of the policyholder

– Canadian life investment loss carry forward

= Taxable Canadian Life Investment Income

x 15%

Life Investment Income = (prescribed yield) x (insurer's average MTAR)

MTAR is aggregate Life Insurance Policies Reserves, excluding Unpaid Claims Reserves

Prescribed Yield = Average interest rate on Government of Canada bonds * 55%

MTAR: 8,150

*Solution by Actuarial Notes (not yet checked by a person). The answer the CIA published stops before this point. Its figures are computed from the question's own data, not typed.*

**The tax shown isn't correct.**

1. **Only the life business is taxed.** Part XII.3 applies to the income of life insurance policies in Canada. Phi's health business has none, yet the statement charges it 60.
2. **The rate is 15%.** The statement charges 10% of investment income on both lines: 100 on 1,000.

The tax, in '000s:

| | Life | Health | Total |
|:---|---:|---:|---:|
| Investment income | 400 | 600 | 1,000 |
| Tax shown | 40 | 60 | 100 |
| Tax at 15%, life only | 60 | 0 | 60 |

The tax falls from 100 to 60. The statement overstates it by 40, so net income before other taxes rises by the same amount.

**What this assumes.** The Act doesn't tax the investment income the insurer earned. Its base is a prescribed interest rate times the average of the policy reserves at the start and end of the year, adjusted for refund reserves and less amounts reported to policyholders and losses carried forward. The question gives no prescribed rate and no opening reserves, so the 400 of life investment income stands in for that base. The refund adjustment is 0, as stated. The reserves of 8,150 that the published answer ends on add the health reserves to the life ones and count refund reserves, so they aren't the base either.

Sources: [Income Tax Act (Canada), Part XII.3](https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-211.1.html), sections 211 and 211.1 (15% tax on taxable Canadian life investment income).
