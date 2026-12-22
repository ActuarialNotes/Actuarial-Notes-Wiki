---
id: "cfe201-cfefd-2023f-q5"
exam: "Exam CFE-201"
originally_exam: "Exam CFEFD"
topic: "Decentralized Finance"
learning_objective: "Evolving Quantitative Methods and Technologies"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Decentralized+Finance
  - Concepts/Business+Risk
points: 7
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:52613ec638d0167981b483616bee27dfbd5be1aac451f1cbcb8711ee8fd0c3d4
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cfe-201/cfe201-cfefd-2023f-q5.md
---

Company XYZ Life has formed a task force to explore key success and risk factors for implementing blockchain technology in operational areas. A member of the task force proposes that XYZ purchase Dai stablecoins on a centralized exchange to gain a working knowledge of blockchain technology.

## Part a (2 points)

Critique the following statements that the member of the task force makes.

(i) A Dai stablecoin is a safe investment because it is "stable."

5. Fall 2023 Continued

(ii) A centralized exchange is more user-friendly than a decentralized exchange.

(iii) A centralized exchange does not use custodial trading, and, therefore, there is less trust required.

### Explanation

(i) False. A Dai stablecoin is not a safe investment, because it is not stable. The issuer of Dai tokens, MakerDAO, must lock Ether as an underlying collateral, and the USD/Ether exchange rate is not fixed. MakerDAO Dai maintains its pegs through a combination of over-collateralization and economic incentives. Liquidation could happen if the value of the collateral falls below a pre-set threshold. During liquidation, the collateral is sold at a discount and used to maintain the peg. This causes volatility and liquidity risks. 150% of Ether the underlying collateral to be collateralized in order to mitigate the risk of falling prices, but the stability fee or maximum interest rate has continued to fluctuate wildly over the past few years.

(ii) True. A centralized exchange is more user-friendly than a decentralized exchange. For investors, especially beginner investors that are familiar with banks but not crypto, they have a better user experience.

(iii) False. A centralized exchange does use custodial trading. Traders are required to deposit assets with the exchange. This trading occurs in the database of the exchange and is not recorded on chain. Therefore, more trust is required.

### Examiner Report

The goal of the question is to explore the benefits and risks of using blockchain in insurance, whether that's adding cryptocurrencies to an investment portfolio or utilizing the technology within insurance functions. To receive maximum points, answers must be clear and well-supported. In general, candidates did well identifying and explaining the benefits of blockchain technology. However, candidates were not as clear with outlining the risks.

Full credit was given to answers with clear language ("True" or "False") and supporting explanation. Partial credit was given in part for mentioning cryptocurrency risks or for showing an understanding of centralized and decentralized exchanges without a direct answer.

## Part b (2 points)

The task force is trying to more broadly understand decentralized insurance.

Describe two ways a smart contract supports the ideals of decentralized insurance.

### Explanation

1) One ideal of decentralized insurance is a lack of intermediary. Smart contracts support this by permitting trusted transactions to be carried out among anonymous participants without a central authority, unlike centralized systems.

2) Another ideal of decentralized insurance is transparency. Smart contracts support the ideals of decentralized insurance by enabling direct peer-to-peer contingent payments that are fully auditable and public, unlike an insurer's opaque underling risk sharing mechanism.

### Examiner Report

Full credit was given to answers that included mentions of cost & speed efficiency, transparency, security, lack of intermediary, automatic payments, and anonymous consensus mechanisms. Additionally, the answers must have supporting explanation.

## Part c (3 points)

The task force is considering implementing blockchain technology in two operational areas, underwriting and claims processing. It develops a proposal for doing so, as follows:

- Term insurance policies are written as smart contracts.
- The smart contract instruction set determines underwriting and pricing for a potential policyholder.
- Once approved, the smart contract creates an unchangeable policyholder record that can immediately pay out legitimate claims based on a death certificate verification.
- If a claim is deemed false, the smart contract dissolves.

Describe two benefits and two risks of the proposal.

### Explanation

Benefits:

1) A benefit of this proposal is lower expenses. Less involvement in the day-to-day underwriting & claims process tasks may lead to fewer employees needed and lower expenses.

2) A benefit of this proposal is efficiency. The underwriting & claims process will be faster and no counterparties need be involved to introduce counterparty risk.

Risks:

1) A risk of this proposal is coding errors. Coding errors may potentially create vulnerabilities that allow an attacker to drain the smart contract's funds, cause chaos, or render the protocol unusable.

2) A risk of this proposal is security. Holders of admin keys at the company may not store keys securely and be vulnerable to cyberattacks, or they may be corrupted by perverse incentives.

### Examiner Report

Acceptable benefits and risks included a wide variety of answers if related to blockchain technology and/or term insurance. Benefits include lower expenses, faster processes, less counterparty risk, security, transparency, and lower bias but not access to insurance or risk/claim assessors unless tied to aforementioned benefits. Risks include coding errors, cyber security, external data reliance, environmental cost, and confusing claims processes but not fraudulent claims unless tied to aforementioned risks. All answers must have supporting explanation for full credit.
