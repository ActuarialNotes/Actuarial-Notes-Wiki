---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5c5e25fd91fd4403153f9faa1ed8b57f839663caccbf6257e5a250d4d6241fef
  sources:
    - "Investor.gov, The Laws That Govern the Securities Industry, sha256:9d305b906b3a65efc9547e5c916560093b68178d241af3ba7c81984f2b3314e9 — https://www.investor.gov/introduction-investing/investing-basics/role-sec/laws-govern-securities-industry"
    - "Investor.gov, The Role of the SEC, sha256:f59e6e9bdf16b0aebb1a3a33c6fe4f75184a4ea21d955781a39cec161f20b85f — https://www.investor.gov/introduction-investing/investing-basics/role-sec"
    - "15 USC 77c(a)(8) and note (Dodd-Frank s.989J), sha256:cec9db33e2801d1cd2c7f91dd2029368f1afa6857642b9aee8ed79e7e5418402 — https://www.law.cornell.edu/uscode/text/15/77c"
    - "15 USC 78l(g)(2)(G), sha256:a677b7bc420f968133616d5f1c82e4ef6abc13d3796d87b82269ef5d798f3741 — https://www.law.cornell.edu/uscode/text/15/78l"
    - "CRS Report R41372, sha256:bdda344a12e31b729304f1a74fa316a0bf31e19707cb71e81aed1d2efc22e332 — https://www.everycrsreport.com/reports/R41372.html"
    - "17 CFR 210.4-01(a)(1), sha256:34645c5f3575645909224fc797fef25813cc32a0a791986d89a076f6b82c3f99 — https://www.law.cornell.edu/cfr/text/17/210.4-01"
    - "NAIC, The U.S. National State-Based System of Insurance Financial Regulation and the Solvency Modernization Initiative (Aug 2013), PDF pp.13, 17, sha256:77020d3a75a8043a1c773a26bb3b750c65274d68e764757c018e9e0099621e77 — https://www.casact.org/sites/default/files/2021-03/6U_NAIC_Solvency_Regulatory_Framework.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Securities and Exchange Commission.md
---

The **Securities and Exchange Commission** (SEC) is the United States federal agency that regulates the issue and trading of securities. It was created by the Securities Exchange Act of 1934, and its mission has three parts:

1. Protect investors.
2. Maintain fair, orderly and efficient markets.
3. Facilitate capital formation.

Insurance is regulated by the [[State and Federal Insurance Regulation|states]], but an insurer deals with the SEC in two ways: as a company whose shares or bonds are publicly traded, and as a seller of insurance products that are also securities.

> [!example]- Is the SEC involved in each of these matters? {Example}
> 1. A stock insurer sells new shares to the public.
> 2. A mutual insurer with no public debt changes its homeowners rates.
> 3. A life insurer sells a variable annuity.
> 4. A life insurer sells a traditional fixed annuity.
> 5. A publicly traded insurer restates its reserves.
>
> > [!answer]-
> > - 1: yes. The shares must be registered, unless an exemption applies.
> > - 2: no. Rates are a matter for the state's insurance department.
> > - 3: yes, along with the state. The buyer bears the investment risk, so the contract is also a security.
> > - 4: no. Insurance policies and annuities from a state-regulated insurer are exempt from registration.
> > - 5: yes. Investors rely on its reports to the SEC. The state regulator is concerned with its statutory statements.

## Securities laws

| Law | What it does |
| --- | --- |
| Securities Act of 1933 | Requires securities offered to the public to be registered, with financial and other significant information, and bans fraud in their sale |
| Securities Exchange Act of 1934 | Creates the SEC, gives it power over brokers, dealers and exchanges, and requires periodic reports from public companies |
| Sarbanes-Oxley Act of 2002 | Strengthens corporate responsibility and financial disclosure, and creates a board to oversee auditors |
| [[Dodd-Frank]] Act of 2010 | Reforms regulation in many areas, including consumer protection, trading and corporate governance |

Registration is about disclosure. The SEC requires the information to be accurate, but it doesn't judge whether the investment is a good one.

## Publicly traded insurers

A public company files annual and other periodic reports. The SEC presumes financial statements misleading if they do not follow [[GAAP]]. A public U.S. insurer therefore reports twice:

| | To the SEC | To state regulators |
| --- | --- | --- |
| Accounting | GAAP | [[Statutory Accounting Principles]] |
| Main users | Investors | Regulators, for policyholders |
| Main question | How profitable is the company? | Can it pay its claims? |
| Document | Annual and other periodic reports | [[NAIC Annual Statement]] |

State regulators read the SEC filings too, as part of their financial analysis. The SEC also oversees shareholder votes, disclosure by anyone acquiring more than 5% of a company, and insider trading.

An insurer whose shares are widely held but not listed on an exchange may be excused from registering them under the 1934 Act. It must file an annual statement with its home state, and that state must regulate its proxies and insider trading in the way the law describes.

## Insurance products that are securities

The 1933 Act exempts insurance policies and annuity contracts issued by a company under a state insurance regulator. The exemption does not reach a contract whose value depends on investments the buyer bears the risk of. A **variable annuity** is therefore a security overseen by the SEC as well as insurance regulated by the states, and the agents who sell it have been required to register as broker-dealers too.

Fixed indexed annuities were disputed. In 2008 the SEC adopted Rule 151A to treat some of them as securities. The Dodd-Frank Act aims to return them to the states. The SEC must treat an annuity as exempt when its value does not vary with a separate account and it meets state standards for nonforfeiture values and suitable sales.

> [!trap] Sending an insurer's solvency to the SEC
> The SEC does not check whether an insurer can pay claims, or approve its rates or policy forms. The states do that. The SEC checks what the insurer tells its investors.
