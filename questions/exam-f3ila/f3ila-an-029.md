---
id: "f3ila-an-029"
exam: "Exam F3ILA"
topic: "Appointed Actuary"
learning_objective: "Stress and scenario testing"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Appointed+Actuary
  - Concepts/FCT
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:efbf542c98381092273dcbd63a186978e713e5142926e5b2dc240c181ab9f05b
  sources:
    - "CIA, Financial Condition Testing (August 27, 2025), sections 2, 4, sha256:a7000684b226d0bc23a50fb6fa1e4193da8ebfa05ea0aea619df186acb3aa3f8 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623006&fid=623007"
    - "OSFI, Guideline E-15, Appointed Actuary (2023), section 2.2, sha256:3d0920008efa5657495f4d30ebce9bf4b42dd07d7de8bf787e22030dd8a61802 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/appointed-actuary-legal-requirements-qualifications-peer-review-guideline-2023"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/f3ila-an-029.md
---

The appointed actuary of a Canadian life insurer has finished financial condition testing. The insurer's internal target for the Total Ratio is 120%, and the regulatory minimum is 90%.

| Scenario | Type | Lowest result in the forecast |
| :--- | :--- | :--- |
| Business plan | Base | Total Ratio 128% |
| Recession with low interest rates | Going concern | Total Ratio 84% before action. 96% after reinsuring half of the term block, under a treaty already agreed in principle |
| Pandemic with a market crash | Solvency | Total Ratio 61%. Assets exceed liabilities by \$140 million |

Consider only the Total Ratio, and assume that the Core Ratio meets its thresholds.

## Part a (4 points)

Test each scenario against its threshold.

### Explanation

- **Business plan:** 128% meets the threshold for the base scenario, which is the internal target of 120%.
- **Recession:** 84% fails the regulatory minimum of 90%. After the reinsurance, 96% meets it.
- **Pandemic:** the threshold for a solvency scenario is that assets exceed liabilities. They do, by \$140 million, so it is met. A ratio of 61% isn't a failure under this test.

## Part b (3 points)

State the opinion that the actuary can give, and what has to be disclosed.

### Explanation

The opinion can be **satisfactory**. The recession scenario meets its threshold with a corrective management action that is within the insurer's control, and the note allows that.

The report must disclose the **reinsurance**, because the insurer needs it to stay in a satisfactory condition. The actuary also has to be comfortable that the action is realistic. "Agreed in principle" raises the question of whether the reinsurer would still sign in a recession, and at what price. If the actuary isn't satisfied on that point, the opinion is "not satisfactory".

## Part c (3 points)

The chief executive asks the actuary to leave out the 84% figure. Explain what the actuary should do, and what the law provides if a serious problem is found and management takes no action.

### Explanation

- The actuary should **refuse**. The board needs the figure to see that the insurer depends on one action, and accepted actuarial practice requires the disclosure.
- The actuary must report in writing, to the chief executive officer and the chief financial officer, any matter with a **material adverse effect** that needs to be put right, with a copy to the board.
- If suitable action isn't taken, the actuary sends a **copy to the Superintendent** and tells the directors that this has been done.

Source: CIA, *Financial Condition Testing* educational note (August 2025), sections 2 and 4; OSFI Guideline E-15, *Appointed Actuary: Legal Requirements, Qualifications and Peer Review* (2023), section 2.2.
