---
target: Concepts/ALM Risk.md
created: 2026-12-23
---

## [F-001] Matching duration alone was said to protect the surplus
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- severity: major
- status: open
- locus: Interest rate risk, first paragraph
- claim: A surplus with matched duration is protected against a small parallel shift.
- evidence: IAA Risk Book on ALM, PDF p.31 and note 36: with equal modified durations and assets worth more than liabilities, the assets change by more, so the surplus is still exposed. Matching dollar durations is what immunizes it. The formula and example on this page already match in dollars.
- source_rank: 2
- proposed_action: Say that the dollar durations must match.
- applied: true
- fingerprint: 1f33a8ee069c

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this check.

## [F-002] Longevity risk was said to have no capital market hedge
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- severity: major
- status: open
- locus: Inflation and longevity risk
- claim: Longevity risk can't be hedged with financial assets, only with reinsurance, longevity swaps or buy-ins.
- evidence: Milliman, Longevity Swaps on Guaranteed Annuities in South Africa (2015), describes index-based longevity swaps and the publicly traded Kortis bonds, which pay on differences in mortality improvement.
- source_rank: 3
- proposed_action: Say that fixed bond payments give no hedge, and that longevity swaps transfer the risk on own lives or on an index.
- applied: true
- fingerprint: 671b04cc7cf5

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page in this check.

## [F-003] Policyholders were said to act against the insurer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- severity: minor
- status: open
- locus: Policyholder option risk
- claim: Policyholders tend to exercise their options when doing so hurts the insurer, and cash flows move exactly when the assets are least able to follow.
- evidence: The SOA CP 351 solutions (November 2025), PDF pp.18 and 31, describe the effect of interest rates: surrenders rise when rates are high and bonds are worth less, and guaranteed rates are worth more when rates are low. They claim no general tendency to harm the insurer.
- source_rank: 1
- proposed_action: Describe the two interest rate cases.
- applied: true
- fingerprint: b47837bc7b5e

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page in this check.

## [F-004] Several sentences had no source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- severity: minor
- status: open
- locus: Spread and credit risk; Liquidity risk; Currency and basis risk; Managing ALM risk
- claim: Credit losses are permanent where spread moves may reverse; liquidity risk is most dangerous when liabilities can be withdrawn on demand; a swap hedging liabilities discounted on a government curve has basis risk; the tools include limits on puttable liabilities; limits are usually on surplus sensitivity and capital at risk.
- evidence: None of these was found in the IAA Risk Book on ALM, the IAIS liquidity paper and glossary, or the SOA CP 351 solutions. The IAA book (PDF p.20) lists limits on the dollar duration gap, partial duration sensitivity and worst-case loss. The SOA July 2026 solutions (PDF p.23) give three-month futures hedging a six-month rate as basis risk.
- source_rank: 2
- proposed_action: Remove them or use what the sources say.
- applied: true
- fingerprint: 235883e97eac

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Corrected on the page in this check.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence read against the sources; worked numbers recomputed in code; links, headings and exam objective lines read; both examples' net key rate '01s, shocks and spread losses recomputed
- sources_checked: IAA Risk Book: Asset Liability Management Techniques and Practices for Insurance Companies (International Actuarial Association, July 2025), PDF pp.7-8, 12-13, 19-22, 25-26, 31, 34-37 and 40-42 — https://actuaries.org/app/uploads/2025/08/IAARiskBook_AssetLiabilityMgmt_2025_07.pdf (sha256 9638b3c3854b534a186759180aaa6d4de7b94cf29766276d6b1a78a1ea6d0821); SOA, CP 351 Curated Past Exam Solutions, November 2025, PDF pp.18, 23, 25, 29-31, 51-52, 54-58, 65 and 115-117 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf (sha256 9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d); SOA, CP 351 July 2026 solutions, PDF pp.11 and 23 (currency hedges, basis risk) — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp351-solutions.pdf (sha256 589618bb38e9c392c7a037fa94f7592cad9962af7a27505c28a0bdff8997f72c); Stoutenburg, What is Key Rate Duration? (SOA Investment and Risk Management newsletter, September 2026), string method — https://www.soa.org/communities/investment-and-risk-management/newsletter-articles/2026/september/2026-09-ir-stoutenburg/ (sha256 61bf5572bbad4b476cf2df41879bb6818974adf057732e9060b0c67f47f5f6ae); Akhtari, Challenges of Managing Interest Rate Risk, Part 3 (SOA Joint Risk Management newsletter, June 2024), key rate DV01 — https://soa.org/sections/joint-risk-mgmt/joint-risk-mgmt-newsletter/2024/june/rm-2024-06-akhtari (sha256 a521f6a3252127aad1ef36b854a3547588bda406929377c75bd0d7bd44959109); IAIS, Application Paper on Liquidity Risk Management (June 2020), PDF pp.5-6, 9-12 and 20-21 — https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf (sha256 63cd8feb0380cad056562e70503ec1b1206d39c258ee7ca761b0044e82b487b9); IAIS Glossary (2026), basis risk, currency risk and liquidity risk, PDF pp.1, 3 and 7 — https://iais.org/uploads/2026/01/IAIS-Glossary.pdf (sha256 55def15b383e6740f74b72b786652f3ca969f426c6afa4aca14a013871f72b45); Basel Committee, consolidated guidelines LQY 10, paragraph 10.3 (funding and market liquidity risk) — https://www.bis.org/basel_consolidated_guidelines/chapter/LQY/10.htm (sha256 cf9836d74c5c1e773dccd38cb46e9185609e5b6c41a5f837bfb1ea7b5c77c79b); Milliman, Volatility Adjustment Training Pack (November 2021), slides 11-13 and 43 — https://ie.milliman.com/-/media/milliman/pdfs/2021-articles/11-30-21-volatility-adjustment-training-pack-novices-to-experts.ashx (sha256 181f61f31e27092cdd3ab0df4b9525e91e38402ef7a831cb9a9b58d76ba0e3c6); Transacted, Spread Duration Explained (definition: percentage change in price when credit spreads change by 1%) — https://www.transacted.io/spread-duration-explained (sha256 217fa33b40255a0330c7c6d779e48293174581b923ffa5a00291031a9989079e); EIOPA, Report on the impact of inflation on the insurance sector (October 2023), PDF pp.5 and 10 — https://www.eiopa.europa.eu/system/files/2023-10/Report%20on%20the%20impact%20of%20inflation%20on%20the%20insurance%20sector.pdf (sha256 b5c1aa8f9df2243faa960ca6c14f25b56881896a3909edec7cdd75658481db61); Milliman, Longevity Swaps on Guaranteed Annuities in South Africa (May 2015), pp.1-4 — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2015/longevityswapssouthafricapdf.pdf (sha256 f716a57feaffcf6ff7da5507a64603af2e625d5b866799053bbce0566998b4a0); NAIC Life and Health Reinsurance Agreements Model Regulation (MO-791, October 2002), NAIC posting, definitions of reinvestment and disintermediation risk, pp.2-3 — https://content.naic.org/sites/default/files/model-law-791.pdf (sha256 8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56); ASOP No. 7, Life or Health Cash Flow Analysis (ASB, December 2025), sections on external factors and policyholder options, and on interdependent interest and lapse rates — https://www.actuarialstandardsboard.org/wp-content/uploads/2026/01/asop007_219.pdf (sha256 762b399b8849da5f99c470573cee1ef00be4d2bd04df00cd1b566a3b86fb1d86); SOA, CP 341 July 2026 solutions, PDF p.27 (market value adjustments and surrender charges) — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp341-solutions.pdf (sha256 acdbe9910d0faae14bee1205faf280d06fa957dfd757676088e42d096bf14cbe)
- note: The sign convention for a key rate '01 is this page's own and is stated there; the SOA article gives an option-free bond a negative DV01. The spread duration definition rests on a finance reference site, with Milliman using the term for matching insurers' assets and liabilities.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence read against the sources; worked numbers recomputed in code; links, headings and exam objective lines read; both examples' net key rate '01s, shocks and spread losses recomputed
- sources_checked: IAA Risk Book: Asset Liability Management Techniques and Practices for Insurance Companies (International Actuarial Association, July 2025), PDF pp.7-8, 12-13, 19-22, 25-26, 31, 34-37 and 40-42 — https://actuaries.org/app/uploads/2025/08/IAARiskBook_AssetLiabilityMgmt_2025_07.pdf (sha256 9638b3c3854b534a186759180aaa6d4de7b94cf29766276d6b1a78a1ea6d0821); SOA, CP 351 Curated Past Exam Solutions, November 2025, PDF pp.18, 23, 25, 29-31, 51-52, 54-58, 65 and 115-117 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf (sha256 9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d); SOA, CP 351 July 2026 solutions, PDF pp.11 and 23 (currency hedges, basis risk) — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp351-solutions.pdf (sha256 589618bb38e9c392c7a037fa94f7592cad9962af7a27505c28a0bdff8997f72c); Evans and Stoutenburg, What is Key Rate Duration? (SOA Investment and Risk Management newsletter, September 2026), string method — https://www.soa.org/communities/investment-and-risk-management/newsletter-articles/2026/september/2026-09-ir-stoutenburg/ (sha256 61bf5572bbad4b476cf2df41879bb6818974adf057732e9060b0c67f47f5f6ae); Akhtari, Challenges of Managing Interest Rate Risk, Part 3 (SOA Joint Risk Management newsletter, June 2024), key rate DV01 — https://soa.org/sections/joint-risk-mgmt/joint-risk-mgmt-newsletter/2024/june/rm-2024-06-akhtari (sha256 a521f6a3252127aad1ef36b854a3547588bda406929377c75bd0d7bd44959109); IAIS, Application Paper on Liquidity Risk Management (June 2020), PDF pp.5-6, 9-12 and 20-21 — https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf (sha256 63cd8feb0380cad056562e70503ec1b1206d39c258ee7ca761b0044e82b487b9); IAIS Glossary (2026), basis risk, currency risk and liquidity risk, PDF pp.1, 3 and 7 — https://iais.org/uploads/2026/01/IAIS-Glossary.pdf (sha256 55def15b383e6740f74b72b786652f3ca969f426c6afa4aca14a013871f72b45); Basel Committee, consolidated guidelines LQY 10, paragraph 10.3 (funding and market liquidity risk) — https://www.bis.org/basel_consolidated_guidelines/chapter/LQY/10.htm (sha256 cf9836d74c5c1e773dccd38cb46e9185609e5b6c41a5f837bfb1ea7b5c77c79b); Milliman, Volatility Adjustment Training Pack (November 2021), slides 11-13 and 43 — https://ie.milliman.com/-/media/milliman/pdfs/2021-articles/11-30-21-volatility-adjustment-training-pack-novices-to-experts.ashx (sha256 181f61f31e27092cdd3ab0df4b9525e91e38402ef7a831cb9a9b58d76ba0e3c6); Transacted, Spread Duration Explained (definition: percentage change in price when credit spreads change by 1%) — https://www.transacted.io/spread-duration-explained (sha256 217fa33b40255a0330c7c6d779e48293174581b923ffa5a00291031a9989079e); EIOPA, Report on the impact of inflation on the insurance sector (October 2023), PDF pp.5 and 10 — https://www.eiopa.europa.eu/system/files/2023-10/Report%20on%20the%20impact%20of%20inflation%20on%20the%20insurance%20sector.pdf (sha256 b5c1aa8f9df2243faa960ca6c14f25b56881896a3909edec7cdd75658481db61); Milliman, Longevity Swaps on Guaranteed Annuities in South Africa (May 2015), pp.1-4 — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2015/longevityswapssouthafricapdf.pdf (sha256 f716a57feaffcf6ff7da5507a64603af2e625d5b866799053bbce0566998b4a0); NAIC Life and Health Reinsurance Agreements Model Regulation (MO-791, October 2002), NAIC posting, definitions of reinvestment and disintermediation risk, pp.2-3 — https://content.naic.org/sites/default/files/model-law-791.pdf (sha256 8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56); ASOP No. 7, Life or Health Cash Flow Analysis (ASB, December 2025), sections on external factors and policyholder options, and on interdependent interest and lapse rates — https://www.actuarialstandardsboard.org/wp-content/uploads/2026/01/asop007_219.pdf (sha256 762b399b8849da5f99c470573cee1ef00be4d2bd04df00cd1b566a3b86fb1d86); SOA, CP 341 July 2026 solutions, PDF p.27 (market value adjustments and surrender charges) — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp341-solutions.pdf (sha256 acdbe9910d0faae14bee1205faf280d06fa957dfd757676088e42d096bf14cbe)
- note: The sign convention for a key rate '01 is this page's own and is stated there; the SOA article gives an option-free bond a negative DV01. The spread duration definition rests on a finance reference site, with Milliman using the term for matching insurers' assets and liabilities.

## [F-005] Two claims about closing the gap went past the source
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T01:00Z/chkm
- date: 2026-12-24
- severity: minor
- status: open
- locus: Ways to close the gap
- claim: Selling bonds may realize losses, and derivatives as a class need dealer relationships.
- evidence: SOA CP 321 November 2025 solutions, pp. 17-18: the third risk of rebalancing is the tax effect of selling a significant number of assets, and only certain derivatives require trading relationships with specific dealers.
- source_rank: 1
- proposed_action: Say that selling many assets can have tax consequences, and that some derivatives need a dealer relationship.
- applied: true
- fingerprint: ab6566c39224

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T01:00Z/chkm
- date: 2026-12-24
- resolves: F-005
- status: resolved
- note: Corrected on the page in this check.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T01:00Z/chkm
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Two sections added since the version verified on 2026-12-23, Setting an asset duration target and Ways to close the gap, were read claim by claim against the SOA CP 321 solutions. Both formulas match the solutions workbook and agree with each other. The example was recomputed: 8.28 and 8.68, which give equity durations of 0 and 5. The uneven allocation was recomputed from the March 2026 question: leverage falls in the block given more assets and rises in the other.
- sources_checked: IAA Risk Book: Asset Liability Management Techniques and Practices for Insurance Companies (International Actuarial Association, July 2025), PDF pp.7-8, 12-13, 19-22, 25-26, 31, 34-37 and 40-42 — https://actuaries.org/app/uploads/2025/08/IAARiskBook_AssetLiabilityMgmt_2025_07.pdf (sha256 9638b3c3854b534a186759180aaa6d4de7b94cf29766276d6b1a78a1ea6d0821); SOA, CP 351 Curated Past Exam Solutions, November 2025, PDF pp.18, 23, 25, 29-31, 51-52, 54-58, 65 and 115-117 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-351-solutions.pdf (sha256 9b75259780f5668a525a4feb4ab8f8f6761b26434f521077276f0b626341bb8d); SOA, CP 351 July 2026 solutions, PDF pp.11 and 23 (currency hedges, basis risk) — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp351-solutions.pdf (sha256 589618bb38e9c392c7a037fa94f7592cad9962af7a27505c28a0bdff8997f72c); Evans and Stoutenburg, What is Key Rate Duration? (SOA Investment and Risk Management newsletter, September 2026), string method — https://www.soa.org/communities/investment-and-risk-management/newsletter-articles/2026/september/2026-09-ir-stoutenburg/ (sha256 61bf5572bbad4b476cf2df41879bb6818974adf057732e9060b0c67f47f5f6ae); Akhtari, Challenges of Managing Interest Rate Risk, Part 3 (SOA Joint Risk Management newsletter, June 2024), key rate DV01 — https://soa.org/sections/joint-risk-mgmt/joint-risk-mgmt-newsletter/2024/june/rm-2024-06-akhtari (sha256 a521f6a3252127aad1ef36b854a3547588bda406929377c75bd0d7bd44959109); IAIS, Application Paper on Liquidity Risk Management (June 2020), PDF pp.5-6, 9-12 and 20-21 — https://iais.org/uploads/2022/01/200629-Application-Paper-on-Liquidity-Risk-Management.pdf (sha256 63cd8feb0380cad056562e70503ec1b1206d39c258ee7ca761b0044e82b487b9); IAIS Glossary (2026), basis risk, currency risk and liquidity risk, PDF pp.1, 3 and 7 — https://iais.org/uploads/2026/01/IAIS-Glossary.pdf (sha256 55def15b383e6740f74b72b786652f3ca969f426c6afa4aca14a013871f72b45); Basel Committee, consolidated guidelines LQY 10, paragraph 10.3 (funding and market liquidity risk) — https://www.bis.org/basel_consolidated_guidelines/chapter/LQY/10.htm (sha256 cf9836d74c5c1e773dccd38cb46e9185609e5b6c41a5f837bfb1ea7b5c77c79b); Milliman, Volatility Adjustment Training Pack (November 2021), slides 11-13 and 43 — https://ie.milliman.com/-/media/milliman/pdfs/2021-articles/11-30-21-volatility-adjustment-training-pack-novices-to-experts.ashx (sha256 181f61f31e27092cdd3ab0df4b9525e91e38402ef7a831cb9a9b58d76ba0e3c6); Transacted, Spread Duration Explained (definition: percentage change in price when credit spreads change by 1%) — https://www.transacted.io/spread-duration-explained (sha256 217fa33b40255a0330c7c6d779e48293174581b923ffa5a00291031a9989079e); EIOPA, Report on the impact of inflation on the insurance sector (October 2023), PDF pp.5 and 10 — https://www.eiopa.europa.eu/system/files/2023-10/Report%20on%20the%20impact%20of%20inflation%20on%20the%20insurance%20sector.pdf (sha256 b5c1aa8f9df2243faa960ca6c14f25b56881896a3909edec7cdd75658481db61); Milliman, Longevity Swaps on Guaranteed Annuities in South Africa (May 2015), pp.1-4 — https://edge.sitecorecloud.io/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2015/longevityswapssouthafricapdf.pdf (sha256 f716a57feaffcf6ff7da5507a64603af2e625d5b866799053bbce0566998b4a0); NAIC Life and Health Reinsurance Agreements Model Regulation (MO-791, October 2002), NAIC posting, definitions of reinvestment and disintermediation risk, pp.2-3 — https://content.naic.org/sites/default/files/model-law-791.pdf (sha256 8f72f1423a345f7d5a3a5e935ffedd7552d8c7fc1295809c935ee4bb5a5f2e56); ASOP No. 7, Life or Health Cash Flow Analysis (ASB, December 2025), sections on external factors and policyholder options, and on interdependent interest and lapse rates — https://www.actuarialstandardsboard.org/wp-content/uploads/2026/01/asop007_219.pdf (sha256 762b399b8849da5f99c470573cee1ef00be4d2bd04df00cd1b566a3b86fb1d86); SOA, CP 341 July 2026 solutions, PDF p.27 (market value adjustments and surrender charges) — https://www.soa.org/globalassets/assets/files/edu/2026/july/solutions/2026-07-cp341-solutions.pdf (sha256 acdbe9910d0faae14bee1205faf280d06fa957dfd757676088e42d096bf14cbe); SOA, Course CP 321 Solutions, November 2025, pp. 17-18 (rebalancing compared with derivatives) — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp321-solutions.pdf (sha256 eecdd7cbf3d633052a719d22c530b3ccf8f0c6a86f2bd7e5f1a6e392a368c9b1); SOA, Course CP 321 solutions workbook, November 2025, tabs Q6 Solution b and c (duration of equity; asset duration and convexity bounds) — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp321-solutions.xlsx (sha256 4b8543b003ffb3446683c1527403261a1574f04199903b931aacdf414fca7663); SOA, Course CP 321 Solutions, March 2026, pp. 11-12 (disproportional allocation of assets to two blocks) — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp321-solution.pdf (sha256 1450c9b3dea325b95673c5b2cc1bb43eaa24bb3a7d359948f93530275af3ae6c)
- note: The rest of the page is the same as the version verified on 2026-12-23, and its sources were not opened again.
