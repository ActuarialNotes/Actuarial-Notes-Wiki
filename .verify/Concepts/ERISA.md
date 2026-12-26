---
target: Concepts/ERISA.md
created: 2026-12-23
---

## [F-001] Plans set up by collective bargaining were wrongly included in the state-law exception
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:45Z/2deb
- date: 2026-12-23
- severity: minor
- status: open
- locus: Preemption of state law, paragraph after the three clauses
- claim: Any plan covering several unrelated employers is an exception, and a state can apply insurance law to it.
- evidence: 29 U.S.C. §1144(b)(6) makes the exception for a multiple employer welfare arrangement, and §1002(40)(A)(i) leaves out of that term a plan maintained under a collective bargaining agreement, which often covers several unrelated employers.
- source_rank: 3
- proposed_action: Exclude plans set up under a collective bargaining agreement.
- applied: true
- fingerprint: cfd8fee17e45

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:45Z/2deb
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The page now excludes them.

## [F-002] The notice of a cut in health benefits has a second permitted timing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:45Z/2deb
- date: 2026-12-23
- severity: nit
- status: open
- locus: Duties of a group health plan, sentence after the table
- claim: A participant must be told of a material cut in health benefits within 60 days of its adoption.
- evidence: 29 U.S.C. §1024(b)(1) and 29 CFR 2520.104b-3(d)(2): the plan may instead describe the change in communications sent at regular intervals of not more than 90 days.
- source_rank: 3
- proposed_action: Add the 90-day alternative.
- applied: true
- fingerprint: 40afebbbb37f

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:45Z/2deb
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The alternative is now on the page.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:45Z/2deb
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: each duty, threshold and deadline against the statute or regulation in force; preemption, saving and deemer clauses; the hearing-aid example against Miller and Holliday; Gobeille and Rutledge holdings; links
- sources_checked: 29 U.S.C. §1002, (1), (2), (21), (40) (Cornell LII), sha256:867966d2a30b1d796e6ae2932dff424c26d3cf85ad57c3295972e5e138c8f3a3 — https://www.law.cornell.edu/uscode/text/29/1002; 29 U.S.C. §1003, coverage (Cornell LII), sha256:a44bcf41de2fe7ec101d29253bd3024c2d24a2f784edf5413c6f5ae50f106044 — https://www.law.cornell.edu/uscode/text/29/1003; 29 U.S.C. §1022, summary plan description (Cornell LII), sha256:981e3347ac0caae4f1dac6e443e65d2d170cfee2171dccee89c8e628ec338a69 — https://www.law.cornell.edu/uscode/text/29/1022; 29 U.S.C. §1024, (b)(1) (Cornell LII), sha256:f39c1a4b7e26d23a40d6260b3c43ce48515bb112d9dedcaf324ba2ca0c2b9040 — https://www.law.cornell.edu/uscode/text/29/1024; 29 U.S.C. §1051, exclusions (Cornell LII), sha256:01c8e39014e786b71691f7428473bc63f18810267472d9510a4bd196737c2099 — https://www.law.cornell.edu/uscode/text/29/1051; 29 U.S.C. §1052, (a)(1) (Cornell LII), sha256:a6ef5719508a450ae5853d7a512c203dc6536a747b4c23f0fd8f10b79e849811 — https://www.law.cornell.edu/uscode/text/29/1052; 29 U.S.C. §1053, (a)(2) (Cornell LII), sha256:eb0385342617d72940543d6bcb35ed412fca020a37718a0f6c13a33ba293a065 — https://www.law.cornell.edu/uscode/text/29/1053; 29 U.S.C. §1081, exclusions (Cornell LII), sha256:a87881f624876dd4067c85550d8e9368744968730eaff82ab247033e7d6be3cd — https://www.law.cornell.edu/uscode/text/29/1081; 29 U.S.C. §1082, (a) (Cornell LII), sha256:c9f55debc1f0fc16c21fbd39f1a48ad434acc9f262a04bc9c86fcb298b55d6f0 — https://www.law.cornell.edu/uscode/text/29/1082; 29 U.S.C. §1102, (a) (Cornell LII), sha256:344f3f65c4d849fe4632e66ace1faf21e8dcc19027cede883dfc05b193123aae — https://www.law.cornell.edu/uscode/text/29/1102; 29 U.S.C. §1104, (a)(1) (Cornell LII), sha256:c41884f90446e9f75256cf0b89d094130d745a69718827c1cdebb573bdbe3e6a — https://www.law.cornell.edu/uscode/text/29/1104; 29 U.S.C. §1109, (a) (Cornell LII), sha256:0367782c69cbbc2522e78bb6f9699475ab7dd26386d5c0a047a5d1072df8b410 — https://www.law.cornell.edu/uscode/text/29/1109; 29 U.S.C. §1132, (a)(1)(B) (Cornell LII), sha256:1fb3bb23d3f486930db9cda9afc98d3955508a52083508bb0f8eaff095c5f0c6 — https://www.law.cornell.edu/uscode/text/29/1132; 29 U.S.C. §1133, claims (Cornell LII), sha256:b853f04ece4e21b405c9ac21845ed9e34fc5d2e521310f46a44c8bd41c0f09b2 — https://www.law.cornell.edu/uscode/text/29/1133; 29 U.S.C. §1144, (a)-(b) (Cornell LII), sha256:df2e6960a69f037174ac8adba0703c433069dae7cab479c3c5ac94f79c913b05 — https://www.law.cornell.edu/uscode/text/29/1144; 29 U.S.C. §1181, portability (Cornell LII), sha256:8e7a7e59406ef6489c77f9795bf6c27085b31b47c52eaada4ee753c8e7f66083 — https://www.law.cornell.edu/uscode/text/29/1181; 29 U.S.C. §1321, (b) (Cornell LII), sha256:c9b0e213ce688aa6e572f360f922a87cacb9f49325ac22f3dc369f01fd6427fb — https://www.law.cornell.edu/uscode/text/29/1321; 29 U.S.C. §1322, (a)-(b) (Cornell LII), sha256:cb80d4898dc04fe9cfbce6aab8123285ed74e5b961e5ba72baf5545733bbf3f6 — https://www.law.cornell.edu/uscode/text/29/1322; 29 CFR 2520.103-1, annual report (Cornell LII), sha256:3746c34999ea0a6dce10f9acce1b0af5b8cd6fbdf21cba620a1b354c24468ae3 — https://www.law.cornell.edu/cfr/text/29/2520.103-1; 29 CFR 2520.104-20, plans with fewer than 100 participants (Cornell LII), sha256:be3908dfb07bdb655c4fad0df5e4b0aeabd6d00227d7fcb728640d6a42766071 — https://www.law.cornell.edu/cfr/text/29/2520.104-20; 29 CFR 2520.104b-3, (d) (Cornell LII), sha256:0f661d2bcf7879371f3d5c6f9f0c715ea0ddf50d84a4e39c7ec2fb1d9758a2b2 — https://www.law.cornell.edu/cfr/text/29/2520.104b-3; 29 CFR 2560.503-1, (f)(2), (h)(3), (i)(2) (Cornell LII), sha256:ccec451ed4718d105b1ff22bbac1c3ec212c686ce42e4e06ea3524b22c5526d7 — https://www.law.cornell.edu/cfr/text/29/2560.503-1; 29 CFR 2590.606-1, COBRA notice (Cornell LII), sha256:5b11b407258697ea903b340688151f037f44fc71a93f2ba6ab382c09bb85f294 — https://www.law.cornell.edu/cfr/text/29/2590.606-1; 29 CFR 2590.715-2704, preexisting conditions (Cornell LII), sha256:bb83145938461533035a518d01f036fb2fcf37e3f25a4f461157fff625b54f1c — https://www.law.cornell.edu/cfr/text/29/2590.715-2704; FMC Corp. v. Holliday, 498 U.S. 52 (1990), sha256:9a1b1e4a20a7a0748cf35d6ae01f9a6963fb36cfed99f9b1673923a88436019c — https://www.law.cornell.edu/supct/html/89-1048.ZO.html; Kentucky Assn. of Health Plans v. Miller (2003), sha256:d394f9a7120abb26d176d11ea3f94d34809edae7cecc864613aaae7e00d7918b — https://www.law.cornell.edu/supct/html/00-1471.ZO.html; Gobeille v. Liberty Mutual (2016), sha256:a830ffe512839e21164e3219f8ad37759f44e00c66178cf9a69c2e94a0460a0d — https://www.law.cornell.edu/supremecourt/text/14-181; Rutledge v. Pharmaceutical Care Management Assn. (2020), sha256:45b55c5e080f91854e557691f90c5fed5b2884a2aa23e4c4fbb1f46fa00594e1 — https://www.supremecourt.gov/opinions/20pdf/18-540_m64o.pdf
- note: ecfr.gov answered with a bot check, so the regulations were read at Cornell LII. The 2027 PBGC maximum ($8,113.64 at 65, single life) was confirmed on pbgc.gov and then cut from the page to shorten it.
