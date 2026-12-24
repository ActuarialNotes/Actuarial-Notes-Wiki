---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:c98d01147bd3fe11f9863ddd803b4ad2975e42e3e2e695177dcd2fbe7e36ee20
  sources:
    - "CCIR and CISRO, Conduct of Insurance Business and Fair Treatment of Customers (Sept 2018), section 6, sha256:c159de11ed745b075d549149c109df4c0402ca854a4eb30ec621019b4778c2ea — https://www.ccir-ccrra.org/Documents/View/3450"
    - "SOA ILA 201-I solutions, November 2025, Q3(a), p. 12, sha256:64ba84bebd9825bb528b2c49a3c37ff3ffc0a2adc9ef02e8f28c158926adda2e — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ila201i-solutions.pdf"
    - "SOA ILA 101 curated past exam solutions, PDF pp. 85-86, 95-96, 142, 294-295, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
    - "Dochney, It Takes a Village (SOA NewsDirect, May 2023), whole article, sha256:953482d7101acddd580f11cb317850dc721c1d2c2acc3f9343e4c2f79e920ede — https://www.soa.org/sections/marketing-distribution/marketing-distribution-newsletter/2023/may/nd-2023-05-dochney/"
    - "Capgemini, Rethinking innovation for modern consumers, points 1-5, sha256:ee60e83894816079509c98a1228bab9362d533cc6845a4078d60d7b67ac6d02b — https://www.capgemini.com/ca-en/insights/research-library/rethinking-innovation-for-modern-consumers/"
    - "CIA Exam F2ILA Fall 2025 sample solutions, Q8, sha256:880fdf7f68e116e903e03025c6ffc58b937155f5310fc7c8c083eab9604e44dc — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/Fall%202025%20F2ILA%20Exam%20Sample%20Solutions_clean.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Insurance Market Stakeholder.md
---

An **Insurance Market Stakeholder** is a person or group with an interest in how an insurance product is designed, sold and run. A product succeeds only if it meets the needs of each stakeholder well enough that none of them blocks it.

The stakeholders in an individual [[Life Insurance|life insurance]] product are:

| Stakeholder | What they need | What they bring to the design |
|---|---|---|
| Customers | Clear information, a product that suits them, fair claims handling and an insurer that stays solvent | Demand, and the behaviour that drives [[Lapse|lapse]] and option use |
| Distributors | Pay for placing and servicing the policy, and training on the product and its target market | Access to customers, and information on who buys and whether the product suits them |
| Actuarial | Profit and risk within the insurer's targets | Price, assumptions, reserves and capital |
| [[Underwriting]] | Enough information to judge each applicant's mortality | An underwriting process that fits the product, the amount and the customer |
| [[Claims Handling|Claims]] | A product that its staff can handle when a claim comes in | Feedback on how the product will work in its procedures |
| [[Insurance Marketing|Marketing]] | A product that stands out at a competitive price | Market research and the launch |
| Administration and IT | Features the systems can run | Cost and time to build |
| Investments | Liability cash flows that assets can match | The yield that pricing assumes, and the strategy to earn it |
| Reinsurers | An underwriting program they can evaluate and accept | A share of the risk, and advice on the design |
| Regulators | Solvency and fair treatment of customers | Rules on capital, disclosure and conduct |
| Shareholders | A good return, with no more capital held than the insurer needs | Capital |

The needs of customers, distributors and regulators follow the [guidance of the Canadian insurance regulators](https://www.ccir-ccrra.org/Documents/View/3450) on fair treatment. The views on capital follow the SOA's [solutions to its ILA 201-I exam](https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ila201i-solutions.pdf) of November 2025, and the investments row follows its [ILA 101 solutions](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf). The rows on underwriting, claims and reinsurers follow articles on product development from the [SOA](https://www.soa.org/sections/marketing-distribution/marketing-distribution-newsletter/2023/may/nd-2023-05-dochney/) and [Capgemini](https://www.capgemini.com/ca-en/insights/research-library/rethinking-innovation-for-modern-consumers/).

## Where their needs conflict

| Decision | One side | The other side |
|---|---|---|
| Commission | Distributors want more in the first year | Actuarial wants less money spent before a policy has earned it |
| Medical evidence | Underwriting wants more tests | Customers and distributors want a decision in days |
| Guarantees | Marketing wants generous ones | Investments and actuarial have to hedge them and hold capital |

A product team with members from each function finds these conflicts before the product is filed and built, when a change is cheap.

> [!example]- Which stakeholders does each proposed change affect, and how? {Example}
> An insurer is redesigning a term product. It considers these three changes:
>
> 1. Removing blood and urine tests below a face amount of $\$1$ million.
> 2. Moving from an 80% first-year commission to a level 15% a year.
> 3. Adding a monthly premium that the customer can pause.
>
> > [!answer]-
> > - Change 1 helps customers and distributors through faster issue. Underwriting loses information, actuarial has to allow for worse mortality, and the reinsurer has to agree.
> > - Change 2 helps actuarial, because less is lost on an early lapse. Distributors lose income in the first year, and new agents are hurt the most.
> > - Change 3 helps customers whose income varies. Administration has to build it, and actuarial needs an assumption for how often it is used.
