---
id: "f2ila-an-035"
exam: "Exam F2ILA"
topic: "Securitization"
learning_objective: "Relationship between the product features, risks, assumptions, and modelling"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Securitization
  - Concepts/LICAT
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:4fdc9c92b51a41a15594dc82e0f42d637dedce4d3d3a0b072238b7eabc7eaa7a
  sources:
    - "OSFI, Life Insurance Capital Adequacy Test (2025), chapter 2, section 2.1.1 (contractual service margins added to Tier 1), sha256:df03bcf3ac581595dce86499ca26d62ebb68b9527aeeae915d1eedff72658c41 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-2-available-capital"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), chapter 6, sections 1.1.5, 6.8.1 and 6.8.5, sha256:e41dfd08dce971d8cb540756a5e2099672f2dd601d7cf7dd8a37c3fbcf3ad528 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), chapter 10, sections 10.1.2 and 10.4.1, sha256:2143e2546c875a408aaa86302d7ee4f62ada71fb99ddf5a4f1c2ad2c7325e9a6 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-10-credit-reinsurance"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/f2ila-an-035.md
---

A Canadian life insurer needs a LICAT Total Ratio of at least 125%. Its Available Capital and Surplus Allowance add to \$720 million, it has no Eligible Deposits, and its Base Solvency Buffer is \$600 million. A bank proposes three transactions. Each uses a special purpose vehicle that sells notes to investors and holds the money from them as security.

| | Transaction | Yearly cost |
| :--- | :--- | ---: |
| 1 | The vehicle lends the insurer \$60 million, repaid only from the future profits on a block of whole life policies | \$4.5 million |
| 2 | The vehicle pays the insurer if deaths in the national population rise more than a stated amount | \$1.6 million |
| 3 | The vehicle pays the insurer if the insurer's own death claims rise more than a stated amount | \$2.7 million |

OSFI treats a vehicle set up to securitize insurance risk as an unregistered reinsurer. The Base Solvency Buffer therefore stays at \$600 million, and an effective transfer of risk earns Eligible Deposits, up to the smaller of the security held and this limit:

$$\min\left(\frac{AC + SA}{SB_{\text{net}}},\ 1.5\right) \times \left(600 - SB_{\text{net}}\right)$$

$AC$ is Available Capital, $SA$ is the Surplus Allowance and $SB_{\text{net}}$ is what the buffer would be without the risks transferred. For transaction 3, the actuary estimates $SB_{\text{net}}$ at \$564 million. The vehicle holds \$50 million of security that qualifies, and OSFI's conditions for risk transfer are met. No deduction for retained losses applies.

## Part a (2 points)

Calculate the Total Ratio with transaction 3, as a percentage to one decimal place.

### Answer
127.7

### Explanation

The limit on Eligible Deposits, in \$ millions, is

$$\min\left(\frac{720}{564},\ 1.5\right) \times (600 - 564) = 1.2766 \times 36 = 45.96$$

The security of 50 is more than this, so 45.96 counts. It goes in the numerator:

$$\frac{720 + 45.96}{600} = 127.7\%$$

The ratio is 120.0% today, so transaction 3 takes it past the target of 125%.

## Part b (3 points)

Explain the effect of transactions 1 and 2 on the Total Ratio. The insurer reports the loan in transaction 1 as a liability, and the contractual service margin on the block is already in its accounts.

### Explanation

Points to make:

- Transaction 1 adds the same amount to assets and to liabilities, so it doesn't add to capital. The unearned profit in the contractual service margin is already in Tier 1 capital.
- It brings cash. Investors carry part of the risk that the profits don't emerge.
- Transaction 2 depends on an outside index. It has basis risk, because the insurer's deaths can differ from the population's.
- An arrangement with material basis risk earns no Eligible Deposits.

**Sample answer.** Neither one solves the problem. Transaction 1 is a loan. Assets rise by \$60 million and so do liabilities. LICAT already counts the contractual service margin in Tier 1 capital, so the future profits can't be counted again. The ratio stays at about 120%. If it does pass lapse or mortality risk to the investors, the insurer could ask whether that part qualifies for Eligible Deposits, but the proposal doesn't show it.

Transaction 2 transfers risk only roughly. It pays on deaths in the national population, and the insurer's policyholders may differ in age, income and health. OSFI treats a transfer of insurance risk through securitization as reinsurance, and gives no credit for an arrangement with material basis risk. The ratio stays at 120%.

## Part c (2 points)

Recommend a transaction, and compare its cost with an alternative the insurer should consider.

### Explanation

**Sample answer.** I recommend transaction 3, if it is needed only for capital. It is the only one that reaches the target. It costs \$2.7 million a year, or ${}2.7/46 = 5.9\%$ of the \$46 million of Eligible Deposits that it earns.

The insurer could also raise capital. To reach 125% it needs ${}1.25 \times 600 = \$750$ million, or \$30 million more. If capital costs 9% a year, that is ${}0.09 \times 30 = \$2.7$ million, the same yearly cost for a smaller rise in the ratio. The insurer should also ask a registered reinsurer for a price on the same cover. That would lower the Base Solvency Buffer itself, needs no security, and avoids the cost of setting up a vehicle. The answer then depends on the price, on how long the cover is needed, and on whether OSFI's conditions are met before the insurer relies on the credit.

Source: OSFI, *Life Insurance Capital Adequacy Test (2025)*, [chapter 2](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-2-available-capital) for the contractual service margin, [chapter 6](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk) for securitization as reinsurance and, in section 6.8.1, the limit on Eligible Deposits, and [chapter 10](https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-10-credit-reinsurance), section 10.1.2, for special purpose vehicles, and section 10.4.1, for basis risk; International Association of Insurance Supervisors, [*Life Insurance Securitisation*](https://www.iais.org/uploads/2022/01/Life_insurance_securitisation.pdf.pdf), for the forms. The figures are the question's own.
