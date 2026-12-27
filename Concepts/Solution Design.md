---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6f13dd8cd37b231893938397e8d8b51c3989852fd918b7c856f7115059a05f79
  sources:
    - "SOA, FAP Module Objectives (2020), pp.11, 26-28 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf (sha256 e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11)"
    - "SOA, Actuarial Science Foundations Module Objectives (2026), Actuarial Solutions 1-6 — https://www.soa.org/globalassets/assets/files/edu/asf-objectives.pdf (sha256 5051f1a7a4bf94e25664b77b90fa1586b8c5836396954b752ce912d18d55ded9)"
    - "Understanding Actuarial Management: the actuarial control cycle, 2nd ed. (published excerpt: contents and Introduction), pp.3-7; contents 6.4, 8.3 — https://www.soa.org/globalassets/assets/files/pubs/book-understanding-act.pdf (sha256 38d894def2a563e9aab167631ce7426af6dc1020bf6909089247bd27dacc3642)"
    - "CAS Enterprise Risk Management Committee, Overview of Enterprise Risk Management (2003), pp.113-114 — https://www.casact.org/pubs/forum/03sforum/03sf099.pdf (sha256 f433c8300785640b2f4fd168d3b38878d1bfbc9b9f8f74c08e43de8e98982efd)"
    - "ASB, ASOP No. 56, Modeling, s.3.1.1, 3.6.1 — https://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195-1.pdf (sha256 fba1fcec717852b4ce7611104841f39659e94cbe46f4dfb7d621b2cbf8e41f33)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Solution Design.md
---

**Solution Design** is the second stage of the [[Actuarial Control Cycle|actuarial control cycle]], in which the actuary turns a defined problem into a product, a funding plan, a reserve or another way of managing the risk. It comes after the problem has been defined and before the results are monitored, and it almost always involves a [[Actuarial Model|model]].

The work covers these steps, and any of them can lead back to an earlier one:

1. **Specify the options.** The actuary works from the needs of those with a stake in the solution and considers a range of solutions.
2. **Collect the data.** The actuary identifies the [[Data Quality|data]] needed and considers their source, quality, quantity and relevance.
3. **Choose the model** that matches the problem.
4. **Set the assumptions** for the key variables, such as future inflation or mortality, using the data to decide what is appropriate.
5. **Validate and reconcile.** The model is validated, and its results are [[Data Reconciliation|reconciled]] to the results that emerge.
6. **Select the best solution** for the problem and its risks.

> [!example]- How would an insurer design a lifetime annuity that rises with inflation? {Example}
> Suppose an insurer finds that retired customers want an income that keeps its value. It receives one premium and pays for life.
>
> > [!answer]-
> > - The design choices are how the increase is defined, whether payments are guaranteed for a minimum period, and which ages can buy.
> > - The data are the mortality of similar annuitants and the history of inflation and interest rates.
> > - The model projects the payments and gives their value, the price and the capital needed if inflation or life spans exceed the assumptions.
> > - Suppose the first run shows too much inflation risk for the company, so the design step is repeated with the yearly increase capped at 3%.
> > - The cap limits what the insurer owes when inflation is above 3%. The customer's income then loses some of its value, so the revised product meets less of the need.

## Matching the solution to the risk

The Casualty Actuarial Society's overview of [[Enterprise Risk Management|enterprise risk management]] names five ways of dealing with a risk: avoid the risk, retain and finance it, reduce it, transfer it, or exploit it. Insurance is the usual way to transfer a hazard risk. An insurer that retains risk holds capital to absorb it. The choice depends on the type of risk.

[[External Force|External forces]] such as regulation, tax and competitors' products can constrain the solution.

> [!example]- Which of these designs handles a mismatch between assets and liabilities? {Example}
> Suppose an insurer has sold five-year guaranteed deposits and holds one-year bonds, so it must reinvest four times at unknown rates. The options are to raise the price, buy five-year bonds, or drop the guarantee on new sales.
>
> > [!answer]-
> > - A higher price builds a cushion on new sales, and the reinvestment risk remains.
> > - Buying five-year bonds removes most of the risk, because the bonds mature when the deposits do.
> > - Dropping the guarantee passes the risk to new customers and does nothing for deposits already sold.
> > - The bonds solve the present problem. The other two are choices about future business.

## What a design should allow for

- **The client's needs.** The actuary has to understand what the client needs, and the client has to understand the actuary's advice.
- **Other stakeholders.** The customers, the shareholders, the tax authority and the regulator each have an interest in an insurance product.
- **Later experience.** Actual investment earnings, inflation, mortality and expenses will be compared with the assumptions.
- **Change.** The actuary may build flexibility into the solution so that it can respond.

> [!trap] Choosing the model before the problem is clear
> The problem is defined first, and the model is then chosen to match it. Its capability must be consistent with its intended purpose, such as identifying how volatile the results could be.
