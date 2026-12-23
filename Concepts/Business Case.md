---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:185c989af2318b8c9487fc3020f8afccf01a85c6866d66bd6b42c2a78cb5dede
  sources:
    - "Guidance on Developing Business Cases, UK and Welsh Governments (2026), PDF pp. 9, 13-16, 40, 47-48. https://assets.publishing.service.gov.uk/media/6a4390675b6406df58c14006/Guidance_on_Developing_Business_Cases.pdf (sha256:d32441753d216b4bcfdd513aa954dcfed96f138e030f53244cfe8eb89d1741b5)"
    - "SOA Fellowship Admissions Course, What to Expect. https://www.soa.org/education/exam-req/course-info/edu-fac-course-info/what-to-expect/ (sha256:4c016c93f741b9034118fdf276a3130cd76b0483d5539b73ecce22fe539c36d9)"
    - "Communication Skills for Actuaries, CAS (2023), pp. 2-4. https://www.casact.org/sites/default/files/2023-07/Communication_Skills_for_Actuaries.pdf (sha256:61699dc7e0c593da6fc8e3dd4d6c03e647fc09bf186713ab36454dfe9c122e58)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Business Case.md
---

A **Business Case** is a document that gives a decision-maker the information, evidence and comparison of options needed to decide whether to go ahead with a proposal. It explains why the change is needed, which option is best, what it costs and how it will be delivered.

The UK government's Five Case Model, written for public spending, organises a business case around five questions that suit most proposals:

| Part | Question | Typical contents |
| :--- | :--- | :--- |
| Strategic case | Is it needed? | The problem, the objectives, the fit with [[Business Strategy\|strategy]] |
| Economic case | Which option gives the best value? | Options, costs, benefits, risks |
| Commercial case | Can it be bought or built? | Suppliers, contract terms, who carries which risk |
| Financial case | Can it be afforded? | Budget, funding, effect on the accounts |
| Management case | Can it be delivered? | Plan, governance, risk management, how success is measured |

The five parts describe one proposal and are developed together, so a change in the objectives changes the options worth comparing.

> [!idea] The idea
> Writing the case forces the proposer to test the proposal before money is spent on it.

## Developing the options

1. State the problem and set specific, measurable objectives.
2. List a wide range of options, including leaving things as they are.
3. Drop the options that don't meet the objectives or can't be delivered, which leaves a shortlist.
4. Compare the costs, benefits and risks of the shortlist, usually by [[Net Present Value|net present value]] or [[Cost-Benefit Analysis|cost-benefit analysis]].
5. Test how far the uncertain assumptions can change before the ranking does. This is a sensitivity analysis.
6. Recommend one option and explain the choice.

> [!example]- Which option should this insurer's business case recommend? {Example}
> An insurer wants to find complex claims sooner. All amounts are illustrative, run for four years, fall at year-end after the initial cost, and are discounted at 8%.
>
> | Option | Initial cost | Annual saving | Annual running cost |
> | :--- | ---: | ---: | ---: |
> | Keep the current process | $\$0$ | $\$0$ | $\$0$ |
> | Buy a vendor's model | $\$200{,}000$ | $\$250{,}000$ | $\$180{,}000$ |
> | Build a model | $\$600{,}000$ | $\$300{,}000$ | $\$100{,}000$ |
>
> This year's budget for the project is $\$400{,}000$.
>
> > [!answer]-
> > - The value of $\$1$ a year for four years at 8% is $\frac{1 - 1.08^{-4}}{0.08} = 3.3121$.
> > - Buying is worth $(250{,}000 - 180{,}000) \times 3.3121 - 200{,}000 = \$31{,}849$.
> > - Building is worth $(300{,}000 - 100{,}000) \times 3.3121 - 600{,}000 = \$62{,}425$.
> > - Building has the higher value, so it wins the economic case.
> > - It needs $\$600{,}000$ now against a budget of $\$400{,}000$, so it fails the financial case as planned.
> > - The case should recommend building only if the cost can be spread or more funding agreed. Otherwise buying is the best option the insurer can afford, and it still beats keeping the current process.

## Presenting it to stakeholders

[[Stakeholder|Stakeholders]] judge the same case by different questions. An actuary asks whether the data, assumptions and method are sound. A finance or operations manager asks what it costs and how it affects the business. The case should answer both.

> [!example]- How should a case for a new reserving system open for the chief actuary and for the chief financial officer? {Example}
> - For the chief actuary: the new system applies the same methods to every line and keeps a record of each assumption, so estimates are easier to review.
> - For the chief financial officer: the system closes the books three days sooner for a one-off cost and a yearly fee, and the case shows when it pays back.
> - The recommendation and the figures are the same in both. Only the order and the detail change.

> [!trap] Comparing the proposal with nothing
> A positive net present value shows that a proposal beats the current position. It doesn't show that the proposal is the best option, which needs realistic alternatives in the comparison.
