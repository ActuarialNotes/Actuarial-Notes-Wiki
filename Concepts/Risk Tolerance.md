---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:cb0ebea4bfe857c51b3e68e547c3026a2c580dfb67b047287f9fe396361c12de
  sources:
    - "CIA, Risk Appetite practice resource document (Nov 2021), pp. 6, 12-13 (sections 5.2), sha256:6385094e6fb8cdc32c39ab9a712e53f46f180ed7abe1249423cf2924ee56119c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35931&fid=16289"
    - "OSFI, Corporate Governance guideline (2018), board approval of the risk appetite framework, sha256:c60a05ed78040ecbdb8fe6182dc63b9d8f4f5e39272faad1805a47c9eaa7509a — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/corporate-governance-guideline-2018"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Risk Tolerance.md
---

A **Risk Tolerance** is the most risk an organization is willing and able to accept, stated so that it can be measured and monitored. It puts the [[Risk Appetite|risk appetite]] into practice, and [[Risk Limit|risk limits]] then divide it among business lines, risks and managers.

| Level | Example for a P&C insurer |
| --- | --- |
| Appetite | We accept catastrophe risk where we are paid for it, and we protect our capital from any single event. |
| Tolerance | A 1-in-200-year year of losses may cost no more than 15% of capital. |
| Limit | No more than $\$40$ million of net earthquake loss from any one zone at the 1-in-200-year level. |

The CIA's guide to risk appetite calls a tolerance a line in the sand. The insurer does not cross it without the board's approval beforehand.

## Quantitative tolerances

A quantitative tolerance names a measure, a level and a probability. The usual measures are capital, earnings, liquidity and the value of the business. If a year's result is normally distributed, the loss that is exceeded with probability $\alpha$ is

> $$L_\alpha = z_{1-\alpha}\,\sigma - \mu$$

- $\mu$ and $\sigma$ are the mean and standard deviation of the year's result, with a gain counted as positive.
- $z_{1-\alpha}$ is the standard normal value that is exceeded with probability $\alpha$.

The tolerance is met when $L_\alpha$ is no more than the loss it allows.

> [!example]- Does each of these two business plans stay within the tolerance? {Example}
> An insurer has $\$400$ million of capital. Its tolerance is at most a 5% chance of losing more than 15% of capital in a year. Results are normally distributed.
>
> | Plan | Mean result | Standard deviation |
> | :--- | ---: | ---: |
> | Current | $\$20$ million | $\$45$ million |
> | Growth | $\$26$ million | $\$55$ million |
>
> > [!answer]-
> > - The tolerance allows a loss of $0.15(400) = \$60$ million, and $z_{0.95} = 1.645$.
> > - Current plan: $L = 1.645(45) - 20 = \$54.0$ million, inside the tolerance.
> > - Growth plan: $L = 1.645(55) - 26 = \$64.5$ million, outside it.
> > - The growth plan has the higher expected profit, but it needs less risk, more capital or the board's approval of a new tolerance.

## Qualitative tolerances

Some risks are not easily counted, so the tolerance is a statement of what is not acceptable. The CIA's guide gives fraud as a case where an insurer has no tolerance. A zero tolerance does not promise that the event will never happen. It says that every case is acted on.

## What makes a tolerance usable

The CIA's guide asks for six things:

1. The expectations are clear.
2. The thresholds are clear and tied to the appetite.
3. The consequences of a breach are clear.
4. The measure looks forward.
5. Management is able to act on it.
6. It is consistent across business units.

> [!example]- What is wrong with each of these three tolerance statements? {Example}
> 1. "We will manage reinsurer credit risk prudently."
> 2. "Last year's combined ratio must not have exceeded 105%."
> 3. "The claims department must keep the industry's hail losses below $\$1$ billion."
>
> > [!answer]-
> > - Statement 1 has no threshold, so nobody can say when it is breached.
> > - Statement 2 looks back. By the time it is breached, the loss has already happened.
> > - Statement 3 sets something the claims department cannot act on. A tolerance on the insurer's own net hail loss, owned by whoever sets exposure and reinsurance, would work.

> [!trap] Setting the tolerance at the capacity
> Capacity is the most risk the insurer could survive. A tolerance is set inside it, so that a breach leaves time and capital to act.
