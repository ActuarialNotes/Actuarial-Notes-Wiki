---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b9beadc32f700fabfa62ff21fc3ed561fa66395b5028cc30cdd9395f5a88369f
  sources:
    - "Kurniandi, Classification of Takaful Contracts (IAA, 2025), sections A and B, sha256:fb2163f5eca787962c0e67c9e0c5ea60b8e8e6ae58fd0baf5f51ec0e6826ae33 — https://actuaries.org/app/uploads/2025/08/Paper_2047_handout_1193_1.pdf"
    - "Swartz & Coetzer, Takaful: An Islamic Insurance Instrument (2010), CAS copy, pp. 334 to 338, sha256:d18589e6797ab8bb839db05a69615244b195527b79a47bb036c56ba5a167ed33 — https://www.casact.org/sites/default/files/2021-05/6I_Swartz.pdf"
    - "Bank Negara Malaysia, General Takaful: A Conceptual Framework (booklet), pp. 2 to 4, 8, 14 to 17, 25, 26, 31 and 32, sha256:eb604889c062bf1bde6008744032592fd83d59fbae69977b2f75e2a4c45ddd5c — https://www.bnm.gov.my/documents/20124/792374/booklet.en.pdf"
    - "Laws of Malaysia, Act 759, Islamic Financial Services Act 2013 (Bank Negara Malaysia copy), commencement, sections 30, 31, 95 and 282, sha256:a72baf9aeb87687b95ad006220aa5f5216bac14c492138904d236e478a0e6fef — https://www.bnm.gov.my/media/dlxnatfc/islamic-financial-services-act-2013.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Takaful.md
---

**Takaful** is a form of mutual insurance that complies with Islamic law (Shariah). Participants pay contributions into a common fund and agree to guarantee one another against a defined loss. An operator manages the fund for them, and in most takaful the operator does not bear the insurance risk. The word means "mutual guarantee" in Arabic.

Conventional insurance contains three elements that Islamic law prohibits. Takaful is designed to avoid them:

| Prohibited element | Where conventional insurance has it | What takaful does |
| --- | --- | --- |
| **Gharar** (uncertainty) | A premium is exchanged for a payment that may never come | The contribution is a donation to the group, so no uncertain payment is being bought |
| **Maisir** (gambling) | A party gains or loses by chance | Participants share losses and do not aim to profit |
| **Riba** (interest) | Funds are invested in bonds and other interest-bearing assets | Funds are invested only in Shariah-compliant assets |

The donation is called **tabarru'**. Each participant gives up part or all of the contribution to help any member who has a loss, and the donation makes the remaining uncertainty acceptable.

Participants need not be Muslim. In Malaysia takaful has attracted other customers too.

## Kinds of takaful

- **General takaful** covers property and liability for a short term, such as motor and fire.
- **Family takaful** combines long-term savings with protection against death or disability.
- **Cooperative takaful** is managed by the participants themselves.
- **Commercial takaful** is managed by a separate company, the **takaful operator**.
- **Retakaful** transfers part of a fund's risk to another operator or a retakaful company, as [[Reinsurance|reinsurance]] does for an insurer.

General takaful in Malaysia follows the usual principles of an insurance contract: [[Insurable Interest|insurable interest]], utmost good faith, indemnity and subrogation.

## Mudarabah and wakalah

Two contracts commonly govern the relationship between the operator and the participants:

| | Mudarabah | Wakalah |
| --- | --- | --- |
| Meaning | Profit sharing | Agency |
| Operator's reward | An agreed share of profit | A fee stated in the contract |
| Operating expenses, in the Malaysian booklet | Borne by the shareholders' fund | Charged to participants as a fixed upfront fee |
| Operator's investment risk | Possible, for example if it promises a minimum fund | None, because an agent does not guarantee a return |

A hybrid contract pays both a fee and a share of profit. At the time of Kurniandi's paper Malaysia allowed it for investment contracts, and Indonesia did not.

Under a conventional policy the operating profit belongs to the insurer's shareholders. In takaful, participants share a surplus among themselves, or with the operator if the contract says so.

## A deficit in the fund

If the takaful fund is smaller than its actuarial liabilities, the operator lends it the difference. This loan, **qardh al-hasan**, carries no interest and needs no security. The balance required is

> $$Q = \max(0,\ L - F)$$

- $Q$ is the loan outstanding.
- $L$ is the actuarial liabilities, such as unearned contributions, future claims and claims already incurred.
- $F$ is the takaful fund, which is last year's fund plus contributions and investment return, less claims.

Later surpluses repay the loan. Until it is repaid, neither the participants nor the operator receives a share of the profit.

> [!example]- How much does the operator lend this fund, and how much is repaid a year later? {Example}
> A takaful fund starts the year at 50 million. It receives 20 million of contributions and 3 million of investment return, and pays 18 million of claims. Its actuarial liabilities at the end of the year are 59 million. A year later the fund is 62 million and the liabilities are 63 million.
>
> > [!answer]-
> > - The fund at the end of the year is $50 + 20 + 3 - 18 = 55$ million.
> > - The operator lends $59 - 55 =$ **4 million**.
> > - A year later the loan needed is $63 - 62 = 1$ million.
> > - The fund repays $4 - 1 =$ **3 million**, and nobody shares a profit yet.

The loan shows why a takaful operator also needs [[Capital|capital]]. The operator does not bear the claims, but it must be able to fund a deficit and may not be repaid for years.

## Regulation

Takaful has the usual prudential rules and a second layer of oversight for Shariah.

- **Prudential and conduct rules.** In Malaysia the central bank, Bank Negara Malaysia, supervises operators. The booklet assigned for the exam uses 2005 figures and describes the rules under the Takaful Act 1984, which included minimum capital, fit and proper directors and clear disclosure to participants. The Islamic Financial Services Act 2013 repealed that Act on 30 June 2013, so the booklet's amounts and limits may be out of date.
- **Shariah oversight.** Each Malaysian operator has a Shariah committee whose members the central bank approves, which the 2013 Act also requires. A national Shariah Advisory Council decides questions of Islamic law for the whole market.
- **Deficits.** The 2013 Act requires the operator to support a takaful fund in deficit with a loan or other help from the shareholders' fund.
- **Separate funds.** Participants' money is kept apart from the shareholders'. Indonesia requires a takaful fund, an investment fund and a corporate fund.

The first modern takaful company was founded in Sudan in 1979. Growth is held back by low awareness, by the belief that takaful is only for Muslims, and by operators' short records of financial strength compared with conventional insurers. **Micro-takaful** offers cover to poor households, and it also lacks trained staff and suitable regulation.

> [!trap] Treating the operator as the insurer
> A conventional insurer takes the risk and keeps the underwriting profit. In takaful the participants carry the risk together. The operator earns a fee or an agreed share, and its interest-free loan to a fund in deficit is an advance that the fund repays.
