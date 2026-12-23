---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:01a89565b27b7304f306d645bb06a0128a2eee4e64d059c0498aca4127fdca2d
  sources:
    - "13 CFR 115.10, Definitions, sha256:80465965b251eba8640fe4732c66dd5569221762b458819b8196e7ea8194fb2f — https://www.law.cornell.edu/cfr/text/13/115.10"
    - "13 CFR 115.16, Determination of Surety's Loss, sha256:488ad02fd8be797400c74e707f07985cb670d82bd56946fde3860d26feeb844f — https://www.law.cornell.edu/cfr/text/13/115.16"
    - "40 USC 3131(b), sha256:d615bfc0307c9d1d1d62db289474756511430df229845a8b805dbbc8aa8d69d1 — https://www.law.cornell.edu/uscode/text/40/3131"
    - "FAR 28.102-1, sha256:1d1432ff9a627c878d25b7b37931ff345ddb470ad78eaf76a120d255f63144eb — https://www.acquisition.gov/far/28.102-1"
    - "SBA, Surety bonds, sha256:3592549975354a0ae77000ad133e1758591438f1951e824620afc231eafce8bc — https://www.sba.gov/funding-programs/surety-bonds"
    - "IRMI Insurance Glossary, 'surety bond' (read 2026-12-23), sha256:6471f9f8625f6ae6efe795cd9e0b55fc6302712bcf9fac8beb29e09a05ebf249 — https://www.irmi.com/term/insurance-definitions/surety-bond"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Surety Bond.md
---

A **Surety Bond** is a three-party contract in which a surety guarantees to an obligee that a principal will perform an obligation. If the principal defaults, the surety performs or pays, up to the bond's **penal sum**, and then recovers what it can from the principal. The parties are:

1. **Principal.** The party that owes the obligation and buys the bond, such as a building contractor.
2. **Obligee.** The party the obligation is owed to, which the bond protects, such as the owner of the building.
3. **Surety.** The guarantor, usually an insurance company.

> [!example]- Who is the principal, the obligee and the surety, and who bears the loss in the end? {Example}
> A city hires Alder Paving to resurface a road for $\$800{,}000$ and requires a performance bond, which Beacon Insurance issues. Alder stops work halfway. Beacon pays $\$90{,}000$ above the city's remaining budget to have another contractor finish. Alder's owners had signed an agreement to repay Beacon.
>
> > [!answer]-
> > - Alder is the principal, the city is the obligee and Beacon is the surety.
> > - The city gets its road for the price it agreed.
> > - Beacon pays $\$90{,}000$ first, then claims it from Alder and its owners. The loss is theirs in the end, and Beacon keeps only what they cannot repay.

## Bond and insurance policy

| | Surety bond | Insurance policy |
| --- | --- | --- |
| Parties | Three | Two |
| Who is protected | The obligee, not the buyer | The buyer, or people the buyer injures |
| Recovery | From the principal, under an indemnity agreement | None from the insured |

Before it issues a bond, the surety examines the principal's capital or credit, its capacity to do the work and its character.

## Contract bonds

A **contract bond** guarantees the terms of a particular contract, most often for construction:

| Bond | Guarantees | Surety's loss, up to the penal sum |
| --- | --- | --- |
| Bid | The bidder will sign the contract at its bid and supply the bonds it requires | The next higher responsive bid less the bonded bid |
| Performance | The contract will be completed on its terms | The cost of completing the contract above the unpaid price |
| Payment | Workers, suppliers and subcontractors will be paid | The unpaid claims for labour and materials |
| Maintenance or other ancillary | Related duties, such as correcting defects | The amount the bond covers |

For a bid bond, the surety's loss before recoveries is

> $$L = \min\big(B_2 - B_1,\ P\big)$$

- $B_1$ is the bonded bid.
- $B_2$ is the next higher responsive bid.
- $P$ is the penal sum.

The loss on a performance bond is worked through in [[Specialty Insurance Coverage#Surety|the surety section of specialty coverages]].

> [!example]- A contractor bids $\$4{,}000{,}000$ with a bid bond for 5% of its bid, then refuses to sign. The next bid is $\$4{,}260{,}000$. What does the surety owe? {Example}
> - The penal sum is $0.05 \times 4{,}000{,}000 = \$200{,}000$.
> - The difference between the bids is $\$260{,}000$.
> - The surety owes $\min(260{,}000,\ 200{,}000) = \$200{,}000$, and the owner bears the other $\$60{,}000$.

In the United States, the Miller Act requires a performance bond and a payment bond on federal construction contracts above \$100,000, a threshold the procurement rules now set at \$150,000. The performance bond protects the government. The payment bond protects those who supply labour and material, and is normally for the full contract price.

## Commercial bonds

A **commercial bond** guarantees that a person or business will obey a law or carry out a duty:

- **License and permit bonds** are required of certain businesses, to protect the public against fraud and other harm.
- **Fiduciary and other court bonds** guarantee the conduct of an executor, a guardian or a party to a lawsuit.
- **Public official bonds** guarantee that an official will perform the duties of the office.

> [!trap] Saying the bond protects the contractor who bought it
> The principal pays the premium and gets no protection from the bond. It must repay the surety for any loss. What it gains is the chance to bid for the work.
