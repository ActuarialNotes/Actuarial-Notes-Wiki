---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:92c1d77f90e84f4dcb75b56531c26653794e9d2a563da6c8cae4d23842608980
  sources:
    - "HealthCare.gov Glossary, Allowed amount, entry — https://www.healthcare.gov/glossary/allowed-amount/ (sha256 f5a9926459c99f68bb4467fafe0e08d587a6793b27730975a7f64e915d789fc6)"
    - "HealthCare.gov Glossary, Balance billing, entry — https://www.healthcare.gov/glossary/balance-billing/ (sha256 8e65b739c6ed089e5b2887149053f5af98c1391a4b7001b25769010e9d319234)"
    - "Key Terms, Components of Payer Contracts Providers Should Know, whole article — https://www.healthcaredive.com/news/Key-Terms-Components-of-Payer-Contracts-Providers-Should-Know/885793/ (sha256 5941983f08c92189d8599a7604b46a855b02b92ab8c8d34e3f1367897e13e36d)"
    - "APTA, Managed Care Contracting, pp.5-10 — https://www.apta.org/contentassets/4571fe610daf4bf7b434e9e6521ac6ca/managed-care-contracting.pdf (sha256 87fdd4af5d26ff1d2bb8959701d24ffef0d157955e96768aa87edca2b9e20499)"
    - "SOA / Milliman, Provider Payment Arrangements, Provider Risk, and Their Relationship with the Cost of Health Care (October 2015), pp.14-21, 37-41; Appendix C pp.C-2 to C-3 — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2015-10-provider-payment-report.pdf (sha256 3e6de22898a202d7a445aeabdcdfcb82697d6c1d5a098c9262290cea1eb695ed)"
    - "CMS, Know your rights when using insurance, sections The No Surprises Act, Planned care, Exceptions — https://www.cms.gov/initiatives/your-patient-rights/medical-bill-rights/know-your-rights/insurance (sha256 dd4637d2ed855d61eccc9db773302ac9903065a76309e7ade81366f2ef6394d1)"
    - "CMS, Case Mix Index, definition — https://www.cms.gov/medicare/medicare-fee-for-service-payment/acuteinpatientpps/acute-inpatient-files-for-download-items/cms022630 (sha256 67a8f4e34943cd80dbcf3af31e2b6922d12ca12569f860a43682c2cdbffe1d83)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Provider Contracting.md
---

**Provider Contracting** is the negotiation and upkeep of the agreements under which physicians, hospitals and other providers treat a health plan's members on set terms and at set prices. In the United States these agreements create the plan's network, and the prices in them feed directly into its claim cost.

The central term is the **allowed amount**, the most the plan will pay for a covered service, also called the negotiated rate. It is usually well below the provider's billed charge. An in-network provider accepts it and may not bill the patient for the difference on a covered service. The saving from the contract is the discount:

> $$\text{Discount} = 1 - \frac{\text{Allowed amount}}{\text{Billed charge}}$$

> [!example]- A provider bills $\$1{,}000$ for a covered service, and the plan's allowed amount is $\$600$. What can the patient owe outside the network? {Example}
> - The contract discount for a network provider is $1 - 600/1{,}000 = 40\%$.
> - A network provider writes off the other $\$400$.
> - A provider outside the network has accepted no price, so it may bill the patient for the $\$400$. This is balance billing, and it adds to any [[Deductible|deductible]] the patient owes.
> - Since January 1, 2022, the federal No Surprises Act has barred most such bills for emergency care, for out-of-network providers at an in-network hospital or surgical centre, and for air ambulances.

## What a contract contains

- **Payment terms** give the method and the rates, such as a fee schedule, or a case rate or per diem for hospital stays. A "lesser of" clause pays the billed charge when it is below the scheduled rate.
- **Clean claim terms** say what a claim must contain to be paid without further questions.
- **Medical necessity terms** define the services the plan will pay for and may limit how often.
- **Network terms** set the credentials a provider needs and the plan products it takes part in.
- **Dispute resolution terms** say how denied claims are settled.
- **Term, termination and amendment clauses** set the contract period, any automatic renewal, and whether the plan can change terms by notice alone.

## Risk in the payment method

Each method shares risk differently, as set out under [[Provider Reimbursement]]. Four kinds matter in a negotiation:

- **Utilization risk** comes from how the payment method responds to a change in the number of services.
- **Technical risk** is that the contract's technical terms don't suit the population and circumstances.
- **Insurance risk** comes from normal variation in members' need for care, such as an unusual number of high-cost cases.
- **Performance risk** is that the provider delivers care of lower quality or less efficiently than the contract assumes.

When a contract passes insurance risk to a provider, the risk can be limited by a larger population, [[Health Risk Adjustment|risk adjustment]], stop loss, risk corridors or carve-outs. An [[Accountable Care Organization#Shared savings|accountable care contract]] also has to settle how members are attributed, how the target cost is set and trended, and which quality measures affect the payment.

## Evaluating an offer

Two offers can be compared by pricing the same past claims under each. For hospital admissions, a percent-of-charges contract and a [[Diagnosis-Related Group|DRG]] contract cost the same when the base rate is

> $$B^{*} = \frac{c \times \bar{Q}}{\text{CMI}}$$

- $c$ is the percentage of charges paid.
- $\bar{Q}$ is the average billed charge per admission.
- $\text{CMI}$ is the case mix index, the average DRG weight of the admissions.

> [!example]- Should the plan accept 50% of charges or a DRG base rate of $\$11{,}000$? {Example}
> Last year the hospital's 500 admissions averaged $\$30{,}000$ in billed charges, with a case mix index of 1.35. The hospital raises its charges by about 8% a year.
>
> > [!answer]-
> > - Percent of charges costs $0.50 \times 30{,}000 = \$15{,}000$ per admission.
> > - The DRG offer costs $1.35 \times 11{,}000 = \$14{,}850$ per admission, below the break-even base rate of $15{,}000/1.35 = \$11{,}111$.
> > - On last year's claims the DRG offer saves $500 \times 150 = \$75{,}000$.
> > - After an 8% rise in charges, percent of charges costs $\$16{,}200$ per admission and the DRG price hasn't moved. The gap becomes $500 \times 1{,}350 = \$675{,}000$.
> > - The DRG offer is cheaper and more predictable. The plan should still track readmissions, since the hospital now gains from short stays.

Price is only part of the evaluation. The network must also be large enough and close enough to members. Plans test **access**, such as the share of members with two primary care physicians within 10 miles, and **adequacy**, such as the number of physicians per 1,000 members. State and federal rules also set requirements.
