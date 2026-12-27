---
id: "cia-f2ila-2025f-q7"
exam: "Exam F2ILA"
topic: "Underwriting"
learning_objective: "Drivers of product design"
difficulty: medium
type: multi-part
year: 2025
session: Fall
wiki_link:
  - Concepts/Underwriting
  - Concepts/Fluid-Tested+Underwriting
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:86491f64117211d9e0e54316dd13c818a3d428f53c1c443fcf4a3ab0c7ce8e0b
  sources:
    - "CIA Exam F2ILA Fall 2025 paper, Q7, sha256:1758ac29d5d8c16af0d0485c0d6190ee688b18d738e23b0ed0bab7669cf46907 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2-2025-2-ILA-EQ-EN-FR.pdf"
    - "CIA Exam F2ILA Fall 2025 sample solutions, Q7, sha256:880fdf7f68e116e903e03025c6ffc58b937155f5310fc7c8c083eab9604e44dc — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/Fall%202025%20F2ILA%20Exam%20Sample%20Solutions_clean.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/cia-f2ila-2025f-q7.md
---

GHI Life is a life insurance company with 2 million policyholders and is embarking on a comprehensive digital transformation initiative to implement advanced analytics and big data capabilities. The senior management of GHI Life has requested your team to develop a strategic road map for this transformation, following recent industry developments and regulatory changes in Canada.

The current underwriting process at GHI Life involves a 25-page application form, extensive medical examinations (such as laboratory tests) and processing times of one to two months. This underwriting system is able to process 3,000 applications daily. GHI Life would like to develop a real-time decision-making system to replace the traditional underwriting system to enhance its operational efficiency. GHI Life primarily uses internal data consisting of age, gender and location for pricing decisions. With the emergence of new technology such as telematics and wearables, GHI Life recognizes the need to modernize its operations to remain competitive.

GHI Life has observed its competitors implementing gamification approaches similar to the Vitality app, where customers can track their fitness behaviours, earn points, increase status and get rewarded through the app. GHI Life is particularly interested in moving from its current traditional actuarial approach to learning models that inherently track fitness behaviours over time and continue to highlight areas for improvement.

Please use the textbox in Brightspace to provide your answers to the following:

## Part a (2 points)

Compare and/or contrast a traditional underwriting system to a real-time decision-making system in terms of the following attributes:

**(i)** process

**(ii)** timeline

**(iii)** data collection

**(iv)** risk assessment

**(v)** customer experience

**(vi)** take-up rates

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** The process will be much different between the two methods. Traditional underwriting (UW) will rely on lab tests and extensive questionnaires, whereas a real time decision making system will use internal and external data, such as credit scores, wearables information, public records, etc. to determine the proper risk class for a prospective client.

**(ii)** The timeline under the traditional system for GHI Life is one to two months, which is quite lenghty. Under a realtime decision making system, the client would be able to access their insurance rate within the day.

**(iii)** Data collection under the traditional system comes from questionnaires and medical tests. Under a real time decision making system, data will also come from external sources

**(iv)** Risk assessment under traditional underwriting will be done based on the results of the questionnaire and lab tests and assign a risk class to the client. Under a real-time system, there will be a rules table implemented into the solution that allows the system to classify clients based on the variables it has created from the data consumed

**(v)** Under traditional methods, customer experience can be poor due to the long timeline in getting an insurance quote. However, customers can be confident in that quote and will get justification for their risk class. Under a realtime method, customer experience will be good from a timeline perspective, but clients may be frustrated if they are refused coverage with little to no explanation of if the system classifies them into a worst risk class than they should be

**(vi)** Take up rates will vary with how strict the realtime system is. It may refuse a lot of clients as well as place them in worse classes than they should be. This would lead to lower take up rates than the traditional UW methods. On the other hand, if the system is quite 'generous' in it's conclusions, offering low rates to possibly poor risks, take up rates will be higher than traditional methods. Thus, their is an anti-selection risk for the insurer with a real time decision making system. As for timeline, takeup rates will generally be higher when the quote is offered quickly, which would indicate higher take up rates for the realtime system, all else equal.

## Part b (1 point)

Explain how a real-time decision-making system can improve operational efficiency at GHI Life.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Operational efficiency will be much higher as the real-time system will offer quotes quicker, clients will receive their contracts in a shorter period and GHI life's employees will be able to spend more time elsewhere rather than underwriting prospective clients.

## Part c (2 points)

Identify and explain two system implementation challenges for developing this real-time decision-making system for GHI Life.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

A first challenge will be to ensure that regulatory constraints are respected with regard to data collection, sources of data and ensuring that the system is not discriminating certain groups. This can be quite challenging, as results from the system may seem obscure. Ensuring data collected is accurate, reliable and unbiased can also be a considerable challenge

A second challenge would be choosing the parameters and rules that the system should apply in classifying clients. As mentionned above, if too strict, good risks might be denied or proposed too high a rate, leading to lower sales. On the other hand, if not strict enough, the system will accept poor risks and offer them low rates. This will create an important anti-selection risk. It will be important for GHI Life to moniter results closely at the implementation of the new system

## Part d (2 points)

GHI Life relies on limited internal data (such as age and gender, location) for risk assessment and pricing decisions. For advanced analytics purposes, traditional internal data is certainly not enough. The limited variable set constrains model development and predictive capability, often leading to situations where traditional methods claim "insufficient data" for meaningful analysis.

Identify and explain two advantages of using external data to assist GHI Life to build the advanced analytics model.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

One of the advantages of external data is that it can provide lifestyle insights that would be impossible to attain internally. Wearable fitness watches, for example may be able to distinguish an active individual vs someone who is not, rather than simply trusting them on their form application.

Another advantage is the sheer quantity that is available. Internal data is limited to those current and past policyholders. External data is almost limitless, especially with the amount of technology in our day to day lives.

## Part e (2 points)

The senior management has expressed concerns about the evolving privacy compliance regulations in Canada, which now require that companies:

- cannot use data for any other purpose than the purpose for which it was collected; and
- cannot store data more than the duration of time during which companies need the data.

These constraints create significant challenges for building advanced analytic models.

Suggest two methods that GHI Life can implement to resolve these challenges of data usage. Justify your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

(1) Instead of collecting and holding data to later on build systems on top, insurers should start with an idea of systems they want built, identify the pontential availability of data. Then they should build real-time systems that collect the sensitive data in real-time during processing alone and avoid storing it unless necessary for a while.

(2) Ensure communication and transparency with their clients. Communicate what data is being collected, the reason of the collection, etc. and allow customers to opt-in and out as needed. Then adjust the services provided based on the data at hand.
