---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:33379484fcb9369321ace4a4d53d3710169aa8eb6188c45bbbe817260e1b362c
  sources:
    - "Pharmacare Act, S.C. 2024, c. 24, royal assent text of Bill C-64 — https://www.parl.ca/DocumentViewer/en/44-1/bill/C-64/royal-assent"
    - "Health Canada, National pharmacare bilateral agreements, page dated 26 January 2026 — https://www.canada.ca/en/health-canada/corporate/transparency/health-agreements/national-pharmacare-bilateral-agreements.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/National Pharmacare.md
---

**National Pharmacare** is the proposal that every resident of Canada be covered for prescription drugs under a common national standard, and the federal steps taken toward it. In 2026 it is not a single plan. Drug cover outside hospital still comes from [[Provincial Drug Plan|provincial plans]], group insurance and patients themselves.

The main designs differ in who pays first:

| Model | How it works | Role left to group plans |
| :--- | :--- | :--- |
| Universal single payer | One public plan covers listed drugs for everyone | Drugs off the list, and cost sharing |
| Fill the gaps | Public cover for people with no other plan, or with very high costs | Largely unchanged |
| Mandatory insurance | Everyone must have a private or a public plan, as in Québec | A required basic benefit |

> [!example]- Which model costs governments the most, and which one costs employers the least? {Example}
> - A universal single payer moves spending now paid by group plans and patients to governments, so public cost rises most, even with lower prices from buying in bulk.
> - The same model costs employers the least in premiums, although taxes to pay for it may rise.
> - A gap-filling plan costs governments least, and leaves employers paying for most working people.

## The Pharmacare Act

The federal *Pharmacare Act* became law on 10 October 2024. It does not create a national plan. It sets principles and allows federal payments for a first group of drugs.

- The principles are accessibility, affordability, appropriate use and universal cover.
- The federal government may pay a province or territory that agrees to increase public cover of prescription contraception and diabetes drugs. The cover has to be universal, single-payer and first-dollar, so the patient pays nothing.
- The Canadian Drug Agency was asked to prepare a list of essential drugs, to inform a national formulary, and a strategy for buying in bulk.
- A committee of experts was to advise on how to run and pay for universal pharmacare.

By January 2026, British Columbia, Manitoba, Prince Edward Island and Yukon had signed agreements.

## Effect on group plans

A public plan that pays first removes claims from a group plan. The yearly saving to the plan is

> $$\text{claims for the listed drugs} \times \text{share the public plan takes over}$$

The plan's cost for all other drugs stays the same, including the specialty drugs that drive its trend.

> [!example]- How much does a public diabetes and contraception program save this plan? {Example}
> A group drug plan in a province with an agreement has claims of $\$1{,}200{,}000$. Diabetes drugs are 15% of them and contraceptives 4%. The public program lists drugs that make up 60% of the plan's diabetes claims, and all of its contraceptive claims.
>
> > [!answer]-
> > - Diabetes claims taken over are $0.60 \times 0.15 \times 1{,}200{,}000 = \$108{,}000$.
> > - Contraceptive claims taken over are $0.04 \times 1{,}200{,}000 = \$48{,}000$.
> > - The saving is $\$156{,}000$, or 13% of claims.
> > - It is a one-time drop in level. The remaining claims keep their own trend, which may be higher because the drugs that left were not the fastest growing.

## Arguments for and against

- **For.** Some Canadians skip prescriptions because of cost, and a single buyer can negotiate lower prices.
- **Against.** Public spending rises, and a national list could be narrower than many private plans, so some insured people would lose cover for a drug unless their plan filled the gap.
- **Open questions.** Provinces run health care, and each has to agree. An employer that drops a drug benefit also has to decide what happens to the money it spent on it.

> [!trap] Pricing as if pharmacare were in force everywhere
> The federal payments reach only provinces with an agreement, and only the listed drugs. A national employer's plan needs a separate assumption for each province.
