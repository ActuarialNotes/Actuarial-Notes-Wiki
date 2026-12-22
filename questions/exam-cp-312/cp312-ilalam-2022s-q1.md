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
points: 7
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:ab76882055aa6c512a0f5e7e3804beb6042e83d3e52f7cc6dd181587003e3a32
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-312/cp312-ilalam-2022s-q1.md
---

*Part (a) is no longer on this exam and left out.*

## Part b (3 points)

Due to the impact of the COVID-19 pandemic on insurance and economic experience, ABC Life has decided to develop stochastic mortality and interest rates models.

(i) (1 point) Explain how stochastic modeling could improve ABC's understanding of its COVID-19 driven mortality risk compared to deterministic modeling.

### Explanation

You use the newly developed stochastic mortality model to generate loss results from 10,000 simulated scenarios (provided in the Excel workbook).

Prepare a report for senior management which summarizes the conclusions which can be drawn from the model with respect to ABC's risk and capital profile.

No calculations are required for this part.

(i) A stochastic model is able to simulate a distribution of possible outcomes that reflect the random variations in the inputs. In contrast, a deterministic method is a mathematical simplification involving a few scenario outcomes based on pre-determined input variables.

Stochastic methods are more adequate at dealing with complex risks such Covid-19 pandemic mortality, as its insufficient experience data, rapidly evolving health technology and increasing globalization could alter the outcome of the pandemic and call into question the credibility of using only a few select scenarios (deterministic) to understand its true risk exposure.

(ii) Response to part (ii) can be found in the attached Excel spreadsheet.

### Examiner Report

Candidates are expected to demonstrate solid understanding of various concepts related to stochastic modelling, including tail risk metrics, risk-neutral vs. real-world scenarios, and their applications in real life practice.

Many candidates were successful at reiterating theoretical concepts, but showed difficulty in integrating theories into real case applications.

Part (i), the candidates are expected to clearly explain the distinction between stochastic and deterministic methods, and explain why COVID-19 mortality risk requires the application of stochastic modelling. Most candidates were able to list out advantages of stochastic modelling in general, yet did not provide reasons for its application particularly on pandemic risk such as COVID-19.

Part (ii) tests the candidates on the application of stochastic modelling in real practice. Many candidates were able to calculate VaR and CTE measures given the data, yet were unable to discuss the meaning of these metrics in the context of management's understanding of tail risk. Only few candidates made recommendations on setting capital levels based on calculated VaR measure.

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
