---
id: "ila201i-ilalfmc-2022f-q8"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "IFRS 17"
learning_objective: "International Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/IFRS+17
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5d1bea83f89f239e2d0903098a0cce2e2ed4e4c60e7ea181bef0925be3b140d1
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 84–86, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 153–156, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2022f-q8.md
---

Company TPL sells a 10 year level term product which can be renewed at guaranteed premiums rates at the option of the policyholder. You are the actuary in charge of converting the modeling of reserves from CALM to IFRS 17. You are given the following output from the valuation system in Year 1 following transition:

| | Group A – Inforce at Transition (values at the beginning of year 1) | Group B – New Business Issued in Year 1 following transition (values at initial recognition) |
|---|---|---|
| PV of premiums | 13,000,000 | 1,300,000 |
| PV of benefits | 11,000,000 | 1,100,000 |
| PV of directly attributable maintenance expenses | 700,000 | 70,000 |
| Directly attributable acquisition expenses | 1,200,000 | 120,000 |
| Risk Adjustment | 1,000,000 | 100,000 |
| Contractual Service Margin (CSM) at Transition | 500,000 | Not Applicable |

| Year | T10 Coverage Units – Group A (thousands) | T10 Coverage Units – Group B (thousands) |
|---|---|---|
| 1 | 20,000,000 | 2,000,000 |
| 2 | 19,000,000 | 1,900,000 |
| 3 | 18,000,000 | 1,800,000 |
| 4 | 17,000,000 | 1,700,000 |
| 5 | 16,000,000 | 1,600,000 |
| Total | 250,000,000 | 25,000,000 |

Assume:

- No changes in non-financial or financial assumptions
- No experience variances
- Coverage Units are the policy face amount
- The Contractual Service Margin for Group A at the end of Year 1 is 241,500

## Part a (2 points)

Determine each of the following for Group B at initial recognition:

(i) The profitability classification of the group (with respect to Level of Aggregation).

(ii) The impact to the Insurance Service Result.

### Explanation

(i) Paragraph 16 requires entities to divide a portfolio of insurance contracts issued into a minimum of three groups of contracts:

- Loss-making contracts (if any).
- Contacts without significant risk of becoming onerous subsequently (if any).
- all remaining contacts (if any).

CSM at initial recognition is the best estimate present value of all cashflows less risk adjustment, floored at 0.

CSM = MAX ( PV(premiums) - PV(benefits) - PV(maintenance) - acquisition expenses - risk adjustment, 0)

T10: 1,300,000 - 1,100,000 - 70,000 - 120,000 - 100,000 = (90,000)

As the CSM cannot be negative, the CSM at inception for the T10 block is 0.

(ii) This group of contracts is loss-making (onerous). The CSM at initial recognition is not allowed to be negative; this loss must be recognized in the P&L (Insurance Service Results) immediately.

### Examiner Report

This question tested the candidates' knowledge of contractual service margins under IFRS 17

Candidates generally calculated the CSM correctly. Few candidates identified the three groups of contracts. Candidates that did not identify the classification of the group received partial credit.

## Part b (1 point)

Explain possible reasons why the CSM at initial recognition for Group B is not proportional to the CSM at Transition for Group A.

### Explanation

Where full retrospective method was used for Group A, past experience variances and changes in assumptions may have affected the CSM roll-forward.

If full retrospective method is not practicable, company may choose to use Fair Value Method; methodology is different than calculation of CSM at initial recognition.

It is uncommon for Fair Value method to produce a loss component at transition. Same product can have a positive CSM at transition even if it is generally loss making.

### Examiner Report

Some candidates explained that past experience variances and changes in assumptions may have affected the CSM roll-forward under the full retrospective method. Few candidates explained that the company may choose to use the Fair Value Method.

## Part c (5 points)

Explain the impact on the CSM or loss component at the end of year 1 and the Insurance Service Result in year 1 of each of the following separately:

(i) Actual death claims are increased by 1,000,000 in Group A.

(ii) Actual attributable maintenance expenses are increased by 100,000 in Group A.

(iii) Additional premium-related expenses of 100,000 in Group A.

(iv) A favourable change in non-financial assumptions of 1,000,000 in Group A.

(v) A favourable change in non-financial assumptions of 150,000 in Group B.

### Explanation

(i) Additional claims would impact P&L (insurance service expenses), profit decreases by 1,000,000.

No direct impact to CSM for claim payment. CSM would change slightly because coverage units would change and additional deaths affect future cash flow projections.

(ii) No impact to CSM

Additional expenses would impact P&L (Insurance Service Expenses)

(iii) Experience variance would increase by \$100,000 and reduce CSM by that amount. CSM amount is sufficient to absorb this; group remains in profitable status

No impact to P&L

(iv) Favorable change in NFS; CSM increases by 1,000,000

No direct impact to P&L from 1,000,000 assumption change itself. P&L changes slightly due to amortization of additional CSM

(v) 150000 does not impact P&L directly. 150000 impact of assumption change will first be applied to the loss component roll forward. Reversal of loss component will impact P&L. If loss component is fully reversed, the group will become profitable and a CSM will be established. In this case, the impact of the change in assumptions exceeds the amount of the loss component at initial recognition.

### Examiner Report

Many candidates explained the impact on parts (i), (ii) and (iv) correctly. For part (iii), some candidates identified the CSM impact correctly. Few candidates explained that there is no impact on P&L. For part (v), few candidates explained that there was no impact on P&L. Most candidates explained that the CSM will be established and loss component is fully reversed.

## Part d (1 point)

Explain how the calculation of the IFRS 17 liabilities would change for new business if the renewal premium rates after 10 years were no longer guaranteed and could be repriced at that time.

### Explanation

The Best Estimate Liability and CSM can only take into account cash flows that fall within the IFRS 17 contract boundary. The contract boundary will now end when the insurer has the right to reprice.

A substantive obligation to provide insurance contract services ends when:

a) The entity has the practical ability to reassess the risks of the particular policyholder and, as a result, can set a price or level of benefits that fully reflects those risks; or

b) Both of the following criteria are satisfied:

(i) the entity has the practical ability to reassess the risks of the portfolio of insurance contracts that contains the contract and, as a result, can set a price or level of benefits that fully reflects the risk of that portfolio; and

(ii) the pricing of the premiums up to the date when the risks are reassessed does not take into account the risks that relate to periods after the reassessment date.

The risk adjustment will likely be reduced to reflect the reduced risk given the insurer's right to reprice

### Examiner Report

Candidates generally explained that the contract boundary will end when the insurer has the right to reprice. However, few candidates explained that the risk adjustment will likely be reduced.

## Part e (1 point)

Explain why the Risk Adjustment for Group A at transition may be different from the current Margins for Adverse Deviation (MfAD) under IFRS 4.

### Explanation

Risk adjustment is for non-financial risk only. C-3 margins should be excluded.

Margin approach may not be used to determine risk adjustment. A variety of methods are acceptable.

Reflection of diversification benefits may differ from IFRS-17 approach.

Entity's Confidence level for Risk Adjustment may not be consistent with that inherent in IFRS-4 margins.

### Examiner Report

Most candidates explained RA is for non-financial risk only.Few candidates explained other differences.
