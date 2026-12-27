---
aliases:
  - Par Yield
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:bafc3c85959db01d832d7b7552ab22e11583cb21cf8d7fa1cecb71485cdb32eb
  sources:
    - "Bolder and Stréliski, Yield Curve Modelling at the Bank of Canada (Technical Report No. 84), appendix A.2, A.4, B and C, sha256:29283e33b09704365847960518a01786944008795ba2a3a76956d664d35130fe — https://oar-rao.bank-banque-canada.ca/record/1138/files/tr84.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Par Yield Curve.md
---
A **Par Yield Curve** is the graph, against term, of the **par yield**, the [[Coupon|coupon]] rate at which a bond of that term would sell for its face value. A bond priced at par has a [[Yield Rate|yield]] equal to its coupon rate, so the curve gives one yield a term that isn't affected by the size of the coupon. For a bond with annual coupons, the par yield $c_n$ for a term of $n$ years solves

> $$1 = c_n \sum_{t=1}^{n} P(t) + P(n)$$

- $P(t) = (1+s_t)^{-t}$ is the price today of 1 paid at time $t$, where $s_t$ is the [[Spot Rate|spot rate]].

Solving for the par yield, it is

> $$c_n = \frac{1 - P(n)}{\sum_{t=1}^{n} P(t)}$$

With semi-annual coupons, as on Government of Canada bonds, the sum runs over half-years and the coupon in each is $c_n/2$. The par yield is also the fixed rate of a [[Swap|swap]] whose floating leg is worth par.

> [!example]- Spot rates are 3.0%, 3.5% and 4.0% for 1, 2 and 3 years. What are the par yields? {Example}
> - The prices of 1 are $P(1) = 1.03^{-1} = 0.970874$, $P(2) = 1.035^{-2} = 0.933511$ and $P(3) = 1.04^{-3} = 0.888996$.
> - $c_1 = (1 - 0.970874)/0.970874 = 3.00\%$.
> - $c_2 = (1 - 0.933511)/(0.970874 + 0.933511) = 3.49\%$.
> - $c_3 = (1 - 0.888996)/(0.970874 + 0.933511 + 0.888996) = 3.97\%$.

## Spot rates from par yields

Few government bonds trade exactly at par, so a par curve is estimated from the yields of the bonds that do trade. **Bootstrapping** then turns it into spot rates one term at a time. The price of 1 at time $n$ is

> $$P(n) = \frac{1 - c_n \sum_{t=1}^{n-1} P(t)}{1 + c_n}$$

- The sum uses the prices already found for the shorter terms.

> [!example]- Par yields are 4.0%, 4.5% and 5.0% for 1, 2 and 3 years. What are the spot rates? {Example}
> - $P(1) = 1/1.04 = 0.961538$, so $s_1 = 4.00\%$.
> - $P(2) = [1 - 0.045(0.961538)]/1.045 = 0.915532$, so $s_2 = 0.915532^{-1/2} - 1 = 4.51\%$.
> - $P(3) = [1 - 0.05(0.961538 + 0.915532)]/1.05 = 0.862997$, so $s_3 = 0.862997^{-1/3} - 1 = 5.03\%$.

## Par, spot and forward curves

A par yield is a weighted average of the spot rates up to its term, with most of the weight on the last one, where the principal falls. A spot rate is in turn an average of the one-year [[Forward Rate|forward rates]] up to its term. When the curves slope upwards at every term:

| Curve | Position | At 3 years in the first example |
| --- | --- | ---: |
| Forward (third year) | Highest | 5.01% |
| Spot | Middle | 4.00% |
| Par | Lowest | 3.97% |

The order is reversed when they slope downwards. On a flat curve all three are the same.

## Pricing traded bonds

Two bonds of the same term with different coupons have different yields, even when both are priced correctly. Each payment has to be discounted at its own spot rate. A traded price below that value is **cheap** to the curve, and a price above it is **rich**.

> [!example]- With the spot rates in the first example, what are 3-year bonds with coupons of 2% and 5% worth, and what are their yields? {Example}
> - The three prices of 1 add to $2.793381$.
> - The 2% bond is worth $2(2.793381) + 88.8996 = 94.49$, a yield of $3.99\%$.
> - The 5% bond is worth $5(2.793381) + 88.8996 = 102.87$, a yield of $3.97\%$.
> - The 5% bond yields less because more of its value comes from the early payments, which have lower spot rates.

> [!trap] Discounting at par yields
> A par yield prices one bond only, the one with that coupon and term. Discounting a zero-coupon payment at the 3-year par yield of 3.97% values it above its price at the 4.00% spot rate.
