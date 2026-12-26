---
aliases: ["NGE"]
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6bed4c26620d5b0a73427aabff89e1d9260f0e922b87a96d4ac4fb5678bac62e
  sources:
    - "ASOP No. 2 (2021, effective June 1, 2022), sections 2.1-2.4, 3.2, 3.4 — https://www.actuarialstandardsboard.org/wp-content/uploads/2021/12/asop002_204-2.pdf (sha256 c382b936a659fc265ace0a5541868c527e390f62866b2e75be5a256a28918ab2)"
    - "SOA, overview of nonguaranteed elements (2022), pp. 5-15 — https://www.soa.org/globalassets/assets/files/resources/research-report/2022/overview-nges.pdf (sha256 dc0ffed493365b83444eca4c642f5db7ccf2a58b664f474f66b0a52b7311be75)"
    - "11 NYCRR 48.0, effective 3/19/2018 — https://www.law.cornell.edu/regulations/new-york/11-NYCRR-48.0 (sha256 df192ccfadfd922b10e6e95e9a3fd0a65f9643037b2c76bb2933d2273097bebf)"
    - "11 NYCRR 48.2, (a), (b), (f) — https://www.law.cornell.edu/regulations/new-york/11-NYCRR-48.2 (sha256 2c51259e8f6ec7f3cc066474e170f585e2851184536edd89c00cb3d076a11ecf)"
    - "11 NYCRR 48.3, (a)-(b) — https://www.law.cornell.edu/regulations/new-york/11-NYCRR-48.3 (sha256 73dafa49c4fa3a661c937131e9388ad570524ef1b697d5c54dce3633f5179db7)"
    - "OSFI Guideline E-16 (2023), ICA requirements for adjustable policies — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/participating-account-management-disclosure-participating-policyholders-adjustable-policyholders (sha256 a8cd1698eb4de858d6a99eb8db68e6de5edb32acfad37e04979705d101bd3635)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Non-Guaranteed Element.md
---

A **Non-Guaranteed Element** (NGE) is a premium, charge or benefit in a life insurance or annuity policy that affects the policy's costs or values, is not guaranteed, and can be changed at the insurer's discretion. The policy also states guaranteed limits, such as a minimum credited rate or a maximum charge, that no change can pass.

Common non-guaranteed elements are:

- The interest rate credited to the account value.
- The cost of insurance rate, charged on the net amount at risk in [[Universal Life Insurance|universal life]].
- Premium loads and expense charges.
- Caps and participation rates on [[Indexed Annuity|indexed]] products.
- Bonuses.
- Premiums on indeterminate premium term insurance.

An NGE reflects what the insurer expects its future experience to be. A [[Policyholder Dividend|policyholder dividend]] reflects participation in past experience.

For a product priced to a target spread, the credited rate is

> $$i_{\text{cred}} = \max(i_{\text{asset}} - s,\ i_{\text{guar}})$$

- $i_{\text{asset}}$ is the yield on the assets backing the block.
- $s$ is the target spread for expenses, risk and profit.
- $i_{\text{guar}}$ is the guaranteed minimum rate.

> [!example]- What rate does the insurer credit, and what spread does it earn, after its asset yield falls? {Example}
> A universal life block was priced with a 1.5% spread and guarantees a 3.0% credited rate. The asset yield falls from 5.0% to 4.2%.
>
> > [!answer]-
> > - Before the fall, the credited rate is $5.0\% - 1.5\% = 3.5\%$.
> > - After it, the target spread would give $4.2\% - 1.5\% = 2.7\%$, below the guarantee.
> > - The insurer credits 3.0% and earns a spread of $4.2\% - 3.0\% = 1.2\%$.
> > - It can't add the lost 0.3% to a later credited rate decision as a recovery of past losses.

## Justifying a change in the U.S.

Actuarial Standard of Practice No. 2 governs an actuary's advice on NGEs in the U.S. A change rests on **anticipated experience factors**, which are the assumptions for investment income, mortality, morbidity, persistency and expenses. The actuary works in four steps:

1. Review how the NGEs were set before.
2. Analyze experience since then, allowing for its credibility and whether the assumed factors and trends are supported by it.
3. Consider whether to recommend a revision.
4. Determine the revised scale from the changes in anticipated experience factors.

One appropriate method sets the revised scale so that expected future profit isn't materially greater than it would have been under the original scales and the original factors. A revision is not made to recoup past losses or to distribute past gains. The review is documented even if nothing changes.

> [!example]- Which reasons would support raising cost of insurance rates on this block? {Example}
> 1. A credible study shows mortality above the pricing assumption, and it is expected to continue.
> 2. The insurer lost $\$30$ million on the block over the last five years and wants the money back.
> 3. Two large claims were paid this quarter.
> 4. The insurer wants a higher profit margin than it priced for.
>
> > [!answer]-
> > - (1) supports an increase, because the anticipated mortality has changed. The increase is sized to restore the expected profit, not to exceed it.
> > - (2) doesn't, because it recoups past losses.
> > - (3) doesn't, because two claims aren't credible evidence that the anticipated mortality has changed.
> > - (4) doesn't, because future profit would be materially greater than originally expected.

## Rules by country

- **United States.** The policy form and state law set the limits. New York's Regulation 210, in force since March 2018, requires board-approved criteria for setting NGEs, reviews at least every five years, and disclosures to policyholders.
- **Canada.** An individual life policy whose premium, amount of insurance or surrender value the insurer may change at its sole discretion is an adjustable policy, unless it is participating or excluded by regulation. Under the Insurance Companies Act, the board sets criteria for these changes, and the actuary reports to it at least once a year on whether they are fair to the holders of those policies.

[[In-Force Management]] covers how a change affects the value of a block, including the [[Lapse|lapses]] it can cause.

> [!trap] Recovering past losses through a change
> Past losses explain why a review began. The size of the change depends only on how the expected future has moved since the elements were last set.
