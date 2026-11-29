---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b8c671976bb3b57800b23d64f10754801fe7755ee2d849ac6894038fc327d019
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Capital.md
---

**Capital** is the amount by which an insurer's assets exceed its liabilities. It absorbs losses that are worse than the premium and [[Reserve|reserves]] allowed for, so that the insurer can still pay its [[Policyholder|policyholders]] in full. An insurer's capital is

> $$\text{Capital} = \text{Assets} - \text{Liabilities}$$

- Liabilities are mostly the insurer's estimates of the claims it owes.

Capital comes from shareholders' equity and earnings kept in the company. A stock insurer's equity is put at risk ahead of the money its debtholders have lent.

> [!example]- What is this insurer's capital before and after the storm? {Example}
> An insurer has assets of $\$1{,}500$M and liabilities of $\$1{,}200$M. A storm then adds $\$100$M of claims that its reserves did not allow for.
>
> > [!answer]-
> > - Before the storm, capital is $1{,}500 - 1{,}200 = \$300$M.
> > - The storm adds $\$100$M of liabilities, and assets are unchanged until the claims are paid.
> > - After the storm, capital is $1{,}500 - 1{,}300 = \$200$M.

## Capital available and capital required

Whether an insurer holds enough capital is its **capital adequacy**. It compares the [[Capital Available|capital available]] to absorb losses with the [[Capital Required|capital required]] by the insurer's risks. The capital ratio is

> $$\text{Capital ratio} = \frac{\text{Capital available}}{\text{Capital required}}$$

- Capital available is the capital a framework counts as able to absorb losses.
- Capital required is the amount the framework's measure of the insurer's risks gives.

> [!example]- An insurer's capital available is $\$450$M and its risks require $\$300$M of capital. What is its capital ratio? {Example}
> - The capital ratio is $450 / 300 = 1.5$, or $150\%$.
> - The insurer holds one and a half times the capital its risks require.

## Measures of capital adequacy

Capital required is measured in three ways:

1. **Regulatory measures.** A supervisor's formula, such as the NAIC's [[Risk-Based Capital|risk-based capital]], OSFI's [[MCT]] for P&C insurers or LICAT for life insurers. This is [[Regulatory Capital|regulatory capital]].
2. **Rating agency measures.** A [[Rating Agency|rating agency's]] formula, such as A.M. Best's [[Best's Capital Adequacy Ratio|BCAR]] or S&P's capital adequacy ratio.
3. **Economic capital measures.** The insurer's own model of all its risks and how they interact, at a risk tolerance and time horizon it chooses. This is [[Economic Capital|economic capital]].

Regulatory and rating agency measures are the same formula for every company. They are objective and easy to calculate and compare. They do not model every risk an insurer faces, and the risks they do model are calibrated to industry data rather than to the company. Economic capital measures are calibrated to the company, but they cannot be compared between companies and are hard to explain outside the actuarial team.

> [!example]- What does the RBC formula do to required capital when an insurer raises its rates, and is that sensible? {Example}
> An insurer raises its rates for the same loss exposure, so its business becomes more profitable.
>
> > [!answer]-
> > - The RBC formula shows an increase in required capital.
> > - With the same exposure and more premium to pay for it, the insurer should need less capital to write the business, not more.
> > - A standard formula cannot account for every feature of a company, and this is one of its weaknesses.

## Adequacy depends on who is asking

"Adequate" capital means different things to different [[Stakeholder|stakeholders]]. A regulator's measure is a minimum: the capital needed to pay claims and keep operating. Debtholders and rating agencies favour more capital. Shareholders want enough capital to absorb unexpected losses and support growth, but no more, because surplus capital lowers their [[Return on Capital|return on capital]]. Management, with the board, weighs these views in setting the company's capital target.

Capital is [[Risk Capital#Allocating risk capital|allocated]] to lines of business so that each line's profit can be measured against the capital it uses.

> [!trap] Treating reserves as capital
> Reserves are liabilities. They are the insurer's estimate of the claims it owes, so they are already spoken for. Capital is what is left after them. Strengthening reserves by $\$50$M lowers capital by $\$50$M.
