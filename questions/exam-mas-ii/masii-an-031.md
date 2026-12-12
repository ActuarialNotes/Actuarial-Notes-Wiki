---
id: "masii-an-031"
exam: "Exam MAS-II"
topic: "K-Means Clustering"
learning_objective: "Statistical Learning"
difficulty: medium
type: multiple-select
bloom: understand
wiki_link:
  - Concepts/K-Means+Clustering
answer: "B, D, E"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:7c1fd33bc6a58cd244a7af330495b50292fb37160da36847eb56fbe488894e4a
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-mas-ii/masii-an-031.md
---
Which of the following statements about $K$-means clustering are true?

Select every option that applies.

- A) The algorithm always finds the clustering with the smallest within-cluster variation
- B) The number of clusters $K$ must be chosen before the algorithm is run
- C) Rescaling one variable, such as from dollars to thousands of dollars, leaves the clusters unchanged
- D) Running the algorithm from different random starts can give different clusters
- E) No iteration of the algorithm increases the total within-cluster variation

## Explanation

$K$-means assigns each observation to one of $K$ clusters, chosen in advance, and alternates between computing each cluster's centroid and reassigning each observation to its nearest centroid. Each step can only lower the total within-cluster sum of squares, so it stops at a local minimum. The answer is **B, D and E**.

- **A** does not hold: the algorithm finds a local minimum, which depends on where it started. That is why it is run from several starts and the best result kept.
- **B** holds: $K$ is an input, not an output.
- **C** does not hold: the distances are Euclidean, so a variable measured on a larger scale dominates them. Variables are usually standardized first.
- **D** holds: the random initial assignment decides which local minimum is reached.
- **E** holds: both the centroid step and the reassignment step can only reduce the within-cluster variation or leave it unchanged.
