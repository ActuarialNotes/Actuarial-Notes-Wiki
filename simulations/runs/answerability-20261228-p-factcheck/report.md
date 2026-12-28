# Answerability: Exam P-1 (SOA)

Run `answerability-20261228-p-factcheck` · 5 questions checked of 5 attempted · cost $0.21

Each question's official solution was broken into the knowledge it uses (by a model that saw no study page), and each item was looked for on the pages the vault gives for the question. An item counts as taught only if a quote of the teaching passage is really on the page; the check is done in code. *Answerable* is necessary, not sufficient: a page can hold the formula and still not teach it well.

| Verdict | Questions | Share |
|---|---|---|
| **Answerable** — everything taught on a tagged page, one link away, on the exam's syllabus or on a prerequisite exam's page | 5 | 100% |
| **Untagged** — everything is in the vault, but some of it on a page neither tagged nor linked | 0 | 0% |
| **Gap** — something the solution uses is taught on no page | 0 | 0% |

Requirements: 17 — tagged 14 (82%), linked 1 (6%), syllabus 2 (12%), prerequisite 0 (0%), elsewhere 0 (0%), missing 0 (0%)
Not checked: 9 off syllabus.

## By sitting

A paper whose gaps far outrun the rest may test a reading the syllabus has since dropped.

| Sitting | Questions | Answerable | Untagged | Gap |
|---|---|---|---|---|
| Undated (samples and the vault's own) | 5 | 5 | 0 | 0 (0%) |

## Gaps, by the page that should teach them

Ranked by how many questions each page's gaps cost. The page is the one named for the item's concept; "no page" means the vault has no page by that name.

No gaps found.
## Tagging and linking gaps

The vault teaches what these questions need, but on a page the question isn't tagged with and its tagged pages don't link to. Adding the page to the question's `wiki_link` (or linking it from the tagged page) puts it in reach.

None.

## Taught only in a collapsed section

The passage that teaches these items sits inside a folded callout (a worked example, a table behind a toggle). A reader who skims never opens it.

| Page | Questions | Items |
|---|---|---|
| Permutation | 1 | By the multiplication principle, when a task is done in successive stages, the … |

## Every question

<details><summary><code>p-an-015</code> · answerable</summary>

Tagged pages: Order Statistics

| Item | Kind | Status | Where |
|---|---|---|---|
| The cumulative distribution function F(t) gives the probability that a random variable is at most t. | definition | syllabus | Cumulative Distribution Function (CDF): “A **Cumulative Distribution Function (CDF)** is the function that gives, for each $x$, the [[Probab…” |
| For n independent and identically distributed random variables, the maximum has CDF P(X_(n) ≤ x) = F(x)^n, since the maximum is at most x e… | formula | tagged | Order Statistics: “The maximum is at most $x$ exactly when every observation is at most $x$” |
| For independent random variables, the probability that all of them satisfy their respective conditions is the product of the individual pro… | fact | linked | Independent Random Variables: “Then the probability that a condition on $X$ and a condition on $Y$ both hold is the product of the…” |
| The probability that a continuous random variable falls in an interval (a, b] is F(b) − F(a). | formula | syllabus | Cumulative Distribution Function (CDF): “The probability that $X$ falls in an interval is how much the CDF grows across it:” |
| The probability of event A occurring without event B is P(A ∩ B') = P(A) − P(A ∩ B). | formula | tagged | Order Statistics: “$$P(X_{(1)} > x,\ X_{(n)} \le y) = [F(y) - F(x)]^n$$ … Taking this away from $P(X_{(n)} \le y) = [F…” |

</details>

<details><summary><code>p-an-020</code> · answerable</summary>

Tagged pages: Permutation

| Item | Kind | Status | Where |
|---|---|---|---|
| The number of ways to arrange n distinct objects in a row is n!. | formula | tagged | Permutation: “When all $n$ objects are arranged, $k = n$ and the number of permutations is … $${}_{n}P_{n} = n!$$” |
| The number of outcomes satisfying a condition equals the total number of outcomes minus the number that do not satisfy it. | fact | tagged | Permutation: “The arrangements that have a property and the ones that do not together make up all the arrangement…” |
| To count arrangements in which certain objects must be adjacent, treat them as a single block and arrange the block together with the remai… | procedure | tagged | Permutation: “When $k$ particular objects must be adjacent, glue them into a single block. The block and the othe…” |
| By the multiplication principle, when a task is done in successive stages, the total number of ways is the product of the number of ways at… | fact | tagged | Permutation (collapsed): “Any of the 10 runners could win gold. Once gold is awarded, there are 9 remaining runners who could…” |

</details>

<details><summary><code>p-an-021</code> · answerable</summary>

Tagged pages: Permutation

| Item | Kind | Status | Where |
|---|---|---|---|
| The number of distinct arrangements of n objects in a line, where groups of n_1, n_2, ..., n_k objects are identical, is the multinomial co… | formula | tagged | Permutation: “$$\frac{n!}{n_1!\, n_2! \cdots n_r!}$$” |
| To count the outcomes that satisfy a restriction, subtract the number of outcomes that violate it from the total number of unrestricted out… | procedure | tagged | Permutation: “$$\text{without} = \text{total} - \text{with}$$” |

</details>

<details><summary><code>p-an-022</code> · answerable</summary>

Tagged pages: Median, Probability Density Function (PDF), Cumulative Distribution Function (CDF)

| Item | Kind | Status | Where |
|---|---|---|---|
| The cumulative distribution function of a continuous random variable is the integral of its density from the lower end of the support up to… | formula | tagged | Cumulative Distribution Function (CDF): “$$F(x) = \int_{-\infty}^{x} f(t)\,dt$$” |
| The median of a continuous random variable is the value m at which the cumulative distribution function equals 0.5, so that F(m) = 0.5. | definition | tagged | Median: “For a [[Continuous Random Variable\\|continuous]] $X$ with [[Cumulative Distribution Function (CDF)\…” |

</details>

<details><summary><code>p-an-023</code> · answerable</summary>

Tagged pages: Median, Deductible, Benefit Limit

| Item | Kind | Status | Where |
|---|---|---|---|
| Under an ordinary deductible d, the insurer's payment per loss X is max(X − d, 0), so losses at or below the deductible are paid as 0. | formula | tagged | Deductible: “If the loss is at most $d$, the insurer pays nothing, and above $d$ it pays the excess $X - d$.” |
| When the insurer's payment is capped at a maximum u, the payment is the lesser of u and the amount otherwise payable, giving min(max(X − d,… | formula | tagged | Benefit Limit: “The deductible comes off first, the coinsurance percentage applies to the rest, and $u$ caps the re…” |
| The median of a continuous distribution is the value m at which the probability of being at or below m is one half. | definition | tagged | Median: “A **Median** of a [[Random Variable\\|random variable]] $X$ is its 50th [[Percentile\\|percentile]], …” |
| Percentiles, including the median, are preserved under a nondecreasing continuous transformation, so the median of g(X) equals g applied to… | fact | tagged | Median: “If $g$ is a non-decreasing function, the value of $g$ at the median of $X$ is the median of $g(X)$:” |

</details>

Nothing here edits the vault. A gap is fixed from the syllabus reading, in general form — never by copying the question's own numbers onto the page — and the edited page is fact checked again (docs/verification.md).
