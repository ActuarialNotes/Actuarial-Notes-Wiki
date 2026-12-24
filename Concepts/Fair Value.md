---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b7e8fd42a06a047f96c5abdd9e624141927c0ceccc3839014cb245808f9a8359
  sources:
    - "IFRS 13 Fair Value Measurement, About page (IFRS Foundation), About — https://www.ifrs.org/issued-standards/list-of-standards/ifrs-13-fair-value-measurement/ (sha256 a23b46dbe9803bb240abf447fcf1ee93aed857cff7481ef701c745912fabd784)"
    - "Good General Insurance (International) Limited, illustrative disclosures (EY, May 2026), accounting policies 2.5(f) and 2.5(j); IFRS 17 policies — https://www.ey.com/content/dam/ey-unified-site/ey-com/en-gl/technical/ifrs-technical-resources/documents/en-gl-good-general-insurance-05-2026.pdf (sha256 80fb5d1cc9ebafffcd3b55796e1241245f13e3b90a7cda188f55efb0f8f43ccf)"
    - "RSM IFRS Insurance Limited illustrative annual report, 31 December 2025 (RSM), accounting policies; Note 33 — https://www.rsm.global/sites/default/files/media/PDF/Pinnacle%20IFRS%20Insurance%20Limited%20-%20Annual%20Report%20-%2031122025.pdf (sha256 55a4ec692c2b87d947ec62c1aa2442e6771bed97748259f123e819a936d173c7)"
    - "Commission Regulation (EU) 2023/1803, consolidated text, IFRS 13 paras 2-3, 9, 16, 24, 57, 61-67, 72-90, B13, B35-B36; IFRS 9 paras 4.1.1-4.1.5, 5.7.10; IFRS 17 paras 32-33 — http://publications.europa.eu/resource/celex/02023R1803-20240109 (sha256 9c7ca00da50c8b2f01865f01ce1986d65c70f8c267db4300218d58b226ee2bb6)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Fair Value.md
---

A **Fair Value** is the price that would be received to sell an asset, or paid to transfer a liability, in an orderly transaction between market participants on the measurement date. This is the definition in IFRS 13, one of the [[IFRS]] accounting standards. It is an exit price, seen from the side of a market participant that holds the asset or owes the liability.

The standard sorts every fair value into a hierarchy by its inputs:

| Level | Inputs | Typical example |
| :--- | :--- | :--- |
| 1 | Quoted prices in active markets for the identical item, unadjusted | A listed share |
| 2 | Other inputs that can be observed directly or indirectly | A bond valued from the yields of similar traded bonds |
| 3 | Inputs that cannot be observed | A private company valued from the holder's own cash flow forecast |

The measurement takes the level of its lowest-level significant input. One significant unobservable input makes the whole value Level 3.

> [!example]- Which level does each of these insurer's assets belong to? {Example}
> 1. Shares traded daily on the Toronto Stock Exchange, valued at the closing price.
> 2. A corporate bond that seldom trades, valued with the yields of similar bonds that do.
> 3. A private loan, valued with a market interest rate plus a credit spread the insurer estimates itself. The spread has a large effect on the value.
>
> > [!answer]-
> > - The shares are Level 1, because the price is quoted for the identical item.
> > - The bond is Level 2, because its inputs are observable but are not a quoted price for that bond.
> > - The loan is Level 3. The interest rate is observable, but the significant spread is not.

## Measuring it

The transaction is assumed to take place in the principal market for the item or, if there is none, in the most advantageous market the holder can reach. The assumptions are those market participants would use, including what they would assume about risk.

Where there is no quoted price, a valuation technique such as discounted cash flow is used, with as many observable inputs as possible. For known cash flows, the value is

> $$V = \sum_{t} \frac{CF_t}{(1+y)^t}$$

- $CF_t$ is the cash flow at time $t$.
- $y$ is the yield that market participants require on the measurement date.

> [!example]- What is this bond's fair value, and what value would amortised cost show? {Example}
> An insurer bought a 4% annual-coupon bond at its face value of $\$1{,}000$. Five years remain, and similar bonds now yield 5%.
>
> > [!answer]-
> > - The fair value is $40\,a_{\overline{5}|5\%} + 1{,}000(1.05)^{-5} = \$956.71$.
> > - Bought at face value, the bond stays at an amortised cost of $\$1{,}000$.
> > - The difference of $\$43.29$ is an unrealized loss from the rise in yields.

## Fair value in the accounts

IFRS 13 says how to measure fair value. Other standards say when to use it. Under IFRS 9, a debt investment falls into one of three categories:

| Category | On the balance sheet | Change in fair value goes to |
| :--- | :--- | :--- |
| Amortised cost | Amortised cost | Not recorded |
| Fair value through other comprehensive income | Fair value | Other comprehensive income, except credit losses and exchange differences |
| Fair value through profit or loss | Fair value | Profit or loss |

The category depends on the asset's contractual cash flows and on how the insurer manages the asset. Insurance liabilities are measured under [[IFRS 17]] from fulfilment cash flows and a contractual service margin, which is not a fair value measurement. An insurer may choose fair value through profit or loss for an asset if this significantly reduces an accounting mismatch with its liabilities.

> [!idea] The idea
> Fair value asks what the market would pay today, whatever the holder paid or intends to do.
