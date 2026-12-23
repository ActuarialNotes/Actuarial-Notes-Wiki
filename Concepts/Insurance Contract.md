---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f8332b9078cb9be134378592dd49707b84245bc847c76aee439cff0cec1713bc
  sources:
    - "IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued standards), paras 3, 7; App. A; B17-B27 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html (sha256 81fe96357c6c94d322df581daed3d3ade75c7273274b5fadd232aa4c5239cfdf)"
    - "Insurance Act [RSBC 2012] c.1, Part 1, current to 15 December 2026, s.1 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/12001_01 (sha256 35d4067face153e34b531f49450812f442e13259f5376223fff984d7816eae4c)"
    - "Insurance Act [RSBC 2012] c.1, Part 2, current to 15 December 2026, ss.8, 10, 16(3), 17, 29 (conditions 1, 3, 5), 35(2) — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/12001_02 (sha256 5d87c081cb72bd20f6283b0ba511bf103be27a137b0a917e628521f883958f9a)"
    - "Insurance Act [RSBC 2012] c.1, Part 3, current to 15 December 2026, ss.45, 51, 66, 69 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/12001_03 (sha256 b26e75de683989f4c9cb94a9f1d1f71972f1a43c7de6fccde54d02bf07e561a9)"
    - "Insurance Regulation, B.C. Reg. 403/2012, current to 15 December 2026, s.5 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/403_2012 (sha256 ade33492255552aaf3982845ae0da426249e35ee17ab5b724de01f484488fda2)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Insurance Contract.md
---

An **Insurance Contract** is an agreement in which an insurer accepts a risk from a policyholder and promises to pay if an uncertain event harms the policyholder. The term has two uses. In law it is the binding agreement, which the [[Insurance Policy|insurance policy]] puts in writing. In accounting it is any contract that meets the definition in [[IFRS 17]], whatever the contract is called.

| | In Canadian law | Under IFRS 17 |
| :--- | :--- | :--- |
| Question | Is the agreement valid, and what does each side owe? | Does this contract follow the IFRS 17 measurement rules? |
| Test | The requirements of contract and insurance law | Transfer of significant insurance risk |

## Legal requirements

Three principles apply to an insurance contract:

1. **Insurable interest.** The insured must stand to lose if the event occurs. An [[Insurable Interest|insurable interest]] separates insurance from a wager.
2. **Indemnity.** Property and liability insurance restores the loss and does not leave the insured better off. [[Insurance Contract Characteristics#Indemnity|Indemnity]] is why recovery is limited to the loss.
3. **Utmost good faith.** The applicant must disclose the facts that are material to the risk, and hiding or misstating one can make the contract void. [[Duty of Good Faith]] covers what the insurer owes in return.

## Changing and ending a contract

These rules are from British Columbia's *Insurance Act*, current to December 2026, and other provinces may differ.

- **Assignment.** A property contract still covers the loss after title passes by death, succession or operation of law. A sale is not on that list. A life insurance contract can be assigned to another person, unless the contract says otherwise. An assignee who gives the insurer written notice has priority over any assignee who has not already done so.
- **Termination.** For property and most other general insurance, the insurer must give 15 days' notice by registered mail, or 5 days' written notice delivered in person. The insured may end the contract at any time.
- **Refund.** If the insurer terminates, it keeps the premium proportional to the time expired, or any higher minimum the contract sets. If the insured terminates, the insurer keeps the *short rate* premium set out in the contract, subject to the same minimum.
- **Renewal.** The insurer can renew with a renewal receipt that identifies the contract by number or date, without setting out the terms again.

> [!example]- What refund is due? {Example}
> A business pays an annual premium of $\$7{,}300$ for fire insurance. The insurer gives proper notice, and the contract ends after 100 days.
>
> > [!answer]-
> > - The insurer terminated, so the earned premium is proportional to the time expired.
> > - The insurer keeps $7{,}300 \times 100/365 = \$2{,}000$.
> > - The refund is $\$5{,}300$, unless the contract sets a minimum retained premium above $\$2{,}000$.

## The IFRS 17 definition

IFRS 17 defines an insurance contract as one under which the issuer accepts **significant insurance risk** from the policyholder, by agreeing to compensate the policyholder if a specified uncertain future event adversely affects the policyholder. [[Insurance Risk|Insurance risk]] is any transferred risk other than financial risk.

The risk is significant if both of these are true of some scenario with commercial substance:

- The insured event would make the issuer pay significant additional amounts, compared with no event.
- The issuer could lose money on a present value basis.

The test is applied contract by contract, and the event may be extremely unlikely.

> [!example]- Which of these are insurance contracts under IFRS 17? {Example}
> 1. A one-year earthquake policy, where a claim is very unlikely.
> 2. A savings contract that returns the account value on death, with no extra benefit.
> 3. A bond that pays the holder if a third party fails to finish a building.
> 4. A manufacturer's own warranty on the goods it sells.
>
> > [!answer]-
> > - The earthquake policy is one, because a claim could be large even though it is unlikely.
> > - The savings contract is not. Death does not lead to any additional payment.
> > - The [[Surety Bond|surety bond]] is one if the risk transferred is significant.
> > - The warranty is outside IFRS 17, because a manufacturer's own product warranty is accounted for under other standards.

IFRS 17 covers the insurance contracts an entity issues and the reinsurance contracts it holds, but not insurance it buys as an ordinary policyholder. Which of a contract's cash flows are measured depends on its [[Contract Boundary|contract boundary]].

> [!trap] Judging insurance risk on the portfolio
> A large portfolio can have predictable claims and still consist of insurance contracts. IFRS 17 asks whether each contract could lead to a significant additional payment.
