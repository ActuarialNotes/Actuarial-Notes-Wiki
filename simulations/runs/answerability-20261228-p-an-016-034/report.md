# Answerability: Exam P-1 (SOA)

Run `answerability-20261228-p-an-016-034` · 19 questions checked of 19 attempted · cost $0.52

Each question's official solution was broken into the knowledge it uses (by a model that saw no study page), and each item was looked for on the pages the vault gives for the question. An item counts as taught only if a quote of the teaching passage is really on the page; the check is done in code. *Answerable* is necessary, not sufficient: a page can hold the formula and still not teach it well.

| Verdict | Questions | Share |
|---|---|---|
| **Answerable** — everything taught on a tagged page, one link away, on the exam's syllabus or on a prerequisite exam's page | 14 | 74% |
| **Untagged** — everything is in the vault, but some of it on a page neither tagged nor linked | 2 | 11% |
| **Gap** — something the solution uses is taught on no page | 3 | 16% |

Requirements: 54 — tagged 42 (78%), linked 5 (9%), syllabus 2 (4%), prerequisite 0 (0%), elsewhere 2 (4%), missing 3 (6%)
Not checked: 9 off syllabus.

## By sitting

A paper whose gaps far outrun the rest may test a reading the syllabus has since dropped.

| Sitting | Questions | Answerable | Untagged | Gap |
|---|---|---|---|---|
| Undated (samples and the vault's own) | 19 | 14 | 2 | 3 (16%) |

## Gaps, by the page that should teach them

Ranked by how many questions each page's gaps cost. The page is the one named for the item's concept; "no page" means the vault has no page by that name.

### `Concepts/Sample Space.md` — 2 question(s)

- `p-an-018` (definition): A sample space is a set of outcomes of an experiment that are mutually exclusive (no two can occur together) and collectively exhaustive (every possible result is one of them). — *the locator quoted text that isn't on the page:* “The outcomes of a sample space must be - **[[Mutually Exclusive Events\|mutually exclusive]]**: no two outcomes can occ…”
- `p-an-019` (definition): The sample space of a random experiment is the set of all possible outcomes, each listed once, and in a sequential experiment with a stopping rule each outcome is a complete sequence that ends when the rule is met (at the target event or at the trial limit), so sequences can differ in length.

### `Concepts/Accounting Principles.md` — 1 question(s)

- `p-an-021` (fact): The number of outcomes that do not have a given property equals the total number of outcomes minus the number that have it (complement rule for counting).

## Tagging and linking gaps

The vault teaches what these questions need, but on a page the question isn't tagged with and its tagged pages don't link to. Adding the page to the question's `wiki_link` (or linking it from the tagged page) puts it in reach.

| Question | Pages that teach what it needs |
|---|---|
| `p-an-020` | Probability Rules |
| `p-an-031` | Transformations of Random Variables |

## Taught only in a collapsed section

The passage that teaches these items sits inside a folded callout (a worked example, a table behind a toggle). A reader who skims never opens it.

| Page | Questions | Items |
|---|---|---|
| Permutation | 1 | If a task is done in successive stages, the total number of ways is the product… |

## Every question

<details><summary><code>p-an-016</code> · answerable</summary>

Tagged pages: Set

| Item | Kind | Status | Where |
|---|---|---|---|
| The complement of a set A, written A^c, is the set of all elements of the sample space (universal set) that are not in A. | definition | tagged | Set: “The **complement** of a set $E$ inside a larger set $S$ is the set of everything in $S$ that is not…” |
| The intersection of sets A and B, written A ∩ B, is the set of elements that belong to both A and B. | definition | tagged | Set: “The **intersection** of $E$ and $F$ is the set of everything in both. It is written” |

</details>

<details><summary><code>p-an-017</code> · answerable</summary>

Tagged pages: Set, Inclusion-Exclusion Principle

| Item | Kind | Status | Where |
|---|---|---|---|
| The elements in neither of two sets form the complement of their union, so the size of the union equals the total size minus the number in … | fact | linked | Set Operations: “The first law makes "neither $E$ nor $F$" the complement of "$E$ or $F$", so the probability that n…” |
| By inclusion-exclusion, \|A ∪ B\| = \|A\| + \|B\| − \|A ∩ B\|, because adding the two set sizes counts the overlap twice. | formula | tagged | Inclusion-Exclusion Principle: “The same formula counts the elements of a union of sets, with $\\|E\\|$ in place of $P(E)$.” |
| The number of elements in exactly one of two sets is the size of their union minus the size of their intersection, \|A ∪ B\| − \|A ∩ B\|. | formula | linked | Probability Addition Rule: “The event that exactly one of $E$ and $F$ occurs is the union with the intersection taken out. Its …” |

</details>

<details><summary><code>p-an-018</code> · gap</summary>

Tagged pages: Sample Space, Mutually Exclusive Events

| Item | Kind | Status | Where |
|---|---|---|---|
| A sample space is a set of outcomes of an experiment that are mutually exclusive (no two can occur together) and collectively exhaustive (e… | definition | missing |  |

</details>

<details><summary><code>p-an-019</code> · gap</summary>

Tagged pages: Sample Space

| Item | Kind | Status | Where |
|---|---|---|---|
| The sample space of a random experiment is the set of all possible outcomes, each listed once, and in a sequential experiment with a stoppi… | definition | missing |  |

</details>

<details><summary><code>p-an-020</code> · untagged</summary>

Tagged pages: Permutation

| Item | Kind | Status | Where |
|---|---|---|---|
| The number of ways to arrange n distinct objects in a row is n! = n(n−1)⋯2·1. | formula | tagged | Permutation: “$n!$, read "$n$ factorial", is $n \times (n-1) \times \cdots \times 2 \times 1$, with $0! = 1$.” |
| To count the outcomes that do not have a property, subtract the number of outcomes that have it from the total number of outcomes. | procedure | elsewhere | Probability Rules: “Read the other way, $P(E) = 1 - P(E^c)$. This is the faster route whenever the complement has fewer…” |
| To count arrangements in which certain objects must be adjacent, treat them as a single block and arrange the block together with the remai… | procedure | tagged | Permutation: “When $k$ particular objects must be adjacent, glue them into a single block. The block and the othe…” |
| If a task is done in successive stages, the total number of ways is the product of the number of ways at each stage, such as arranging the … | fact | tagged | Permutation (collapsed): “Any of the 10 runners could win gold. Once gold is awarded, there are 9 remaining runners who could…” |

</details>

<details><summary><code>p-an-021</code> · gap</summary>

Tagged pages: Permutation

| Item | Kind | Status | Where |
|---|---|---|---|
| The number of distinct arrangements of n objects in a line, where groups of n1, n2, ..., nk objects are identical, is n!/(n1! n2! ... nk!). | formula | tagged | Permutation: “$$\frac{n!}{n_1!\, n_2! \cdots n_r!}$$” |
| The number of outcomes that do not have a given property equals the total number of outcomes minus the number that have it (complement rule… | fact | missing |  |

</details>

<details><summary><code>p-an-022</code> · answerable</summary>

Tagged pages: Median, Probability Density Function (PDF), Cumulative Distribution Function (CDF)

| Item | Kind | Status | Where |
|---|---|---|---|
| The cumulative distribution function of a continuous random variable is the integral of its density from the lower end of the support up to… | formula | tagged | Cumulative Distribution Function (CDF): “For a [[Continuous Random Variable\\|continuous random variable]] with [[Probability Density Functio…” |
| The median of a continuous random variable is the value m at which the cumulative distribution function equals 0.5, so that half the probab… | definition | tagged | Median: “A **Median** of a [[Random Variable\\|random variable]] $X$ is its 50th [[Percentile\\|percentile]], …” |

</details>

<details><summary><code>p-an-023</code> · answerable</summary>

Tagged pages: Median, Deductible, Benefit Limit

| Item | Kind | Status | Where |
|---|---|---|---|
| The median of a continuous distribution is the value m such that the probability of being at or below m is one half. | definition | tagged | Median: “A **Median** of a [[Random Variable\\|random variable]] $X$ is its 50th [[Percentile\\|percentile]], …” |
| With an ordinary deductible d, the insurer's payment per loss on a loss X is max(X − d, 0), so losses at or below the deductible pay 0. | formula | tagged | Deductible: “If the loss is at most $d$, the insurer pays nothing, and above $d$ it pays the excess $X - d$.” |
| With a deductible d and a maximum payment u, the payment per loss is min(max(X − d, 0), u), so the maximum is first reached at a loss of d … | formula | tagged | Benefit Limit: “With coinsurance, the payment reaches $u$ at the loss $d + u/\alpha$, not $d + u$.” |
| If g is a nondecreasing function, a percentile (including the median) of g(X) equals g applied to the same percentile of X, a property that… | fact | tagged | Median: “If $g$ is a non-decreasing function, the value of $g$ at the median of $X$ is the median of $g(X)$:” |

</details>

<details><summary><code>p-an-024</code> · answerable</summary>

Tagged pages: Policyholder, Loss Random Variable, Deductible, Benefit Limit

| Item | Kind | Status | Where |
|---|---|---|---|
| Under an ordinary deductible d, the insurer pays nothing on a loss at or below d and pays the loss minus d on a loss above d. | formula | tagged | Deductible: “If the loss is at most $d$, the insurer pays nothing, and above $d$ it pays the excess $X - d$.” |
| A maximum payment (policy limit) caps the amount the insurer pays on a loss, so any excess of the loss over the deductible beyond that cap … | definition | tagged | Benefit Limit: “The insured keeps the part of the loss above the limit, $(X - u)_+$.” |
| The amount of a loss retained by the policyholder equals the loss minus the insurer's payment, which includes both the part below the deduc… | formula | tagged | Policyholder: “3. everything above the loss at which the limit is reached.” |
| The expected value of a function of a discrete random variable is the sum of the function's value at each outcome multiplied by that outcom… | formula | syllabus | Expected Value: “The expected value of a function $g(X)$ weights each value of $g$ by the probability of the $x$ tha…” |

</details>

<details><summary><code>p-an-025</code> · answerable</summary>

Tagged pages: Policyholder, Coinsurance Percentage, Deductible

| Item | Kind | Status | Where |
|---|---|---|---|
| An ordinary deductible is the amount of loss the policyholder pays in full before the insurer begins to pay anything. | definition | tagged | Deductible: “A **Deductible** is the initial amount of a loss that the policyholder must pay before insurance co…” |
| With deductible d and coinsurance percentage α, the insurer pays α(X − d) on a loss X that exceeds d, and nothing otherwise. | formula | tagged | Coinsurance Percentage: “$$Y = \alpha\,(X - d)_+$$” |
| The policyholder's payment is the total loss minus the insurer's payment, which for a loss above the deductible equals the deductible plus … | fact | tagged | Coinsurance Percentage: “The insured pays the deductible and the remaining share $1 - \alpha$ of the excess.” |

</details>

<details><summary><code>p-an-026</code> · answerable</summary>

Tagged pages: Axioms of Probability, Probability Addition Rule

| Item | Kind | Status | Where |
|---|---|---|---|
| The addition rule states that P(A ∪ B) = P(A) + P(B) − P(A ∩ B). | formula | tagged | Probability Addition Rule: “$$P(E \cup F) = P(E) + P(F) - P(E \cap F)$$” |
| The probability of any event, including a union of events, is at most 1. | fact | tagged | Axioms of Probability: “$$0 \leq P(E) \leq 1$$” |
| The probability of an intersection of two events cannot exceed the probability of either event, because the intersection is a subset of eac… | fact | tagged | Probability Addition Rule: “The intersection lies inside both events, so its probability is at most the smaller of $P(E)$ and $…” |
| The product rule P(A ∩ B) = P(A)P(B) holds only when A and B are independent, so independence cannot be assumed unless it is given or estab… | fact | linked | Independent Events: “$$P(E \cap F) = P(E)\,P(F)$$” |
| Mutually exclusive events cannot occur together, so their intersection has probability zero and the probability of their union is the sum o… | definition | tagged | Probability Addition Rule: “When $E$ and $F$ are [[Mutually Exclusive Events\\|mutually exclusive]], $P(E \cap F) = 0$ and the r…” |
| One event implies another only if it is a subset of it, and having a smaller probability than the other event does not by itself establish … | fact | tagged | Axioms of Probability: “If every outcome of an event $E$ is also in an event $F$, $E \subseteq F$, then” |

</details>

<details><summary><code>p-an-027</code> · answerable</summary>

Tagged pages: Claim, Variance, Standard Deviation

| Item | Kind | Status | Where |
|---|---|---|---|
| The expected value of a function of a discrete random variable is the sum of the function's value at each outcome times the probability of … | formula | linked | Expected Value: “$$E[g(X)] = \sum_x g(x)\,f(x)$$” |
| The variance of a random variable equals its second moment minus the square of its mean, Var(X) = E[X^2] - (E[X])^2. | formula | tagged | Variance: “$$\text{Var}(X) = E[X^2] - (E[X])^2$$” |
| The standard deviation of a random variable is the square root of its variance. | definition | tagged | Standard Deviation: “A **Standard Deviation** is the positive square root of the [[Variance\\|variance]] of a [[Random Va…” |
| For an aggregate loss S that sums N independent, identically distributed claim amounts X that are independent of N, Var(S) = E[N] Var(X) + … | formula | tagged | Claim: “$$\text{Var}(S) = E[N]\,\text{Var}(X) + \text{Var}(N)\,E[X]^2$$” |

</details>

<details><summary><code>p-an-028</code> · answerable</summary>

Tagged pages: Coefficient of Variation, Expected Value, Standard Deviation

| Item | Kind | Status | Where |
|---|---|---|---|
| The coefficient of variation of a random variable is its standard deviation divided by its mean. | definition | tagged | Coefficient of Variation: “A **Coefficient of Variation** is the [[Standard Deviation\\|standard deviation]] of a [[Random Vari…” |
| Expectation is linear, so E[aX + b] = aE[X] + b for constants a and b. | fact | tagged | Expected Value: “$$E[aX + bY + c] = aE[X] + bE[Y] + c$$” |
| For constants a and b, SD(aX + b) = \|a\| SD(X), since adding a constant does not change spread and multiplying by a constant scales it. | fact | tagged | Standard Deviation: “$$\sigma(aX + b) = \\|a\\|\,\sigma(X)$$” |

</details>

<details><summary><code>p-an-029</code> · answerable</summary>

Tagged pages: Discrete Mathematics

| Item | Kind | Status | Where |
|---|---|---|---|
| A conditional statement "if P then Q" is false only when P is true and Q is false, so it places no restriction on cases where P is false or… | fact | tagged | Discrete Mathematics: “The statement fails only when $E$ occurs and $F$ does not.” |
| A conditional "if P then Q" is logically equivalent to its contrapositive "if not Q then not P". | fact | tagged | Discrete Mathematics: “Its **contrapositive**, "if not $F$, then not $E$", is the same statement, $F^c \subseteq E^c$.” |
| The converse "if Q then P" is not logically equivalent to the conditional "if P then Q", so the conditional cannot be tested by testing its… | fact | tagged | Discrete Mathematics: “"If flood, then fire" does not mean "if fire, then flood".” |

</details>

<details><summary><code>p-an-030</code> · answerable</summary>

Tagged pages: Event, Sample Space

| Item | Kind | Status | Where |
|---|---|---|---|
| An event is a set of outcomes of an experiment, consisting of every outcome that satisfies the event's description. | definition | tagged | Event: “An **Event** is a set of outcomes of an experiment.” |
| The union "E or F" of two events is the set of outcomes that are in E, in F, or in both. | definition | tagged | Event: “\\| $E$ or $F$ \\| $E \cup F$ \\| in $E$, in $F$, or in both \\|” |
| The number of outcomes in a union of two events equals the number in the first plus the number in the second minus the number in their inte… | formula | syllabus | Inclusion-Exclusion Principle: “The same formula counts the elements of a union of sets, with $\\|E\\|$ in place of $P(E)$.” |

</details>

<details><summary><code>p-an-031</code> · untagged</summary>

Tagged pages: Inflation, Cumulative Distribution Function (CDF)

| Item | Kind | Status | Where |
|---|---|---|---|
| Under a constant annual rate of increase r, a cost X today becomes (1+r)^n X after n years, because the increases compound multiplicatively. | formula | tagged | Inflation: “Over $n$ years at a compound rate $r$, every loss is multiplied by $(1 + r)^n$.” |
| For a random variable Y = cX with c > 0, P(Y > y) = P(X > y/c), so scaling changes the threshold applied to X rather than multiplying the p… | fact | elsewhere | Transformations of Random Variables: “For $Y = cX$ with $c > 0$, $P(cX > y) = P(X > y/c)$.” |

</details>

<details><summary><code>p-an-032</code> · answerable</summary>

Tagged pages: Joint Cumulative Distribution Function

| Item | Kind | Status | Where |
|---|---|---|---|
| The joint cumulative distribution function of two random variables is F(x, y) = P(X ≤ x, Y ≤ y). | definition | tagged | Joint Cumulative Distribution Function: “A **Joint Cumulative Distribution Function** of [[Random Variable\\|random variables]] $X$ and $Y$ g…” |
| The probability of a rectangle is P(a < X ≤ b, c < Y ≤ d) = F(b, d) − F(a, d) − F(b, c) + F(a, c). | formula | tagged | Joint Cumulative Distribution Function: “P(a < X \le b,\ c < Y \le d) \\ & = F(b, d) - F(a, d) \\ & \quad - F(b, c) + F(a, c)” |

</details>

<details><summary><code>p-an-033</code> · answerable</summary>

Tagged pages: Loss Random Variable, Deductible, Coinsurance Percentage

| Item | Kind | Status | Where |
|---|---|---|---|
| Under an ordinary deductible, the insurer pays nothing for a loss at or below the deductible and bases its payment on only the part of a la… | definition | tagged | Loss Random Variable: “Losses at or below the deductible produce no payment, and larger losses are reduced by $d$.” |

</details>

<details><summary><code>p-an-034</code> · answerable</summary>

Tagged pages: Multivariate Distribution, Conditional Probability

| Item | Kind | Status | Where |
|---|---|---|---|
| The conditional probability of A given B is P(A and B) divided by P(B), where P(B) > 0. | definition | tagged | Conditional Probability: “$$P(E \mid F) = \frac{P(E \cap F)}{P(F)}$$” |
| For n independent trials with k categories of probabilities p_1, ..., p_k, the probability of counts n_1, ..., n_k summing to n is n!/(n_1!… | formula | tagged | Multivariate Distribution: “& = \frac{n!}{n_1! \cdots n_k!}\,p_1^{n_1} \cdots p_k^{n_k}” |
| The number of successes in n independent trials with success probability p equals x with probability C(n, x) p^x (1-p)^(n-x). | formula | linked | Binomial Distribution: “$$P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}$$” |
| In a multinomial distribution, the count in any single category is binomial with n trials and that category's probability. | fact | tagged | Multivariate Distribution: “On its own, each count $N_i$ is binomial with $n$ trials and probability $p_i$.” |

</details>

Nothing here edits the vault. A gap is fixed from the syllabus reading, in general form — never by copying the question's own numbers onto the page — and the edited page is fact checked again (docs/verification.md).
