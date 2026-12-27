---
id: "cp312-ilalam-2022f-q4"
exam: "Exam CP-312"
originally_exam: "Exam ILALAM"
topic: "Economic Scenario Generator"
learning_objective: "Other types of Models for Financial Business"
difficulty: medium
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Economic+Scenario+Generator
  - Concepts/Market+Risk
  - Concepts/Equity-Linked+Insurance
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:6e4030a0577aa71ddc27727c1adbd2b210f445a982573cfcc52e45eb38eef7e6
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 33–34, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 52–55, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-ilalam-2022f-q4.md
---

The risk team at your company is looking to build an Economic Scenario Generator (ESG) to support the risk management of Variable Annuity (VA) products with minimum financial guarantees.

Instead of designing new software, your manager has proposed using the risk-neutral, market consistent ESG used by your pricing area. In your manager's report they provide the following rationale for their proposal.

*Parts (b), (c) are no longer on this exam and left out.*

## Part a (4 points)

Critique the following statements from their report:

A. The ESG produces thousands of scenarios covering a wide distribution of projected interest rate and equity growth paths so it is ideal for risk management applications.

B. The pricing department follows industry-leading practices to calibrate their ESG to current market conditions, producing near-perfect replication of option prices.

C. The ESG output is regularly tested to verify the absence of arbitrage opportunities.

D. If a new ESG is built for risk management, then for the sake of consistency between the inner loops and outer loops of nested scenarios the company should also use the new ESG for pricing.

### Explanation

A) Risk neutral ESGs are a math trick to solve partial differential equations to calculate the value of an option. RN ESGs generate scenarios that seem unreal.

In risk management we care about what really happen in different scenarios. The ESG should generate the types of events that result in the outcomes that we care about.

The purpose of a real-world simulation is to capture market dynamics, risks and returns in a way that an insurance company or other financial institution might experience them. Real-world simulations enable the exploration of the what-if questions asked by management as it tries to gauge the likelihood of future events and their business impact.

B) This is appropriate for pricing purposes. Because the market-consistent model calibration process is designed to reproduce the prices of traded derivatives, the ultimate calibration is dependent on both the pricing date and the set of traded derivatives used to calibrate the model. The validation associated with the model calibration is based on how well the model reproduces the market values of the universe of traded derivatives used to calibrate the model.

But the context here is risk management and risk management applications, in contrast, require that ESGs be capable of producing dynamics that are representative of the possible future paths of economic variables. Commonly referred to as "real-world" calibrations, they enable managers to ask what-if questions as they try to gauge the likelihood of future events and their impact on its business.

C) No-arbitrage is absolutely essential to have in a neutral ESG because that was a fundamental assumption in its development.

But for risk management purposes often the no-arbitrage condition severely restricts your ability to generate appropriate real-world behaviors. For a real world ESG, if the model is complex enough that you can't reliably determine with the nature of the model while living within a single scenario, then formal no-arbitrage may not be necessary. And by dropping this requirement you may facilitate a much richer menu of behaviors in your model.

D) Keep using risk-neutral scenarios to price the assets at each node, since the assets do not have closed form formula.

The risk management and hedging of variable annuities is a standard example in which real-world and risk-neutral scenarios are applied together. For such an application that involves nested stochastic (i.e., inner loops) the state of the world or node is simulated under the real-world measure, and cash flows are priced in that state of the world using risk-neutral scenarios projected forward from the current node of the simulation.

### Examiner Report

Commentary listed underneath question component.

The question requests analysis of ESG characteristics in a risk management context, which demands a real-world (RW) ESG instead of a risk-neutral (RN) ESG. Some credits would be given if acknowledging the appropriateness of these ESG characteristics in a pricing context, but the candidates need to address the risk management context in order to earn full credit.
