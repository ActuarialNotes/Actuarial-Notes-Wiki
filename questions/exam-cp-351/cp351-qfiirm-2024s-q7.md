---
id: "cp351-qfiirm-2024s-q7"
exam: "Exam CP-351"
originally_exam: "Exam QFIIRM"
topic: "Interest Rate Derivative"
learning_objective: "Tools and Strategies to Manage ALM Risks"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Interest+Rate+Derivative
  - Concepts/Market+Risk
  - Concepts/Hedging
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:50f5270c0662378d41849703f4938fd4048f93af2f75e8d7411d5936a1a1feec
  sources:
    - "CP 351 curated past exam questions (version 2026-1), p.73-75, sha256:294df5ee4ab8f2a8cdb68535dd84a645de4e972e8f6c870a1bfff1daacc9a51d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-351-questions.pdf"
    - "CP 351 curated past exam solutions, p.105-108, sha256:9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-351/cp351-qfiirm-2024s-q7.md
---

You are the Chief Financial Officer (CFO) of a small startup in the US which just received a seed fund invested in the money market. It is expected the seeding fund will be sufficient to fund operations for the next three years without additional capital raises. The company is relying on your expertise to ensure this commitment despite marketplace volatility. You are actively exploring possible actions.

The business must purchase significant amounts of agricultural commodity A to process into its final commercial product. The commercial product is in a highly competitive market and price elastic. Clearly, large increases in the price of commodity A pose a material risk.

You are considering two financial instruments, forward agreements and futures contracts to mitigate this risk.

## Part a (3 points)

(i) (2 points) Contrast the advantages and disadvantages of forward agreements and future contracts, regarding the following risks:

- Customization and Basis Risk
- Counterparty/Credit Risk
- Rollover Risk
- Liquidity Risk

(ii) (1 point) Recommend the most appropriate financial instrument of the two for the business.

### Explanation

Customization & Basis Risk

- Forward agreements are customizable and can be designed to specifically meet needs.
- Futures contracts are standardized and not customizable. The underlying assets may not have a matching futures contract, which creates basis risk if futures are used to hedge.

Counterparty/Credit Risk

- Forward agreements come with higher default risk since there is no third party and they're traded OTC.
- Futures contracts involve an intermediary/clearinghouse and mark-to-market to nearly eliminate credit risk.

Rollover Risk

- For both, the initial contract may be a shorter term than fully needed.
- The customizability of forward agreements could address this concern. But for futures contracts, the initial contract would need to be reversed before delivery with subsequent purchase of another position to extend the hedge, creating rollover risk.

Liquidity Risk

- Futures contracts are very liquid; going in and out of positions is relatively easy. Closing a forward agreement is difficult and can be expensive.
- An advantage of both contracts is that no money is exchanged at inception, decreasing the immediate liquidity strain for the company.

The company is a startup with limited resources. It may not have the bandwidth to negotiate a forward contract, monitor it, or survive a possible default. A forward contract's illiquidity may also not leave the company enough adaptability to changing circumstances. I recommend a futures contract to alleviate many of these challenges. As an agricultural commodity, there is likely either a matching futures contract available for commodity A or a suitable cross-hedge with acceptable basis risk. The three-year time horizon the company is concerned with is also not unheard of for agricultural commodities, as are available for soybeans.

### Examiner Report

Candidates generally did well on part (a)(i) with exception of rollover risk, which most candidates conflated with tailing of risk. However, many candidates were unable to meaningfully relate the circumstances presented in the question to develop suitable recommendations in part (a)(ii). Instead, some recommendations tended to rely on solely on restating select generic advantages from part (a)(i).

## Part b (1.5 points)

A draft report from your team contained two graphs as of the same date: (1) the yield curve and (2) the futures prices of an agricultural commodity across maturities, but there were no associated labels or descriptions.

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cp351-qfiirm-2024s-q7-1.png)

Explain which graph most likely represents the commodity futures and which one represents the yield curve.

### Explanation

Graph A is most likely the commodity futures prices. For agricultural commodities, the lows and highs tend to correspond with the planting and harvesting cycles. Prices are low for expirations dates during harvesting when supply is high; and prices are high during planting when supply is limited.

The yield curve is usually smoother and typically slightly upward sloping. Graph B is atypically downward sloping (inverted) implying rates are expected to decrease from the present short-term rates.

### Examiner Report

Most candidates correctly identified the graphs, but not all provided robust explanations supporting their determinations.

## Part c (1 point)

The CEO suggests entering into an interest rate swap agreement to avoid any financial impact implied by the yield curve identified in part (b).

Assess the CEO's suggestion.

### Explanation

In an interest rate swap, one party pays a fixed rate and the other party pays a floating rate. The yield curve is downward sloping, meaning the CEO is concerned about decreasing rates. Paying a floating rate and receiving a fixed rate can provide protection from decreasing rates but will not avoid the financial impact implied by the yield curve since the swap is priced from the yield curve. If rates follow exactly as implied by the yield curve, the company would forego higher rates now in exchange for higher-than-market rates in the future. Entering into a swap will effectively lock-in the implied forward curve the CEO was concerned about; therefore, I recommend not executing a swap as an attempt to achieve the CEO's desired outcome.

### Examiner Report

While candidates were able to demonstrate knowledge on interest rate swaps and their potential hedging use, some candidates chose to challenge the premise that the company faced interest rate risk or questioned the company's priorities rather than directly assessing the use of swaps.

## Part d (2 points)

The company anticipates purchasing 11,200 units of commodity A in the coming year and would like to fully hedge, if possible. You are considering cross-hedging the risk. One possibility has a β of 0.7 with each 1-year contract representing 250 units of the underlying, where β is an estimate of the optimal hedge ratio.

(i) (0.5 points) Calculate the number of contracts for this cross-hedge.

(ii) (1.5 points) Describe three factors that would impact the effectiveness of the cross-hedge if using futures.

### Explanation

11,200 / 250 \* 0.7 = 31.36

Since fractional contracts are not possible, either 31 or 32 contracts would be purchased.

Three factors that would impact effectiveness:

1. How closely the futures contract is related to the investment being hedged.

2. The degree to which the correlation between the futures and investment changes over time.

3. Potential losses from rolling the futures contracts through time.

### Examiner Report

Nearly all candidates performed an appropriate calculation for (d)(i), but most did not recognize that the number of contracts should be a whole number. Part (d)(ii) was more challenging for candidates, but many were able to respond with at least two reasonable factors.

## Part e (1.5 points)

Company Y is a foreign company operating in currency CY. It receives a 2% discount on commodity A from the US market rate (in USD) due to its relationship with the supplier. Your company incurs no foreign exchange transaction costs between USD and CY, while the foreign exchange transaction cost between USD and CY is 2% for company Y.

Recommend a mutually beneficial arrangement between your company and company Y.

### Explanation

Since company Y has a competitive advantage in USD which it cannot realize due to the additional foreign currency costs and my company already operates in USD but receives no discount, I recommend a currency swap. The relative difference in costs is the 2% foreign transaction cost, which can be split equally between the two companies. My company exchanges currency USD to company Y for currency CY with a 1% margin/fee. Company Y can now make use of its competitive advantage on commodity A in currency USD without it being completely lost on foreign currency exchange costs. And our company has effectively reduced its purchase cost for commodity A by the proceeds from the swap, leveraging its foreign currency exchange advantage.

### Examiner Report

The advantages of each company were clear to candidates. The difficulty was describing a mutual comparative advantage agreement to capitalize on these effectively. The best responses proposed arrangements that benefited both companies and was a financial agreement rather than requiring the purchase, storage, transportation, and delivery of materials from one company to another.
