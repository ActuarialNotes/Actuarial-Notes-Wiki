---
id: "f3gb-an-004"
exam: "Exam F3GB"
topic: "Interest-Crediting Rate"
learning_objective: "Asset and liability management"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Interest-Crediting+Rate
  - Concepts/IFRS+17+Discount+Rates
  - Concepts/Cash+Flow+Matching
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:18b49084c74bc4edaf0c568c01c8052ed0fffd009b5e72abd0501110ba69a20c
  sources:
    - "CIA, Valuation of Group Life and Health Policy Liabilities (Document 226088, September 2026), section 7.5.2.4, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
    - "Commission Regulation (EU) 2021/2036, IFRS 17 Insurance Contracts, paragraphs 36, B74(a), B78, B79 and B81, sha256:995b5958e0229e3609fe5e2e0841d54f46dc17deed81af2cc8ce2f207b4ad78a — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/f3gb-an-004.md
---

An insurer has guaranteed to credit 4.50% a year for three more years on the long-term disability reserve of a refund accounting group. The policyholder's reserve basis needs only 3.75%, so any excess goes into the group's refunds. No deficit is available to absorb it.

| Year | Average reserve (\$ million) | IFRS 17 spot rate for a payment at the year end |
| :--- | ---: | ---: |
| 1 | 12.0 | 3.40% |
| 2 | 10.0 | 3.50% |
| 3 | 8.0 | 3.60% |

The spot rates include an illiquidity premium suited to the contract. The insurer's own bond portfolio yields 4.90%.

## Part a (2 points)

Calculate the present value of the refunds that the excess interest is expected to create. Treat each year's excess as paid at the year end.

### Answer

\$211,014

### Explanation

The excess rate is ${}4.50\% - 3.75\% = 0.75\%$. The yearly excesses are:

- Year 1: ${}0.0075 \times 12{,}000{,}000 = \$90{,}000$
- Year 2: ${}0.0075 \times 10{,}000{,}000 = \$75{,}000$
- Year 3: ${}0.0075 \times 8{,}000{,}000 = \$60{,}000$

$$
\frac{90{,}000}{1.034} + \frac{75{,}000}{1.035^2} + \frac{60{,}000}{1.036^3} = 87{,}041 + 70{,}013 + 53{,}960 = 211{,}014
$$

## Part b (2 points)

A colleague wants to discount at 4.90%, "because that is what we earn on the assets behind this group". Evaluate the suggestion.

### Explanation

**Sample answer**

The suggestion should be rejected. The credited rate is guaranteed, so these cash flows don't vary with the return on the insurer's assets. IFRS 17 requires such cash flows to be discounted at rates that don't reflect any asset-based variability.

The rate should reflect the time value of money, the characteristics of the cash flows and the liquidity of the insurance contracts. A bond portfolio's yield also pays for expected defaults and for bearing credit risk, which have nothing to do with the refunds. The insurer could start from that yield under the top-down approach, but it would have to remove those parts first.

At 4.90% the liability would be \$205,932, which is \$5,082 too low.

## Part c (2 points)

The insurer is about to choose assets for the \$12 million. It expects the reserve to run down much as shown and then to reset the credited rate. Compare one-year deposits, a ten-year bond, and bonds chosen so that principal matures as the reserve falls. Recommend one.

### Explanation

**Sample answer**

- **One-year deposits** have to be renewed twice while the guarantee lasts. If rates fall, the insurer still credits 4.50% and earns less.
- **A ten-year bond** locks in income for the three years, but part of it has to be sold as the reserve falls, and the rest has seven years left when the guarantee ends. If rates have risen, the insurer sells at a loss or holds an asset that yields less than the new credited rate.
- **Bonds maturing as the reserve falls** pay about \$2 million after each of the first two years, and the remaining \$8 million when the rate is reset. Their income is fixed for as long as the guarantee is.

I recommend the third choice, provided the bonds yield more than 4.50% after expected defaults and expenses. It comes closest to matching the asset cash flows to the guarantee. The match won't be exact, because claims can end sooner or later than expected.

**What earns credit:** reinvestment risk on the deposits; price risk on the long bond; matching principal to the run-off; a condition on the yield or a limit of the match.

Source: CIA, [*Valuation of Group Life and Health Policy Liabilities*](https://www.cia-ica.ca/publications/226088e/) (Document 226088, September 2026), section 7.5.2.4. IFRS 17, paragraphs 36, B74(a), B78, B79 and B81, as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036). The figures are the solution's own.
