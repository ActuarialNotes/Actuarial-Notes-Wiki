# Answerability: Exam MAS-I (CAS)

Run `answerability-20270102-013316-mas-i` · 17 questions checked of 17 attempted · cost $0.74

Each question's official solution was broken into the knowledge it uses (by a model that saw no study page), and each item was looked for on the pages the vault gives for the question. An item counts as taught only if a quote of the teaching passage is really on the page; the check is done in code. *Answerable* is necessary, not sufficient: a page can hold the formula and still not teach it well.

| Verdict | Questions | Share |
|---|---|---|
| **Answerable** — everything taught on a tagged page, one link away, on the exam's syllabus or on a prerequisite exam's page | 15 | 88% |
| **Untagged** — everything is in the vault, but some of it on a page neither tagged nor linked | 0 | 0% |
| **Gap** — something the solution uses is taught on no page | 2 | 12% |

Requirements: 99 — tagged 84 (85%), linked 10 (10%), syllabus 3 (3%), prerequisite 0 (0%), elsewhere 0 (0%), missing 2 (2%)

## By sitting

A paper whose gaps far outrun the rest may test a reading the syllabus has since dropped.

| Sitting | Questions | Answerable | Untagged | Gap |
|---|---|---|---|---|
| Undated (samples and the vault's own) | 17 | 15 | 0 | 2 (12%) |

## Gaps, by the page that should teach them

Ranked by how many questions each page's gaps cost. The page is the one named for the item's concept; "no page" means the vault has no page by that name.

### **no page for Symmetric Distribution** — 1 question(s)

- `masi-an-038` (fact): A distribution symmetric about zero has zero mean and zero odd moments, provided those moments exist.

### `Concepts/Normal Distribution.md` — 1 question(s)

- `masi-an-178` (formula): The normal log-likelihood with known variance σ² is −(n/2)ln(2πσ²) − Σ(yᵢ − μᵢ)²/(2σ²).

## Tagging and linking gaps

The vault teaches what these questions need, but on a page the question isn't tagged with and its tagged pages don't link to. Adding the page to the question's `wiki_link` (or linking it from the tagged page) puts it in reach.

None.

## Taught only in a collapsed section

The passage that teaches these items sits inside a folded callout (a worked example, a table behind a toggle). A reader who skims never opens it.

| Page | Questions | Items |
|---|---|---|
| Maximum Likelihood Estimation | 1 | For a complete (uncensored, untruncated) sample from an exponential distributio… |

## Every question

<details><summary><code>masi-an-001</code> · answerable</summary>

Tagged pages: Probability Distributions, Poisson Process, Poisson Distribution, Exponential Distribution, Gamma, Uniform Continuous Distribution, Negative Binomial Distribution, Poisson Thinning, Mixed Poisson Process

| Item | Kind | Status | Where |
|---|---|---|---|
| In a Poisson process with rate λ, the interarrival times are independent exponential random variables with mean 1/λ. | fact | tagged | Poisson Process: “The [[Interarrival Time\\|interarrival times]] $T_1, T_2, \ldots$ of a Poisson process are independe…” |
| The waiting time to the n-th event of a Poisson process, a sum of n independent exponential interarrival times with mean 1/λ, follows a gam… | fact | tagged | Poisson Process: “The time of the $n$th event, $S_n = T_1 + T_2 + \cdots + T_n$, is a sum of $n$ independent exponent…” |
| If each event of a Poisson process is independently marked with probability p, the marked events form a Poisson process with rate pλ. | fact | tagged | Poisson Process: “Suppose each event of a Poisson process with rate $\lambda$ is classified, independently of all oth…” |
| The number of events of a Poisson process with rate λ in an interval of length t is Poisson distributed with mean λt. | fact | tagged | Poisson Process: “the number of events in any interval of length $t$ has a [[Poisson Distribution\\|Poisson distributi…” |
| A Poisson count whose rate varies across a population according to a gamma distribution has an unconditional negative binomial distribution. | fact | tagged | Mixed Poisson Process: “When $\Lambda$ has a [[Gamma\\|gamma distribution]] with shape $\alpha$ and scale $\theta$, the numb…” |
| The exponential distribution is memoryless, so the remaining waiting time to the next event has the same exponential distribution regardles… | fact | tagged | Exponential Distribution: “So given $X > d$, the excess $X - d$ is again exponential with mean $\theta$. The exponential is th…” |
| Given that exactly n events of a Poisson process occurred in (0, t], the unordered event times are independent and uniformly distributed on… | fact | tagged | Poisson Process: “Given $N(t) = n$, the $n$ event times are distributed as the [[Order Statistics\\|order statistics]]…” |

</details>

<details><summary><code>masi-an-038</code> · gap</summary>

Tagged pages: Covariance, Independent Random Variables, Deductible, Uniform Continuous Distribution

| Item | Kind | Status | Where |
|---|---|---|---|
| The covariance of two random variables is Cov(X, Y) = E[XY] − E[X]E[Y]. | formula | tagged | Covariance: “$$\text{Cov}(X, Y) = E[XY] - E[X]\,E[Y]$$” |
| A distribution symmetric about zero has zero mean and zero odd moments, provided those moments exist. | fact | missing |  |
| Covariance is linear in each argument and adding a constant does not change it, so Cov(X, c − X) = −Var(X). | fact | tagged | Covariance: “When $X + Y$ is a constant, such as the numbers of successes and failures in $n$ trials, $\text{Cov…” |
| The variance of a random variable is strictly positive unless the variable is constant with probability one. | fact | linked | Variance: “$\text{Var}(X) \geq 0$, and $\text{Var}(X) = 0$ only when $X$ is a constant.” |
| Independent random variables have zero covariance when the required moments exist. | fact | tagged | Covariance: “If $X$ and $Y$ are [[Independent Random Variables\\|independent]], then $E[XY] = E[X]\,E[Y]$, so … $…” |
| Zero covariance does not imply independence, because covariance measures only linear association and dependent variables can have positive,… | fact | tagged | Covariance: “Random variables with covariance 0 are called **uncorrelated**. Uncorrelated random variables need …” |

</details>

<details><summary><code>masi-an-072</code> · answerable</summary>

Tagged pages: Severity Distribution, Mean Excess Loss, Hazard Rate, Exponential Distribution, Gamma, Weibull Distribution, Pareto Distribution

| Item | Kind | Status | Where |
|---|---|---|---|
| The mean excess loss e(d) is the expected amount by which a loss exceeds a threshold d, given that the loss exceeds d. | definition | tagged | Mean Excess Loss: “The **Mean Excess Loss** $e_X(d)$ is the expected amount by which a loss exceeds $d$, given that it…” |
| A Pareto distribution has mean excess loss e(d) = (d + θ)/(α − 1) for α > 1, which increases linearly in d with slope 1/(α − 1). | formula | tagged | Mean Excess Loss: “The [[Pareto Distribution\\|Pareto]] has $e_X(d) = (d + \theta)/(\alpha - 1)$ for $\alpha > 1$, whic…” |
| A Weibull distribution has survival function S(x) = exp[−(x/θ)^τ], so ln[−ln S(x)] is linear in ln x with slope τ, and τ = 1 gives the expo… | formula | tagged | Weibull Distribution: “$$\ln[-\ln S(x)] = \tau\ln x - \tau\ln\theta$$” |
| The exponential distribution is memoryless, so its mean excess loss is the same at every threshold and its hazard rate is constant. | fact | tagged | Mean Excess Loss: “The [[Exponential Distribution\\|exponential]] has a constant mean excess, $e_X(d) = \theta$, becaus…” |
| A gamma distribution with shape greater than 1 has an increasing hazard rate that levels off at 1/θ, and its mean excess loss decreases tow… | fact | tagged | Gamma: “An increasing hazard rate implies a decreasing [[Mean Excess Loss\\|mean excess loss]], so for $\alp…” |
| An increasing hazard rate implies a decreasing mean excess loss, and a decreasing hazard rate implies an increasing mean excess loss. | fact | tagged | Mean Excess Loss: “It moves opposite to the [[Hazard Rate\\|hazard rate]]: a decreasing hazard rate gives an increasing…” |
| The lognormal and the Weibull with shape below 1 have mean excess losses that increase with the threshold, but more slowly than linearly. | fact | tagged | Severity Distribution: “At large thresholds the lognormal's mean excess loss rises too, but more slowly than a straight lin…” |
| A Weibull distribution with shape greater than 1 has a hazard rate that increases without bound. | fact | tagged | Weibull Distribution: “The hazard rate decreases when $\tau < 1$, is constant at $1/\theta$ when $\tau = 1$, and increases…” |

</details>

<details><summary><code>masi-an-093</code> · answerable</summary>

Tagged pages: Model Structure, Link Function, Poisson Regression, Logistic Regression, Gamma, Tweedie Distribution, Response Variable

| Item | Kind | Status | Where |
|---|---|---|---|
| The Tweedie distribution with power parameter between 1 and 2 is a compound Poisson-gamma with a point mass at zero and a continuous right-… | fact | tagged | Tweedie Distribution: “So $Y$ has a point mass at zero and a continuous, right-skewed density on positive values. This is …” |
| A binary yes/no response is modelled as Bernoulli (binomial with one trial) in a GLM. | fact | tagged | Response Variable: “\\| Yes or no \\| $0$ or $1$ \\| [[Binomial Distribution\\|Binomial]] \\| Logit \\|” |
| The logit link maps a probability in (0, 1) onto the whole real line, so fitted probabilities always stay between 0 and 1. | fact | tagged | Logistic Regression: “The logit maps a probability in $(0, 1)$ onto the whole real line, so the linear predictor $\eta_i …” |
| The Poisson distribution is the standard GLM response for non-negative integer counts with no fixed upper limit, such as claim frequency. | fact | tagged | Poisson Regression: “It is the usual model for claim [[Frequency\\|frequency]].” |
| In a log-link count model, differing exposure lengths are accounted for by including the natural log of exposure as an offset. | procedure | linked | Offset Variable: “In a [[Poisson Regression\\|Poisson GLM]] with a log link, the offset is the logarithm of exposure:” |
| The Gamma distribution has variance function proportional to the squared mean (constant coefficient of variation), so it suits positive, ri… | fact | tagged | Model Structure: “\\| Positive and right-skewed, variance proportional to $\mu_i^2$, such as claim severity \\| Gamma \…” |
| A log link keeps fitted means positive and makes the effects of rating factors multiplicative. | fact | tagged | Poisson Regression: “The log link keeps every fitted mean positive and makes the predictors act multiplicatively.” |

</details>

<details><summary><code>masi-an-124</code> · answerable</summary>

Tagged pages: QQ Plot, Deviance Residual, Model Fit

| Item | Kind | Status | Where |
|---|---|---|---|
| A QQ plot graphs the ordered sample quantiles against the corresponding quantiles of an assumed theoretical distribution, with a reference … | definition | tagged | QQ Plot: “A **QQ Plot** (quantile-quantile plot) is a plot of the ordered values of a sample against the corr…” |
| If the assumed severity distribution is correct for a continuous GLM, the deviance residuals are approximately normal, so their QQ plot poi… | fact | tagged | Model Fit: “A [[QQ Plot\\|QQ plot]] of the [[Deviance Residual\\|deviance residuals]] against normal quantiles sh…” |
| With sample quantiles on the vertical axis, an upper end above the reference line indicates a right tail heavier than assumed, while an upp… | fact | tagged | QQ Plot: “Only the high end above the line \\| The right tail is heavier than assumed, so the sample is more r…” |
| With sample quantiles on the vertical axis, a lower end below the reference line indicates a left tail heavier than assumed, while a lower … | fact | tagged | QQ Plot: “Only the low end below the line \\| The left tail is heavier than assumed, so the sample is more lef…” |

</details>

<details><summary><code>masi-an-129</code> · answerable</summary>

Tagged pages: Exploratory Data Analysis, Histogram, Box Plot, Scatter Plot, Correlation, Univariate Plot, Categorical Predictor

| Item | Kind | Status | Where |
|---|---|---|---|
| A scatter plot of the response against a continuous predictor shows the form (linear or curved), direction and spread of their relationship. | fact | tagged | Scatter Plot: “Its spread, whether the scatter about the trend is constant or changes with the predictor.” |
| A bar chart of exposure by level of a categorical variable shows which levels have too little data to support their own coefficient. | fact | tagged | Univariate Plot: “A bar chart of exposure by level is the univariate plot of a [[Categorical Predictor\\|categorical p…” |
| A correlation matrix shows the pairwise linear correlations among continuous predictors and is used to screen for pairs correlated strongly… | fact | tagged | Exploratory Data Analysis: “A correlation matrix gives the pairwise [[Correlation\\|correlations]] among numeric predictors and …” |
| A histogram shows the shape of a single variable's distribution, including features such as skewness and multiple modes. | fact | tagged | Histogram: “A histogram shows a variable's range, its skewness and any second mode.” |
| Taking the logarithm of a positive, heavily right-skewed variable compresses its long tail and spreads out the bulk of the data, making the… | fact | tagged | Exploratory Data Analysis: “For a heavily right-skewed positive variable, such as claim severity, a histogram of the logarithm …” |
| Side-by-side box plots compare the median, spread and outliers of a continuous response across the levels of a categorical variable. | fact | tagged | Box Plot: “Side-by-side box plots, one for each level of a [[Categorical Predictor\\|categorical predictor]], c…” |

</details>

<details><summary><code>masi-an-138</code> · answerable</summary>

Tagged pages: Scatter Plot, Heteroscedasticity, Model Structure, Categorical Predictor, Outlier

| Item | Kind | Status | Where |
|---|---|---|---|
| A wedge or fan shape in a plot, where the spread of the response widens as its mean rises, indicates non-constant variance that increases w… | fact | tagged | Scatter Plot: “\\| Wedge that widens as the mean rises \\| Variance grows with the mean \\| A gamma GLM with a log li…” |
| A curved trend in the centre of a scatter plot shows that a single linear term is inadequate and that the predictor needs a transformation … | fact | tagged | Scatter Plot: “\\| Curved band of constant width \\| Nonlinear relationship \\| A transformation, a polynomial term o…” |
| Separate parallel bands of points suggest an omitted categorical variable that shifts the intercept between groups while leaving the slope … | fact | tagged | Scatter Plot: “\\| Two parallel bands \\| A missing categorical predictor \\| An indicator that shifts the intercept …” |
| A high-leverage point is an observation whose predictor value lies far from those of the other observations, giving it the potential to pul… | definition | tagged | Scatter Plot: “A point whose predictor value is far from the others has high [[Hat Matrix#Leverage\\|leverage]]. It…” |
| A high-leverage point that also departs from the trend of the other data can materially change the fitted slope and should be investigated. | fact | tagged | Scatter Plot: “A high-leverage point should be investigated, for a data error or a different kind of risk, before …” |
| A scatter plot in which neither the centre nor the spread of the response changes with the predictor indicates little or no association bet… | fact | tagged | Scatter Plot: “\\| Shapeless cloud \\| No relationship \\| The predictor tells nothing about the response \\|” |

</details>

<details><summary><code>masi-an-157</code> · answerable</summary>

Tagged pages: Naive Bayes, Quadratic Discriminant Analysis, Bayes Theorem, Logistic Regression, Categorical Predictor

| Item | Kind | Status | Where |
|---|---|---|---|
| Quadratic discriminant analysis estimates a separate full covariance matrix, including the covariances between every pair of predictors, fo… | fact | tagged | Quadratic Discriminant Analysis: “assumes the $p$ predictors in each class $k$ have a multivariate [[Normal Distribution\\|normal dist…” |
| Naive Bayes assumes that the predictors are independent within each class, so it estimates only each predictor's one-dimensional class dens… | definition | tagged | Naive Bayes: “assuming that its $p$ predictors are independent within each class” |
| For a qualitative predictor, naive Bayes estimates the class-conditional probability of each level as the proportion of that class's traini… | procedure | tagged | Naive Bayes: “For a qualitative predictor, $f_{kj}$ is estimated by the proportion of class-$k$ training observat…” |
| Quadratic discriminant analysis assumes the predictors follow a multivariate normal distribution within each class, which is a model for qu… | fact | tagged | Quadratic Discriminant Analysis: “assumes the $p$ predictors in each class $k$ have a multivariate [[Normal Distribution\\|normal dist…” |
| Generative classifiers such as naive Bayes and QDA model the predictor distribution within each class and the class priors, then obtain the… | fact | tagged | Naive Bayes: “They model the distribution of the predictors within each class and the priors $\pi_k$, then obtain…” |
| Discriminative classifiers such as logistic regression model the posterior class probability directly as a function of the predictors, with… | fact | tagged | Naive Bayes: “[[Logistic Regression\\|Logistic regression]] is discriminative, because it models the probability o…” |
| The QDA discriminant function is quadratic in the predictors, so the decision boundary between two classes can be curved. | fact | tagged | Quadratic Discriminant Analysis: “Because $\mathbf{x}$ enters $\delta_k$ quadratically, the boundary is a quadratic curve or surface,…” |
| Naive Bayes with normal predictor densities is QDA with diagonal covariance matrices, so when a predictor's variance differs between classe… | fact | tagged | Naive Bayes: “Naive Bayes with normal densities is quadratic discriminant analysis with each class's covariance m…” |

</details>

<details><summary><code>masi-an-167</code> · answerable</summary>

Tagged pages: Chi-Squared Distribution, Student's t-Distribution, F-Distribution, Sample Variance, Normal Distribution

| Item | Kind | Status | Where |
|---|---|---|---|
| The chi-squared distribution with k degrees of freedom is the distribution of the sum of the squares of k independent standard normal rando… | definition | tagged | Chi-Squared Distribution: “A **Chi-Squared Distribution** with $r$ degrees of freedom, written $\chi^2(r)$, is the distributio…” |
| Subtracting the mean from a normal random variable and dividing by its standard deviation gives a standard normal random variable. | fact | tagged | Normal Distribution: “$\Phi$ is the cumulative distribution function of the standard normal $Z = (X - \mu)/\sigma$, which…” |
| The sample mean of a random sample of size n from a normal population with mean μ and variance σ² is normally distributed with mean μ and v… | fact | linked | Sample Mean: “For a random sample from a [[Normal Distribution\\|normal distribution]], the sample mean is exactly…” |
| For a random sample from a normal population, (n − 1)S²/σ² has a chi-squared distribution with n − 1 degrees of freedom, one degree being l… | fact | tagged | Chi-Squared Distribution: “For a random sample $X_1, \ldots, X_n$ from a normal distribution, replacing $\mu$ by the [[Sample …” |
| For a random sample from a normal population, the sample mean and sample variance are independent. | fact | tagged | Sample Variance: “For a random sample from a normal distribution, the sample variance is independent of the sample me…” |
| The t distribution with k degrees of freedom is the distribution of a standard normal variable divided by the square root of an independent… | definition | tagged | Student's t-Distribution: “A **Student's t-Distribution** with $r$ degrees of freedom, written $t(r)$, is the distribution of …” |
| The F distribution with (d1, d2) degrees of freedom is the distribution of the ratio of two independent chi-squared variables, each divided… | definition | tagged | F-Distribution: “An **F-Distribution** with $r_1$ numerator and $r_2$ denominator degrees of freedom, written $F(r_1…” |

</details>

<details><summary><code>masi-an-173</code> · answerable</summary>

Tagged pages: Poisson Process, Exponential Distribution

| Item | Kind | Status | Where |
|---|---|---|---|
| A homogeneous Poisson process has independent increments: the numbers of events in non-overlapping time intervals are independent. | fact | tagged | Poisson Process: “A **Poisson Process** with rate $\lambda > 0$ is a [[Counting Process\\|counting process]] $\{N(t), …” |
| In a homogeneous Poisson process with rate λ, the number of events in any interval of length t is Poisson distributed with mean λt, regardl… | fact | tagged | Poisson Process: “A **Poisson Process** with rate $\lambda > 0$ is a [[Counting Process\\|counting process]] $\{N(t), …” |
| The interarrival times of a homogeneous Poisson process with rate λ are independent exponential random variables with rate λ, and therefore… | fact | tagged | Poisson Process: “The [[Interarrival Time\\|interarrival times]] $T_1, T_2, \ldots$ of a Poisson process are independe…” |
| Given that n events occurred by time t in a homogeneous Poisson process, the arrival times are distributed as the order statistics of n ind… | fact | tagged | Poisson Process: “Given $N(t) = n$, the $n$ event times are distributed as the [[Order Statistics\\|order statistics]]…” |
| A Poisson random variable has variance equal to its mean. | fact | tagged | Poisson Process: “The mean and the variance of the number of events by time $t$ are both … $$E[N(t)] = \text{Var}(N(t…” |

</details>

<details><summary><code>masi-an-174</code> · answerable</summary>

Tagged pages: Hazard Rate, Exponential Distribution, Weibull Distribution

| Item | Kind | Status | Where |
|---|---|---|---|
| The hazard rate is the density divided by the survival function, or equivalently h(t) = -(d/dt) ln S(t). | formula | tagged | Hazard Rate: “$$h(x) = \frac{f(x)}{S(x)}$$” |
| An exponential random variable with mean θ has survival function S(t) = e^(-t/θ) and a constant hazard rate 1/θ, and it is the only continu… | fact | tagged | Hazard Rate: “A lifetime with a constant hazard rate $h(x) = \lambda$ has an [[Exponential Distribution\\|exponent…” |
| A Weibull random variable with shape τ and scale θ has survival function S(t) = exp(-(t/θ)^τ), so τ = 1 gives the exponential distribution … | formula | tagged | Weibull Distribution: “The survival function is $S(x) = e^{-(x/\theta)^{\tau}}$. When $\tau = 1$ the Weibull distribution …” |
| The memoryless property P(T > t + s \| T > t) = P(T > s) holds among continuous distributions only for the exponential distribution. | fact | tagged | Exponential Distribution: “$$P(X > s + t \mid X > s) = P(X > t)$$ … The exponential is the only continuous distribution with t…” |
| A Pareto random variable with parameters α and θ has survival function S(t) = (θ/(t+θ))^α and hazard rate α/(θ+t), which decreases with t. | formula | linked | Tail Weight: “The Pareto has hazard rate $h(x) = \alpha/(x + \theta)$ and mean excess loss $e(d) = (d + \theta)/(…” |

</details>

<details><summary><code>masi-an-175</code> · answerable</summary>

Tagged pages: Sufficient Statistic, Poisson Distribution

| Item | Kind | Status | Where |
|---|---|---|---|
| A statistic is sufficient for a parameter if the conditional distribution of the sample given the statistic does not depend on the paramete… | definition | tagged | Sufficient Statistic: “The statistic $T$ is sufficient when the conditional distribution of the sample given $T$ does not …” |
| By the factorization theorem, T is sufficient for θ if and only if the joint density or pmf can be written as g(T(x), θ)·h(x), where h does… | fact | tagged | Sufficient Statistic: “The statistic $T$ is sufficient for $\theta$ if and only if the joint pmf or pdf of the sample fact…” |
| The Poisson probability mass function with mean λ is f(x) = e^(−λ) λ^x / x!. | formula | tagged | Poisson Distribution: “$$P(X = k) = \frac{e^{-\lambda}\lambda^k}{k!}$$” |
| The joint pmf or likelihood of independent observations is the product of their individual pmfs. | formula | linked | Maximum Likelihood Estimation: “For independent observations $x_1, \ldots, x_n$ from a distribution with pdf or pmf $f(x \mid \thet…” |
| Any one-to-one function of a sufficient statistic is also sufficient. | fact | syllabus | Sufficiency: “When $\varphi$ is one-to-one, $\hat{\theta}$ is itself a sufficient statistic, so it holds all of t…” |
| The whole sample is always a sufficient statistic, since conditioning on it leaves nothing random. | fact | linked | Rao-Blackwell Theorem: “The whole sample is always sufficient, and conditioning on it returns $W$ unchanged.” |

</details>

<details><summary><code>masi-an-176</code> · answerable</summary>

Tagged pages: Power of a Test, Hypothesis Testing

| Item | Kind | Status | Where |
|---|---|---|---|
| The power of a hypothesis test is the probability of rejecting the null hypothesis when a particular alternative value of the parameter is … | definition | tagged | Power of a Test: “The **Power of a Test** is the probability that a [[Hypothesis Testing\\|hypothesis test]] rejects t…” |
| A one-sided z-test of a normal mean with known standard deviation rejects the null in favor of a larger mean when the sample mean exceeds t… | procedure | tagged | Power of a Test: “An upper-tailed test of $H_0: \mu = \mu_0$ at significance level $\alpha$, for a normal sample with…” |
| The mean of n independent normal observations is normally distributed with the population mean and standard deviation sigma divided by the … | fact | linked | Sample Mean: “For a random sample from a [[Normal Distribution\\|normal distribution]], the sample mean is exactly…” |
| The power of a z-test increases with a larger sample size, a smaller standard deviation, or a true mean farther from the null value in the … | fact | tagged | Power of a Test: “The power increases as the sample size $n$ grows, as $\sigma$ shrinks, as $\mu_1$ moves further fro…” |
| Lowering the significance level raises the critical value and therefore reduces the power of a test, all else equal. | fact | linked | Type II Error: “For a fixed sample size, lowering $\alpha$ raises the [[Critical Value\\|critical value]] and increa…” |
| A two-sided z-test at level alpha puts alpha/2 in each tail, so its upper critical value is larger than the one-sided one and it has less p… | procedure | linked | Critical Value: “Using $z_{0.025} = 1.960$, the two-sided value, gives a test whose significance level is 0.025, not…” |

</details>

<details><summary><code>masi-an-177</code> · answerable</summary>

Tagged pages: Link Function, Generalized Linear Model, Exponential Family

| Item | Kind | Status | Where |
|---|---|---|---|
| The canonical link is the link function that sets the linear predictor equal to the natural parameter θ of the exponential-family form f(y)… | definition | tagged | Link Function: “The canonical link of a distribution in the [[Exponential Family\\|exponential family]] is the link …” |
| The canonical link for the Poisson distribution is the log link, ln μ. | fact | tagged | Link Function: “The canonical links are the identity for the normal, the log for the Poisson, the logit for the bin…” |
| The canonical link for the gamma distribution is the inverse link, 1/μ (up to sign), not the log link commonly used in practice. | fact | tagged | Link Function: “The canonical links are the identity for the normal, the log for the Poisson, the logit for the bin…” |
| The canonical link for the binomial distribution is the logit link, ln[π/(1 − π)]. | fact | tagged | Link Function: “The canonical links are the identity for the normal, the log for the Poisson, the logit for the bin…” |
| The canonical link for the normal distribution is the identity link, μ. | fact | tagged | Link Function: “The canonical links are the identity for the normal, the log for the Poisson, the logit for the bin…” |
| The canonical link for the inverse Gaussian distribution is the inverse-square link, 1/μ² (up to a constant factor). | fact | tagged | Exponential Family: “\\| Inverse Gaussian \\| $\mu^3$ \\| estimated \\| $1/\mu^2$ \\|” |

</details>

<details><summary><code>masi-an-178</code> · gap</summary>

Tagged pages: Deviance, Generalized Linear Model

| Item | Kind | Status | Where |
|---|---|---|---|
| The saturated model has one parameter per observation, so its fitted values equal the observed responses and it attains the largest log-lik… | definition | tagged | Deviance: “The **Deviance** of a [[Generalized Linear Model]] measures how far the fitted model is from the sa…” |
| Adding a predictor to a model fitted by maximum likelihood cannot lower the maximized log-likelihood, because the smaller model is the spec… | fact | syllabus | Model Fit: “Adding a parameter to a model never raises its deviance.” |
| A better fit to the training data does not guarantee better prediction of new data, since a more flexible model can overfit. | fact | linked | Holdout Sample: “Training error always falls as terms are added. Holdout error falls, then **rises** once the model …” |
| The normal log-likelihood with known variance σ² is −(n/2)ln(2πσ²) − Σ(yᵢ − μᵢ)²/(2σ²). | formula | missing |  |
| Deviances can be used to compare models only when they share the same response distribution and data, since each is measured against that d… | fact | syllabus | Model Selection: “\\| Not nested, including models with different response distributions \\| AIC and BIC \\|” |

</details>

<details><summary><code>masi-an-179</code> · answerable</summary>

Tagged pages: Poisson Process, Poisson Distribution

| Item | Kind | Status | Where |
|---|---|---|---|
| In a Poisson process with rate λ, the number of events in an interval of length t has a Poisson distribution with mean λt. | fact | tagged | Poisson Process: “the number of events in any interval of length $t$ has a [[Poisson Distribution\\|Poisson distributi…” |
| A Poisson random variable with mean μ takes the value k with probability e^(−μ) μ^k / k!, so the probability of zero events is e^(−μ). | formula | tagged | Poisson Distribution: “$$P(X = k) = \frac{e^{-\lambda}\lambda^k}{k!}$$” |
| In a Poisson process with rate λ, the interarrival times are independent exponential random variables with mean 1/λ. | fact | tagged | Poisson Process: “The [[Interarrival Time\\|interarrival times]] $T_1, T_2, \ldots$ of a Poisson process are independe…” |
| The time of the nth event in a Poisson process is the sum of the first n interarrival times (a gamma random variable), with expected value … | fact | tagged | Poisson Process: “The time of the $n$th event, $S_n = T_1 + T_2 + \cdots + T_n$, is a sum of $n$ independent exponent…” |

</details>

<details><summary><code>masi-an-180</code> · answerable</summary>

Tagged pages: Maximum Likelihood Estimation, Exponential Distribution

| Item | Kind | Status | Where |
|---|---|---|---|
| An exponential distribution with mean θ has density f(x) = (1/θ)e^(−x/θ) for x > 0. | definition | tagged | Exponential Distribution: “$$f(x) = \frac{1}{\theta}\,e^{-x/\theta}$$” |
| The survival function of an exponential distribution with mean θ is P(X > x) = e^(−x/θ). | formula | tagged | Exponential Distribution: “$$P(X > x) = e^{-x/\theta}$$” |
| For a complete (uncensored, untruncated) sample from an exponential distribution, the maximum likelihood estimate of the mean θ is the samp… | fact | tagged | Maximum Likelihood Estimation (collapsed): “Setting the score function to 0 gives $\hat{\theta} = 20/5 = 4$, the sample mean.” |

</details>

Nothing here edits the vault. A gap is fixed from the syllabus reading, in general form — never by copying the question's own numbers onto the page — and the edited page is fact checked again (docs/verification.md).
