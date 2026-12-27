---
id: "f1ila-an-018"
exam: "Exam F1ILA"
topic: "Guaranteed Minimum Accumulation Benefit"
learning_objective: "Data"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Guaranteed+Minimum+Accumulation+Benefit
  - Concepts/Cash+Flow
  - Concepts/Data+Quality
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:61c11885f0e33c62cdee8fa8f1859d0cde1a13293b8e70c8983c9007fb64d299
  sources:
    - "Hardy, Long-Term Actuarial Mathematics Study Note (SOA, ALTAM-21-23), section 3.3, sha256:995033045fafcbfbeb02cd375a7b8548ad9e87089bfee4e37af6bf3493b127e6 — https://www.soa.org/globalassets/assets/files/edu/2023/2023-07-altam-21-23.pdf"
    - "CIA, Standards of Practice (April 1, 2026), subsection 1440, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-018.md
---

A segregated fund contract is issued for a single premium of \$100,000. It carries a guaranteed minimum accumulation benefit (GMAB) with renewal dates at the end of years 10, 20 and 30. At each date:

- if the fund is below the guarantee, the insurer tops the fund up to the guarantee
- if the fund is above the guarantee, the guarantee is reset to the fund value.

The first guarantee is \$100,000. In one scenario, after all charges, the fund stands at \$92,000 just before the first date. It then grows by a factor of 1.35 over years 11 to 20 and 0.80 over years 21 to 30. The contract stays in force.

## Part a (3 points)

Calculate the total of the insurer's top-up payments over the 30 years, in dollars.

### Answer
35000

### Explanation

| Date | Fund before | Guarantee | Top-up | Fund after | New guarantee |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Year 10 | 92,000 | 100,000 | 8,000 | 100,000 | 100,000 |
| Year 20 | 135,000 | 100,000 | 0 | 135,000 | 135,000 |
| Year 30 | 108,000 | 135,000 | 27,000 | 135,000 | |

The payments are ${}8{,}000 + 27{,}000 = \$35{,}000$. The fund at year 20 is ${}100{,}000 \times 1.35$, because it grows from the topped-up amount, and the fund at year 30 is ${}135{,}000 \times 0.80$.

## Part b (2 points)

Calculate the payment if the contract had one maturity guarantee of \$100,000 at year 30 and no renewals. Explain the difference.

### Explanation

**Sample answer**

With no top-up at year 10 the fund at year 30 is ${}92{,}000 \times 1.35 \times 0.80 = \$99{,}360$. The payment is \$640.

The renewals cost \$34,360 more in this scenario. The first date makes up a loss that the market would later have recovered. The second date locks in a gain, so the guarantee is \$135,000 when the market falls.

## Part c (2 points)

The valuation file holds, for each contract, the issue date, the premium, the attained age and the fund value. Explain what is missing for the valuation of the GMAB and what error the omission would cause.

### Explanation

**Sample answer**

The file lacks the guarantee now in force and the next renewal date. It should also show the fund's asset mix, the charges, and any withdrawals or later deposits that changed the guarantee.

An actuary who used the premium as the guarantee would miss every reset. In this scenario, a contract just after year 20 would be valued with a guarantee of \$100,000 instead of \$135,000, and the liability would be too low. Without the asset mix, the volatility of the fund can't be set.

Source: Hardy, *Long-Term Actuarial Mathematics Study Note* ([ALTAM-21-23](https://www.soa.org/globalassets/assets/files/edu/2023/2023-07-altam-21-23.pdf)), section 3.3, for the GMAB. CIA, [*Standards of Practice*](https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005) (April 1, 2026), subsection 1440, paragraphs .07 and .08, for the sufficiency of data. The figures are the solution's own.
