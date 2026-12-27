---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret
  content_hash: sha256:912352fa4012d101394b6ee88fc4654e1c1419ae1d2f1b7b54b0066d61087e7f
  sources:
    - "CIA, Standards of Practice (April 2026), paragraphs 3260.10-3260.13, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Plausible Adverse Scenario.md
---

A **Plausible Adverse Scenario** is a set of adverse but believable assumptions about something to which a pension plan's finances are sensitive. The Canadian Institute of Actuaries requires them in the actuary's funding reports. Each scenario is compared with the valuation's own best estimate assumptions, and the report shows how the plan's funded status changes:

> $$\Delta S = \Delta A - \Delta L$$

- $\Delta S$ is the change in the plan's surplus. A negative value is a larger deficit.
- $\Delta A$ and $\Delta L$ are the changes in its assets and liabilities under the scenario.

> [!example]- What does an interest rate scenario do to this plan? {Example}
> A plan has assets of $\$420$ million, of which $\$240$ million is in bonds, and going concern liabilities of $\$500$ million. In the scenario, yields fall. The bonds gain 10%, the liabilities rise 14% and the other assets don't change.
>
> > [!answer]-
> > - Assets rise by $0.10 \times 240 = \$24$ million, to $\$444$ million.
> > - Liabilities rise by $0.14 \times 500 = \$70$ million, to $\$570$ million.
> > - The surplus changes by $24 - 70 = -\$46$ million, so the deficit goes from $\$80$ million to $\$126$ million.
> > - The funded ratio falls from 84.0% to 77.9%.

## The risks to consider

The actuary considers the threats to the plan with the administrator or sponsor, for at least one of the report's going concern, hypothetical wind-up or solvency valuations. Where appropriate, the scenarios include:

| Risk | What happens in the scenario |
| :--- | :--- |
| [[Interest Rate Risk\|Interest rates]] | Rates are lower than expected |
| Asset values | The assets lose value |
| [[Longevity Risk\|Longevity]] | Members live longer than expected |
| Contribution base | In a plan with fixed contributions, fewer hours or members support it than expected |

The requirement doesn't apply to a plan that isn't registered under a pension benefits standards act, a designated plan whose members are all connected with the employer, or a valuation extrapolated from an earlier report.

## Choosing the severity

The standard sets no probability. A scenario is adverse compared with the best estimate, yet it could reasonably happen in the short term. The right one depends on the plan. A plan with matched bonds has little to learn from an interest rate scenario, while a plan of mostly retirees may be most exposed to longevity.

A past event, a percentile from a stochastic model or a judgment agreed with the sponsor can support the choice. The actuary may test the risks one at a time or together. A scenario may also allow for a reaction, such as a smaller [[Margin for Adverse Deviations|margin]] in the discount rate when bond yields fall.

> [!example]- What does a longevity scenario do to a going concern report? {Example}
> The same plan's service cost is $\$15$ million. If mortality rates are 10% lower at every age, the liabilities rise 2.4% and the service cost rises 2.0%.
>
> > [!answer]-
> > - The liabilities rise by $0.024 \times 500 = \$12$ million, and the assets don't change.
> > - The deficit goes from $\$80$ million to $\$92$ million.
> > - The service cost rises by $0.02 \times 15 = \$0.3$ million, to $\$15.3$ million.
> > - The report shows both effects, because longer lives raise the cost of the past and of the future.

## What the report shows

The report describes the scenarios. For at least one valuation, it gives their effect on the funded status, with assets and liabilities shown separately. For a going concern valuation it also gives the effect on the service cost. It doesn't change the contributions recommended.

## Other ways to test a plan

| Method | Question it answers |
| :--- | :--- |
| Sensitivity test | What does one assumption, moved by a set amount, do? |
| Plausible adverse scenario | What does a believable bad outcome do to this plan? |
| [[Stress Testing\|Stress test]] | What does a severe event do? |
| [[Reverse Stress Testing\|Reverse stress test]] | What would it take to make the plan fail? |
| [[Stochastic Model\|Stochastic model]] | How likely is each outcome? |

> [!trap] Treating the scenario as a forecast
> The scenario has no stated probability, and the valuation still rests on its own assumptions. It tells the reader where the plan is weak and by how much.
