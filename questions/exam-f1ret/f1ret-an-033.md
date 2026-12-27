---
id: "f1ret-an-033"
exam: "Exam F1RET"
topic: "Stabilization Provision"
learning_objective: "Pension legislation"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Stabilization+Provision
  - Concepts/Funding+Relief
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:4c899c67ae750e84109a989c26eac2feb2c410b6be93af43255ff7c22825ea1e
  sources:
    - "Québec, Supplemental Pension Plans Act (chapter R-15.1), ss. 119, 130 to 138 and 142 to 146 — https://www.legisquebec.gouv.qc.ca/en/document/cs/R-15.1"
    - "Québec, Regulation respecting supplemental pension plans (chapter R-15.1, r. 6), s. 60.6 — https://www.legisquebec.gouv.qc.ca/en/document/cr/R-15.1,%20r.%206"
    - "Ontario Regulation 909 under the Pension Benefits Act, ss. 1.3.2 and 5, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/regulation/900909"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-033.md
---

Two employers sponsor identical defined benefit plans, one registered in Québec and one in Ontario. Each has these figures, in millions of dollars.

| | |
|:--|--:|
| Assets, on every basis | 156 |
| Going-concern (funding) liabilities | 150 |
| Solvency liabilities | 200 |
| Québec target level of the stabilization provision | 12% |
| Ontario provision for adverse deviations | 10% |

Neither plan has past unfunded liabilities or a prior year credit balance.

## Part a (4 points)

Calculate the amount that must be funded by special or amortization payments in each province, and give the period. Ignore interest.

### Explanation

**Sample answer**

**Québec**

- There is no technical deficiency, since ${}156 > 150$.
- The stabilization test amount is ${}150 \times 1.07 = 160.5$, so the deficiency is ${}160.5 - 156 = 4.5$, paid over at most 10 years.
- Nothing is funded for solvency.

**Ontario**

- The going-concern unfunded liability includes the provision: ${}150 \times 1.10 - 156 = 9$, paid over 10 years.
- The solvency test is at 85%: ${}0.85 \times 200 - 156 = 14$. This reduced solvency deficiency is paid over 5 years, less an allowance for the going-concern payments already due in that time.

## Part b (2 points)

Both plans are 78% funded on the solvency basis. Explain how a Québec member who leaves is affected, although the province doesn't require solvency funding.

### Explanation

**Sample answer**

- The plan must still measure and report its degree of solvency.
- When it is below 100%, a member who leaves can be paid only part of the commuted value at first. The degree of solvency sets that part.

## Part c (2 points)

A colleague calls the Québec rules "permanent funding relief". Assess the phrase.

### Explanation

**Sample answer**

- It is right that both ended up lowering solvency contributions after interest rates fell.
- Funding relief is temporary, and the original solvency rule comes back when it ends. Québec replaced the rule itself, and asks for a provision that depends on investment risk in exchange. For a plan with a risky mix, that provision can cost more than expected.

Source: [Supplemental Pension Plans Act](https://www.legisquebec.gouv.qc.ca/en/document/cs/R-15.1) (Québec), sections 119, 130 to 138 and 142 to 146; [Regulation respecting supplemental pension plans](https://www.legisquebec.gouv.qc.ca/en/document/cr/R-15.1,%20r.%206) (Québec), section 60.6; [Regulation 909](https://www.ontario.ca/laws/regulation/900909) (Ontario), sections 1.3.2 and 5.
