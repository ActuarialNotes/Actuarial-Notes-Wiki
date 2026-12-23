---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:aa804e90e9491c123904c1f6ab80d537a832e0cf6646396760fbdafa024ffc32
  sources:
    - "Travelers, Understanding the Three Parties in a Surety Contract, whole article — https://www.travelers.com/resources/business-topics/surety-bond/parties-in-surety-contract (sha256 e1f01f6037761134d4cfac3799020dbd6636875dd48e57140350c4208272534a)"
    - "Federal Acquisition Regulation Part 28, 28.001, 28.102-1, 28.102-2 — https://www.acquisition.gov/far/part-28 (sha256 441168be60bb20c632b89163a495fb7ea9e064eede8ca31cf94af484676c9edb)"
    - "40 U.S.C. 3131 (Miller Act), (b) — https://www.law.cornell.edu/uscode/text/40/3131 (sha256 d615bfc0307c9d1d1d62db289474756511430df229845a8b805dbbc8aa8d69d1)"
    - "U.S. Small Business Administration, Surety bonds, bond types — https://www.sba.gov/funding-programs/surety-bonds (sha256 3592549975354a0ae77000ad133e1758591438f1951e824620afc231eafce8bc)"
    - "31 CFR 223.10, (a) — https://www.law.cornell.edu/cfr/text/31/223.10 (sha256 5ec1a36b034ee2053cdb60b5b2255f7a1d8ea41296c595736f5b3902c621e599)"
    - "31 CFR 223.11, (a)-(c) — https://www.law.cornell.edu/cfr/text/31/223.11 (sha256 20eb3f8ffe0ec5b56ab9c802ba2d5abae969ebba973774b3e31764de5ffb58e9)"
    - "IFRS 17 Insurance Contracts (IFRS Foundation, 2026 issued standards), B26(f) — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs17.html (sha256 81fe96357c6c94d322df581daed3d3ade75c7273274b5fadd232aa4c5239cfdf)"
    - "eCFR, 48 CFR 28.102-1 as of 15 December 2026, (a) — https://www.ecfr.gov/api/versioner/v1/full/2026-12-15/title-48.xml?part=28&section=28.102-1 (sha256 eecb538c3c457a4c08bdc245cdf97ba415d5a242948c72a5e671ebcd6f7c89b9)"
    - "eCFR, 48 CFR 28.102-2 as of 15 December 2026, (b) — https://www.ecfr.gov/api/versioner/v1/full/2026-12-15/title-48.xml?part=28&section=28.102-2 (sha256 1c7c0a49f9c9e473eb6bfa723f7b740d20dd95d0da5d665112be5fa37a806067)"
    - "eCFR, 31 CFR 223.10 as of 15 December 2026, (a) — https://www.ecfr.gov/api/versioner/v1/full/2026-12-15/title-31.xml?part=223&section=223.10 (sha256 d06b57a2bfadd9cf891ee10f95862eccfad30f06fddaca97b8f7bfb85e25bcc4)"
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed., May 2016), PDF p.28 — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Surety Bond.md
---

A **Surety Bond** is a three-party agreement in which a surety guarantees to an obligee that a principal will perform an obligation. If the principal fails, the surety pays the obligee's loss up to the bond amount, and the principal must then repay the surety.

The three parties are:

- The **principal** has the obligation, such as a contractor that must complete a building.
- The **obligee** is owed the obligation and holds the bond, such as the building's owner.
- The **surety** is the guarantor, such as an insurance company.

> $$\text{Surety's Payment} = \min\big(\text{Obligee's Loss},\ \text{Penal Sum}\big)$$

- $\text{Penal Sum}$ is the amount stated in the bond, the most the surety must pay.

> [!example]- What does the surety pay, and who bears the loss? {Example}
> A contractor agrees to build a school for $\$2{,}000{,}000$ and provides a performance bond for the full contract price. It becomes insolvent after the owner has paid it $\$1{,}200{,}000$. Another contractor finishes the school for $\$1{,}100{,}000$.
>
> > [!answer]-
> > - The owner still holds $2{,}000{,}000 - 1{,}200{,}000 = \$800{,}000$ of the contract price.
> > - Its loss is $1{,}100{,}000 - 800{,}000 = \$300{,}000$, which is below the penal sum, so the surety pays $\$300{,}000$.
> > - The surety has a claim against the contractor for the $\$300{,}000$. It bears the loss itself only to the extent that the contractor cannot repay.

## Types of bond

Contract bonds support a specific contract. Commercial bonds are those that government agencies require of certain businesses and individuals, to make sure they follow the law and to protect the public.

| Contract bond | What it guarantees |
| :--- | :--- |
| Bid bond | The bidder will not withdraw, and will sign the contract and provide the required bonds if it wins |
| Performance bond | The contractor will perform the contract |
| Payment bond | The contractor will pay those who supply labor and material |

## How a surety bond differs from insurance

| | Insurance policy | Surety bond |
| :--- | :--- | :--- |
| Parties | Insurer and insured | Surety, principal and obligee |
| Whose loss is paid | The insured's, or a third party's on the insured's behalf | The obligee's |
| Who bears the loss | The insurer, which has accepted the risk | The principal, which must reimburse the surety under an indemnity agreement |
| What is underwritten | The characteristics of the risk | The principal's finances, record and ability to perform |

For accounting purposes a surety bond can still be an [[Insurance Contract|insurance contract]] under [[IFRS 17]].

## Bonds on U.S. federal work

The Miller Act requires a performance bond and a payment bond on federal construction contracts. The statute names contracts over $\$100{,}000$. The Federal Acquisition Regulation, as of December 2026, applies the rule to contracts over $\$150{,}000$ and normally sets both bonds at $100\%$ of the contract price.

The U.S. Treasury certifies the companies that may write these bonds. A certified surety may not take a single risk above $10\%$ of its paid-up capital and surplus unless the excess is protected, for example by coinsurance or [[Reinsurance|reinsurance]].

> [!trap] Thinking the bond protects the business that buys it
> The principal applies for the bond, but the obligee is the one protected. A contractor that defaults still owes the surety whatever the surety paid.
