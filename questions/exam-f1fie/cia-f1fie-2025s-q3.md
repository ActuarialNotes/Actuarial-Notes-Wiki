---
id: "cia-f1fie-2025s-q3"
exam: "Exam F1FIE"
topic: "Dynamic Hedging"
learning_objective: "Guaranteed investment products and annuities"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Dynamic+Hedging
  - Concepts/Static+Hedging
  - Concepts/Guaranteed+Minimum+Withdrawal+Benefit
  - Concepts/Option+Greeks
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:8d1ec1d4f50bcda32687bdd2559ad86e7de2c4cd9c3302a62f0d1f58b05e48fd
  sources:
    - "CIA, Exam F1FIE, Spring 2025: exam paper p.6; sample solutions p.7, sha256:dde2407670398a7e80efb8021b603402c811a95526756b8de17d89c1386d4c75 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022"
    - "Nalholm and Poulsen, Static Replication and Model Risk: Razor's Edge or Trader's Hedge? (2005), abstract and sections 1, 3.1 and 4, sha256:c1da900f1fcec3d001c9ee5b5fb7e8c6b3c5bacf5d43bfc52450c365f8cef9b2 — https://www.economics.ku.dk/research/workingpapers/centerpapers/fru-wp/archive/2005_02.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/cia-f1fie-2025s-q3.md
---

FIE Life is developing a variable annuity product with a guaranteed minimum withdrawal benefit (GMWB) rider. This rider allows the policyholder to withdraw a minimum amount from their annuity for their lifetime, regardless of market performance. The product is gaining significant attention in the market. Your modelling team is assisting FIE Life in calculating the initial guarantee liability for this product and creating a hedging portfolio.

To model the stock price, your team is using both the lognormal model (LN) and the regime-switching lognormal model (RSLN). For the RSLN, two sets of model parameters will be used: one for normal market conditions and another for extreme market conditions. Your associate is assisting with calibrating the models based on market data and calculating the initial guarantee liability for the GMWB. The results are summarized as follows:

| Stock price model | Interest rate model | Initial guarantee liability (in CAD millions) |
|---|---|---|
| Lognormal model (LN) | Deterministic rate model | 2,278 |
| Regime-switching lognormal model (RSLN) | Deterministic rate model | 2,260 |
| Regime-switching lognormal model (RSLN) | Hull-White model | 2,310 |

Please use the textboxes in Brightspace to provide your answers to the following:

## Part a (2 points)

Explain why the guarantee liabilities change when different stock price and interest rate models are used.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Stock price and interest rate model are crucial elements determining the path that the fund will have in its lifetime, and therefore the guarantee will vary accordingly. For example, the guarantee decreases a little from the LogNormal model to the Regime Switching one (keeping the same rate model) as the volatily decreases in the R-S model. Similarly, changing the rate model in the R-S from a constant one to a stochastic one (Hull White) increases volatility and therefore increases the initial guarantee.

## Part b (2 points)

Your team developed the guarantee liability model and is now working on the hedging portfolio for this liability. Before proceeding, you seek feedback from your manager. Your manager comments: "We only hedge the delta risk. Given that interest rates are currently high and are expected to decrease in the coming years, we have chosen not to hedge the rho. The benefit of not hedging the rho outweighs the benefit of hedging it. Additionally, we do not hedge the vega risk, as this is a common practice. By dynamically calibrating the stock market volatility, we can effectively manage the vega risk without additional concerns."

Evaluate your manager's comments.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

I disagree with the manager's comments. First, expecting a decrease in interest rates should be a concern because it will increase our liability and be a strong motivation to hedge the rho. Second, studies have suggested that hedging rho significantly reduce the risk of loss. While there is some risk of using the wrong model, the benefit of hedging using the wrong model actually outweighs not hedging at all.

Regarding vega, I agree that it is not normally dynamically hedged. However, to correct his comment, studies suggest that dynamically calibrating volatility does not have a significant impact in removing vega risk.

## Part c (4 points)

Your team is planning to develop a dynamic hedge for delta, rho and vega in the hedging portfolio. The senior management of FIE Life has heard that static hedging could also provide protection for this product and has raised several concerns, including rebalancing frequency, hedging costs, protection, and modelling requirements.

Compare and contrast static vs. dynamic hedging in terms of the following items:

1. rebalancing frequency

2. hedging cost

3. protection

4. modelling requirement

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Dynamic hedging often requires estimating future values of parameters that are difficult to observe or estimate Making dynamic hedging against a volatility hard). Static hedging is when we rebalance the hedging portfolio only a finite amount of times.

1. Rebalancing frequency (dynamic hedging asks for rebalancing much more frequently than static hedging, leading to an increase in cost to rebalance when we consider transaction costs for example).

2. Hedging cost (following my comment from point 1, dynamic hedging will be more costly for rebalance and hedging costs than static hedging).

3. Protection (Dynamic hedging offers far more protection than static hedging, given we are rebalancing as frequently as possible).

4. Modeling requirement (Dynamic hedging is hard to maintain and requires a frequent observation on the dynamically hedge's portfolio performance. Static hedging does not require frequent observations on its performance and the market movements).

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - Dynamic hedging also rebalances a finite number of times in practice. What makes a hedge static is that it is set up at the start and then left in place, with little or no rebalancing.
> - A dynamic hedge doesn't always cost more or protect better. The options in a static hedge have to be paid for at the start, and rebalancing more often follows the exposure more closely but adds trading costs. It also leaves risks the hedge doesn't cover, such as jumps. When [Nalholm and Poulsen (2005)](https://www.economics.ku.dk/research/workingpapers/centerpapers/fru-wp/archive/2005_02.pdf) tested hedges for barrier options, those built from plain vanilla options did considerably better than the usual delta hedges, though they were more sensitive to the choice of model.
