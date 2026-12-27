---
id: "f3pc-an-035"
exam: "Exam F3PC"
topic: "Stochastic Model"
learning_objective: "Economic capital modelling and aggregation of risks"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Stochastic+Model
  - Concepts/Scenario+Analysis
  - Concepts/Reputational+Risk
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:1af6af33bed40c7d65315e46074729d4de10403b502b5e43a4701ac03b97f504
  sources:
    - "CAS, Overview of Enterprise Risk Management (2003), p. 22, sha256:f433c8300785640b2f4fd168d3b38878d1bfbc9b9f8f74c08e43de8e98982efd — https://www.casact.org/pubs/forum/03sforum/03sf099.pdf"
    - "CIA, Financial Condition Testing educational note (Aug 2025), Appendix B, p. 56, sha256:a7000684b226d0bc23a50fb6fa1e4193da8ebfa05ea0aea619df186acb3aa3f8 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623006&fid=623007"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-035.md
---

A P&C insurer must decide how to quantify four risks in its economic capital work:

1. automobile claim severity
2. a 1-in-200-year earthquake in British Columbia
3. damage to its reputation from a data breach
4. a provincial takeover of automobile insurance.

## Part a (4 points)

For each risk, state how far it can be measured with a stochastic model, and name the main source of information.

### Explanation

- **1: fully.** The insurer has thousands of claims, so a severity distribution can be fitted and tested.
- **2: largely, through an outside model.** The insurer's own data has no such event. A catastrophe model based on geology and engineering supplies the distribution, with wide uncertainty.
- **3: in part.** The cost of past breaches at other companies gives some data on response costs. The loss of customers has little data and needs judgment.
- **4: hardly at all.** The event is rare and depends on politics. Its size can be worked out, but its probability cannot be estimated from data.

## Part b (3 points)

Recommend a method for risks 3 and 4, and explain how the results can still inform capital.

### Explanation

Use **scenarios**. Experts describe a severe but plausible event, and the insurer calculates the effect on premium, expenses and capital. For each one they record a rough likelihood, marked as a judgment.

The results can inform capital in three ways:

- compare the scenario loss with the modelled capital to see whether it would be covered
- add a margin above the modelled capital if it would not be
- describe the risk in the ORSA with its owner and planned actions.

Putting an invented probability into the stochastic model would give a figure that looks exact and hides the judgment.
