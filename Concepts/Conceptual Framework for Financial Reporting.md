---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:a6142b8b6589f6512114da2455c1a1a3aea4d61f0d3504cae2ff6389d910b2d8
  sources:
    - "IFRS Foundation, Conceptual Framework Project Summary (March 2018), chapters 1 to 7, sha256:0e59b63faaddbcebad62b8fedc5ea467d5570458ad107ad9aa77b17d6678d80a — https://www.ifrs.org/content/dam/ifrs/project/conceptual-framework/fact-sheet-project-summary-and-feedback-statement/conceptual-framework-project-summary.pdf"
    - "IFRS - Conceptual Framework for Financial Reporting, About, sha256:21f4b81e67a38417dcdeaf667c953d1bc91cc0542374cbbfc34fa61defb16db8 — https://www.ifrs.org/issued-standards/list-of-standards/conceptual-framework/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Conceptual Framework for Financial Reporting.md
---

A **Conceptual Framework for Financial Reporting** is the set of ideas that a body that writes accounting standards builds them on: what financial reports are for, what makes information useful, and what counts as an asset, a liability, income or an expense. The International Accounting Standards Board (IASB), which writes [[IFRS]], issued its [current framework](https://www.ifrs.org/issued-standards/list-of-standards/conceptual-framework/) in 2018. Its parts are:

1. The objective of financial reporting.
2. The qualities of useful information.
3. The reporting entity.
4. The elements of the statements.
5. Recognition and derecognition.
6. Measurement.
7. Presentation and disclosure.
8. Capital and capital maintenance.

The framework is not a standard, and it doesn't override one. The Board uses it to keep new standards consistent. A company uses it to choose an accounting policy when no standard applies, or when a standard allows a choice.

> [!idea] The idea
> With an agreed purpose and agreed definitions, a new kind of contract can be accounted for by reasoning from them, without waiting for a rule.

## The objective

Financial reports exist to help investors, lenders and other creditors decide whether to provide resources to the entity. They judge two things: the cash the entity is likely to generate, and how well management has used what it was given (its **stewardship**). Regulators and policyholders may read the reports too, but the reports aren't designed for them. [[Statutory Accounting Principles|Statutory accounting]] is, which is why it can give different figures.

## Useful information

Information must have two fundamental qualities. **Relevant** information can make a difference to a decision. A **faithful representation** shows the substance of what happened, and is as complete, neutral and free from error as possible. Four more qualities improve information that already has these two: comparability, verifiability, timeliness and understandability. The benefit of the information must also justify its cost. See [[Qualitative Characteristics of Accounting Information]].

## The elements

| Element | Definition |
| :--- | :--- |
| Asset | A present economic resource the entity controls because of past events |
| Liability | A present obligation to transfer an economic resource, because of past events |
| Equity | What is left of the assets after all liabilities are deducted |
| Income | A rise in assets or fall in liabilities that raises equity, other than money from the owners |
| Expenses | A fall in assets or rise in liabilities that lowers equity, other than money paid to the owners |

An economic resource is a right with the potential to produce benefits. The benefits don't have to be likely. A low probability matters later, for recognition and measurement. An obligation is a duty the entity has no practical ability to avoid, which can come from its own customary practice as well as from a contract.

> [!example]- Which of these does an insurer have at year-end, an asset, a liability or neither? {Example}
> 1. A claim that has happened and hasn't been reported.
> 2. Its plan to spend $\$10$ million on a new claims system next year.
> 3. A right to recover part of a paid claim from its reinsurer.
>
> > [!answer]-
> > - The unreported claim is a liability. The insured event is past, and the insurer must pay under the contract.
> > - The plan is neither. The insurer can still change its mind, so there is no present obligation.
> > - The recovery is an asset. It is a present right to cash, which the insurer controls because of a past event.

## Recognition and derecognition

**Recognition** puts an element in the statements. It is appropriate when it gives relevant information and a faithful representation. Three things can count against it: doubt over whether the item exists, a low chance of any cash flow, and a very uncertain measurement. An item left out for these reasons may still be disclosed in the notes.

**Derecognition** takes an item out. For an asset, this is normally when the entity loses control of it. For a liability, it is when there is no longer a present obligation.

## Measurement

| Basis | What it shows |
| :--- | :--- |
| Historical cost, including amortized cost | The price of the original transaction, reduced for an impaired asset and increased for an onerous liability |
| [[Fair Value\|Fair value]] | The price to sell the asset, or to transfer the liability, between market participants today |
| Value in use, or fulfilment value | The entity's own expected cash flows from using the asset or settling the liability |
| Current cost | The price to buy an equivalent asset today |

The choice depends on relevance and faithful representation. It considers how much the cash flows vary, how the entity uses the item, and how uncertain the estimate would be. The framework warns against an **accounting mismatch**, where related assets and liabilities are measured in different ways and the statements show a gain or loss that isn't real.

> [!example]- What does an insurer report if rates rise and only its bonds are at fair value? {Example}
> A life insurer's bonds, worth $\$500$ million, back liabilities also worth $\$500$ million. Both have a duration of $8$. Rates rise by $1\%$. The liabilities are carried at an amount based on the old rate.
>
> > [!answer]-
> > - The bonds fall by about $8(1\%)(500) = \$40$ million, which is reported as a loss.
> > - The economic value of the liabilities falls by about the same amount, but their carrying value doesn't change.
> > - The insurer reports a $\$40$ million loss although it is hedged. This is an accounting mismatch.
> > - Measuring both at a current value removes it. [[IFRS 17]] values insurance liabilities with current discount rates, so they can move with bonds held at fair value.

## Presentation and disclosure

The statement of profit or loss is the main source of information on performance, and in principle all income and expenses go in it. In exceptional cases the Board may send a change in the current value of an item to [[Comprehensive Income|other comprehensive income]], when that makes profit or loss more relevant. In principle the amount is later moved to profit or loss, which is called **recycling**.

> [!trap] Requiring an asset's benefits to be probable
> An older definition spoke of benefits "expected to flow". The 2018 definition asks only for a right with the potential to produce benefits. A low probability affects whether, and at what amount, the asset is recognized.
