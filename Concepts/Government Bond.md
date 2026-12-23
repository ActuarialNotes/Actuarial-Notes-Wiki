---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:236b73e4da7396a23dc214b21773c79632803fd58fe92394ab4d3fdc9befc9af
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Government Bond.md
---

A **Government Bond** is a debt security issued by a national government, backed by its power to tax and to borrow. U.S. Treasury securities carry the full faith and credit of the government, and their [[Credit Risk|default risk]] is treated as negligible. Their yields are the base from which other U.S. bonds are priced. The price of a bond that pays its coupons twice a year is

> $$P = \sum_{k=1}^{2n} \frac{Fc/2}{(1+y/2)^k} + \frac{F}{(1+y/2)^{2n}}$$

- $F$ is the face value and $c$ is the annual coupon rate.
- $y$ is the annual yield to maturity, compounded twice a year.
- $n$ is the number of years to maturity.

> [!example]- What is a 10-year Treasury note with a $4\%$ coupon worth at a yield of $4.6\%$? {Example}
> The face value is $\$100$.
>
> - There are $20$ coupons of $\$2$, discounted at $2.3\%$ each half-year.
> - The price is $2\left(\dfrac{1 - 1.023^{-20}}{0.023}\right) + 100(1.023^{-20}) = \$95.23$.
> - The yield is above the coupon rate, so the price is below face value.

## U.S. Treasury securities

| Security | Term at issue | Cash flows |
| --- | --- | --- |
| Bill | 4 to 52 weeks | No coupons. Sold at a discount and repaid at face value |
| Note | 2, 3, 5, 7 or 10 years | Fixed coupon every six months, then face value |
| Bond | 20 or 30 years | Fixed coupon every six months, then face value |
| Floating rate note | 2 years | Interest at the latest 13-week bill rate plus a fixed spread |
| Inflation-protected security (TIPS) | 5, 10 or 30 years | Fixed rate every six months on a principal that follows the consumer price index |

New issues are sold by auction, which sets their rate.

The price of a bill comes from its discount rate, using a 360-day year, so it is

> $$P = F\left(1 - \frac{d\,t}{360}\right)$$

- $d$ is the discount rate and $t$ is the number of days to maturity.

> [!example]- What does a 26-week bill cost at a discount rate of $4.5\%$? {Example}
> The face value is $\$10{,}000$, and $26$ weeks are $182$ days.
>
> - The price is $10{,}000\left(1 - 0.045 \times 182/360\right) = \$9{,}772.50$.
> - The interest earned is $\$227.50$.
> - As a yearly yield on the price paid, it is $\dfrac{227.50}{9{,}772.50} \times \dfrac{365}{182} = 4.67\%$, which is higher than the discount rate.

## Stripped bonds

A note, bond or TIPS can be separated into one zero-coupon security for each payment. These are called STRIPS. A 10-year note becomes $21$ securities: $20$ coupons and one principal.

A STRIPS has one fixed payment, no prepayment and very little credit risk. This makes it useful for matching a pension or annuity payment on a known date. It has no coupons to reinvest. Its price moves more than that of a coupon bond with the same maturity.

> [!example]- How much does each bond lose if yields rise by one percentage point? {Example}
> Yields rise from $4.6\%$ to $5.6\%$ on two $4\%$ notes and a zero-coupon bond, each with a face value of $\$100$.
>
> | Security | Price before | Price after | Change |
> | --- | ---: | ---: | ---: |
> | 2-year note | 98.87 | 97.01 | −1.9% |
> | 10-year note | 95.23 | 87.87 | −7.7% |
> | 10-year STRIPS | 63.46 | 57.56 | −9.3% |
>
> - The loss grows with [[Duration|duration]].
> - None of these bonds has defaulted, and each still pays its face value at maturity.

## Inflation-linked bonds

The principal of a TIPS rises with inflation and falls with deflation. The interest payment is the fixed rate on the adjusted principal. At maturity the holder receives the adjusted principal or the original one, whichever is greater.

> [!example]- What does this TIPS pay in six months, and at maturity? {Example}
> The original principal is $\$1{,}000$, and the rate is $1.5\%$.
>
> - If the index ratio is $1.06$ at the payment date, the adjusted principal is $\$1{,}060$. The payment is $1{,}060 \times 0.015/2 = \$7.95$.
> - If the index ratio is $0.97$ at maturity, the principal repaid is still $\$1{,}000$.

Comparing it with an ordinary bond of the same maturity gives the **break-even inflation rate**, which is

> $$b = \frac{1 + y_N}{1 + y_R} - 1$$

- $y_N$ is the yield on the ordinary bond, and $y_R$ is the real yield on the inflation-linked one.

If inflation is higher than $b$, the inflation-linked bond does better. The break-even rate is expected inflation plus a premium that investors pay to avoid inflation risk.

> [!example]- What inflation does the market imply? {Example}
> The nominal yield is $4.5\%$ and the real yield is $1.8\%$. A survey puts expected inflation at $2.3\%$.
>
> - The break-even rate is $1.045/1.018 - 1 = 2.65\%$.
> - The implied risk premium is $2.65\% - 2.3\% = 0.35\%$.
> - A pension plan with benefits linked to prices may accept that cost, because its liability rises with inflation too.

## Risks

- **Interest rate risk.** Prices fall when yields rise, most of all for long bonds. A buyer who holds to maturity still receives every payment.
- **Reinvestment risk.** Coupons, and the principal of short bills, may have to be reinvested at lower rates.
- **Inflation risk.** Fixed payments lose purchasing power. Inflation-linked bonds remove most of this.
- **Sovereign risk.** A government can default or change the terms. This is treated as negligible for U.S. Treasuries and is real for many other issuers.
- **Currency risk.** This applies to an investor whose liabilities are in another currency.

Emerging-market government bonds pay more for these risks. A government can raise taxes or cut spending to recover, which a company can't do. Against that, volatility is high, losses can be sudden and large, and the law, the contracts and the published information are less reliable.

## Role in a portfolio

1. **Liquidity.** They can be sold quickly, even in a crisis, when investors often move into them.
2. **Matching.** Their known payments suit [[Immunization|immunization]] and [[Duration Matching|duration matching]] of insurance and pension liabilities.
3. **Diversification.** They can hold their value when equities and corporate bonds fall.
4. **Pricing.** The [[Yield Curve|yield curve]] of government bonds is the reference for corporate spreads.
5. **Collateral.** They are the usual security in a repurchase agreement.

In a **repurchase agreement** (repo), the holder sells the bond and agrees to buy it back at a set price, often the next day. It works as a loan secured by the bond. Two practices protect the lender: it lends less than the bond is worth, and it marks the bond to market and calls for more when the value falls.

> [!example]- What does a one-week repo cost? {Example}
> A fund finances Treasuries worth $\$10$ million for $7$ days at a repo rate of $4\%$. The lender keeps a margin of $2\%$, and interest is counted on a 360-day year.
>
> - The loan is $\$9.8$ million.
> - The interest is $9{,}800{,}000 \times 0.04 \times 7/360 = \$7{,}622$.
> - The fund still bears the bond's price risk. It receives the coupon through the lender.

> [!trap] Calling a government bond risk-free
> It is close to free of default risk only. A long government bond can lose more in a year than a short corporate bond.
