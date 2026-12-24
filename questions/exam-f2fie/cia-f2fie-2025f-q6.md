---
id: "cia-f2fie-2025f-q6"
exam: "Exam F2FIE"
topic: "Model Training and Evaluation"
learning_objective: "Machine learning, neural networks, application of blockchain on insurance"
difficulty: medium
type: multi-part
year: 2025
session: Fall
wiki_link:
  - Concepts/Model+Training+and+Evaluation
  - Concepts/Overfitting
  - Concepts/Supervised+Learning
  - Concepts/Unsupervised+Learning
  - Concepts/Regularization
points: 7
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:6cf645c4008b3f3c3382aada7952cdaab9c298b4bed5019a09cccd0c3b09034e
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/cia-f2fie-2025f-q6.md
---

KLM Life (KLM) has traditionally relied on standard mortality tables, underwriting practices, and actuarial models for risk assessment and product pricing. However, competitive pressures from insurtech startups and evolving customer expectations have driven management to embark on a machine learning initiative.

Over the past 10 years, KLM has expanded its data collection capabilities, recognizing that advanced analytics could provide significant competitive advantages in risk selection, pricing accuracy and customer retention. KLM's data repository now encompasses multiple data streams. The structured dataset includes detailed policy and claims information for 2,000,000 active lives, featuring traditional risk factors such as age, sex, smoking status, occupation codes, medical history indicators, family health backgrounds and geographic locations. This dataset captures mortality outcomes spanning a complete 10-year observation period from 2015 to 2024, providing longitudinal insights into policyholder experience.

In addition, KLM launched a voluntary telematics program in 2019, offering premium discounts to policyholders willing to share personal data from their wearable devices. This initiative has generated continuous streams of biometric information from 100,000 participating customers, including daily step counts, heart rate variability measurements and exercise intensity levels. The telematics data presents both opportunities and challenges, as the information arrives in real time but requires sophisticated preprocessing before integration with traditional actuarial models.

KLM's primary objectives in using machine learning are as follows:

- Develop an enhanced mortality forecasting model to improve liability estimate accuracy.
- Seek to implement personalized risk segmentation models leveraging telematics inputs to offer more precise, individualized pricing.
- Establish model validation frameworks to prevent overfitting.
- Explore unsupervised learning methods to identify previously unknown risk subpopulations within its policyholder base. Early exploratory analysis suggests potential clustering opportunities based on lifestyle patterns derived from telematics data, which could reveal new insights for product development and risk management.

Please use the textbox in Brightspace to provide your answers to the following questions:

## Part a (1 point)

Explain the difference between supervised learning and unsupervised learning in the context of KLM's mortality forecasting model.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Here, we have a case of supervised machine learning because. It involves training a model on a dataset that contains both inputs features (ages, sex, smoking status...) and known outputs (mortality outcomes), with the goal of learning a mapping from inputs to outputs. The model will then be used to predict outputs for new, unseen data. Unsupervised learning could also be applied only on the inputs features to try to discover hidden patterns (unknown risk subpopulations...) with techniques like clustering and principal component anlysis (PCA)

## Part b (2 points)

**(i)** (1 point) Explain how overfitting might arise when fitting a deep neural network to KLM's 10-year mortality data.

**(ii)** (1 point) Suggest two techniques to control overfitting.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** Overfitting might arise when when the deep neural network learns not only the underlying patterns in the training data but also the noise and random fluctuations. As a result, the model performs very well on the training data but poorly on unseen (test or real-world) data.

**(ii)** There is a lot of techniques, here is two. Regularization (Lasso, Ridge, or Elastic net) adds a penalty to the loss function to discourage overly complex models and it helps control model complexity and improves generalization. We could also use cross-validation to help us in selecting hyperparameters that would minimize overfitting. Generally speaking, we could also favor simpler models and practice early stopping in iterative algorithms.

## Part c (2 points)

Recommend how KLM should partition its 10-year dataset into training, validation and test sets for training its mortality forecasting model. Justify the chosen proportions.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

The 10 years of data should be separated into three groups. 60 % of the data should be put in the learning/training data group to fit the model. 20 % of the data would be put in the validation data in order to optimize the hyperparameters, and the remaining 20 % should be in a test group to compare the performance of the models.

> [!quote]- Original answer (French)
>
> Les données sur 10 ans devraient être séparés en trois groupes. 60 % des données devraient être mises dans le groupe de données d'apprentissage/d'entrainement pour ajuster le modèle. 20 % des données seraient mises dans les données de validation afin d'optimiser les hyperparamètres et le 20 % restant devrait être dans un groupe test pour comparer la performance des modèles.

## Part d (2 points)

Suggest two quantitative metrics KLM can use to evaluate model fit for its mortality forecasting model. Explain your answer, including their strength(s) and limitations.

### Explanation

No solutions deemed sufficient were available.
