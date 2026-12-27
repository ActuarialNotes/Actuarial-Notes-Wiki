---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-c4check
  content_hash: sha256:59a99e4b34ffecec8e7c8dd0f26b51d2e5ac8642fa97d70f8c8001a8d530b70e
  sources:
    - "BC government, Choosing your business structure, https://www2.gov.bc.ca/gov/content/employment-business/business/managing-a-business/starting-a-business/choosing-your-business-structure"
    - "BDC, How to choose your business structure, https://www.bdc.ca/en/articles-tools/start-buy-business/start-business/how-choose-your-business-structure"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Business Entity.md
---

A **Business Entity** is the legal form in which a business is owned and run. The form decides who pays its debts, how its profit is taxed, how it can raise money and what happens when an owner leaves. The main forms in Canada are:

| | Sole proprietorship | Partnership | Corporation | Cooperative |
| :--- | :--- | :--- | :--- | :--- |
| Owners | One person | Two or more partners | Shareholders | Members who use its services |
| Separate legal person | No | No, for a general partnership | Yes | Yes, when incorporated |
| Liability for its debts | Unlimited | Unlimited for a general partner | Limited to the investment | Limited to the investment |
| Tax on profit | Owner's personal return | Each partner's own return | The corporation, then shareholders on dividends | The cooperative, then members on what they receive |
| Raising money | Owner's savings and credit | Partners' contributions | Shares and debt | Members' shares and debt |
| Control | Owner | Partners | Directors elected by shareholders | One vote for each member |
| Continuity | Ends with the owner | May end when a partner leaves | Continues when shares change hands | Continues when members change |

> [!example]- Which form suits each of these businesses? {Example}
> 1. A tutor who works alone, has few costs and expects a loss in the first year
> 2. A battery maker that needs $\$40$ million from outside investors
> 3. Farmers who want to store and sell their grain together
>
> > [!answer]-
> > - The tutor suits a sole proprietorship. It is cheap to set up, and the loss can be set against other personal income.
> > - The battery maker suits a corporation. It can issue shares, and investors can lose only what they put in.
> > - The farmers suit a cooperative. They use the service, and each has an equal vote.

## Kinds of partnership

- In a **general partnership** every partner can bind the business and is liable for all of its debts.
- In a **limited partnership** at least one general partner runs the business with unlimited liability. The limited partners put in money, take no part in running it and can lose only what they invested.
- In a **limited liability partnership** partners are generally not liable for another partner's negligence. It is often used by professionals, such as lawyers and accountants.

> [!example]- How much can each partner lose if a partnership fails owing $\$900{,}000$ more than its assets? {Example}
> The general partner put in $\$100{,}000$ and has other assets. The limited partner put in $\$250{,}000$.
>
> - The limited partner loses the $\$250{,}000$ invested and no more.
> - The general partner loses the $\$100{,}000$ and is also liable for the $\$900{,}000$ from personal assets.

## Taxation of profits

A corporation pays tax on its profit, and its shareholders pay tax again on the dividend. If the owner receives everything, the amount left from a dollar of profit is

> $$(1 - \tau_c)(1 - \tau_d)$$

- $\tau_c$ is the corporate tax rate.
- $\tau_d$ is the shareholder's rate on dividends.

A proprietor keeps $1 - \tau_p$, where $\tau_p$ is the personal rate on business income. Canada's dividend tax credit lowers $\tau_d$ to bring the two results closer together. [[Corporate Taxation]] covers the corporation's own tax.

> [!example]- Which form leaves more of $\$100{,}000$ of profit when the owner needs only $\$40{,}000$ of it? {Example}
> For illustration, the corporate rate is $12\%$, the personal rate on business income is $40\%$ and the rate on dividends is $30\%$. The business reinvests the rest.
>
> > [!answer]-
> > - A proprietor pays $\$40{,}000$ of tax on the whole profit and has $\$60{,}000$. Spending $\$40{,}000$ leaves $\$20{,}000$ to reinvest.
> > - A corporation pays $\$12{,}000$ and has $\$88{,}000$.
> > - To give the owner $\$40{,}000$ after tax it pays a dividend of $40{,}000/0.7 = \$57{,}143$, which leaves $\$30{,}857$ to reinvest.
> > - The corporation defers the tax on the profit kept in the business.

## Choosing a form

- A business with high **risk** of claims or debts gains most from limited liability.
- One that needs **outside capital** is easier to finance as a corporation.
- One that expects early **losses** may prefer a form that passes them to the owners. A corporation's losses stay in the corporation.
- **Cost and privacy** favour the simpler forms. A corporation costs more to set up and must keep more records.

A business can change form as it grows.

> [!trap] Relying on limited liability for a loan the owner guaranteed
> Banks often ask the owner of a small corporation for a personal guarantee. The owner is then liable for that loan although the corporation is a separate person.
