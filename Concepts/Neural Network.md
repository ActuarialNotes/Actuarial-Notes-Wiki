---
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:4415157fda1c98c599041f0401067d1ef4d5d16552c786d0d3811af1f8cbd6f8
  sources:
    - "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, 2nd ed. (Springer 2021), CAS-hosted copy, §10.1-10.2, PDF pp.411-418; §10.5 eqs. 10.16-10.19 and Fig. 10.12, PDF pp.428-437; §10.7 eqs. 10.23-10.31, PDF pp.441-445; §4.4.2, PDF pp.160-161, sha256:f708349f34d2b345a40766f7b4830d22c1bcbf90b4194ae603dcd1245b4e975f — https://www.casact.org/sites/default/files/2022-12/James-G.-et-al.-2nd-edition-Springer-2021.pdf"
    - "Goodfellow, Bengio & Courville, Deep Learning (MIT Press 2016), author-hosted Ch.6, §6.2 and §6.5, sha256:14d53b99e734892233699b5814588592cb38a24c5437e811a012b135ba510ad2 — https://www.deeplearningbook.org/contents/mlp.html"
    - "CAS Exam MAS-II Content Outline 2026, Domain C tasks 5-9 (PDF p.3) and James ch. 10 and 12 in the text references (PDF p.4), sha256:be575fe72a0b8f623beead203d96a94590d50967914c184baf7a4e619e122095 — https://www.casact.org/sites/default/files/2026-01/MASII_Content_Outlines_2026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Neural Network.md
---

![[Media/Figures/Neural_Network.svg|340]]

A **Neural Network** is a [[Statistical Learning|statistical learning]] model that predicts a response through layers of units, each applying a non-linear [[Activation Function|activation function]] to a weighted combination of the layer before it. It is trained on data and learns the structure of the data automatically, by an iterative fit.

With one [[Hidden Layer|hidden layer]] of $K$ units and a quantitative response, the prediction for predictors $X_1, \ldots, X_p$ is

> $$f(X) = \beta_0 + \sum_{k=1}^{K}\beta_k\, g\!\left(w_{k0} + \sum_{j=1}^{p} w_{kj}X_j\right)$$

- $g$ is the activation function.
- $w_{kj}$ is the weight from predictor $X_j$ to hidden unit $k$, and $w_{k0}$ is the unit's bias.
- $\beta_0, \ldots, \beta_K$ are the output weights.

The most common activation is the **ReLU** (rectified linear unit), $g(z) = \max(0, z)$. The weights are estimated by gradient descent on a loss function, with the gradient computed by [[Backpropagation|backpropagation]].

> [!example]- What does it predict for $X_1 = 1$ and $X_2 = 2$? {Example}
> A network has two ReLU hidden units, with weights $w_{10} = 0.5$, $w_{11} = 1.0$, $w_{12} = -1.0$ and $w_{20} = -0.5$, $w_{21} = 0.8$, $w_{22} = 0.6$, and output weights $\beta_0 = 1.0$, $\beta_1 = 2.0$, $\beta_2 = 1.5$.
>
> > [!answer]-
> > - Unit 1's input is $0.5 + 1.0(1) - 1.0(2) = -0.5$, so its activation is $\max(0, -0.5) = 0$.
> > - Unit 2's input is $-0.5 + 0.8(1) + 0.6(2) = 1.5$, so its activation is $1.5$.
> > - The prediction is $1.0 + 2.0(0) + 1.5(1.5) = 3.25$.

## Neural networks for classification

For a binary response, the output passes through the sigmoid $1/(1 + e^{-z})$, so the network predicts a probability. A classification threshold turns the probability into a class. The threshold weighs the cost of [[Type I Error|false positives]] against that of [[Type II Error|false negatives]], and the [[AUROC|ROC curve]] shows the trade at every threshold.

For a response with $M$ classes, the network gives a probability $f_m(x_i)$ for each class. The weights are chosen to minimize the cross-entropy, the negative multinomial log-likelihood:

> $$\text{Cross-entropy} = -\sum_{i=1}^{n}\sum_{m=1}^{M} y_{im}\ln f_m(x_i)$$

- $y_{im}$ is 1 if observation $i$ is in class $m$ and 0 otherwise.

> [!example]- Three observations are in classes whose fitted probabilities are 0.8, 0.5 and 0.9. What is the cross-entropy? {Example}
> - Only the fitted probability of the class each observation is in enters the sum.
> - The cross-entropy is $-(\ln 0.8 + \ln 0.5 + \ln 0.9) = 0.22314 + 0.69315 + 0.10536 = 1.02165$.

> [!example]- A fraud network outputs $\hat{p} = 0.82$ for a new claim. What does this mean, and is the claim flagged at a threshold of $0.5$? {Example}
> - The network estimates an 82% probability that the claim is fraudulent.
> - $0.82$ is above the threshold, so the claim is flagged for investigation.

## Deep neural networks

A deep network has several hidden layers, each taking the activations of the layer below as its inputs. Later layers represent features of features. The many weights make overfitting likely, so a network is fitted with [[Regularization|regularization]], such as a penalty on the weights or dropout, and judged on [[Test Error|test error]].

Ridge regularization adds a penalty on the squared weights to the loss function $R(\theta)$:

> $$R(\theta;\, \lambda) = R(\theta) + \lambda\sum_{j}\theta_j^2$$

- $\theta$ is the vector of all the weights, and $\lambda \ge 0$ is the tuning parameter.

## Recurrent neural networks

A recurrent neural network takes a sequence $X_1, \ldots, X_L$, such as the words of a document or the past values of a time series. Each element updates the activations left by the one before it:

> $$A_{\ell k} = g\!\left(w_{k0} + \sum_{j=1}^{p} w_{kj}X_{\ell j} + \sum_{s=1}^{K} u_{ks}A_{\ell-1,s}\right)$$

- $A_{\ell k}$ is the activation of hidden unit $k$ after element $\ell$ of the sequence.
- $X_{\ell j}$ is component $j$ of element $\ell$.
- $u_{ks}$ is the weight on the previous activation of unit $s$.

At the first element there is no earlier activation, so $A_{0s} = 0$.

The same weights are used at every step of the sequence, which is called weight sharing. With one quantitative output, $\beta_0 + \sum_k \beta_k A_{Lk}$, the number of weights is

> $$
> \begin{aligned}
> & \text{Weights} = K(p + 1) + K^2 + (K + 1) \\
> & \text{for one quantitative output}
> \end{aligned}
> $$
