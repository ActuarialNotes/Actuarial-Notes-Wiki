---
Title: "Measuring Geopolitical Risk"
Authors: "Dario Caldara and Matteo Iacoviello"
Publisher: "American Economic Review"
Year: "2022"
date: "2022"
Type: "Paper"
Topics: "Geopolitical risk"
Available from: "[matteoiacoviello.com](https://www.matteoiacoviello.com/gpr_files/GPR_PAPER.pdf)"
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:939416a40f73596b2012bec57e536960d93b8fed8263f9fe3303a6efa3317fce
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Resources/Papers/Measuring Geopolitical Risk (Caldara and Iacoviello - 2022).md
---
![[Measuring Geopolitical Risk (Caldara and Iacoviello - 2022) - Cover.svg]]

This paper builds the geopolitical risk (GPR) index, a measure of adverse geopolitical events and associated risks based on newspaper coverage. It was published in the American Economic Review 112(4), April 2022, pages 1194–1225. The authors, both at the Board of Governors of the Federal Reserve, define geopolitical risk, count the share of articles that discuss it, and check the index against other measures. They then estimate how it relates to investment, employment, stock prices, economic disasters and the investment of individual firms.

## Abstract and introduction
- The index spikes around the two world wars, at the beginning of the Korean War, during the Cuban Missile Crisis, and after 9/11.
- Higher geopolitical risk foreshadows lower investment and employment, and is associated with higher disaster probability and larger downside risks.
- The adverse consequences are driven by both the threat and the realization of adverse geopolitical events.
- In a 2017 Gallup survey of more than 1,000 investors, 75 percent of respondents expressed worries about the economic impact of military and diplomatic conflicts.

## I Construction of the GPR Indices
- A Definition of Geopolitical Risk
    - Geopolitical risk is "the threat, realization, and escalation of adverse events associated with wars, terrorism, and any tensions among states and political actors that affect the peaceful course of international relations". Compare [[Political Risk|political risk]].
    - The authors call this a slight abuse of the word "risk", because the definition covers events that have happened as well as threats.
- B Measurement
    - The sample is about 25 million news articles from the print editions of leading English-language newspapers since 1900.
    - The index counts, each month, the articles discussing rising geopolitical risks, divided by the total number of published articles.
    - The search uses a dictionary: two words or phrases whose joint occurrence likely indicates an adverse event, with a list of excluded words (such as "movie" and "anniversary") to reduce false positives.
    - Table 1 gives eight categories and their contribution to the index over the full sample. Threats: war threats (13.5 percent), peace threats (3.5), military buildup (23.5), nuclear threats (10.1) and terrorist threats (2.7). Acts: beginning of war (18.8), escalation of war (19.6) and terrorist acts (8.3).
- C The Recent GPR Index
    - It starts in 1985 and uses 10 newspapers: six from the US, three from the United Kingdom and one from Canada. A daily version is also built.
    - It is normalized to 100 over 1985–2019. Its mean shifts upwards after the 9/11 attacks.
- D The Historical GPR Index
    - It starts in 1900 and uses three newspapers: the Chicago Tribune, the New York Times and the Washington Post.
    - Its [[Correlation|correlation]] with the recent index is 0.95 where the two overlap. Its highest readings coincide with the two world wars.
- E Geopolitical Threats and Geopolitical Acts
    - The geopolitical threats (GPT) index uses categories 1 to 5, and the geopolitical acts (GPA) index categories 6 to 8. Their correlation is 0.59 over the full sample and 0.45 from 1985 onward.
    - The Berlin Crisis and the Cuban Missile Crisis show as spikes in threats that did not lead to wars.

## II Validation of the Index
- A Plausibility
    - The five largest shocks since 1900 are the beginning of both world wars, 9/11, Pearl Harbor and the onset of the Korean War (Table 2).
    - The authors compare the index with a "narrative" index, built by reading and scoring 44,000 front pages of the New York Times from 1900 through 2019. The correlation is 0.86.
    - Country-specific indices count articles that mention geopolitical terms and also the country, its capital or its main city. They are built from three US newspapers, so they capture the US perspective.
- B Comparison with Related Economic and Geopolitical Data
    - The index has a correlation of 0.29 with news about US military spending and 0.82 with worldwide deaths from conflicts.
    - Compared with the VIX and the economic policy uncertainty (EPU) index, it appears to capture events that are less likely to have an economic origin.
    - Macroeconomic, financial and uncertainty developments do not Granger cause the index.
- C Additional Checks
    - The index has a correlation of 0.93, at an annual frequency, with an index built by people reading and coding more than 7,000 articles.
    - The correlation between the indices from non-US and US newspapers is 0.88.

## III VAR Evidence on the Effects of Geopolitical Risk
- A Aggregate Economic Effects
    - The model is a structural vector autoregression (VAR) with eight variables, estimated on quarterly US data from 1986:I through 2019:IV.
    - After a shock of two standard deviations to the index, fixed investment bottoms out at −1.5 percent after about one year, and hours worked decline 0.6 percent one year after the shock.
    - Stock prices, oil prices and the two-year Treasury yield also fall, and the VIX rises for a short time.
- B Acts and Threats
    - Shocks to acts and to threats induce similar declines in investment and hours, though the effects of acts are more persistent.
    - Threats alone have contractionary effects, even when they are not realized.
    - The authors note that the results may depend on the country and period. Apart from 9/11, most adverse events in the sample did not directly hit the United States.

## IV Tail Effects of Geopolitical Risk
- The data are annual, for 26 countries from 1900 to 2019.
- A Effects on Disaster Probability
    - In the simplest specification, a one standard deviation increase in global geopolitical risk increases the probability of an economic disaster by 18 percentage points. The share of disaster events in the sample is 17 percent.
    - After controlling for global factors, a one standard deviation rise in country-specific risk increases the disaster probability by 9 percentage points.
    - When dummies for the two world wars are added, the global index is no longer statistically significant, but country-specific risk remains so.
- B Quantile Effects of Geopolitical Risk
    - Quantile regressions relate country-specific risk to the distribution of growth one year ahead. The tenth-quantile decline in GDP growth is four times larger than the [[Ordinary Least Squares|ordinary least squares]] effect.
    - Total factor productivity growth becomes more uncertain in both tails, and the risk of a large military buildup rises.

## V Geopolitical Risk and Firm-Level Investment
- A Measuring Geopolitical Risk across Firms and Industries
    - A firm's geopolitical risk is split into aggregate, industry and idiosyncratic components.
    - Industry exposure comes from regressing daily returns in 49 industry groups on changes in the daily index. Shipping and transportation are among the exposed industries. Precious metals, petroleum and defense are among those with negative exposure.
    - Firm-level risk counts mentions of "risk" words within ten words of "geopolitical" words in the quarterly earnings calls of US-listed firms, from 2005:I through 2019:IV.
- B Dynamic Effects of Industry-Specific Geopolitical Risk
    - In the first year after a shock of two standard deviations, investment falls about 1 percentage point more at a firm in an exposed industry than at a nonexposed one.
- C Dynamic Effects of Firm-Specific Geopolitical Risk
    - After an increase of two standard deviations in firm-level risk, investment declines more than 1 percent at the trough and stays below the baseline for up to one year.
- D Summary of Firm-Level Evidence
    - Effects on investment vary with the industry of operation and with firm-specific risks.

## VI Conclusions
- The authors caution that their analysis is limited to past events, and that future geopolitical risks could take different forms and have different economic effects.
- They suggest three areas for research: extending the measure to other sources such as foreign-language publications, the international ramifications of geopolitical risks, and the causes of conflict.

## References

## Sources
- [Measuring Geopolitical Risk (Caldara and Iacoviello, American Economic Review, 2022)](https://www.matteoiacoviello.com/gpr_files/GPR_PAPER.pdf) — the authors' copy of the journal article, 32 pages: the citation from its first page, the headings, and the points under them (read 2026-12-30, sha256 `61b51d1133e012a0…` of the PDF). The abstract and introduction have no heading in the article. The paper gives the period of the VAR models as 1985 to 2019 in its introduction and 1986:I through 2019:IV in section III.A, followed here. Section II.A refers to the table of largest shocks as Table 4; it is printed as Table 2.
- [Geopolitical Risk (GPR) Index](https://www.matteoiacoviello.com/gpr.htm) — the authors' page for the index, which confirms the citation: April 2022, 112(4), pages 1194-1225 (read 2026-12-30)
