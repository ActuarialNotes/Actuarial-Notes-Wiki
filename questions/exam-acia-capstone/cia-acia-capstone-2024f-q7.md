---
id: "cia-acia-capstone-2024f-q7"
exam: "Exam ACIA-CAPSTONE"
topic: "K-Means Clustering"
learning_objective: "A5. Predictive analytics"
difficulty: medium
type: multi-part
no_solution: true
year: 2024
session: Fall
wiki_link:
  - Concepts/K-Means+Clustering
  - Concepts/Hierarchical+Clustering
  - Concepts/Clustering
  - Concepts/Unsupervised+Learning
points: 25
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-26
  last_checked_by: agent:validate-v1
  content_hash: sha256:fdfa90a2b0ca3113d9fb720b162454eadea414503ad4003446d229647311cd52
  sources:
    - "CIA ACIA Capstone Exam, September 2024 paper, Question 7, p.17-18, sha256:3f18b295e34b1604533198a9a5321f30f2cc09a7a63616e0ded87acd9ade16ca — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616952&fid=616953"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/cia-acia-capstone-2024f-q7.md
---

*Specialized Short-term Question 1*

Sarah, your actuarial manager, wants you, in your role as junior analyst, to investigate a dataset of individual car drivers, with the goal to classify the drivers according to their driving styles. To begin, you are given an excerpt of the dataset that consists of six observations with two features: the average speed denoted by $x_{1}$ and the corresponding acceleration and braking pattern denoted by $x_{2}$. The data are provided in the following table.

| Driver ID | $x_{1}$ (in $\mathrm{km}/\mathrm{h}$) | $x_{2}$ (in $\mathrm{m}/\mathrm{s}^{2}$) | $x_{1}$ (standardized) | $x_{2}$ (standardized) |
|---|---|---|---|---|
| 1 | 62 | 1.4 | –0.19 | 1.03 |
| 2 | 55 | 1.1 | –0.66 | 0.79 |
| 3 | 82 | 1.3 | 1.16 | –1.14 |
| 4 | 40 | –0.7 | 1.41 | –0.66 |
| 5 | 65 | 1.2 | 0.01 | 0.87 |
| 6 | 81 | –1.0 | 1.09 | –0.90 |

As an attempt to discover subgroups in the dataset, you consider two clustering algorithms: k– means clustering and hierarchical clustering. In all situations, the Euclidean distance is used as the distance (or dissimilarity) measure.

## Part a (5 points)

The dataset above provides both the observed (unstandardized) and the standardized features. Sarah told you that both features $x_{1}$ and $x_{2}$ are equally important in your analysis. Provide a 100-word recommendation with justification on whether the clustering should be applied on the unstandardized or standardized features. Please use the Brightspace textbox to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part b (8 points)

Sarah has asked you to perform a k–means clustering using the standardized features and three clusters (i.e., $k = 3$). Assuming that the current means of clusters are $(-0.5,1)$, (0,0) and (0.5,1), she wants you to find the mean in the next iteration of the k– means clustering algorithm. Specifically, you are asked to report the cluster labels for each of the six observations based on the current cluster means and obtain the updated cluster means accordingly. Complete the "Calculations (b)" spreadsheet to find the cluster labels and the updated cluster means (see the Excel workbook "Sept 2024 ACIA-C, Short-Term Question 1.xlsx"). Submit your answer by uploading the completed Excel file.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part c (3 points)

Another common clustering method is hierarchical clustering. The figure below shows the dendrogram (i.e., a tree-based representation of the observations) for the six observations using the complete linkage method on standardized features. Prepare a 100- word note explaining the meaning of a dendrogram's height value. Please use the Brightspace textbox to provide your answer. Note: To see the figure more clearly, please right-click on the image and select "Open Image in New Tab" to view a larger high-resolution image.

![Exhibit, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-acia-capstone-2024f-q7-1.png)

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part d (5 points)

Sarah asks you to recommend an appropriate value for the number of clusters based on the dendrogram in Part C (above). Prepare a 100-word email to Sarah justifying your recommendation and indicating the group members for each cluster. Please use the Brightspace textbox to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part e (4 points)

Your peer, who is not familiar with clustering methods, is inquiring about the differences between the two clustering methods (i.e., k–means clustering and hierarchical clustering). Write a 100-word note highlighting two differences between these two clustering methods. Please use the Brightspace textbox to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.
