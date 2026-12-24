---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:2b6226d77b21b48f01c56d0a16dfb1467aaba2b78a02325483ff96696c24f725
  sources:
    - "IAIS, Issues paper on life insurance securitisation (2003), pp. 4-12, sha256:c124eaa00ecaa9c1fc5909cd15b68007b797e414ebe92e7b122d8c806ba11248 — https://www.iais.org/uploads/2022/01/Life_insurance_securitisation.pdf.pdf"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), chapter 6, sections 1.1.5, 6.8.1 and 6.8.5, sha256:e41dfd08dce971d8cb540756a5e2099672f2dd601d7cf7dd8a37c3fbcf3ad528 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), chapter 10, sections 10.1.2 and 10.4.1, sha256:2143e2546c875a408aaa86302d7ee4f62ada71fb99ddf5a4f1c2ad2c7325e9a6 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-10-credit-reinsurance"
    - "15 U.S.C. 78o-11(c)(1)(B), sha256:0dc5dee11cfd1db3d2a71c99c5d8f082997761cc7856a0784daa945778b86fac — https://www.law.cornell.edu/uscode/text/15/78o-11"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Securitization.md
---

**Securitization** is the transfer of a pool of assets, or of a defined block of insurance risk, to a bankruptcy-remote **special purpose vehicle** (SPV) that funds itself by issuing securities to capital-market investors, who are paid only from what the pool produces. In insurance it is how [[Catastrophe Risk|catastrophe risk]] moves from insurers' balance sheets to investors, through [[CAT Bonds|cat bonds]] and other [[Insurance-Linked Securities|insurance-linked securities]].

The cash flows to all the classes of security together are

> $$\sum_{j} \text{CF}_j = \text{CF}_{\text{pool}} - \text{Fees}$$

- $\text{CF}_j$ is the cash flow to the $j$-th class of security.
- $\text{CF}_{\text{pool}}$ is the cash flow the pool produces.

The classes may be pro-rata (a *pass-through*) or prioritised tranches ([[Structured Finance|structured finance]]). Either way, investors together receive exactly what the pool produces, so securitization repackages risk and return and does not create them.

The originator gains funding and liquidity, capital relief (the assets or risk leave its balance sheet) and a transfer of risk to parties who can hold it more cheaply. Investors gain exposures cut to the risk level they want and, for insurance risk, returns largely uncorrelated with the rest of their portfolio.

## Mortgage securitization

To ensure a continuous supply of credit to home buyers, government-sponsored enterprises such as Fannie Mae, Freddie Mac and Ginnie Mae were chartered to buy mortgages originated by local banks, provided the loans meet size and credit-quality requirements. They repackage these *conforming* mortgages into mortgage-backed securities and resell them in the capital markets with the implicit guarantee of the U.S. government. Non-conforming loans, jumbo and subprime mortgages, are ineligible. Their originators hold them or sell them directly, and subprime loans reached the capital markets through *private-label* mortgage-backed securities issued by, among others, Wall Street banks.

The weak points of securitization are incentives and correlation. An originator that sells everything it makes has little reason to underwrite carefully ([[Moral Hazard|moral hazard]]) and every reason to sell its worst assets ([[Adverse Selection|adverse selection]]). After [[Dodd-Frank]], U.S. securitizers must generally retain at least $5\%$ of the credit risk. Correlated defaults defeat the diversification the ratings assumed, and mortgage pools add [[Prepayment Risk|prepayment risk]].

> [!example]- How much of the extra loss does the originator bear under each form of retention? {Example}
> An originator securitizes a $\$500$ million pool of auto loans and retains 5%, or $\$25$ million. Expected pool losses are 2% ($\$10$ million), and lax underwriting would raise them to 4% ($\$20$ million). The retention is either (a) a 5% vertical slice of every tranche or (b) a $\$25$ million first-loss piece.
>
> > [!answer]-
> > - Lax underwriting adds $20 - 10 = \$10$ million of pool losses.
> > - A vertical slice bears 5% of every loss, so the originator bears $0.05 \times 10 = \$0.5$ million.
> > - A first-loss piece absorbs every dollar of pool loss up to $\$25$ million, so the originator bears the whole $\$10$ million increase.
> > - The first-loss piece makes the originator bear the cost of its own underwriting, while the vertical slice passes 95% of it to investors.

## Catastrophe risk securitization

A mega-catastrophe is large relative to reinsurers' capital but small relative to capital markets. A $\$100$ billion loss is well under $1\%$ of the value of U.S. stocks and bonds. Catastrophe losses are nearly uncorrelated with financial markets, so investors earn a diversifier. The securities are **fully collateralised**, removing the [[Reinsurance Credit Risk|reinsurer credit risk]] that is worst exactly when a catastrophe strikes. Multi-year terms lock in price through the reinsurance cycle.

The costs are higher fixed set-up costs (legal, modelling, rating, the SPV) and disclosure of the sponsor's exposure. Unless the trigger is the sponsor's own losses, there is also **basis risk**, which can cost the contract its treatment as reinsurance. Cummins's view is that securitization complements [[Reinsurance|reinsurance]] rather than replacing it.

> [!example]- What are the expected recoveries from this reinsurer and from this cat bond? {Example}
> An insurer needs $\$100$ million of protection on a layer that is fully used with probability 1% a year and untouched otherwise. Option A is a traditional reinsurer whose default probability is 0.5% in an ordinary year but 8% given the industry catastrophe that exhausts the layer. Option B is a fully collateralised cat bond.
>
> > [!answer]-
> > - The expected loss to the layer is $0.01 \times 100 = \$1.00$ million.
> > - The reinsurer pays only if it survives the catastrophe, so $E[\text{Recovery}_A] = 0.01 \times 100 \times (1 - 0.08) = \$0.92$ million.
> > - Option A's credit shortfall is $1.00 - 0.92 = \$0.08$ million.
> > - The cat bond's principal sits in a collateral trust, so Option B recovers the full $\$1.00$ million, provided the collateral itself is safe. Lehman Brothers' failure as swap counterparty in 2008 impaired several cat bonds.

## Life insurance securitization

A life insurer can securitize the future profits of a block of policies, or the risk in it. The [International Association of Insurance Supervisors](https://www.iais.org/uploads/2022/01/Life_insurance_securitisation.pdf.pdf) (2003) lists four forms:

| Form | How it works | What the insurer gains |
| --- | --- | --- |
| Future profits of a book of business | The SPV lends the insurer part of the value of the policies in force and sells bonds. The loan is repaid only as the block's surplus emerges | Cash now for profits that would take years to appear. A closed block of participating policies can be used the same way |
| Reserve funding | Investors' money backs statutory reserves that are higher than the insurer expects to need, such as those on long-term level premium insurance | It doesn't tie up its own capital, or a letter of credit, in the excess reserves |
| Risk transfer | Investors lose principal if a stated event happens, such as very high deaths in one year or annuitants living longer than expected | Protection against catastrophic mortality or [[Longevity Risk|longevity risk]] |
| Funding agreement backed notes | Investors buy notes backed by funding agreements that the insurer has issued | A new group of investors, and liabilities of a different structure to manage against its assets |

Writing new life business uses up capital, because the first year's expenses are large and are earned back over the life of the policy. Selling the future profits gives that money back sooner and lets the insurer write more business.

**Effect on capital**

The effect depends on how much risk leaves the insurer. A loan against future profits mostly brings in cash, and it adds to capital only where the supervisor lets the insurer count those profits. A transfer of insurance risk can improve the insurer's [[Regulatory Capital|capital ratio]].

In Canada, OSFI's [LICAT guideline](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk) treats any arrangement in which a third party takes on losses from insurance risk as reinsurance, and it names securitization as one (section 1.1.5). To get credit, the insurer has to show that the risk transfer is effective. OSFI considers an SPV that securitizes insurance risk to be an [[Unregistered Reinsurance|unregistered reinsurer]] (section 10.1.2). Its cover doesn't lower the [[Base Solvency Buffer]], as cover from a [[Registered Reinsurance|registered]] reinsurer does. The credit is an **Eligible Deposit**, which is added to the numerator of the [[LICAT]] ratios. It is the smaller of the qualifying collateral and this limit (section 6.8.1), before any deduction for losses that the insurer retains under a coinsurance arrangement (section 10.4.2):

> $$\text{Limit} = \min\left(\frac{AC + SA}{SB_{\text{net}}},\ 1.5\right) \times (SB - SB_{\text{net}})$$

- $AC$ is Available Capital and $SA$ is the Surplus Allowance.
- $SB$ is the Base Solvency Buffer before the securitization.
- $SB_{\text{net}}$ is the buffer without the risks that were transferred, if this is the insurer's only unregistered reinsurance.

There is no credit when the arrangement has material [[Basis Risk|basis risk]], for example because it pays on an outside index instead of the insurer's own losses (section 10.4.1).

> [!example]- Which mortality bond helps this Canadian insurer's capital ratio, and by how much? {Example}
> An insurer has Available Capital and Surplus Allowance of $\$480$ million, no Eligible Deposits and a Base Solvency Buffer of $\$400$ million, a Total Ratio of 120%. It is offered two mortality bonds, each covering $\$100$ million of losses with collateral that qualifies.
>
> - Bond A pays when the insurer's own death claims pass a stated level. The actuary finds that the buffer would be $\$350$ million without the risk transferred.
> - Bond B pays when a national mortality index passes a stated level. The insurer's policyholders are older and wealthier than the population.
>
> > [!answer]-
> > - Bond A transfers the insurer's own losses. If the transfer is effective, the limit on Eligible Deposits is $\frac{480}{350} \times (400 - 350) = \$68.6$ million, which is less than the collateral.
> > - The buffer stays at $\$400$ million, and the ratio rises to $(480 + 68.6)/400 = 137.1\%$.
> > - Bond B has material basis risk, because the insurer's deaths could rise without the index moving. It earns no Eligible Deposits, so the ratio stays at 120%.
> > - Bond B may still be worth buying as protection, but not as a way to raise the capital ratio.
> > - Bond A's yearly cost should be compared with the cost of reinsurance and of raising another $\$68.6$ million of capital.

> [!trap] Using the reinsurer's ordinary-year default rate
> A reinsurer is most likely to fail in the catastrophe that triggers the claim. At the ordinary-year rate of 0.5%, the shortfall in the example above would be estimated at $0.01 \times 100 \times 0.005 = \$0.005$ million, 16 times too small. Use the default probability given the catastrophe.
