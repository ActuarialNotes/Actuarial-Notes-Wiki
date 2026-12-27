---
id: "cia-f2fie-2025f-q2"
exam: "Exam F2FIE"
topic: "Equity Index"
learning_objective: "Equities"
difficulty: medium
type: multi-part
year: 2025
session: Fall
wiki_link:
  - Concepts/Equity+Index
  - Concepts/Investment+Benchmark
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:1ab8dc4b5efee4290fd7e8902e6d8418957c51b405cabc7f73f0a2a3f21f413c
  sources:
    - "CIA, Exam F2FIE, Fall 2025: exam paper p.4-5; sample solutions p.6; sample solutions workbook, sha256:f1c3f0c544d147c2e64ca20247bf091aa5833eb51084bac81ec8f069178e2afb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837781&fid=837782"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/cia-f2fie-2025f-q2.md
---

EFG Bank (EFG) is looking at revising its current benchmark index to evaluate its annual portfolio performance; currently the benchmark index is based on the equal-weighted indexing method.

EFG has asked you to calculate the benchmark index return based on the four index weighting methods: price-weighted index, value-weighted index, float-weighted index and equal-weighted index. The index includes eight stocks.

The following tables show the market data of those eight stocks as of the start and end of the year:

| Stock | Share price Year start | Year end | Market value Year start | Year end |
|---|---|---|---|---|
| 1 | \$40.93 | \$41.89 | \$106,216 | \$109,801 |
| 2 | \$11.86 | \$12.15 | \$116,569 | \$119,625 |
| 3 | \$86.18 | \$98.92 | \$120,138 | \$138,503 |
| 4 | \$80.42 | \$77.38 | \$147,134 | \$142,477 |
| 5 | \$116.31 | \$141.12 | \$335,518 | \$413,081 |
| 6 | \$41.32 | \$39.45 | \$494,301 | \$474,701 |
| 7 | \$9.63 | \$8.95 | \$501,169 | \$468,237 |
| 8 | \$16.30 | \$17.54 | \$621,216 | \$677,582 |

## Part a (2 points)

Describe one inherent bias and one implementation consideration for each of the following four index weighting methods. Please use the textbox in Brightspace to provide your answer.

**(i)** (0.5 points) Price-weighted index

**(ii)** (0.5 points) Value-weighted index

**(iii)** (0.5 points) Float-weighted index

**(iv)** (0.5 points) Equal-weighted index

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** The price weighted index is biased towards companies with a high stock price (as stocks that have higher prices will receive a greater weight in this index, regardless of what the market share of the company that they represent is). When implementing this strategy, you must add up the share prices and divide this by the number of shares while taking into account stock splits and components that may have been added/removed from this index.

**(ii)** The value weighted index is biased towards large cap companies, as they receiver a higher weight in this index. A consideration that must be made with regards to this method is that this index can be concentrated in relatively few stocks. For this reason, the index effectively becomes less diversified. Now, due to regulatory/other restrictions on maximum holdings, indexing to a value weighted index may not be feasible.

**(iii)** Bias is that it still retains a large-cap bias. Implementation consideration is that the free float factor might need frequent recalculation.

**(iv)** The equal weighted index can be considered biased towards smaller companies as small companies have the same weight in the index as very large companies. There is therefore a bias towards these small companies as these indices ,ay include a lot more small companies than large ones. When implementing this strategy, the stocks need to be rebalanced periodically in order to maintain equal weighting (and remember that rebalancing frequently can lead to high transaction costs when trying to track this index).

## Part b (4 points)

To ensure the index reflects investable share volume, each stock carries a free-float factor as follows:

- Stocks 1 and 2: 1
- Stocks 3, 4 and 5: 0.8
- Stocks 6 and 7: 0.6
- Stock 8: 0.5

Calculate the contributions to returns and the index returns of the four index weighting methods. Please use the "F2FIE Q2b" tab in the Excel answer sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

| Market vlaue (year start) | Market value (year end) | Free-float factor | Float adjusted market value (year start) | Float adjusted market value (year end) | Price-weighted return | Value weighted return | Float weighted return | Return of each stock | Equal-weighted return | contribution to total return for each stock under price weighted approach | contribution to total return for each stock under value weighted approach | contribution to total return for each stock under float weighted approach | contribution to total return for each stock under equal weighted approach |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| \$106,216.00 | \$109,801.00 | 1 | \$106,216.00 | \$109,801.00 | 0.08549447822 | 0.041660576 | 0.04731928127 | 0.02345467872 | 0.04143110942 | 0.002382429582 | 0.001467902079 | 0.002222694799 | 0.00293183484 |
| \$116,569.00 | \$119,625.00 | 1 | \$116,569.00 | \$119,625.00 |  |  |  | 0.02445193929 |  | 0.0007196922695 | 0.001251299513 | 0.001894715566 | 0.003056492411 |
| \$120,138.00 | \$138,503.00 | 0.8 | \$96,110.40 | \$110,802.40 |  |  |  | 0.147830123 |  | 0.03161682591 | 0.007519671321 | 0.009109018685 | 0.01847876537 |
| \$147,134.00 | \$142,477.00 | 0.8 | \$117,707.20 | \$113,981.60 |  |  |  | -0.0378015419 |  | -0.007544360342 | -0.001906839605 | -0.002309866595 | -0.004725192738 |
| \$335,518.00 | \$413,081.00 | 0.8 | \$268,414.40 | \$330,464.80 |  |  |  | 0.2133092597 |  | 0.06157091451 | 0.03175868591 | 0.03847115798 | 0.02666365747 |
| \$494,301.00 | \$474,701.00 | 0.6 | \$296,580.60 | \$284,820.60 |  |  |  | -0.04525653437 |  | -0.00464077429 | -0.00802535028 | -0.007291182939 | -0.005657066796 |
| \$501,169.00 | \$468,237.00 | 0.6 | \$300,701.40 | \$280,942.20 |  |  |  | -0.07061266874 |  | -0.001687554287 | -0.0134842263 | -0.01225067533 | -0.008826583593 |
| \$621,216.00 | \$677,582.00 | 0.5 | \$310,608.00 | \$338,791.00 |  |  |  | 0.07607361963 |  | 0.003077304877 | 0.02307943336 | 0.01747341911 | 0.009509202454 |

## Part c (2 points)

Your associate comments about the current equal-weighted index method, "A detailed breakdown shows that Stocks 3 and 4 were the principal drivers of the 8.55% return. All other constituents contributed between –1% and +1%, indicating limited influence on overall performance."

Evaluate your associate's comment. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The associates comments are incorrect. It was the price-weighted return that earned 8.55%. The equal weighted return earned 3.3%. The two stocks that drove these returns were not stocks 3 and 4, but were rather stocks 3 and 5 (as these were the only stocks that contributed more than 1%/less than -1% towards the equal weighted return of the index).

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The equal-weighted index earned 4.14%, not 3.3%. The contributions in part (b) add up to 4.14%.

## Part d (2 points)

Senior management comments, "We are most interested in an indexing method that more accurately reflects the return experienced by an investor passively allocating one dollar equally across all investable shares. These appear to be the price-weighted and value-weighted indexing method options. Additionally, since the portfolio returned 6% this year, there would be a positive active return under both methods."

Evaluate senior management's comments and provide a single recommendation that meets their interest. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

The senior management's comments are incorrect, as if they want an indexing method that accurately reflects the return experienced by an investor passively investing one dollar equally across all investable shares, then it is the float weighted index method that is appropriate for them (as opposed to the price-weighed and value-weighted indexing options, which is what were mentioned in the statement). If our portfolio return was 6% then there would only be a positive active return under the value weighted return method but not the price weighted return method (as the value weighted return earned 4.16% while the price weighted return earned 8.55%).
