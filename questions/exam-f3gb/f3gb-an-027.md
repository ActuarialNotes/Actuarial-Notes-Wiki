---
id: "f3gb-an-027"
exam: "Exam F3GB"
topic: "Economic Scenario Generator"
learning_objective: "Asset and liability management"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Economic+Scenario+Generator
  - Concepts/Interest-Crediting+Rate
  - Concepts/Asset-Liability+Management
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:a26bb83a1f4269aa002fda10b5c1640dc6ff8535fd578a80bdba3dd48300db9c
  sources:
    - "Commission Regulation (EU) 2021/2036, IFRS 17 Insurance Contracts, paragraphs B44 to B48, sha256:995b5958e0229e3609fe5e2e0841d54f46dc17deed81af2cc8ce2f207b4ad78a — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
    - "CIA, Valuation of Group Life and Health Policy Liabilities (Document 226088, September 2026), section 7.5.2.4, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/f3gb-an-027.md
---

A group insurer credits a \$10 million refund fund with the one-year market rate, but never less than 3%. The rate for the coming year is already known to be 3.4%. For the year after, an economic scenario generator gives five equally likely one-year rates:

1.4%, 2.2%, 2.9%, 3.9% and 5.1%

The fund is invested in one-year deposits at the market rate and stays at \$10 million.

## Part a (2 points)

Calculate the expected cost of the 3% floor in the second year, before discounting.

### Answer

\$50,000

### Explanation

The floor costs the insurer the amount by which the market rate falls short of 3%.

| Rate | Shortfall |
| ---: | ---: |
| 1.4% | 1.6% |
| 2.2% | 0.8% |
| 2.9% | 0.1% |
| 3.9% | 0 |
| 5.1% | 0 |

The average shortfall is $(1.6 + 0.8 + 0.1)/5 = 0.50\%$, and the expected cost is ${}0.005 \times 10{,}000{,}000 = \$50{,}000$.

## Part b (2 points)

A colleague says the floor is free, because the average rate is above 3%. Explain the error.

### Explanation

**Sample answer**

The average of the five rates is 3.1%, and at that single rate the floor does cost nothing. But the floor's cost isn't symmetric. When rates are below 3% the insurer pays the difference. When they are above, it gains nothing, because it credits the higher rate. High rates can't make up for low ones.

The cost has to be worked out in each scenario and then averaged. One scenario at the average rate misses all of it. The wider the spread of rates, the more the floor costs, even if the average doesn't change.

## Part c (2 points)

The insurer wants to use the generator for two tasks: putting a market-consistent value on the floor, and measuring how bad a loss the floor could cause over ten years. Which type of scenarios does each task need, and how should each be checked?

### Explanation

**Sample answer**

- **Value of the floor: risk-neutral scenarios.** They are calibrated to today's yield curve and to the prices of interest rate options. The check is whether they reproduce those prices. The rates they show aren't forecasts, and percentiles taken from them don't describe real chances of loss.
- **Size of a bad loss: real-world scenarios.** They aim at the way rates actually behave, including how long low rates can last. The check is against history and judgment: the average level, the spread, and how often long spells below 3% occur.

Using real-world scenarios for the value would leave out the price the market puts on the risk. Using risk-neutral ones for the loss would give the wrong probabilities.

**What earns credit:** the right pairing; calibration to market prices in one case and to observed behaviour in the other.

Source: IFRS 17, paragraphs B44 to B48, as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036), for market variables and options. CIA, [*Valuation of Group Life and Health Policy Liabilities*](https://www.cia-ica.ca/publications/226088e/) (Document 226088, September 2026), section 7.5.2.4. The figures are the solution's own.
