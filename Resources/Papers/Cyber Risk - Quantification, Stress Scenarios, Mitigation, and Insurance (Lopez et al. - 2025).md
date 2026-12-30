---
Title: "Cyber Risk: Quantification, Stress Scenarios, Mitigation, and Insurance"
Authors: "Olivier Lopez, Michel Denuit, Mario Ghossoub, Julien Trufin, Justin Kher, Arthur Maillart, Elisabeth Raes, Hugo Rapior, Mohammed-Amine Skoubani and Brieuc Spoorenberg"
Publisher: "Casualty Actuarial Society"
Year: "2025"
date: "2025"
Type: "Paper"
Topics: "Cyber risk"
Available from: "[casact.org](https://www.casact.org/sites/default/files/2025-06/CAS_Research_Paper-on_Cyber-Risk-Final.pdf)"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:45a1a69856886e2742b1c21c991abeb2a45dcaaa4e10bff306c1731763f623e3
  sources: []
  open_findings: 0
  open_critical: 0
  log: ".verify/Resources/Papers/Cyber Risk - Quantification, Stress Scenarios, Mitigation, and Insurance (Lopez et al. - 2025).md"
---
![[Cyber Risk - Quantification, Stress Scenarios, Mitigation, and Insurance (Lopez et al. - 2025) - Cover.svg]]

A CAS research paper on quantifying cyber risk for cyber insurance when there is little public data to work from. The authors propose a method for building a synthetic database of cyber events, which may serve as a benchmark for risk analysis and can be combined with an insurer's own data as an expert judgment. They use it to price an example contract and to estimate the effect of prevention, and discuss how to calibrate stress scenarios in which many policyholders are hit at once. The paper supplements an earlier CAS research paper on cyber risk insurance (Bean 2020).

## 1 Introduction
- The paper explores five directions: combining Bayesian analysis with expert judgment, accounting for heterogeneity in claims, risk transfer solutions, stress-testing scenarios, and prevention.
- The authors call the dataset of simulated claims a key contribution. Its parameters can be modified by the user, because the cyber risk environment changes quickly.

## 2 Difficulties in Quantifying Cyber Risk
- 2.1 The Perimeter of Cyber Risk
    - In full generality, cyber risk is the risk of a failure in information systems that leads to damages. [[Cyber Insurance|Cyber insurance]] products are mostly focused on "malicious cyber", triggered by attacks from criminal groups.
- 2.2 Some Typical Cyberattacks
    - Describes distributed denial of service (DDoS), credential theft, phishing, insider, ransomware, data breach, CEO fraud, SQL injection attack and cryptojacking.
- 2.3 Lack of Data
    - Most databases of cyber incidents were designed to improve the safety of information systems, not for insurance pricing or reserving.
    - The authors focus on two studies: LUCY, on the French cyber insurance brokers' market, and the Hiscox Cyber Readiness Report, on companies in eight countries. They describe the biases of both.
- 2.4 Heavy-Tailed Losses
    - LUCY evaluates the loss ratio in the French market (contracts sold by brokers) at 167%. Without 4 of the 182 claims considered, it falls to 85%.
    - Several studies found that the volume of data leaked in breaches follows a heavy-tailed distribution. In terms of [[Extreme Value Theory|extreme value theory]], if the tail index $\gamma$ is above 1 the expected loss is infinite and no [[Pure Premium|pure premium]] can be defined; if it is above 0.5 the variance is infinite.
- 2.5 Accumulation Risk
    - An accumulation event strikes a large number of policyholders in a short time, which breaks the assumption that policyholders are more or less independent.
    - The paper cites an estimated loss of US$2 billion from the WannaCry attack of May 2017, which struck around 300,000 computers in 150 countries.

## 3 A Generalized Linear Mixed Model Framework
- 3.1 Mixed Models
    - A generalized linear mixed model adds [[Random Effects|random effects]] to the score of a [[Generalized Linear Model|generalized linear model]]. They account for heterogeneity that the available features do not capture.
- 3.2 A Mixed Poisson Model for Claim Frequency
    - Given the random effects, claim counts are independent and follow a [[Poisson Distribution|Poisson distribution]]. The random effects are multivariate normal, such as a shared country effect plus a shared sector effect.
    - The authors consider this dependence appropriate for cyber: attacks tend to raise the claim frequencies of policyholders who share the same random effects, without systematically resulting in additional claims.
    - The approach is linked to [[Credibility Theory|credibility]] models for experience rating.
- 3.3 Bayesian Framework and Expert Judgment
    - The expert's value enters as a prior distribution, and the estimate is a penalized maximum likelihood estimator. As the data grow, the expert judgment receives less and less weight.

## 4 A Synthetic Database
- 4.1 Exposure
    - Policyholders are described by size and cyber maturity (fixed effects), and by country and sector of activity (random effects). There are 8 countries and 14 sectors.
- 4.2 Frequency
    - The number of claims is Poisson with mean $\lambda_i = -\log(1 - p_i)$, where $p_i$ is the probability of being a victim of at least one event.
- 4.3 Types of Events
    - Each event has a type of attack (DDoS, ransomware, loss of data other than ransomware, business email compromise, other) and one or more entry points. DDoS attacks have none.
- 4.4 Severity
    - Severity is split into the victim's ability to defend itself, the volume of exposed data, and the time of business interruption.
    - 4.4.1 Size of the Data Breach
        - Following a model of Farkas et al. (2021), a standard breach (probability 0.84) has a [[Lognormal Distribution|lognormal]] number of records and a large one (probability 0.16) follows a shifted [[Generalized Pareto Distribution|generalized Pareto distribution]].
    - 4.4.2 Cost of a Cyber Event
        - Quotes two published formulas that turn the number of records $R$ into a financial loss $L$: Jacobs (2014), $\log L = 7.68 + 0.76 \log R$, and the update by Farkas et al. (2021), $\log L = 9.59 + 0.57 \log R$.
    - 4.4.3 Duration of a Business Interruption
    - 4.4.4 Non-DDoS Attacks
        - Four stages: first interruption, start of a backup plan, restoration of the information system, and return to normal.
    - 4.4.5 Duration of DDoS Attacks
- 4.5 Pricing: A Detailed Example
    - The example is a US energy company with 250+ employees, intermediate cyber maturity and US$200 million turnover. The contract covers business interruption only, excludes DDoS attacks and has a US$100,000 [[Deductible|deductible]].
    - The [[Frequency-Severity Models|frequency-severity approach]] gives an intensity of 0.89, an average severity of US$32.36K and a pure premium of US$28.80K. The authors note that the value is highly dependent on how downtime is converted into a financial loss.

## 5 Applications
- 5.1 Risk Transfer Solutions
    - Discusses retention, pooling and captive insurance structures. The pooling example is MIRIS, a cyber mutual insurer licensed by the Belgian regulator at the end of 2022.
- 5.2 Parametric Insurance
    - The payment depends on a parameter that is correlated with the loss and quickly measured, typically the duration of the business interruption. The authors see parametric products as tools that need to be complemented by other types of products.
- 5.3 Prevention
    - Three examples use the database: DDoS protection, prevention of phishing attacks, and efforts in data security and crisis management.
    - For a business interruption in which the technical fix takes 1 day, a backup plan reduces the loss by 29% for companies with turnover of at least $1 billion and by 24% for smaller ones (Table 9).
- 5.4 Accumulation Stress Scenarios
    - 5.4.1 Contagious Cyberattacks
        - Models the spread of an attack through a portfolio with compartmental models from epidemiology, following Hillairet et al. (2022).
    - 5.4.2 Cloud-Type Attack
        - Sets out five steps, from the proportion of the portfolio affected to the cost of a day of business interruption. The first step is to find out which cloud solutions policyholders use.
    - 5.4.3 Blind Spots
        - An unidentified vulnerability shared by many policyholders is harder to design a scenario for than a cloud breakdown, because the insurer does not know its exposure.

## 6 Conclusion
- The simulated events do not capture cyber catastrophes, especially accumulation scenarios. The authors discuss [[Stress Testing|stress scenarios]] for that reason, and say that the lack of experience and historical data on such catastrophes remains a challenge.
- They do not expect the database's parameters to be accurate in a few years, and say that periodic updating will be needed.

## References

## Appendix
- A.1 Summary of the Epidemiological Model Used for Stress-Testing
    - Uses the SIR model, whose states are susceptible, infected and recovered, with policyholders gathered into categories that can infect one another.
- A.2 Values of the Calibrated Parameters Used in the Simulations
    - A.2.1 Random and Fixed Effects
    - A.2.2 Parameters Related to the Type of Attack
        - Table 18: business email compromise 30.8%, DDoS 29.6%, ransomware 17.6%, other 12.2%, loss of data (other than ransomware) 9.8%.
    - A.2.3 Parameters Related to the Severity of the Attack
        - Table 20, the probability of defending against the attack by cyber maturity: novice 7.5%, intermediate 9.5%, expert 11.0%.

## Sources
- [Cyber Risk: Quantification, Stress Scenarios, Mitigation, and Insurance (CAS Research Paper, 2025)](https://www.casact.org/sites/default/files/2025-06/CAS_Research_Paper-on_Cyber-Risk-Final.pdf) — the document: title, authors, copyright year, section headings and the points under them, read in full (44 pages). The period after section numbers is dropped. The parameters printed as charts in Figures 1 and 2 are not given. In section 4.5 the text cites Table 19 for the share of attacks covered; the percentages it adds are in Table 18.
