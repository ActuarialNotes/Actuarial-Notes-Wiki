---
id: "cia-f3ret-2025s-q4"
exam: "Exam F3RET"
topic: "Longevity Risk"
learning_objective: "Pension plan de-risking"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Longevity+Risk
  - Concepts/Annuity+Buyout
  - Concepts/Hedging
  - Concepts/Risk-Neutral+Valuation
  - Concepts/Credit+Risk
points: 6
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:59b18a5ee5f0e1d2c3a19d1f6c78de60ad6090a4b7a95460daf9908387ad9e00
  sources:
    - "CIA, FCIA Exam 3 Retirement benefits, April 2025 (one ZIP): exam p.7-8 (file sha256:c52bef22fb2b6f1a9230e5a73aa2f4a470973e158b7fef432dcaccd059739881), sample solutions pp.11-12 (file sha256:11eb5ce2cfd2372ef50462959729a2683543d0da2f57cc3b007c6d8165cab9a6), sample solutions workbook tabs Q4.d.i and Q4.e.i; ZIP sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707"
  open_findings: 2
  open_critical: 0
  log: .verify/questions/exam-f3ret/cia-f3ret-2025s-q4.md
---

You have projected the best estimate liability for a defined benefit (DB) pension fund over a 70-year horizon as follows:

![Exhibit, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3ret-2025s-q4-1.png)

Assume that the pension fund is not open to new entrants.

## Part a (0.75 points)

Explain the shape of the above curve. Identify and explain the main risk factor(s) that may have contributed to the shape of the tail. Please use the Brightspace textbox to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

While not open to new entrants, current active members are still earning benefits at a greater rate than benefits are being settled (via pension payments and decrements). This peaks and reverses between years 20 and 30 at which point the plan matures and draws down its pension liabilities through a combination of lump sums and ongoing pension payments. Eventually, the remaining liability relates to pensioners in receipt of payments. The long-tail is primarily due to longevity risk (mortality rates and mortality improvement rates) as pensioners may remain in payment status to an advanced age.

## Part b (1 point)

Identify and explain three traditional approaches for mitigating the pension risk identified in question (a) above. Please use the Brightspace textbox to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

Longevity swap: Contract under which an insurer makes variable payments to the pension fund in exchange for a fixed payment from the pension fund based on mortality (Type: Indemnity or index-based)

Buy-in: The buy-in asset is always the same as that of the associated liability. Allows immunization with this liability. Insurer pays the pension fund, which then pays the beneficiaries

Buy-out: Completely removes the plan's liability and asset from its books and thereby the responsibility toward the participants affected by the buy-out

> [!quote]- Original answer (French)
>
> Swap de longévité : Contrat selon lequel un assureur fait des paiements variables à la caisse de retraite en échange de paiement fixe de la caisse de retraite en fonction de la mortalité (Type : Dédommagement ou indiciel)
>
> Buy-in : L'actif du buy-in est toujours pareil à celui du passif associé. Permet une immunisation avec ce passif. Assureur paye la caisse de retraite qui par la suite paye les prestataires
>
> Buy-out : Élimine complètement le passif et l'actif du régime de ces livres comptables et par le fait même la responsabilité envers les participants touchés par le buy-out

## Part c (2 points)

Concerning its longevity risk exposure, the DB pension fund sold a 30-year long-term debt instrument (a special bond) to an investor under which the capital redemption (the face amount due at the maturity of the bond) is reduced if the DB pension fund experiences excess longevity in its underlying portfolio. The DB pension fund is assessing the exposure of this hedging instrument to the following risks:

A. Counterparty risk

B. Rollover risk

C.Basis risk

D.Legal risk

Perform the following tasks:

**(i)** (1 point) Describe each of the above risk (A, B, C and D) and explain how it affects the performance of the longevity hedge (the short position in the special bond). Please use the Brightspace textbox to provide your answer.

**(ii)** (1 point) Provide three differences between (1) the short position in the special bond and (2) traditional longevity mitigation plans. Please use the Brightspace textbox to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** A) Counterparty risk - the plan has a short position in this bond, that is to say they received upfront capital and will pay an amount at maturity that in part depends on mortality experience. As the premium is received upfront from the counterparty, this risk doesn't impact the longevity hedge described.

B) Rollover risk - 30 years is less than time-horizon the plan is concerned about. To maintain this hedge, the plan would want to re-issue a similar instrument. The plan faces the risk that the available terms at renewal are less favorable. As such, this can weaken the longevity hedge

C) Basis risk -- This is the risk that the agreed-upon mortality adjustment is inappropriate for the given group. This could possibly mean that the upfront premium is not commensurate with the risk that is being mitigated, thus weakening the hedged position

D) Legal risk -- This is a contract that has been entered into with a counterparty. Such contracts generally involve some amount of legal risk. For example, it's possible that the counterparty is not authorized to enter into such a contract for "reasons". The contract may be voided or need to be unwound, in which case the effectiveness of the hedge is weakened.

**(ii)** This short longevity hedge is different than traditional annuity purchases as the plan still pays members but pays less face value if they must pay for a longer period of time. It also differs from a longevity swap because traditionally that has the plan as the purchaser in the long position rather than the short position. It also differs from incentives for members to take lump sum payments as that requires a large up front cost for the plan in exchange for savings over time where the longevity hedge is a large income up front.

## Part d (1 point)

The pension fund is also considering the following one-year instrument:

| The instrument | One-year coupon bond |
|---|---|
| Maturity (year) | 1 |
| Face value (\$ million) | 100 |
| Price (per bond) (\$ million) | 100 |
| Coupon amount (\$ million) | 5 |
| Risk-free rate | 3% |
| Recovery rate | 70% |
| Random walk survival probability | 0.99 |

Perform the following tasks:

**(i)** (0.5 points) Calculate the expected present value (EPV) of the bond's future cash flows using the random walk probability. Please use the attached Excel file – tab Q4di to provide your answer.

**(ii)** (0.5 points) Explain why the above EPV is different from the bond price. Please use the Brightspace textbox to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

|  | cash flows | interest | PV if survive | PV if not survive |
|---|---|---|---|---|
| coupon | 5 | 0.9708737864 | 4.854368932 | 3.398058252 |
| face | 100 | 0.9708737864 | 97.08737864 | 67.96116505 |
|  |  |  | 101.9417476 | 71.3592233 |

survival: 99%

EPV: 101.6359223

**(ii)**

The EPV is different from the bond price since the EPV takes into account the probabiliy of the random walk. Therefore the EPV will always be lower than the actual bond price.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - In (ii), the EPV is not always lower than the bond price. Here it is higher: 101.64 against 100. The market price is lower because investors ask for a premium for bearing default risk, so the default probability the price implies (5.71%, in part e) is above the 1% used for the EPV.

## Part e (1.25 points)

Perform the following tasks:

**(i)** (0.5 points) Calculate the risk-neutral probability of default for this bond. Please use the attached Excel file – tab Q4ei to provide your answer.

**(ii)** (0.5 points) Explain why the above risk-neutral probability of default is different from the real-world probability of default. Please use the Brightspace textbox to provide your answer.

**(iii)** (0.25 points) Calculate the default risk premium. Please use the attached Excel file – tab Q4eiii to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** Bond price: 100

prob of default: 5.71%

Bond price*: 100

**(ii)**

The risk-neutral survival probability is the implied survival rate based on the price of the bond. In reality, an investor is demanding a premium, so they are (implicitly) conservatively estimating the survival probability.

**(iii)** No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The answer the CIA published stops before this point. Its figures are computed from the question's own data, not typed.*

**(iii)** The default risk premium is the extra expected return that investors get for bearing default risk. It is the bond's expected return, using the real-world probability of default, less the risk-free rate.

- Expected payment: $105 \times [0.99 + 0.01 \times 0.70] = 104.685$
- Expected return: $104.685/100 - 1 = 4.685\%$
- Default risk premium: $4.685\% - 3\% = 1.685\%$

As a check, the promised return of 5% is 2.0% above the risk-free rate. Of that, 0.315% covers the expected loss from default, and the other 1.685% is the premium.

In dollars, the premium is the difference between the expected present value in part (d) and the price: $101.64 - 100 = \$1.64$ million.

Some texts call the difference between the two default probabilities the premium. On that basis it is $6.35\% - 1\% = 5.35\%$ with the recovery used in part (d), 70% of the principal and the coupon. The published 5.71% in (i) recovers 70% of the principal only. An answer should say which definition it uses.
