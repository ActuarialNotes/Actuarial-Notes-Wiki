---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:168706dde4ffbb7fec389ab343db682fcd1ff428b6deea4200483f826f71bfac
  sources:
    - "ASOP No. 22, Statements of Actuarial Opinion Based on Asset Adequacy Analysis (ASB), sections 2.5 and 3.1.1 — https://www.actuarialstandardsboard.org/wp-content/uploads/2021/11/asop022_203.pdf (sha256 0a8bcae0c39f88948e4ec8c4faf54645e67fe28a075c277a64af2abc9a8b0baa)"
    - "ASOP No. 7, Life or Health Cash Flow Analysis (ASB, December 2025), sections 2.3-2.4, 3.1-3.7 and Appendix 1 — https://www.actuarialstandardsboard.org/wp-content/uploads/2026/01/asop007_219.pdf (sha256 762b399b8849da5f99c470573cee1ef00be4d2bd04df00cd1b566a3b86fb1d86)"
    - "NAIC Life and Health Reinsurance Agreements Model Regulation (MO-791, October 2002), NAIC posting, Section 4A(6), definitions of reinvestment and disintermediation risk, pp.2-3 — https://content.naic.org/sites/default/files/model-law-791.pdf (sha256 8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56)"
    - "NAIC Actuarial Guideline LI (AG 51), amended August 2024, NAIC posting, Background and assumption sections — https://content.naic.org/sites/default/files/inline-files/Pages%20from%202024_Ag.pdf (sha256 b12c011c0e9166a4b253152a4ddd921624d5e4aedb1df2ecb9113dcaf5c9e336)"
    - "American Academy of Actuaries, Claim Reserve Assumption Basis for Long-Term Disability Policies (July 2017), pp.2-3 (level premiums, claim termination) — https://actuary.org/wp-content/uploads/2017/07/Acad_taxwg_brief_LTD_072817.pdf (sha256 249a344e9cbad95e8c7632b7083aac6213cf242d4d483da2b7d849ab044ded42)"
    - "SOA, CP 321 Curated Past Exam Solutions, November 2025, PDF p.140 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf (sha256 80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Cash Flow Testing.md
---

**Cash Flow Testing** is the projection and comparison of the timing and amount of an insurer's asset and liability cash flows under one or more scenarios, to evaluate the risk that the two do not match. It is one of the methods of [[Asset Adequacy Analysis|asset adequacy analysis]], and it is also used in setting [[Principles-Based Reserving|principle-based reserves]], in product development and in testing an investment strategy.

In each projected period $t$ and scenario, the net cash flow is

> $$\text{Net cash flow}_t = A_t + P_t - B_t - E_t$$

- $A_t$ is the cash the assets produce: coupons, dividends, maturities and prepayments, less defaults.
- $P_t$ is the premium received.
- $B_t$ is the benefits paid, including surrenders and claims.
- $E_t$ is the expenses paid.

A positive net cash flow is reinvested at the scenario's yields. A negative one is met by selling assets at the scenario's prices, by borrowing, or by a capital contribution, and the model has to say which.

> [!example]- What surplus is left after one year if interest rates stay level, and if they rise by 3%? {Example}
> An annuity block has an account value of $\$1{,}000$ thousand, credited 4% a year and payable at book value on surrender. It is backed by $\$1{,}000$ thousand of five-year bonds with 5% annual coupons, bought at par. The model assumes surrenders at the end of the year of 10% if rates stay level and 30% if they rise, and carries the bonds at book value.
>
> > [!answer]-
> > - The account value grows to $1{,}040$ and the bonds pay a coupon of 50.
> > - With level rates, surrenders are $0.10(1{,}040) = 104$, so the net cash flow is $50 - 104 = -54$. Selling 54 of bonds at par leaves assets of 946 against an account value of 936, a surplus of 10.
> > - With rates up, surrenders are $0.30(1{,}040) = 312$, so the net cash flow is $-262$. The bonds, with four years left and an 8% yield, sell at 90.06 per 100.
> > - Raising 262 means selling $262/0.9006 = 290.9$ of par, a loss of 28.9. Assets fall to 709.1 against an account value of 728, a deficit of 18.9.
> > - The same reserve is enough in one scenario and short in the other.

## How assets and liabilities interact

One change in interest rates can move both sides, so the assets and liabilities are projected under the same scenario.

- When rates rise, policyholders surrender for better yields elsewhere, while the insurer's bonds are worth less. The insurer sells at a loss to pay book-value surrenders.
- When rates fall, a [[Callable Bond|callable bond]] is redeemed early and the cash is reinvested at lower yields, so it may earn less than the liabilities were priced to need.

Company decisions such as credited rates, dividends and [[Premium|premium]] increases respond to the scenario too, and the projection should reflect what management intends and is able to do. Assumptions that depend on each other, such as interest and [[Lapse|lapse]] rates, have to be consistent within a scenario.

## Long-duration health business

On long-term care and disability business the sensitive liability assumptions are morbidity, claim termination, lapse and future rate increases. Under level premiums, part of the premium in the early years is kept to pay the higher claims later. The yield on that money when it is invested is uncertain, which is [[Reinvestment Risk|reinvestment risk]].

## When cash flow testing is used

U.S. practice standards ask the actuary to consider cash flow testing when the combined asset and liability cash flows could differ materially across plausible economic scenarios. If they would not, a simpler method can do. A gross premium reserve test suits a block whose risk lies mostly in its liabilities, such as term insurance backed by noncallable bonds.

The pattern of results along the way matters as well as the ending surplus. A scenario that finishes with a surplus after several years of negative balances depends on borrowing or capital that may not be available.

> [!trap] Running lapses at one rate in every scenario
> Surrenders tend to rise with interest rates. A test that holds them level in a rising-rate scenario understates the bonds that must be sold at a loss, as the example shows.
