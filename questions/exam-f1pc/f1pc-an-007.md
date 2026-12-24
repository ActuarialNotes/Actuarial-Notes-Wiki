---
id: "f1pc-an-007"
exam: "Exam F1PC"
topic: "Elasticity"
learning_objective: "Portfolio analytics"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Elasticity
  - Concepts/Price+Optimization
  - Concepts/Unfair+Discrimination
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ba2af140eff7ae9c62a55a11e8e4ba25febab85b808175e29be4a4f897bb3b89
  sources:
    - "Guven and McPhail, Beyond the Cost Model, CAS E-Forum, Spring 2013, pp. 3-17, 27, https://www.casact.org/pubs/forum/13spforum/Guven_McPhail.pdf, sha256:bad9c9dcb47c30c293a9633a94fbc4c3138f9a52e4ccf009217a5b4a8b0dc3b0"
    - "Werner and Modlin, Basic Ratemaking (CAS, 5th ed., 2016), pp. 250, 258-260, https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c"
    - "NAIC, Price Optimization White Paper (2015), paragraphs 46-49, PDF pp. 15-16, https://www.casact.org/sites/default/files/2021-03/6U_NAIC_Price.pdf, sha256:9c7db398166cedfbdf8f0e115b0923224db2a6d803fd22817d991612be5af636"
    - "AIRB, Filing Guidelines for Change in Rates & Rating Programs, effective January 1, 2027, pp. 1-5, https://www.airbfordrivers.ca/wp-content/uploads/2026/12/Filing-Guidelines-Effective-January-1-2027-Final.pdf, sha256:885b931f1abace7b866b7decd9c3688ba89371f4caf442c5c5ef57e969a54fa9"
    - "Automobile Insurance Rate Stabilization Act, 2003, S.O. 2003, c. 9 (consolidation from June 8, 2019), s. 3, https://www.ontario.ca/laws/docs/03a09_e.doc, sha256:f9c40ed26298a8101f08dee4a270520a13036904d364aebb6b76f5f0730dcc01"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/f1pc-an-007.md
---

An insurer sells home insurance directly and through brokers. It has records of quotes and renewals for the last two years and wants to measure price elasticity.

## Part a (3 points)

Describe three practical problems the insurer is likely to meet in measuring elasticity from these records. Suggest how to deal with each.

### Explanation

Any three of these, each with a reasonable response, are acceptable:

1. **Defining a quote.** One applicant may ask for several quotes with different deductibles. Counting each one makes demand look lower. The insurer can keep one quote for each applicant, such as the last one.
2. **Missing outcomes.** A quote may have no recorded answer. The insurer can treat a quote as rejected after a set number of days.
3. **Competitors' prices.** Customers respond to other insurers' prices, which are not in the records. The insurer can estimate them from competitor rates or a market survey and include the relative premium as a predictor.
4. **Different behaviour by group.** New applicants and renewing customers respond differently, and so may broker and direct customers. The insurer can fit separate conversion and retention models with distribution channel as a predictor.
5. **Changes over time.** Two years may include unusual market conditions. The insurer can test the model on a later period that was not used to fit it.

## Part b (1 point)

A manager suggests charging long-standing customers more because the model shows they are less likely to leave. State the main objection to this.

### Explanation

Two customers with the same expected claims and expenses would pay different rates for a reason unrelated to risk. A 2015 paper by the U.S. regulators' association, the NAIC, calls this unfairly discriminatory. In automobile insurance, Ontario and Alberta require rating systems to be reasonably predictive of risk and to distinguish fairly between risks.

Source: Guven and McPhail, "Beyond the Cost Model", CAS *E-Forum*, Spring 2013; Werner and Modlin, *Basic Ratemaking*, Chapter 13; NAIC, *Price Optimization White Paper*, 2015; AIRB, *Filing Guidelines* effective January 1, 2027, p. 2.
