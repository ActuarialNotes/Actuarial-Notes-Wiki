---
id: "capstone-an-346"
exam: "Exam ACIA-CAPSTONE"
topic: "Financial Risk"
learning_objective: "A3. Business, economics, and finance"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Financial+Risk
  - Concepts/Hedging
  - Concepts/Derivative+Instrument
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c3b
  content_hash: sha256:26169f71bb5fe8f68ab34dbc83834ecd72e0269cc07ef3624b4838a1b4b5105a
  sources:
    - "Bean, Actuarial Applications of Options and Other Financial Derivatives (SOA IFM-22-18), sha256:c373b3c8100f60a43036b2a45a4d13aa51e389eecf7aee24227a21667960c40e — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf"
    - "Berends and King, Derivatives and collateral at U.S. life insurers (Chicago Fed, Economic Perspectives 1Q 2015), sha256:24bbe840461a92e87ba977e8587aa2fe5c28cbb8d9e8ae3270dca1f4c5abcf94 — https://www.chicagofed.org/-/media/publications/economic-perspectives/2015/1q2015-part2-berends-king-pdf.pdf?sc_lang=en"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-346.md
---

Two Canadian insurers want to use derivatives.

- **Maple Life** has sold long-term annuities at fixed rates and will invest premiums over the next 20 years. Its bonds are shorter than its liabilities.
- **Prairie General** writes property insurance in Canada and pays some large claims in United States dollars within six months. It also holds Canadian shares that it plans to sell in three months to pay storm claims.

## Part a (2 points)

Identify the main financial risk that each insurer faces from the facts given, and state how it would lose money.

### Explanation

- Maple Life has long-term interest rate risk. If rates fall, its liabilities rise in value by more than its bonds, and future premiums are invested at lower yields than it promised.
- Prairie General has short-term currency and equity risk. It loses if the United States dollar rises before it pays the claims, or if share prices fall before it sells.

## Part b (4 points)

Recommend a derivative position for each of the three exposures in part a, and explain how it offsets the loss.

### Explanation

- **Falling rates.** Maple Life can enter long-dated interest rate swaps in which it receives a fixed rate and pays a floating rate, or buy floors or receiver swaptions. These gain when rates fall. A swap costs nothing at the start but loses if rates rise. An option costs a premium and keeps the benefit of higher rates.
- **A rising United States dollar.** Prairie General can buy United States dollars forward for the payment dates, which fixes their cost. If the amount of the claims is uncertain, call options on the dollar are safer, because they needn't be used.
- **Falling share prices.** Prairie General can sell three-month share index futures or buy put options. Futures fix the value now. Puts give a floor and keep any gain, for a premium.

## Part c (2 points)

Identify two risks that remain after the hedges are in place.

### Explanation

Any two of:

- **Basis risk.** The index may not move exactly with the shares held, and swap rates may not move with annuity values.
- **Counterparty risk.** The other party to a swap or forward may fail to pay. Collateral reduces it.
- **Liquidity risk.** Futures and collateralized swaps need cash when they lose, before the offsetting gain is received.
- **Quantity risk.** The claims or the annuity payments may differ from the amounts hedged.
- **Rollover risk.** A hedge shorter than the liability has to be renewed at prices not known today.

Source: Bean, *Actuarial Applications of Options and Other Financial Derivatives* (SOA IFM-22-18) (https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf); Berends and King, *Derivatives and collateral at U.S. life insurers* (Chicago Fed, 2015) (https://www.chicagofed.org/-/media/publications/economic-perspectives/2015/1q2015-part2-berends-king-pdf.pdf?sc_lang=en); Actuarial Notes, *Hedging* and *Derivative Instrument*.
