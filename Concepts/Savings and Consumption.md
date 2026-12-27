---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:2a104eb1141f523af7fcfbb8a1e2ad1144f03937393a298e5b25df2d5de60683
  sources:
    - "Statistics Canada, The Daily, 30 November 2026, Table 5, sha256:61fff9deac07f19efcf02b8de1146a6de012441c381f599540ce10cc18a4d742 — https://www150.statcan.gc.ca/n1/daily-quotidien/261130/t005a-eng.htm"
    - "CORE Econ, The Economy 2.0: Macroeconomics, s. 3.6, sha256:230abb9c11e3d9aeccc48cc9aaeea9badb99a02691ee2da61af719f8cd7ccc14 — https://books.core-econ.org/the-economy/macroeconomics/03-aggregate-demand-06-introducing-multiplier-model.html"
    - "CORE Econ, The Economy 2.0: Macroeconomics, s. 5.8, sha256:e1b37435a212f88dd884593f5305a74ef83fd8b2013a8e90324ab0efab4957d1 — https://books.core-econ.org/the-economy/macroeconomics/05-macroeconomic-policy-08-government-austerity.html"
    - "Reserve Bank of Australia, Bulletin, September 2017, The Neutral Interest Rate, saving and investment, sha256:3e6c5fdd7b6cbb36fabf1095962872ce1b10910fc4f560d38b76f1369480a35d — https://www.rba.gov.au/publications/bulletin/2017/sep/2.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Savings and Consumption.md
---

**Savings and Consumption** are the two uses of a household's income after tax: what is spent on goods and services is consumption, and the rest is saving. The **saving rate** is

> $$s = \frac{\text{Disposable income} - \text{Consumption}}{\text{Disposable income}}$$

The **marginal propensity to consume** is the share of an extra dollar of disposable income that is spent.

> [!example]- What was the saving rate of Canadian households in the third quarter of 2026? {Example}
> Statistics Canada reported household disposable income of $\$1{,}878.8$ billion and net saving of $\$55.9$ billion, both at annual rates.
>
> - The saving rate was $55.9/1{,}878.8 = 3.0\%$.

A household tends to save more when its income is temporarily high, when it is worried about its job, when it is close to retirement or when interest rates are high. It tends to spend more when the value of its home or investments has risen.

## Effect on the economy

In the **short run** output depends on demand, and consumption is its largest part. If households decide to save more, sales fall, firms cut output and jobs, and income falls. When everyone tries this at once, total saving may not rise at all, which is called the **paradox of thrift**.

In the **long run** saving pays for investment. A country that saves more can have more equipment, homes and research, and higher output per worker ([[Gross Domestic Product#Economic growth|economic growth]]).

> [!example]- What happens to output and saving when households save more at every level of income? {Example}
> Consumption is $C = 200 + 0.8Y$ and investment is fixed at 300, with no government or trade. Then the constant in consumption falls to 160.
>
> > [!answer]-
> > - Output equals spending, $Y = 200 + 0.8Y + 300$, so $Y = 500/0.2 = 2{,}500$ and saving is $2{,}500 - 2{,}200 = 300$.
> > - After the change $Y = 460/0.2 = 2{,}300$, and saving is $2{,}300 - 2{,}000 = 300$.
> > - Output fell by 200 and saving didn't rise, because investment didn't change.
> > - If the extra saving lowered interest rates and firms invested more, output would fall by less, and the larger stock of equipment would raise output later.

## The market for loanable funds

Interest rates balance saving and borrowing. **Savers** supply funds: households, firms that keep profit, governments with a surplus and foreign lenders. **Borrowers** demand them: firms that invest, households that buy homes and governments with a deficit. A higher rate raises the amount supplied and lowers the amount demanded. The market rate is the $r$ at which the two are equal:

> $$S(r) = D(r)$$

- $S(r)$ and $D(r)$ are the funds supplied and demanded at the [[Real Rate of Interest|real rate of interest]] $r$.

| Change | Effect on the interest rate |
| :--- | :--- |
| Households save more | Falls |
| Firms see more profitable projects | Rises |
| The government deficit grows | Rises |
| Foreign investors lend more | Falls |

The nominal rate also includes expected inflation, and the rate on a particular loan adds premiums for its default risk, liquidity and maturity ([[Interest Rate Component]]). At the short end the central bank sets the rate ([[Monetary Policy]]).

> [!example]- How much private borrowing does a government deficit crowd out? {Example}
> Supply of funds is $200 + 40r$ and private demand is $440 - 20r$, in $\$$ billions with $r$ in percent. The government then borrows 60.
>
> > [!answer]-
> > - At first $200 + 40r = 440 - 20r$, so $r = 4\%$ and 360 is lent.
> > - With the deficit $200 + 40r = 500 - 20r$, so $r = 5\%$ and 400 is lent.
> > - Private borrowing falls from 360 to $440 - 100 = 340$.
> > - The deficit of 60 is met by 40 of extra saving and 20 of private borrowing given up.

> [!trap] Calling saving good or bad for the economy without a horizon
> Higher saving can deepen a recession this year and raise living standards in twenty years. State whether the question is about demand now or capacity later.
