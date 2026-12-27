---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:90a6a3a0e4eaf6900e82e97e9898b10117c3d043db5f7c1d263573e3e345c99f
  sources:
    - "Bailey & Richards, A Primer for Investment Trustees, 2nd ed. (CFA Institute Research Foundation, 2017), pp. 75-78, 91-101 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2017/rf-v2017-n3-1.pdf (sha256 25d9832b4f97159fa477583805deed4028fd85dd4103cff71b1e97877fab7458)"
    - "Siegel, Benchmarks and Investment Management (AIMR Research Foundation, 2003), pp. 6-10, 14 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2003/rf-v2003-n1-3922-pdf.pdf (sha256 dab97a00ea1085fd8d81bf7606008c652f80a57e32a9f8172320cc26b42878ec)"
    - "CAIA Association, Alternative Investments: A Primer for Investment Professionals (CFA Institute Research Foundation, 2018), ch. 15.6-15.7 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2018/rf-v2018-n1-1.pdf (sha256 2d8dd546db5fd42754adbfa8a24e53864a93f99d22df7f518a1f93373ac3ce85)"
    - "Norges Bank Investment Management, Benchmark design for an active investment process (Discussion Note 6-2014), pp. 2-5 — https://www.nbim.no/globalassets/documents/dicussion-paper/2014/nbim_discussionnotes_6-14.pdf (sha256 ee7821aec2d1ffc090393f2879c1c3a4daa74071c85ed31418b1030e34b8cb26)"
    - "Siegel, Benchmarks and Investment Management (AIMR Research Foundation, 2003), printed pp. 89-92 (duration of bond benchmarks and liabilities) — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2003/rf-v2003-n1-3922-pdf.pdf (sha256 dab97a00ea1085fd8d81bf7606008c652f80a57e32a9f8172320cc26b42878ec)"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Investment Benchmark.md
---

An **Investment Benchmark** is a portfolio or index, chosen in advance, against which the return and risk of an investment portfolio are judged. The choice depends on what is being judged:

| What is judged | Usual benchmark |
| :--- | :--- |
| One manager | A published index, or a custom benchmark built with the manager |
| An asset class | A broad published index of that class |
| A whole fund | The policy benchmark, which weights the asset class indexes by the policy mix |

## The policy benchmark

The return on the policy benchmark of a fund is

> $$R_B = \sum_j w_j^* R_j^B$$

- $w_j^*$ is the policy weight of asset class $j$ in the [[Investment Policy Statement|investment policy statement]].
- $R_j^B$ is the return on the index chosen for that class.

The fund's return less $R_B$ is the value its active decisions added. [[Performance Attribution|Performance attribution]] splits that value between them.

> [!example]- How much did this fund's active decisions add? {Example}
> A fund returned 7.1%. Its policy mix and the index returns for the year were as follows.
>
> | Asset class | Policy weight | Index return |
> | :--- | ---: | ---: |
> | Public equity | 50% | 9% |
> | Bonds | 35% | 4% |
> | Real estate | 15% | 6% |
>
> > [!answer]-
> > - The policy benchmark returned $0.50(9\%) + 0.35(4\%) + 0.15(6\%) = 6.8\%$.
> > - The active decisions added $7.1\% - 6.8\% = 0.3\%$.

## Selecting an index

A benchmark should pass [[Performance Measurement#Benchmarks|the tests of a valid benchmark]], such as being investable and specified in advance. An equity index is also compared on:

- Its completeness, which is the share of the asset class it covers.
- Its investability, which is how readily its securities can be bought in volume.
- Its rules, which should be clear and published.
- Its turnover, because every change to the index costs its followers a trade.

Some of these conflict. An index that includes the smallest stocks is more complete, but those stocks are hard to trade. An index that is updated often follows its asset class closely, but causes more trading.

## Building a custom benchmark

A published index may not be a fair standard for a particular manager. The fund's staff can then design a custom benchmark with the manager. The choices include:

1. The objective, such as beating large value stocks or keeping pace with a liability.
2. The securities the manager would normally choose from.
3. The rule that weights them, such as market capitalization.
4. The manager's agreement, before the period starts.

Where the objective is to meet liabilities, the bond part of the benchmark should have cash flows like those of the liabilities. Suppose the liabilities have a [[Duration|duration]] of 14 and a broad bond index has one of 6. A manager who matches the index looks neutral, though the fund carries a [[ALM Risk|mismatch]] of 8.

> [!example]- Can a manager beat its benchmark while the fund misses its target? {Example}
> - A fund's equity target is a broad market index. Its only equity manager is judged against a value index.
> - Suppose value stocks return 5%, the manager 6% and the broad market 9%.
> - The manager beats its own benchmark by 1%.
> - The fund's equities trail their target by 3%.
> - The gap comes from the fund's choice of a value manager. It is called style bias, and it belongs to whoever hired the manager.

## Alternative investments and peer groups

Few investable indexes exist for [[Alternative Investment|alternative investments]], so their returns are often compared with those of similar funds. The middle fund of such a peer group can't be bought or named in advance.

> [!trap] Choosing the benchmark after the results are known
> A valid benchmark is specified before the period it measures. One picked afterwards can be chosen to make the return look good.
