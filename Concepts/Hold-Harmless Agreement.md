---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:f3e8c97609f5196a904c7ef04318ebe4ad06e91d73373479b38fa4ae015aa82a
  sources:
    - "CIA, educational note 226088, Valuation of Group Life and Health Policy Liabilities, sections 4, 7.5.2.7, 8.5 to 8.7 and glossary, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
    - "OSFI, LICAT 2025, chapter 6, sections 6.8.2 to 6.8.5, sha256:d12215b76b1ee74c4a891d3dece306e02555b81686509020e787c523c88c6680 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Hold-Harmless Agreement.md
---

A **Hold-Harmless Agreement** is a promise by a group policyholder to pay its insurer any deficit, and any claims still outstanding, when the contract ends. It is added to a contract on [[Refund Accounting|refund accounting]], where the insurer would otherwise lose a deficit left by a departing policyholder.

The insurer still pays the claims and still holds the liability for them. The promise gives it an asset to set against that liability, and the asset is only as good as the policyholder's credit. It suits benefits whose claims are settled quickly, such as health and dental.

> [!example]- What does this policyholder owe when the contract ends? {Example}
> A contract on refund accounting ends with a deficit of $\$310{,}000$ carried forward, claims incurred but not reported of $\$140{,}000$, and a [[Claims Fluctuation Reserve|claims fluctuation reserve]] of $\$200{,}000$. No reserve for unreported claims is held in the account.
>
> > [!answer]-
> > - The insurer is owed $310{,}000 + 140{,}000 = \$450{,}000$.
> > - The claims fluctuation reserve pays $\$200{,}000$ of it.
> > - With a hold-harmless agreement, the policyholder pays the other $\$250{,}000$.
> > - Without one, the insurer bears it.

## Effect on required capital

Section 6.8.3 of OSFI's [[LICAT]] guideline gives credit for three features that transfer the full risk to the policyholder: "guaranteed no risk", deficit repayment by policyholders, and a hold-harmless agreement under which the policyholder has a legally enforceable debt to the insurer. Required capital falls by

> $$\text{Credit} = k \sum_j M_j$$

- $k$ is 95% if the policyholder is the Canadian government or a provincial or territorial government, and 85% for any other.
- $M_j$ is the policy's marginal requirement for insurance risk $j$, net of reinsurance.

If the contract caps the amount the insurer can recover at $D$, the credit is

> $$\text{Credit} = k \min\Big(D,\ \sum_j M_j\Big)$$

> [!example]- What credit does each of these agreements give? {Example}
> Two policies each have marginal requirements of $\$1{,}600{,}000$. The first covers a provincial government, with no cap on what the insurer can recover. The second covers a manufacturer and caps recovery at $\$900{,}000$.
>
> > [!answer]-
> > - The government's credit is $0.95 \times 1{,}600{,}000 = \$1{,}520{,}000$.
> > - The manufacturer's is $0.85 \times \min(900{,}000,\ 1{,}600{,}000) = \$765{,}000$.

## Compared with a claims fluctuation reserve

| | Hold-harmless agreement | Claims fluctuation reserve |
| :--- | :--- | :--- |
| What the insurer has | A promise to pay | Money already held |
| Main risk to the insurer | The policyholder can't or won't pay | The reserve is smaller than the deficit |
| Cost to the policyholder | None until the contract ends in deficit | Its money is tied up |
| Capital credit | 85% or 95% of the marginal requirements | Up to 100%, limited to the deposit |

> [!trap] Pricing the deficit risk at zero
> The agreement replaces claims risk with credit risk. An employer is most likely to end its plan when its business fails, and that is when it is least able to pay.
