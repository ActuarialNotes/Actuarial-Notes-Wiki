---
Title: "OSFI-FCAC Risk Report - AI Uses and Risks at Federally Regulated Financial Institutions"
Authors: "Office of the Superintendent of Financial Institutions and Financial Consumer Agency of Canada"
Publisher: "Office of the Superintendent of Financial Institutions"
Year: "2024"
date: "2024"
Type: "Report"
Topics: "Artificial intelligence"
Available from: "[osfi-bsif.gc.ca](https://www.osfi-bsif.gc.ca/en/about-osfi/reports-publications/osfi-fcac-risk-report-ai-uses-risks-federally-regulated-financial-institutions)"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:649c8640780b2f53bbac1381967ad73fdcebc019924b2bfea040e60bdd62158b
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Reports/AI Uses and Risks at Federally Regulated Financial Institutions (OSFI and FCAC - 2024).md
---
![[AI Uses and Risks at Federally Regulated Financial Institutions (OSFI and FCAC - 2024) - Cover.svg]]

A report dated September 24, 2024 from OSFI and FCAC on the risks artificial intelligence (AI) creates for federally regulated financial institutions. It outlines risks from an institution's own AI adoption and from the use of AI by external actors, supported by findings from a voluntary questionnaire on AI and quantum computing preparedness that the two agencies shared with federally regulated financial institutions in December 2023, and by external publications. It also presents practices that can help mitigate some of the risks, which it says are not meant to serve as guidance. The report uses "AI" for a broad range of machine learning algorithms, model methodologies and systems.

## 1 Introduction
- 1.1 Background and purpose of report
    - In 2022, OSFI co-hosted the Financial Industry Forum on Artificial Intelligence (FIFAI) with the Global Risk Institute (GRI). The public report "A Canadian perspective on responsible AI" outlines the EDGE principles (Explainability, Data, Governance, Ethics).
    - In December 2023, OSFI and FCAC shared a voluntary questionnaire to federally regulated financial institutions requesting feedback on AI and quantum computing preparedness. The report does not state how many institutions answered.
    - In April 2024, OSFI issued a Technology Risk Bulletin on Quantum Readiness. This report follows from that bulletin.
- 1.2 Use of AI at financial institutions
    - The infographic's data are from the AI/Quantum questionnaire. Its text version reads: in 2019, approximately 30% of financial institutions; in 2023, approximately 50% of financial institutions; by 2026, 70% of financial institutions expected to be using AI.
    - Top AI use cases: operational efficiency, customer engagement, document creation, fraud detection.
    - Top risk of AI use: data privacy and security, model risk, legal risk, business risk.
- 1.3 Executive summary
    - Internal risks from AI: the questionnaire shows a significant increase in investments in AI and in the use of AI models since the industry was last surveyed in 2019. Financial institutions are now using AI for more critical use cases, such as pricing, underwriting, claims management, trading, investment decisions and credit adjudication. The use of AI may amplify risks around data governance, modeling, operations and cybersecurity, and third-party risks increase as external vendors are relied upon to provide AI solutions.
    - External risks from AI: malicious actors are leveraging generative AI (gen AI) to execute new attack strategies against financial institutions, and the lower cost of attack execution may make smaller institutions more attractive targets. Fraud instances are increasing and becoming harder to identify. Widespread reliance on AI could accelerate market and liquidity risks, and the medium-term macroeconomic implications of AI adoption could increase credit risk.
    - OSFI's and FCAC's views on the risks: their regulatory frameworks already include guidance covering many prudential areas of concern affected by AI applications, including consumer protection laws and regulations and guidance on model risk management, third-party risk management, cybersecurity and operational resilience, all of which are technology-neutral. The footnotes name OSFI guidelines E-23, B-10 and B-13 and draft guideline E-21.

## 2 Internal AI activity
- Many questionnaire respondents indicated that AI is becoming essential to their efforts to drive competitive advantage and enhance value creation.
- 2.1 Increase of AI adoption and investment
    - Seventy-five percent of the financial institutions that responded to the questionnaire plan to invest in AI over the next three years. Many of them rely on third-party providers.
    - 70% plan to use AI models within this timeframe. Among those not planning to use AI models, some plan to assess AI-related enterprise risks in anticipation of potential future use cases.
    - Globally, according to Fortune Business Insights, the total AI market is projected to grow from 621 billion USD in 2024 to 2.7 trillion USD by 2032.
- 2.2 Activities affected by AI models
    - AI is increasingly being used for core functions such as underwriting and claims management. Approximately a quarter of insurers identify underwriting or claims management as top AI use cases.
    - Deposit-taking institutions (DTIs) are expanding their use of AI for core functions, including algorithmic trading, liquidity management, credit risk activities and compliance monitoring.
    - Many financial institutions use AI to identify fraud. This is particularly true for DTIs, many of which cite fraud detection as one of their top AI applications. Insurers are also using AI for this purpose.
    - Cybersecurity is another common use case, often involving third-party providers: detecting network anomalies, classifying emails for suspected phishing attempts or malware, and detecting potential instances of fraud.
    - Operational efficiency and customer engagement are two areas where AI use cases are having a significant impact, with more activities planned over the next three years. Customer engagement use cases include customer support chatbots, customer verification, marketing applications and personalized financial advice.
    - Gen AI enables use cases such as coding assistance, text generation, document summarization, knowledge retrieval and meeting transcriptions. Questionnaire responses identified several third-party gen AI solutions used, including ChatGPT, Microsoft Copilot, Azure OpenAI, GitHub Copilot, Amazon Web Services and Llama models.
    - Most financial institutions, particularly smaller ones, are at the prototype stage of gen AI adoption. A few are still assessing the risks and benefits of gen AI.

## 3 Internal risks from AI
- Because AI adoption affects various types of risk, it can be considered a transverse risk. It may amplify existing risks and introduce new ones.
- 3.1 Data governance risks
    - Respondents view data-related risks as a top concern about AI usage. These risks are present throughout the data lifecycle (collection, storage, use, disclosure and destruction) and encompass data privacy, data governance and data quality.
    - Some financial institutions currently use synthetic data for modeling and others are considering it. Financial institutions need to develop standards to evaluate and ensure the fidelity of synthetic data used in AI systems.
- 3.2 Model risk and explainability
    - The risks associated with AI models are elevated due to their complexity and opacity ([[Model Risk|model risk]]). AI models typically have a much higher number of parameters, learned autonomously from data, and causal relationships between inputs and outputs are often indeterminable.
    - AI models must be explainable, to provide stakeholders with meaningful information about how these models make decisions ([[Explainability|explainability]]). Explainability is even more challenging for gen AI than for traditional AI and machine-learning models.
- 3.3 Legal, ethical, and reputational risks
    - Narrow adherence to jurisdictional legal requirements could expose financial institutions to reputational risks ([[Reputational Risk|reputational risk]]).
    - Financial institutions must educate customers and clearly disclose when AI impacts them, and they must obtain proper consent to use customers' data.
    - Bias can persist even when personally identifiable information (PII) is removed. Discriminatory bias typically emerges when seemingly innocuous proxy variables (for example, name or postal code) are used to inadvertently infer protected attributes (for example, race or religion), or when models are trained on biased human decisions ([[Proxy Discrimination|proxy discrimination]]).
    - Financial institutions need to proactively assess bias by, for example, continuously monitoring AI models that impact customers, especially regarding pricing or credit decisions.
    - Testing for bias accurately would require collecting sensitive data on protected customer attributes, which would increase data privacy risks.
    - Failing to assume responsibility for bias and fairness with third-party models can increase legal and reputational risks.
- 3.4 Third-party risks
    - Most financial institutions rely on third-party providers for AI models and systems. The dependency on large tech firms could present a [[Concentration Risk|concentration risk]], as was illustrated during the July 2024 global IT outage with an estimated financial loss of $5.4 Billion.
    - Financial institutions are responsible for the results of third-party AI systems used to sell or promote their products and services.
    - Open-source software and libraries should be subjected to the same governance standards as in-house or vendor models.
    - AI models increase the dependency on cloud computing, as most AI models are hosted in the cloud or in a hybrid environment.
- 3.5 Operational and cybersecurity risks
    - As financial institutions integrate AI into their processes, procedures and controls, operational risk also increases. Without proper security measures in place, the use of AI could increase the risk of cyber attacks.
    - Financial institutions utilizing large language models (LLMs) customized using internal data have heightened risks for unintentional release of consumer data or trade secrets.
    - AI models can be subject to attack vectors such as data poisoning, data leakage, evasion attacks and model extraction.

## 4 External risks from AI
- The proliferation of AI in the broader economy and in the hands of threat actors can introduce new risks to financial stability.
- 4.1 Reports on rates of technological progress in AI
    - AI is already performing at human level in many tasks, a statement the report attributes to the Stanford Human-Centered AI Index.
- 4.2 Reports on increasing cyber and fraud threats
    - The IMF estimates that the cost of severe cyber attacks on financial institutions has quadrupled in recent years.
    - Threat actors use gen AI for deepfakes and voice spoofing, identity theft and synthetic identity creation, phishing and smishing messages, programming new malware or malware variants, and identifying vulnerabilities in financial institutions' networks and systems.
    - Globally, 91% of financial institutions are rethinking their use of voice-verification due to AI voice-cloning. The report links this figure to a BioCatch survey.
    - Synthetic identity fraud was estimated to cost $6 billion annually in the US in 2019 (footnote 12).
    - Gen AI could shift the economics such that attacking smaller institutions might become more attractive to threat actors.
- 4.3 Business and financial risks
    - Financial institutions that do not adopt AI may face financial and competitive pressure in the future.
- 4.4 Emerging credit, market, and liquidity risks
    - The IMF estimates that 60% of jobs in advanced economies will be affected by AI automation. Should this materialize into job losses to any appreciable extent, the change could increase retail credit risk for financial institutions.
    - AI adoption by hedge funds and other firms could lead to herding behaviour, and AI-driven feedback loops could accelerate volatility across asset classes.
    - If AI agents could automatically move deposits between financial institutions to maximize interest earned, the traditional stickiness of retail deposits as a funding source for DTIs might be reduced.

## 5 Potential pitfalls in AI risk management
- Risk management lagging behind the speed of AI adoption
- Absence of AI risk management oversight
- AI controls don't consider all risks across the AI model lifecycle
- Lacking contingency actions or safeguards when using AI models
    - Controls can include human-in-the-loop, performance monitoring, back-up systems, alerts, Machine Learning Operations and limitations on PII use.
- Not updating risk frameworks and controls for gen AI risks
- Neglecting to provide sufficient AI training to employees
- Not taking a strategic approach to AI adoption
- Thinking that not using AI means there are no AI risks

## 6 Regulators also need to keep pace
- The AI Questionnaire showed a wide range of practices for risk management and governance.
- Many financial institutions mentioned they are waiting for the final OSFI E-23 Enterprise-Wide Model Risk Management Guideline, Bill C-27 Artificial Intelligence and Data Act, and other AI guidelines before fully committing to AI-related actions.
- A second financial industry forum on AI is being planned.

## 7 Conclusion
- Financial institutions should plan and define an AI strategy even if they do not plan to adopt AI in the short term.
- As a transverse risk, AI adoption needs to be addressed comprehensively, with risk management standards that integrate all related risks.
- Boards and oversight bodies must be engaged, to ensure their institutions are properly prepared for AI outcomes.

## Related readings
- [[CP312-115-26 - Guideline E23 – Model Risk Management]]: the report cites OSFI guideline E-23 in footnotes 4 and 10 and names it in section 6

## Sources
- [OSFI-FCAC Risk Report - AI Uses and Risks at Federally Regulated Financial Institutions (OSFI, September 24, 2024)](https://www.osfi-bsif.gc.ca/en/about-osfi/reports-publications/osfi-fcac-risk-report-ai-uses-risks-federally-regulated-financial-institutions) — the report: title, date, section headings, the text of every section, the infographic's text version and the footnotes (read 2026-12-28, sha256 `531179cc05a42b48…` of the HTML page)
