---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:54f0419229aafc087c9c62355463d0c07dcbfe73c89d94c2753ba982eae9bc5a
  sources:
    - "CIA, Valuation of Group Life and Health Policy Liabilities (Document 210034, June 2010, archived September 2026), sections 6 and 7, sha256:4edcf03acef786ead0fb3fdff69842f9e17b26ff31411a673196bec7c4ad075a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=37443&fid=33156"
    - "Commission Regulation (EU) 2021/2036, IFRS 17 Insurance Contracts, paragraphs 32 to 38 and B74, sha256:995b5958e0229e3609fe5e2e0841d54f46dc17deed81af2cc8ce2f207b4ad78a — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 1
  open_critical: 0
  log: .verify/Concepts/Canadian Asset Liability Method.md
---

The **Canadian Asset Liability Method** (CALM) is a method of valuing insurance liabilities in which the liability is the amount of assets that, with the income they earn, will just pay the insurer's obligations as they fall due. Canadian life insurers used it in their financial statements until [[IFRS 17]] replaced it in 2023.

The insurer projects the liability cash flows and the supporting assets together under an interest scenario $s$, and finds the starting assets that run down to zero at the last payment. With payments at year end, the assets follow

> $$A_t = A_{t-1}\,(1 + i^{(s)}_t) - L_t, \qquad A_n = 0$$

- $A_t$ is the supporting assets after the payment at time $t$. The liability under the scenario is $A_0$.
- $i^{(s)}_t$ is the return in year $t$, on the assets held now and on money reinvested under the scenario.
- $L_t$ is the net payment at time $t$: benefits and expenses less premiums, with a [[Margin for Adverse Deviations|margin for adverse deviations]] in each assumption.
- $n$ is the time of the last liability cash flow.

> [!example]- What is the liability on these disability claims if interest rates fall? {Example}
> An insurer expects to pay $\$100{,}000$, $\$80{,}000$ and $\$50{,}000$ on open claims at the end of the next three years, margins included. The assets are one-year deposits earning 4% this year. The insurer tests reinvestment at 4% and at 2% from then on.
>
> > [!answer]-
> > - At 4% throughout, $A_0 = 100{,}000/1.04 + 80{,}000/1.04^2 + 50{,}000/1.04^3 = \$214{,}568$.
> > - If rates fall, $A_0 = 100{,}000/1.04 + 80{,}000/(1.04 \times 1.02) + 50{,}000/(1.04 \times 1.02^2) = \$217{,}779$.
> > - Check the second: 217{,}779 grows to 226{,}490 and leaves 126{,}490 after the first payment. That grows to 129{,}020 and leaves 49{,}020, which grows at 2% to 50,000.
> > - Holding $\$217{,}779$ provides $\$3{,}211$ for the risk that interest rates fall.

## Assets drive the answer

Changing the supporting assets changes the liability, even when the claims are the same. If the insurer above held bonds paying exactly $\$100{,}000$, $\$80{,}000$ and $\$50{,}000$ on the right dates, nothing would be reinvested and every interest scenario would give the same answer.

This linkage also steadies profit. When assets and liabilities are well matched and the assets are carried at fair value, a change in interest rates moves both sides by about the same amount. The match is weaker when short claims, such as medical claims not yet reported, are backed by bonds of several years. The bonds then move with interest rates and the liability hardly does.

## Term of the liability

Group insurance needs two terms:

| Liability | Projected until |
| :--- | :--- |
| Active lives (future claims) | The next date on which the insurer can change the premium rate |
| Claims already incurred | The end of the benefit period, whether or not the group renews |

A long rate guarantee lengthens the first. A [[Disabled Life Reserve|disabled life]] can make the second longer than 30 years. When members choose their own cover at guaranteed rates, a [[Seriatim Valuation|seriatim valuation]] over each member's lifetime may be needed.

> [!example]- How far ahead should the active life liability be projected? {Example}
> A group renews each March 1. At the December 31 valuation the insurer has already committed to the rates for the year that starts next March 1.
>
> > [!answer]-
> > - The next date on which rates can change is not this March 1 but the one after.
> > - The term is the 2 months to the first renewal plus 12 months, or 14 months.

## CALM and IFRS 17

| | CALM | IFRS 17 |
| :--- | :--- | :--- |
| Discount rate | Implied by the insurer's own assets and reinvestment | Set from the cash flows' own timing, currency and liquidity |
| Uncertainty | Margins in each assumption, interest included | A [[Risk Adjustment for Non-Financial Risk\|risk adjustment]] for non-financial risk only |
| Expected profit | Can appear at issue | Held in the [[Contractual Service Margin\|contractual service margin]] |
| A change in the insurer's investments | Changes the liability | Leaves the liability unchanged |

> [!trap] Treating CALM as the current standard
> CALM no longer sets the liability in a Canadian insurer's financial statements. A question may still use it for a past valuation, or ask how a number would differ under IFRS 17, so read the date first.
