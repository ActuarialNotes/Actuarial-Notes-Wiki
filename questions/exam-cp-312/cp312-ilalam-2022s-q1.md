---
id: "cp312-ilalam-2022s-q1"
exam: "Exam CP-312"
originally_exam: "Exam ILALAM"
topic: "Economic Scenario Generator"
learning_objective: "Cash Flow Models for Long-Term Insurance Business"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Economic+Scenario+Generator
  - Concepts/Risk-Neutral+Valuation
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:52ef5ddac7533e100859d3d9836aac3b8e8e5afea98d919b75898c1f4e87ac5b
  sources:
    - "SOA, CP 312 curated past exam questions, PDF pp. 23–24, sha256:5af15c0e1198fa330fe314bc5c669e54b30dce5aeed74e2e8e138beb7ff139dc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-312-questions.pdf"
    - "SOA, CP 312 curated past exam solutions, PDF pp. 32–36, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-ilalam-2022s-q1.md
---

*Parts (a) and (b)(ii) are no longer on this exam and left out.*

## Part b (1 point)

Due to the impact of the COVID-19 pandemic on insurance and economic experience, ABC Life has decided to develop stochastic mortality and interest rates models.

Explain how stochastic modeling could improve ABC's understanding of its COVID-19 driven mortality risk compared to deterministic modeling.

### Explanation

A stochastic model is able to simulate a distribution of possible outcomes that reflect the random variations in the inputs. In contrast, a deterministic method is a mathematical simplification involving a few scenario outcomes based on pre-determined input variables.

Stochastic methods are more adequate at dealing with complex risks such Covid-19 pandemic mortality, as its insufficient experience data, rapidly evolving health technology and increasing globalization could alter the outcome of the pandemic and call into question the credibility of using only a few select scenarios (deterministic) to understand its true risk exposure.

### Examiner Report

Candidates are expected to demonstrate solid understanding of various concepts related to stochastic modelling, including tail risk metrics, risk-neutral vs. real-world scenarios, and their applications in real life practice.

Many candidates were successful at reiterating theoretical concepts, but showed difficulty in integrating theories into real case applications.

Part (i), the candidates are expected to clearly explain the distinction between stochastic and deterministic methods, and explain why COVID-19 mortality risk requires the application of stochastic modelling. Most candidates were able to list out advantages of stochastic modelling in general, yet did not provide reasons for its application particularly on pandemic risk such as COVID-19.

## Part c (4 points)

ABC Life is developing assumptions for its stochastic interest rate model and is faced with the choice between using risk-neutral and real-world scenarios

(i) (2 points) Recommend the appropriate scenario choice for each of the following situations. Justify your answer.

A. Management wants to determine the market-consistent view of liabilities under a stressed interest rate environment due to the global pandemic.

B. Management wants to know how much capital is needed to absorb the potential earnings loss in the current low interest rate environment.

C. To calculate the hedging cost when pricing a new Universal Life product with a minimum crediting rate guarantee.

D. When monitoring residual market risk of a Universal Life product with a minimum crediting rate guarantee.

(ii) (2 points) Critique the following statement:

Short-term risk-free interest rates calculated using risk-neutral stochastic scenarios will be more conservative than those calculated using real-world scenarios.

### Explanation

(i) A. Risk-neutral scenarios. This question is asking what the loss in cash flows due to pandemic is worth, which involves discounting liability cash flows to obtain an expected present value, a typical use of risk-neutral valuation.

B. Real-world scenarios. This is a "what-if" type of question asking for the loss impact (capital required) under a stressed scenario, a common use of real-world scenarios.

C. Risk-neutral scenarios. Calculating expected hedge cost of an insurance guarantee with embedded derivative is another typical use of risk-neutral scenarios, as it involves calculating market-consistent present value of hedge cash flows.

D. Real-world scenarios. This looks for the outcome of post-hedging residual risk expected from realistic market outcomes.

(ii) This statement is false. In the context of interest rate scenario generations, being conservative means lower rates.

This is a common misunderstanding that real-world scenarios would produce higher short-term returns than risk-neutral scenarios. This misunderstanding may have arisen as real-world simulations for equity returns tend to be higher than risk-neutral simulations. However, fixed-income securities are treated differently than equities.

For the risk-free yield curve, only the short-term rates are risk-free, all longer-term rates involve a "term-premium", representing the price for the risk of locking-in an interest rate in an environment where interest rates can change. Under real-world scenarios, to get the market's expectation of the path of the short-term rates, the term premiums are removed. Due to the existence of term premiums, short-term interest rates are typically higher under risk-neutral environment compared to real-world.

### Examiner Report

Part (i) was done well. Most candidates were able to differentiate the different uses of risk-neutral and real-world scenarios and recommend appropriate methods. Some candidates had difficulty providing sufficient justifications to support their choice.

For Part (ii), most candidates were able to state the existence of "term premium", however one needs to explain the concept behind the term premium in order to earn full credit. Candidates are also expected to recognize the source of this misunderstanding arising from equity securities as covered in the reading "Common Misunderstanding of Risk-neutral Valuation".
