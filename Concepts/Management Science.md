---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7f9148dbbbb9770916431481409a963f9de9f52ef1d057aefdad6128f6f73764
  sources:
    - "Bradley, Hax and Magnanti, Applied Mathematical Programming (MIT), chapter 1, sha256:b3021d306933bb61b4b7fc3872063f64c717e81b3a0867bd1eced8749a12ef12 — https://web.mit.edu/15.053/www/AMP-Chapter-01.pdf"
    - "Bradley, Hax and Magnanti, Applied Mathematical Programming (MIT), section 5.2, sha256:420468a771faaae10556907c0c65682f194e631dc2e6171efd43a27372a06a67 — https://web.mit.edu/15.053/www/AMP-Chapter-05.pdf"
    - "SOA, CP 311 Curated Past Exam Solutions, pp. 106-109 (models and active management) of the file, sha256:b1f5e105659cf4f39462b3320053a1dfb793f932d4b3a2edfbceffe45728308f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-311-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Management Science.md
---

**Management Science** is the use of analytical models to help managers make better decisions. It is also called operations research. It turns a decision into data and a model, solves the model, and uses the result to inform the choice.

The work moves through five stages, which overlap in practice:

1. **Formulate the model.** Describe what can be chosen, what limits it, and what counts as better.
2. **Gather the data.** Find the figures the model needs.
3. **Solve the model.** Find the best choice it allows.
4. **Analyze the sensitivity.** See how the answer changes when an uncertain input moves.
5. **Test and implement.** Check the answer, then put it into practice.

## Choosing a model

| Model | Use it when |
| --- | --- |
| [[Linear Optimization]] | Resources are limited, and the goal and the limits are proportional to the choices |
| [[Linear Optimization#Discrete and nonlinear models|Discrete or nonlinear optimization]] | Choices must be whole numbers, or the goal or a limit is curved |
| [[Decision Analysis#Decision trees|Decision tree]] | A few choices are made in sequence, with a few uncertain outcomes |
| [[Simulation Modeling]] | Many inputs are uncertain, or the result depends on them in a complicated way |
| [[Linear Regression|Regression]] | The question is how one quantity depends on others |

> [!example]- Which model suits each of these insurer's decisions? {Example}
> 1. Divide a fixed amount of capital among five product lines to earn the most.
> 2. Decide whether to run a market test before launching a product, when demand will be high or low.
> 3. Find the chance that next year's claims exceed the available capital.
>
> > [!answer]-
> > - Decision 1 shares a limited resource, so it is a linear optimization.
> > - Decision 2 is a sequence of a choice, a test result and a second choice, so it is a decision tree.
> > - Decision 3 needs the whole distribution of claims, which depends on many random inputs, so it is a simulation.

## Models and judgement

An investment portfolio can be run by a manager's judgement or by models. Models are used to analyze financial data, forecast the performance of assets, build efficient portfolios, lower trading costs and value derivatives.

| | Managed by judgement | Managed by models |
| --- | --- | --- |
| Basis | A specialist's experience and research | Data, a stated objective and stated limits |
| Risk | Partly how the manager sees it | Measured from data |
| Main weakness | [[Cognitive Bias|Bias]], and results that are hard to repeat | Wrong data or assumptions, and conditions the data never covered |

## Limits of a model

A model leaves things out so that it can be solved. Start with a simple one, and add detail only where it changes the decision. Before relying on it, check three things:

- Does it give sensible answers for cases where the answer is known?
- Which inputs would change the decision if they moved a little?
- What was assumed fixed that is really uncertain?

> [!example]- What is missing from this model for choosing a product mix? {Example}
> The model uses one figure for each product's sales and one for its margin, and it picks the mix with the highest profit.
>
> > [!answer]-
> > - Sales and margins are uncertain, and the model treats them as known.
> > - Its answer has no measure of risk, so two mixes with the same expected profit look the same.
> > - It ignores links between products, such as one product drawing customers from another.
> > - Simulating the sales and margins would show the spread of profit for each mix. The choice then depends on the firm's [[Risk Appetite|risk appetite]] as well as its expected profit.

> [!trap] Handing the decision to the model
> The best solution to a model is the best choice only if the model is right. The analysis informs a manager's judgement and doesn't replace it.
