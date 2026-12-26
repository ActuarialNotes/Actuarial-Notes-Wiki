---
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:729b355b17a16658da9236cd2e1d7b103a9ae9127a1603f738d610d91dcddfb3
  sources:
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraphs 55, 85, 103, B31, B32 and B96(c), and Appendix A — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Investment Component.md
---

An **Investment Component** is the amount that an insurance contract requires the insurer to repay to the policyholder in all circumstances, whether or not an insured event occurs. [[IFRS 17]] keeps it out of [[Insurance Revenue|insurance revenue]] and out of [[Insurance Service Expenses|insurance service expenses]], because repaying a policyholder's own savings is not an insurance service. When a claim is paid on a contract that has a surrender value, the claim splits into

> $$\text{Benefit paid} = \text{Investment component} + \text{Insurance claim}$$

- The investment component is what the policyholder would have received without the insured event, such as the cash surrender value.
- The insurance claim is the excess, and only this part is an insurance service expense.

| Contract | Investment component |
| :--- | :--- |
| [[Term Life Insurance\|Term life]] with no surrender value | None |
| [[Whole Life Insurance\|Whole life]] with a cash value | The cash value |
| [[Universal Life Insurance\|Universal life]] | The account value less surrender charges |
| Life annuity with a guaranteed period | The payments of the guaranteed period |

> [!example]- How much of this year's payments goes through insurance service expenses? {Example}
> A whole life block pays $40$ death claims of $\$250{,}000$ each. The cash surrender value of each of those policies was $\$60{,}000$. Another $100$ policies are surrendered for $\$45{,}000$ each.
>
> > [!answer]-
> > - Total payments are $40(250{,}000) + 100(45{,}000) = \$14{,}500{,}000$.
> > - The investment component of the death claims is $40(60{,}000) = \$2{,}400{,}000$.
> > - The surrenders are investment component in full, $\$4{,}500{,}000$.
> > - Insurance service expenses are $14{,}500{,}000 - 2{,}400{,}000 - 4{,}500{,}000 = \$7{,}600{,}000$, which is $40$ claims of $\$190{,}000$.
> > - The $\$6{,}900{,}000$ of investment component reduces the liability and appears in neither revenue nor expenses.

## Distinct or not

A *distinct* investment component is separated from the contract and measured under IFRS 9. It is distinct only if both of these hold (paragraph B31):

1. The investment component and the insurance component are not highly interrelated.
2. A contract with equivalent terms is sold, or could be sold, separately in the same market or jurisdiction, by insurers or by other entities.

The two components are highly interrelated if one cannot be measured without the other, or if the policyholder cannot benefit from one unless the other is present. If the lapse or maturity of one makes the other lapse or mature, they are highly interrelated (B32). A whole life policy's cash value fails the test for this reason, since taking it ends the cover.

A component that is not distinct stays in the measurement of the insurance contract. Its cash flows are in the [[Fulfilment Cash Flows|fulfilment cash flows]], and it is left out only when revenue and expenses are presented.

## Effect on revenue and the CSM

The total insurance revenue over the life of a group is the premiums, adjusted for the time value of money, less the investment components. Under the [[Premium Allocation Approach|premium allocation approach]], any investment component paid is deducted from the liability for remaining coverage as well.

If the investment component that becomes payable in a period differs from the amount expected, the difference adjusts the [[Contractual Service Margin|contractual service margin]] (CSM). An early surrender moves money from later periods to this one, so it changes the future service the insurer will provide.

> [!example]- How do unexpectedly high surrenders change the CSM? {Example}
> At the start of the year, an insurer using the [[General Measurement Model|general measurement model]] expected to pay $\$20$ million of surrender values. It paid $\$26$ million. The extra surrenders cut the present value of future cash outflows by $\$7$ million. Ignore interest and the risk adjustment.
>
> - The extra payment of $\$6$ million reduces the CSM.
> - The lower future outflows of $\$7$ million increase the CSM.
> - The CSM rises by $\$1$ million, and no experience loss on the surrenders is reported in insurance service expenses.

> [!trap] Reporting a surrender as a claim
> A surrender payment is all investment component. Putting it in insurance service expenses overstates both revenue and expenses, even though profit is unchanged.
