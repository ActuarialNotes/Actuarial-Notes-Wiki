---
aliases:
  - Insurer Receivership
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7a638b495a15f4f3eb50328108de40def3a414e281af0159619ecfe0fdd2e320
  sources:
    - "NAIC Insurer Receivership Model Act (#555), Oct 2007 printing, ss.105, 201, 207-209, 301-302, 401-404, 501-502, 611, 801-802, sha256:692adcb4c2ccc22fca440cf8b018f49c0ac75a718717061679fbbd6fdc06c774 — https://content.naic.org/sites/default/files/model-law-555.pdf"
    - "NAIC Property and Casualty Insurance Guaranty Association Model Act (#540), Fall 2023, ss.5, 8, 12, sha256:dc6da2405ba511c4310b26d120684d045df8ce5aea850696b0bd2d42e4365a2f — https://content.naic.org/sites/default/files/model-law-540.pdf"
    - "NAIC Risk-Based Capital (RBC) for Insurers Model Act (#312), s.6B(2), sha256:973063eff4e1d044765b1d06e88d025da452d900d587faadd85528ba4c45bf63 — https://content.naic.org/sites/default/files/model-law-312.pdf"
    - "11 U.S.C. §109(b)(2) (Cornell LII), sha256:f9c453132112f6c49523e26b4a7eed73620dbb2ca71312564ac89b8c635fc782 — https://www.law.cornell.edu/uscode/text/11/109"
    - "National Conference of Insurance Guaranty Funds, home page, sha256:7e68bce2476efebad280265f03b7b3a1b0fb48cd0f85275e171710907dfad05b — https://www.ncigf.org/"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Receivership.md
---

A **Receivership** is a court-supervised proceeding in which the insurance commissioner of an insurer's home state takes control of the insurer because it is insolvent or its condition endangers policyholders. In the U.S. it is the last step in [[Solvency Monitoring|solvency monitoring]], and it takes the place of bankruptcy, because the federal Bankruptcy Code does not let a domestic insurance company be liquidated under its Chapter 7.

There are three kinds of proceeding.

| Proceeding | Purpose | How it ends |
| :--- | :--- | :--- |
| Conservation | Hold the insurer steady while its condition is examined | Release, rehabilitation or liquidation |
| Rehabilitation | Correct the problems so the insurer can continue, or move its policies to a solvent insurer | Return to management, or liquidation |
| Liquidation | Collect the assets and pay the creditors in a fixed order | The insurer is wound up |

Each state has its own receivership law. The rules below are those of the Insurer Receivership Model Act, which the National Association of Insurance Commissioners (NAIC) wrote for states to adopt, so an actual state's law can differ.

> [!example]- Which proceeding fits each insurer? {Example}
> 1. The books are so incomplete that nobody can tell whether the insurer is solvent.
> 2. One bad line of business caused the losses. A solvent insurer will take over that line, and the rest is profitable.
> 3. Liabilities exceed assets by \$200 million, and no buyer or investor can be found.
>
> > [!answer]-
> > - The first suits **conservation**, because the condition has to be established before anything else is decided.
> > - The second suits **rehabilitation**, because the problem can be corrected and the insurer can continue.
> > - The third suits **liquidation**, because there is no realistic way to correct the problem.

## Starting a receivership

1. The commissioner of the state of domicile petitions that state's court. Nobody else can start the proceeding, including a creditor or the insurer itself.
2. The petition must state at least one ground. The grounds include insolvency, being unable to pay the next 90 days' obligations, books too poor to show the insurer's condition, and the consent of the insurer's board.
3. A very low [[Risk-Based Capital|risk-based capital]] ratio is also a ground. Below the Mandatory Control Level the commissioner must act, with narrow exceptions.
4. If any ground is proved, the court must issue the order.
5. The commissioner becomes the **receiver**, called the conservator, rehabilitator or liquidator according to the proceeding, and can appoint deputies and hire actuaries.

If delay would endanger policyholders, the court can first issue a **seizure order** without notice to the insurer, and the insurer can then ask for a hearing. The court oversees the case throughout. It approves the rehabilitation plan and the payments to creditors, and it receives regular accounts from the receiver.

## Conservation and rehabilitation

A conservator has 180 days, which the court can extend once by another 180, to ask for the insurer's release, rehabilitation or liquidation.

A rehabilitator replaces management and files a plan with the court within a year, unless the court allows longer. The plan must leave each class of claims at least as well off as a liquidation would, unless the claimants agree to less. If rehabilitation would be futile or would increase the risk of loss, the rehabilitator asks for liquidation.

## Liquidation

A liquidation order fixes everyone's rights as of its date. Property and casualty coverage continues for 30 days, unless the court approves longer, and ends sooner if the policy expires or is replaced. Reinsurers still owe their full share of each claim, even though the insurer itself pays only part of it.

The liquidator pays claims by class. Each class is paid in full before the next receives anything, and claims in the same class receive the same percentage. The act offers states two versions of the order, and the table is the first. The second moves the defense costs of property and casualty guaranty associations from Class 2 to Class 3.

| Class | Claims |
| ---: | :--- |
| 1 | Costs of administering the receivership |
| 2 | Expenses of the guaranty associations |
| 3 | Policyholders and third-party claimants, unearned premium, and claims the guaranty associations have paid |
| 4 | Mortgage and financial guaranty policies |
| 5 | Federal government |
| 6 | Employees' recent pay, up to a limit |
| 7 | Other unsecured creditors, including insurers owed money on reinsurance they bought from this insurer |
| 8–12 | State and local government, penalties, late claims, surplus notes, interest |
| 13 | Shareholders |

> [!example]- What percentage does each class receive? {Example}
> A liquidator has \$60 million to distribute. Claims are \$5 million in Class 1, \$3 million in Class 2, \$80 million in Class 3 and \$20 million in Class 7.
>
> > [!answer]-
> > - Classes 1 and 2 are paid in full, which uses $5 + 3 = 8$ million.
> > - That leaves $60 - 8 = 52$ million for Class 3.
> > - Each Class 3 claim receives $52/80 = 65\%$.
> > - Class 7 receives nothing, because Class 3 was not paid in full.

## Guaranty associations

Every U.S. state has a guaranty association, an industry-funded body that pays the covered claims of an insolvent insurer up to a limit. [[Guaranty Funds]] in Canada work in a similar way. Under the NAIC model act for property and casualty insurance:

- The association pays only after a final court order of liquidation that finds the insurer insolvent.
- Workers compensation claims are paid in full.
- Other covered claims are paid up to \$500,000 per claimant, and unearned premium up to \$10,000 per policy.
- The money comes from assessments on the state's other insurers, up to 2% of premium a year.
- The association takes over the rights of the claimants it pays, and recovers what it can from the liquidation in Class 3.

The dollar limits are those of the Fall 2023 model act, and each state sets its own.

> [!example]- How much does a claimant with a $\$900{,}000$ claim collect? {Example}
> The insurer in the last example owes the claimant \$900,000 under a liability policy. The state's limit is \$500,000 per claimant.
>
> > [!answer]-
> > - The guaranty association pays $\$500{,}000$.
> > - The other $\$400{,}000$ is a Class 3 claim in the liquidation and receives $65\%$, or $\$260{,}000$.
> > - The claimant collects $500{,}000 + 260{,}000 = \$760{,}000$.

> [!trap] Expecting the guaranty association to pay in every receivership
> Conservation and rehabilitation do not trigger it. Under the model act it pays only once a court has ordered liquidation and found the insurer insolvent.
