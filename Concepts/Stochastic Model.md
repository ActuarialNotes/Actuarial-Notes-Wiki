---
aliases:
  - Stochastic Modelling
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:a1fd08dc28f03c47de915cf4da69b82227db7a995d9f874044bee725d82c9960
  sources:
    - "CIA, Use of Models educational note (Jan 2017), section 4.6, pp. 16-17, sha256:45c5af8ea1cbe24ccff430365d8aa14be1b6d5be22be10744566267af0b5abb9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35195&fid=14694"
    - "CAS, Overview of Enterprise Risk Management (2003), p. 22, sha256:f433c8300785640b2f4fd168d3b38878d1bfbc9b9f8f74c08e43de8e98982efd — https://www.casact.org/pubs/forum/03sforum/03sf099.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Stochastic Model.md
---
A **Stochastic Model** is a model in which at least one input is random, so that its result is a probability distribution and not a single figure. A deterministic model fixes every input and gives one answer. Running a deterministic model many times with inputs drawn from their distributions turns it into a stochastic one, which is usually done by [[Simulation Modeling|simulation]].

> [!example]- Why does a deterministic run understate this reinsurance recovery? {Example}
> A treaty pays the part of a loss above $\$20$ million, up to $\$10$ million. Ten equally likely losses, in $\$$ millions, are 8, 12, 15, 18, 19, 21, 24, 27, 33 and 43.
>
> > [!answer]-
> > - The mean loss is $220/10 = \$22$ million. A deterministic run at the mean gives a recovery of $22 - 20 = \$2$ million.
> > - Loss by loss, the recoveries are 0, 0, 0, 0, 0, 1, 4, 7, 10 and 10, which average $32/10 = \$3.2$ million.
> > - The recovery is not a straight line in the loss, so its value at the average loss is not its average value.
> > - The stochastic run also shows that the treaty pays nothing half the time and is used up 20% of the time.

## When to use one

| | Deterministic | Stochastic |
| --- | --- | --- |
| Answers | What happens in this case? | How likely is each result? |
| Suits | A named scenario, a check, or a risk with little data | Capital at a percentile, options and limits, and risks with enough data to fit |
| Main weakness | Says nothing about probability | Can look more exact than its assumptions are |

A stochastic model needs a distribution for each random input and the dependence between them. Where neither can be supported, as for many strategic risks, a [[Scenario Analysis|scenario]] is more honest.

## Statistical and structural models

A statistical model describes the pattern of past results without explaining them, such as a lognormal fitted to losses. A structural model links the result to its causes, such as interest rates and inflation driving both claims and asset values. A structural model carries dependence through the shared causes. It also shows management which cause to act on.

## Checking one

Nobody can read every run. The CIA's 2017 educational note on the use of models suggests reviewing:

1. The distributions of the inputs, including their tails.
2. The correlation between inputs, which may be stronger in the tail than at the mean. A catastrophe ties property and casualty claims together more than an ordinary year does.
3. A few runs chosen to represent known cases, such as a high-inflation run.
4. The distribution of the results, and whether the chosen runs sit where they should in it.
5. The runs near the boundary that matters, such as the worst 1%.

## Sampling error

A result from a finite number of runs is an estimate. For $n$ independent runs, the standard error of an estimated mean is

> $$\text{SE} = \frac{s}{\sqrt{n}}$$

- $s$ is the standard deviation of the results across the runs.

> [!example]- How many runs bring the standard error of the average recovery to \$0.05 million? {Example}
> The recoveries have a standard deviation of $\$4.26$ million.
>
> - Set $4.26/\sqrt{n} = 0.05$.
> - Then $\sqrt{n} = 85.2$ and $n \approx 7{,}260$ runs.
> - Halving the error again would take four times as many.

> [!trap] Treating more runs as more accuracy
> More runs reduce the sampling error only. A wrong distribution or a missing correlation gives the same wrong answer after a million runs.
