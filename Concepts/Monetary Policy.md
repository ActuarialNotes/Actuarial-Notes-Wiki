---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:3c56dd99a49b9c0bedfbf0daf6fc06b4099e6508354949e2ab16e5c845a357dc
  sources:
    - "Bank of Canada, Inflation, target and 1991 agreement, read by WebFetch — https://www.bankofcanada.ca/core-functions/monetary-policy/inflation/"
    - "Bank of Canada, Key interest rate, eight fixed dates, read by WebFetch — https://www.bankofcanada.ca/core-functions/monetary-policy/key-interest-rate/"
    - "Bank of Canada, Understanding how monetary policy works, 2021, read by WebFetch — https://www.bankofcanada.ca/2021/04/understanding-how-monetary-policy-works/"
    - "Reserve Bank of Australia, Explainer: The Transmission of Monetary Policy, sha256:3a7e4d487d33bf24aae192c2f08fdda92708a7c6b7760e9a91234098cf028886 — https://www.rba.gov.au/education/resources/explainers/the-transmission-of-monetary-policy.html"
    - "CORE Econ, The Economy 2.0: Macroeconomics, s. 5.13, sha256:6d8c55487ff2a175cc26c60324427eb5e74499f58688340c8bb9222df28e250b — https://books.core-econ.org/the-economy/macroeconomics/05-macroeconomic-policy-13-transmission-of-policy-decisions.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Monetary Policy.md
---

**Monetary Policy** is the action a central bank takes to influence interest rates and the supply of money, mainly to keep inflation low and stable. In Canada the Bank of Canada decides it. Since 1991 the Bank and the federal government have agreed on an inflation target, now 2%, the middle of a range from 1% to 3%, measured by the 12-month change in the Consumer Price Index.

The Bank's main tool is the **target for the overnight rate**, the rate at which major financial institutions lend to each other for one day. It announces the target on eight fixed dates a year. On December 9, 2026 it raised the target to 2.75%.

> [!idea] The idea
> The central bank sets one very short interest rate, and the change passes through other rates, the exchange rate, asset prices and expectations until it reaches spending and prices.

## How it works

A rise in the policy rate works through four channels:

| Channel | Effect of a higher policy rate |
| :--- | :--- |
| Commercial interest rates | Loans and mortgages cost more and savings earn more, so households and firms spend less |
| Exchange rate | The Canadian dollar tends to rise, which makes imports cheaper and exports less competitive |
| Asset prices | Prices of bonds, shares and homes tend to fall, and owners who feel poorer spend less |
| Expectations | People expect lower inflation and set wages and prices accordingly |

Demand weakens, output grows more slowly and inflation falls. A cut in the rate does the reverse. The full effect usually takes 18 to 24 months, so the Bank acts on its forecast of inflation and not only on today's figure.

Spending depends on the [[Real Rate of Interest|real rate of interest]], which is approximately

> $$r \approx i - \pi^e$$

- $i$ is the nominal rate.
- $\pi^e$ is expected inflation.

> [!example]- Is policy tighter or looser after the rate rises from 2.50% to 2.75%? {Example}
> Over the same months, expected inflation rises from 2.0% to 2.6%.
>
> - The real rate goes from about 0.50% to about 0.15%.
> - Policy is looser than before in real terms, although the nominal rate went up.
> - To tighten, the nominal rate must rise by more than expected inflation does.

## Effect on financial markets

- **Money market:** yields on treasury bills and commercial paper follow the policy rate closely.
- **Bonds:** longer yields depend on the policy rates expected in future, so they usually move less than the overnight rate. They can even fall when a rise is expected to end inflation.
- **Shares:** higher rates raise the rate at which future profits are discounted and slow the profits themselves.
- **Currency:** a rise that surprises the market tends to strengthen it. A rise that everyone expected is already in the price.

> [!example]- What happens to this bond portfolio when the central bank surprises the market? {Example}
> The portfolio is worth $\$400$ million and has a modified [[Duration|duration]] of 7. Yields at its maturities rise by 0.15 percentage points after a rise of 0.25 points in the policy rate.
>
> - The change in value is about $-7 \times 0.0015 \times 400 = -\$4.2$ million.
> - The yield curve becomes flatter if it slopes up, because short yields rose by more than long ones.

## Other tools and limits

When the policy rate is already near zero, a central bank can buy bonds to push down longer yields (**quantitative easing**), lend directly to markets under stress, or say how long it expects to keep rates low (**forward guidance**).

Monetary policy works on demand and can do little about supply. If prices jump because oil is scarce, a higher rate lowers inflation only by weakening demand, at a cost in jobs. In a deep recession households and firms may not borrow however low the rate is.

> [!trap] Believing the central bank sets all interest rates
> It sets the overnight rate. A five-year mortgage or a 30-year bond is priced in the market, from expected policy rates, inflation and risk.
