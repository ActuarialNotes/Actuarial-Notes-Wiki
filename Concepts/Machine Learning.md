---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:f475f380128433be3ad8e0b58fd8344bbf6a44e89d85a868d5a6e749cf45dff3
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Machine Learning.md
---

**Machine Learning** is the training of a model on data so that it can make useful predictions from new data. The rules aren't written by hand: the algorithm finds the pattern linking the inputs, called **features**, to the outcome. The model is only as good as its predictions on cases it hasn't seen.

| Type | Trained on | Insurance use |
| --- | --- | --- |
| [[Supervised Learning\|Supervised]] | Features with the known outcome, the **target** | Claim frequency, fraud, lapse |
| [[Unsupervised Learning\|Unsupervised]] | Features only | Grouping customers or territories |
| Reinforcement | Rewards from interacting with an environment | Research on updating claim reserves over time |

Supervised models are also either discriminative or generative. A **discriminative** model learns the probability of each outcome directly from the features. A **generative** model learns how the features are distributed within each outcome. It copes better with missing data but takes more computation.

## From a business problem to a model

1. **Define the prediction.** Say what is predicted, for whom and when, and which decision will use it.
2. **Check that the data can support it.** The key items must be recorded, linked to each other, detailed enough, numerous enough and available before the decision is made.
3. **Build the analytics base table.** It has one row per case, with the features and the target.
4. **Clean the data.** Look for missing values, unexpected numbers of distinct values and outliers. One rule of thumb treats a feature with more than $60\%$ missing as a problem.
5. **Train, evaluate, deploy and monitor.**

The model produces a prediction, and the firm still has to decide what to do with it. [[Data Quality]] limits what any algorithm can achieve.

## Preparing the features

[[Feature Engineering]] chooses the inputs and converts them into a useful form. **Feature scaling** puts numerical features on a similar range, and models usually train faster and predict better when it is done. A common choice is the standard score:

> $$z = \frac{x - \bar{x}}{s}$$

- $\bar{x}$ and $s$ are the mean and standard deviation of the feature in the training data.

> [!example]- Why scale age and income before comparing two policyholders by distance? {Example}
> Age has mean 45 and standard deviation 10. Income has mean $\$60{,}000$ and standard deviation $\$20{,}000$. A policyholder is aged 62 with an income of $\$40{,}000$.
>
> > [!answer]-
> > - The scaled age is $(62 - 45)/10 = 1.7$ and the scaled income $(40{,}000 - 60{,}000)/20{,}000 = -1.0$.
> > - Unscaled, a gap of $\$20{,}000$ in income would swamp any gap in age.
> > - Scaled, the two features count on the same footing in a method such as [[K-Nearest Neighbors|K-nearest neighbors]].

## Generalization and overfitting

**Generalization** is a model's ability to predict new data correctly. The **generalization error** is its expected error there. [[Overfitting]] occurs when a model follows the training data so closely that it learns noise, so its training error is low and its error on new data is high.

The defences are:

1. Hold out data for [[Model Training and Evaluation|evaluation]], and never use it for training or tuning.
2. Use [[Cross-Validation|cross-validation]] when data are too few to hold out a large part.
3. Apply [[Regularization|regularization]], a penalty on complexity that accepts a higher training error for a lower error on new data.
4. Stop training or adding complexity when the error on the validation set starts to rise.
5. Train on more data that are more varied.

The [[Bias-Variance Tradeoff|bias-variance tradeoff]] explains why the best model is of middling complexity.

> [!trap] Evaluating a model on data used to build it
> This is called peeking, and it makes the model look better than it is. It also happens when the test set is used repeatedly to choose between models.

For data ordered in time, **out-of-time sampling** trains on earlier periods and tests on later ones. It is closest to how the model will be used, provided each period is typical.

## Evaluating the fit

A regression model is judged by its error, such as the mean squared error. A model that classifies is judged from its [[Confusion Matrix|confusion matrix]], where $\text{TP}$, $\text{FP}$, $\text{TN}$ and $\text{FN}$ count the true and false positives and negatives:

> $$\text{Precision} = \frac{\text{TP}}{\text{TP} + \text{FP}}$$

> $$\text{Recall} = \frac{\text{TP}}{\text{TP} + \text{FN}}$$

> $$\text{Accuracy} = \frac{\text{TP} + \text{TN}}{\text{All cases}}$$

Accuracy misleads when one class is rare. The average recall across classes, or the area under the [[AUROC|ROC curve]], is a safer guide. When errors have known costs, a **profit matrix** gives each cell a value and compares the models in money.

> [!example]- Which fraud model should the insurer use? {Example}
> Of 1,000 claims, 100 are fraudulent. Investigating a claim costs $\$400$, and catching a fraud saves $\$5{,}000$.
>
> | Model | TP | FN | FP | TN |
> | --- | ---: | ---: | ---: | ---: |
> | A | 60 | 40 | 90 | 810 |
> | B | 30 | 70 | 20 | 880 |
>
> > [!answer]-
> > - Accuracy is $870/1{,}000 = 87\%$ for A and $91\%$ for B.
> > - Precision is $60/150 = 40\%$ for A and $30/50 = 60\%$ for B.
> > - Recall is $60\%$ for A and $30\%$ for B.
> > - A saves $60(5{,}000) - 150(400) = \$240{,}000$. B saves $30(5{,}000) - 50(400) = \$130{,}000$.
> > - Choose A, although its accuracy is lower. Flagging nothing at all would be $90\%$ accurate and save nothing.

Performance isn't the only test. A model may be passed over because it predicts too slowly, is hard to retrain, or can't be [[Interpretability|explained]] to a regulator or customer.

## Monitoring after deployment

**Concept drift** is the change over time in the relationship between the features and the target, which makes a model go stale. It shows as a change in the model's performance, in the distribution of its outputs or in the distribution of its features. The **stability index** compares a distribution now with the one at deployment:

> $$\text{SI} = \sum_{i} (a_i - b_i)\,\ln\frac{a_i}{b_i}$$

- $a_i$ is the share of cases in group $i$ now.
- $b_i$ is the share when the model was first tested.

| Stability index | Reading |
| --- | --- |
| Below $0.1$ | Broadly unchanged |
| $0.1$ to $0.25$ | Some change: investigate |
| Above $0.25$ | Significant change: act |

> [!example]- Has the mix of predicted risk classes shifted? {Example}
> At deployment the model put $50\%$, $30\%$ and $20\%$ of applicants in three classes. This quarter the shares are $40\%$, $32\%$ and $28\%$.
>
> > [!answer]-
> > - The three terms are $0.0223$, $0.0013$ and $0.0269$.
> > - $\text{SI} = 0.051$, below $0.1$, so no action is needed.
> > - A higher index could come from a change in who applies, with the model still accurate, so check performance before rebuilding.

A **locked** model stays fixed until it is replaced. An **unlocked** one keeps learning from new data. It adapts faster, but it can drift into bias or error without anyone deciding that it should.

## Machine learning in reserving

Triangle methods add claims together, which discards what is known about each one. A machine learning model can predict the future payments of an individual claim from features such as its accident date, reporting delay, payments to date and [[Case Reserves|case estimate]]. [[Neural Network|Neural networks]] are increasingly used for this.

| Advantage | Challenge |
| --- | --- |
| Uses the details of each claim | Needs large sets of individual claims, which are scarce |
| Can follow a change in the claim mix | Open claims have no final outcome to train on, and leaving them out biases the sample |
| Estimates each claim as well as the total | Rare large claims can lead to a total that is too low |
| Can take in text and other unstructured data | Harder to explain than a development factor |

Estimates for reported claims also leave out claims not yet reported, so an allowance for [[IBNR]] is still needed. The total should be compared with a triangle method.

## Risks of relying on a model

- **Bias.** Training data that under-represent a group give poor or unfair predictions for it.
- **Agency risk.** When a result is wrong, it can be unclear whether the model, the data or the people using it are responsible.
- **Moral risk.** An automated decision can raise an ethical problem that no one chose.

These are reasons to keep a person accountable for the decision, and to put the model through [[Model Validation|validation]] by someone who didn't build it.
