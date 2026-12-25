---
id: "cia-f2ret-2025f-q10"
exam: "Exam F2RET"
topic: "IAS 19"
learning_objective: "Accounting standards"
difficulty: hard
type: multi-part
year: 2025
session: Fall
wiki_link:
  - Concepts/IAS+19
  - Concepts/Actuarial+Assumptions
  - Concepts/Educational+Note
  - Concepts/Yield+Curve
  - Concepts/Defined+Benefit+Obligation
points: 10
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2ret-b
  content_hash: sha256:5b2cdbb4bf7af907184df18c7e9fe01cb48c5850d3b2f2e5b1f43fd835159dc5
  sources:
    - "CIA, FCIA Exam 2-RET, Fall 2025, question paper, pages 18-19, sha256:a03f13b82492e4bb51e4126e99ba130182af381fd33278f3d2db9bf14d40284d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837772&fid=837774#member=EN/F2-2025-1-RET-EQ-EN-FR.pdf"
    - "CIA, FCIA Exam 2-RET, Fall 2025, sample solutions, page 16, sha256:bff31fc9a18f41c92e34fb8a3b356ccbb685988ecd8802a37a196108b54b6433 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837772&fid=837774#member=EN/Fall%202025%20F2RET%20Exam%20Sample%20Solutions.pdf"
    - "CIA, Setting the Accounting Discount Rate Assumption (second revision, December 2020), sha256:12b0446427564068f323022ae99bf37f14c86b40e35b3826b13e68ece8577cca — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35779&fid=15959"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-f2ret/cia-f2ret-2025f-q10.md
---

You are advising a pension fund on the CIA's December 2020 second revision to educational note Setting the Accounting Discount Rate Assumption for Pension and Post-employment Benefit Plans (CIA approach).

## Part a (3 points)

Please use the textbox in Brightspace to provide your answers to the following questions:

**(i)** (1 point) Outline and explain two challenges in sourcing long-dated, AA-rated corporate bond data.

**(ii)** (1 point) Outline and explain two rationales for using provincial bond yields as a base for extrapolation.

**(iii)** (1 point) Outline and explain two practical consequences of the second revision note on Setting the Accounting Discount Rate Assumption for Pension and Post-employment Benefit Plans (Dec 2020).

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** No solutions deemed sufficient were available.

**(ii)** No solutions deemed sufficient were available.

**(iii)** No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part.*

**(i) Challenges**

- **Few bonds exist.** Canada has a reasonably deep market in Aa corporate bonds with short and medium terms, but few or none with more than 10 years to run. On the one source the note cites, none of a useful size remained by late 2020. A curve built on so few points depends on judgment.
- **The prices are less reliable.** Bonds that rarely trade are often priced from similar bonds. In volatile markets that works badly, and the gap between bid and ask prices widens. Rating agencies can also disagree on whether a bond is Aa.

**(ii) Rationales for provincial bonds**

- **The market is deep at every maturity.** Aa provincial bonds supply data beyond 10 years, where corporate bonds don't.
- **They are high quality and in Canadian dollars.** They match the currency of the benefits. Their yields are expected to sit below Aa corporate yields, so a spread can be added for the extra corporate risk.

**(iii) Consequences of the second revision**

- **The long end of the curve is built differently.** The note recommends using A corporate bonds as well as Aa provincial bonds to set the spread. This holds the Aa curve between the two. Under the earlier method, the Aa curve rose above the A curve in March 2020. In such a market the new method gives lower long yields, and so a larger obligation.
- **One curve is published each month.** The CIA arranged for Fiera Capital to publish a spot curve on this basis. Actuaries save the work of building their own, and results become easier to compare. An actuary who uses the curve still has to judge whether it is suitable for the plan.

Sources: [CIA, Setting the Accounting Discount Rate Assumption for Pension and Post-employment Benefit Plans (second revision, December 2020)](https://www.cia-ica.ca/publications/220174e/), sections 3, 5, 6, 8, 10 and 11.

## Part b (3 points)

You have obtained the following information from this Canadian defined benefit pension plan.

| Long-dated liabilities extending to Last liquid point (LLP) Extrapolation horizon | 30 years 20 years 10 years (from years 20 to 30) |
|---|---|
| Yield at the LLP (AA corporate curve) | 3.00% |
| Ultimate forward rate (UFR) | 4% |

The projected pension liabilities are as follows:

| Years (t) | Cash flows (\$000) |
|---|---|
| 21 | 220 |
| 22 | 280 |
| 23 | 350 |
| 24 | 450 |
| 25 | 560 |
| 26 | 610 |
| 27 | 667 |
| 28 | 718 |
| 29 | 782 |
| 30 | 1,125 |

The sponsors would like you to compare the pension liabilities (total present value of the extending cash flows) under two different methods:

- Method 1: For all the extending cash flows, use the LLP discount rate (the yield at LLP (AA corporate curve)).
- Method 2: For all the extending cash flows, extrapolate the discount rates by linearly interpolating between the rate at the LLP and the UFR per the formula below:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2ret-2025f-q10-1.png)

Where:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2ret-2025f-q10-2.png)

and

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2ret-2025f-q10-3.png)

**(i)** (0.5 points) Calculate the pension liabilities under Method 1. Please use the "F2RET Q10bi" tab in the Excel answer sheet to provide your answer.

**(ii)** (1.5 points) Calculate the pension liabilities under Method 2. Please use the "F2RET Q10bii" tab in the Excel answer sheet to provide your answer.

**(iii)** (1 point) Discuss the implications of the difference between these two calculations in parts (i) and (ii) in the financial statements/risk management. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

| Year | CF | PV |
|---|---|---|
| 21 | 220 | 118.2608407 |
| 22 | 280 | 146.1299002 |
| 23 | 350 | 177.342112 |
| 24 | 450 | 221.3701814 |
| 25 | 560 | 267.4591188 |
| 26 | 610 | 282.8537837 |
| 27 | 667 | 300.2761002 |
| 28 | 718 | 313.8211088 |
| 29 | 782 | 331.8388553 |
| 30 | 1125 | 463.4851045 |

Liabilities: \$2,622.84

**(ii)**

| Year | CF | r(t) | PV |
|---|---|---|---|
| 21 | 220 | 3.100% | 115.8752569 |
| 22 | 280 | 3.200% | 140.0247129 |
| 23 | 350 | 3.300% | 165.8672519 |
| 24 | 450 | 3.400% | 201.706356 |
| 25 | 560 | 3.500% | 236.962314 |
| 26 | 610 | 3.600% | 243.2070693 |
| 27 | 667 | 3.700% | 250.0917764 |
| 28 | 718 | 3.800% | 252.6961039 |
| 29 | 782 | 3.900% | 257.8433137 |
| 30 | 1125 | 4.000% | 346.8585015 |

Liabilities: \$2,211.13

**(iii)** The implications of using method 2 over method 1 is that cashflows at longer maturities are discounted at higher rates. Because of this, the present value will be lower and the single rate that would be equivalent to get to this present value would be higher. This would cause the DBO to be discounted further and the funding status could be improved.

## Part c (2 points)

Outline and explain two disadvantages of the linear extrapolation (under Method 2). Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

Two disadvantages

Sensitivity of the liability to the UFR and to the slope imposed. Also, this method can over- or underestimate the liability if the long-term equilibrium differs from the UFR.

> [!quote]- Original answer (French)
>
> Deux inconvénients
>
> Sensibilité du passif à l'UFR et à la pente imposée. Aussi, cette méthode peut sur ou sous-évaluer le passif si l'équilibre de long terme diffère de l'UFR.

## Part d (2 points)

Compare and/or contrast the IAS 19 and the CIA approach with respect to the following aspects. Please use the textbox in Brightspace to provide your answers.

**(i)** (0.5 points) Using high-quality corporate bonds as the basis for setting the discount rate assumption.

**(ii)** (0.5 points) Using the UFR when extrapolating the longer-term rates.

**(iii)** (0.5 points) Prescription for an extrapolation method.

**(iv)** (0.5 points) High level of consistency across practitioners.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

**(i)** IAS 19: rates derived from AA corporate yields in a deep market, if there is a lack of depth, we extrapolate.

CIA: like IAS 19 with the AA market, but LLP + extrapolation if it lacks depth

**(ii)** IAS 19: no UFR

CIA: UFR

**(iii)** No solutions deemed sufficient were available.

**(iv)** No solutions deemed sufficient were available.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - In (i), the CIA note goes beyond 10 years with Aa provincial bond yields, plus a spread set from A corporate yields. It doesn't extend the curve from a last liquid point towards a set rate.
> - In (ii), the CIA note doesn't use an ultimate forward rate. Neither does IAS 19, which says only to extrapolate current market rates along the yield curve.

> [!quote]- Original answer (French)
>
> **(i)** IAS 19: taux dérivés des rendements de sociétés AA sur un marché profond, si manque de profondeur, on extrapole.
>
> ICA: comme IAS 19 avec le marché AA, mais LLP + extrapolation s'il manque de profondeur
>
> **(ii)** IAS 19: pas d'UFR
>
> ICA: UFR
>
> **(iii)** No solutions deemed sufficient were available.
>
> **(iv)** No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The answer the CIA published stops before this point.*

**(iii) Prescription for a method**

- IAS 19 prescribes none. Where long bonds are scarce, it tells the entity to estimate the rate by extrapolating current market rates along the yield curve.
- The CIA note recommends a specific method. It adds a spread to Aa provincial yields, set from A corporate yields. The note is guidance and says that other methods may be appropriate.

**(iv) Consistency across practitioners**

- IAS 19 leaves room for different readings of "high quality", of which bonds to include and of how to extrapolate. Two actuaries can reach different rates for the same plan.
- The CIA approach gives more consistency in Canada, because it describes one method and a curve is published each month. Differences remain, since its use isn't compulsory and each plan's cash flows give a different single rate.

Sources: [CIA, Setting the Accounting Discount Rate Assumption for Pension and Post-employment Benefit Plans (second revision, December 2020)](https://www.cia-ica.ca/publications/220174e/), sections 2, 6 and 10; [IAS 19 Employee Benefits, as adopted in Regulation (EU) 2023/1803](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803), paragraphs 83 to 86.
