---
id: "f3gb-an-005"
exam: "Exam F3GB"
topic: "IFRS 17 Discount Rates"
learning_objective: "Asset and liability management"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/IFRS+17+Discount+Rates
  - Concepts/Cash+Flow+Matching
  - Concepts/Disabled+Life+Reserve
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:2c4de5f56d4ec3597d9a3851afab893213dad376fe3852bb8774011186e94bcd
  sources:
    - "Commission Regulation (EU) 2021/2036, IFRS 17 Insurance Contracts, paragraphs 36, B78 and B80, sha256:995b5958e0229e3609fe5e2e0841d54f46dc17deed81af2cc8ce2f207b4ad78a — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
    - "CIA, Valuation of Group Life and Health Policy Liabilities (Document 226088, September 2026), section 7.1.1, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/f3gb-an-005.md
---

An insurer expects to pay \$900,000, \$600,000 and \$350,000 at the end of the next three years on a closed set of disability claims. Zero-coupon Government of Canada bonds yield 3.0%, 3.1% and 3.2% for one, two and three years. The insurer builds its IFRS 17 discount rates bottom-up and has set the illiquidity premium for these claims at 0.6%.

## Part a (1.5 points)

Calculate the present value of the expected payments under IFRS 17.

### Answer

\$1,739,625

### Explanation

Add the illiquidity premium to each risk-free rate, which gives 3.6%, 3.7% and 3.8%.

$$
\frac{900{,}000}{1.036} + \frac{600{,}000}{1.037^2} + \frac{350{,}000}{1.038^3} = 868{,}726 + 557{,}948 + 312{,}951 = 1{,}739{,}625
$$

## Part b (1.5 points)

The insurer matches the expected payments exactly with the government bonds. Calculate the cost of the bonds, and explain the difference from Part a.

### Answer

Cost \$1,756,688, which is \$17,064 more

### Explanation

$$
\frac{900{,}000}{1.030} + \frac{600{,}000}{1.031^2} + \frac{350{,}000}{1.032^3} = 1{,}756{,}688
$$

The bonds and the claims have the same cash flows but different liquidity. The bonds can be sold at any time, and investors accept a lower yield for that. A claimant can't cash in a claim, so the liability is discounted at the higher yield of an illiquid instrument. The insurer has paid \$17,064 for liquidity that these claims don't need. Less liquid bonds with the same payment dates, such as private placements, could recover some of it.

## Part c (2 points)

The investment manager reports: "The claims are now cash flow matched, so there is no risk left." Explain which risk has been removed and describe two that remain.

### Explanation

**Sample answer**

**Removed:** if payments are exactly as expected, each is met by a bond maturing on the same date. Nothing is reinvested or sold early, so changes in interest rates don't matter.

**Remaining:**

- **Termination risk.** The payments are averages. If fewer claimants recover or die than assumed, payments last longer, the bonds run out first and the insurer has to find the rest.
- **Benefit amounts.** A cost-of-living increase linked to inflation, or a refused application for a government disability pension that was expected to reduce the benefit, would raise the payments above the fixed bond proceeds.

Expenses that run above plan are another possible answer. The match should be checked at each valuation and the bonds adjusted when expected payments change.

**What earns credit:** naming interest rate risk as the one removed, and only for the expected payments; two real sources of difference in the liability cash flows.

Source: IFRS 17, paragraphs 36, B78 and B80, as adopted in [Commission Regulation (EU) 2021/2036](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036). CIA, [*Valuation of Group Life and Health Policy Liabilities*](https://www.cia-ica.ca/publications/226088e/) (Document 226088, September 2026), section 7.1.1, for termination rates, benefit offsets and cost-of-living provisions. The figures are the solution's own.
