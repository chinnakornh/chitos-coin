# Chitos Coin Mainnet Whitepaper V1.3

## CHTC / WHITEPAPER

## Community culture. AI ambition.

Version 1.3 | Liquidity Expansion Edition | 29 November 2026

BNB Smart Chain | Chain ID 56 | BEP-20

| Initial supply | Initial vesting | Initial multisig |
| --- | --- | --- |
| 1 billion CHTC | 950 million (95%) | 50 million (5%) |

Mainnet deployment and initial distribution are reported complete. A public PancakeSwap V2 pool has been created and expanded on 29 November 2026; developer buy and sell tests succeeded according to supplied transaction receipts; independent public trading activity has not been verified. AI Hub is in private beta. No independent security audit has been completed. This document is informational, not an investment offer.

[Official project website](https://chinnakornh.github.io/chitos-coin/)

## 01 / Executive summary

Chitos Coin (CHTC) is a community-oriented BEP-20 token combining meme culture with a planned AI utility ecosystem. The token is deployed on BNB Smart Chain mainnet. Its design emphasizes a fixed initial issuance, scheduled distribution and transparent custody. The token itself does not provide AI services, equity, ownership rights, dividends or guaranteed returns.

## 02 / Vision and proposed utility

The ecosystem explores AI-assisted content creation, productivity tools and community participation. CHITOS AI HUB is available in private beta with five AI tools and wallet connection. No token purchase is required. Token payments, redemption, wallet-based authentication and production credit accounting are not enabled.

Potential future uses include access credits, service payments and contribution rewards, subject to technical feasibility, legal review and actual product delivery. The beta is not a production-grade financial service; authentication, abuse controls and operational security require further development.

[CHITOS AI HUB](https://chinnakornh.github.io/chitos-coin/ai/)

## 03 / Token architecture

| Parameter | Mainnet configuration |
| --- | --- |
| Name / symbol | Chitos Coin / CHTC |
| Network / decimals | BNB Smart Chain (56) / 18 |
| Initial issuance | 1,000,000,000 CHTC; one-time mint |
| Implementation | OpenZeppelin 5.6.0; ERC20, Burnable, Permit |
| Compiler | Solidity 0.8.34; optimizer 200; Cancun |
| Controls | No additional mint, transfer tax, owner controls or upgrade mechanism |

Holder-authorized burning reduces total supply. EIP-2612 permit authorizes allowances by signature; users must verify spender, amount, deadline and domain before signing.

[0x5ab5c557c2eb29fc1c3642b31345049f0dc31208](https://bscscan.com/address/0x5ab5c557c2eb29fc1c3642b31345049f0dc31208#code)

## 04 / Distribution and vesting

At initial distribution completion, 950 million CHTC were allocated to six funded vesting contracts and 50 million CHTC to four of six Safe wallets. The deployer held zero CHTC at that snapshot. No presale is planned. Initial allocation is not equivalent to circulating supply.

| Allocation | Total M | Initial M | Vesting M | Cliff | Release |
| --- | --- | --- | --- | --- | --- |
| Community & Rewards | 400 | 10 | 390 | 0 | 48 |
| Liquidity & Exchange | 200 | 30 | 170 | 0 | 36 |
| AI Utility Ecosystem | 150 | 5 | 145 | 0 | 48 |
| Founder & Team | 100 | 0 | 100 | 12 | 36 |
| Marketing & Partnership | 100 | 5 | 95 | 0 | 36 |
| Reserve | 50 | 0 | 50 | 24 | 24 |
| Total | 1000 | 50 | 950 | - | - |

M = million CHTC. Each period is exactly 30 days. The common start is 29 November 2026, 13:30:12 UTC+7 (Unix 1795933812). First release eligibility occurs one period after cliff end. Anyone may call release; tokens go only to the immutable beneficiary. Release is not automatic and requires full remaining funding. There is no administrative rescue or beneficiary replacement. Liquidity allocation vesting is not an LP token lock.

| Allocation | First eligible release | Final scheduled vesting |
| --- | --- | --- |
| Community & Rewards | 29 Dec 2026 | 08 Nov 2030 |
| Liquidity & Exchange | 29 Dec 2026 | 13 Nov 2029 |
| AI Utility Ecosystem | 29 Dec 2026 | 08 Nov 2030 |
| Founder & Team | 24 Dec 2027 | 08 Nov 2030 |
| Marketing & Partnership | 29 Dec 2026 | 13 Nov 2029 |
| Reserve | 18 Dec 2028 | 08 Nov 2030 |

All dates use 13:30:12 UTC+7. Scheduled vested amount is allocation multiplied by completed release periods divided by release duration, rounded down in base units and capped at allocation. Actual transfers require an on-chain release transaction.

## 05 / Custody and transparency

Six separate Safe 1.4.1 wallets are configured with a 2-of-3 threshold and the same three signers. Shared computer storage creates correlated compromise risk. Independent devices or hardware wallets, offline backups and periodic custody review are recommended before further asset movements.

The project dashboard displays the historical initial distribution snapshot and contractual schedule, not real-time balances or circulating supply. Explorer links below allow readers to inspect each contract.

[Official transparency dashboard](https://chinnakornh.github.io/chitos-coin/)

[Distribution completion reference block 136205293](https://bscscan.com/block/136205293)

Mainnet registry: each vesting contract pays its corresponding Safe. The addresses below are public contract addresses, not payment instructions.

**Community & Rewards**

[Vesting: 0x18a545f86eeab144f7eca2627e1582dee1ab7332](https://bscscan.com/address/0x18a545f86eeab144f7eca2627e1582dee1ab7332)

[Safe: 0x342769262473f589bef2550b000c0615aef9899b](https://bscscan.com/address/0x342769262473f589bef2550b000c0615aef9899b)

**Liquidity & Exchange**

[Vesting: 0xf706229c1c918284cc453b9cbcfa15d3da1bcac8](https://bscscan.com/address/0xf706229c1c918284cc453b9cbcfa15d3da1bcac8)

[Safe: 0x41c889c86e3030c112cf21d9ecb3846166fe094f](https://bscscan.com/address/0x41c889c86e3030c112cf21d9ecb3846166fe094f)

**AI Utility Ecosystem**

[Vesting: 0x7d7722fdaeb8a806530f07a171a3d1bb0f72a4c6](https://bscscan.com/address/0x7d7722fdaeb8a806530f07a171a3d1bb0f72a4c6)

[Safe: 0x090fdb6202def8f5484f07b53f2b9451379374e4](https://bscscan.com/address/0x090fdb6202def8f5484f07b53f2b9451379374e4)

**Founder & Team**

[Vesting: 0xd1c3bd4a35826211079e0cd26ee59e4f0ac754e8](https://bscscan.com/address/0xd1c3bd4a35826211079e0cd26ee59e4f0ac754e8)

[Safe: 0xd50a0d26ca7986b6b5f7f6e0141cd1b99b3fbbd8](https://bscscan.com/address/0xd50a0d26ca7986b6b5f7f6e0141cd1b99b3fbbd8)

**Marketing & Partnership**

[Vesting: 0x7338da945bd6c53c969ee34cc96d34c10da5252a](https://bscscan.com/address/0x7338da945bd6c53c969ee34cc96d34c10da5252a)

[Safe: 0x6c37df37d76fc9bc5540e53a500036c9fb3d08e8](https://bscscan.com/address/0x6c37df37d76fc9bc5540e53a500036c9fb3d08e8)

**Reserve**

[Vesting: 0x29efb18f38eb679d0bc81d0771e11259531c0545](https://bscscan.com/address/0x29efb18f38eb679d0bc81d0771e11259531c0545)

[Safe: 0xcc5eeb395e4710dccb66cb7db327b919d672dd20](https://bscscan.com/address/0xcc5eeb395e4710dccb66cb7db327b919d672dd20)

## 06 / Development status and security

Project records report 13 original project-deployed contracts (excluding the subsequently created PancakeSwap pair): one token, six vesting contracts and six Safe proxies. All six vesting contracts were funded at initial distribution completion. BscScan confirmed matching bytecode and ABI for the token and Community vesting contract. Other vesting contracts display similar-match source information; separate explorer verification and proxy linking are not complete for every contract. Source verification is not a security audit.

Reported testnet checks passed 164/164, including allocation reconciliation, early-release rejection and vesting boundary calculations. A two-owner Safe execution and single-signature rejection were tested. Actual post-unlock release and third-signer execution were not tested. Mainnet deployment and distribution checks were performed using project scripts; no independent audit has been completed.

Internal security review administratively closed under the project-approved scope using existing BscScan evidence and reported read-only Mainnet integrity results. At block 136268830 (chain 56), 37/37 checks passed, including artifact integrity and runtime bytecode matching for the token and all six vesting contracts. No additional transactions or gas were required. Additional analysis and separate explorer checks were waived, not passed. No independent third-party audit was conducted.

Developer Mainnet buy and sell tests passed according to supplied BscScan receipts: [buy transaction](https://bscscan.com/tx/0x172ed0f93a4910506997df6eccc82bff45ac0b79386127b729afbe05dc0daf93) (block 136264319) and [sell transaction](https://bscscan.com/tx/0x314bd85e67c6cce22b41b4088861e87200b4fa82c1245d3915205b39426d1f79) (block 136264961). These tests do not establish general security or organic market demand.

[Integrity reference block](https://bscscan.com/block/136268830) (block reference, not the test report itself).

[Token deployment transaction](https://bscscan.com/tx/0xd0a1db0f2353a40e3d701e863f0f2f9e46532042687bfaa8b3d0a0ffadb49179)

[Safe singleton 1.4.1](https://bscscan.com/address/0x41675C099F32341bf84BFc5382aF534df5C7461a)

## 06A / PancakeSwap V2 trading and liquidity

On 28 November 2026 at 13:16:59 UTC (20:16:59 UTC+7), the Liquidity & Exchange Safe executed a two-action batch approving 100,000 CHTC and adding liquidity through PancakeSwap V2. The supplied receipt reports Success and the Safe emitted ExecutionSuccess. PairCreated, Transfer, Deposit, Sync and Mint events document the initial pool. The website provides an external swap link with CHTC selected; it does not itself connect wallets or execute trades.

| Launch parameter | Historical creation snapshot |
| --- | --- |
| Network / DEX | BNB Smart Chain (56) / PancakeSwap V2 |
| Pair / block | CHTC/WBNB / 136237008 |
| Initial CHTC reserve | 100,000 CHTC |
| Initial WBNB reserve | 0.001 WBNB (wrapped from 0.001 BNB) |
| Initial reserve ratio | 0.00000001 BNB per CHTC |
| Initial LP total minted | 10 LP tokens (18 decimals) |
| LP minted to Liquidity Safe | 9.999999999999999 LP |
| Minimum LP permanently assigned to zero address | 0.000000000000001 LP (1,000 base units) |
| LP custody | Liquidity & Exchange Safe; 2-of-3 |

The initial pool uses 0.01% of initial CHTC issuance and 100,000 of the 30 million CHTC initially assigned to the Liquidity Safe. Immediately after the recorded batch, the implied remaining Safe CHTC balance was 29.9 million, assuming no other movements. This is not a live balance. The initial reserve ratio is not an executable price, valuation, guaranteed floor or market capitalization. No additional issuance occurred in the liquidity transaction.

**Contract directory and evidence**

[Pair: 0x7b3d06bf0fc7ea745403af067fcd61dd346272a1](https://bscscan.com/address/0x7b3d06bf0fc7ea745403af067fcd61dd346272a1)

[Router: 0x10ed43c718714eb63d5aa57b78b54704e256024e](https://bscscan.com/address/0x10ed43c718714eb63d5aa57b78b54704e256024e)

[Factory: 0xca143ce32fe78f1f7019d7d551a6402fc5350c73](https://bscscan.com/address/0xca143ce32fe78f1f7019d7d551a6402fc5350c73)

[WBNB: 0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c](https://bscscan.com/address/0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c)

[Liquidity creation transaction](https://bscscan.com/tx/0x3c7733409d34c6e30bdfa7cdfae9d89db74a8ebbd653e4f2e899a4805c2b2c2f)

[Creation block 136237008](https://bscscan.com/block/136237008)

[PancakeSwap external swap interface](https://pancake.xyz/swap?chain=bsc&inputCurrency=BNB&outputCurrency=0x5ab5c557c2eb29fc1c3642b31345049f0dc31208)

**LP custody and market limitations**

LP tokens issued to the Safe are not time-locked or burned. Authorized Safe signers can remove liquidity or transfer LP tokens. The minimum LP assigned to the zero address is a protocol mechanism, not a project CHTC burn or a lock of the remaining LP. The existing liquidity vesting contract holds CHTC, not LP tokens. No commitment to maintain or increase liquidity is made.

The pool remains extremely small despite the first expansion. Supplied interface screenshots show a quote of approximately 99.650598 CHTC for 0.000001 BNB and 49,937.421777 CHTC for 0.001 BNB, with a high-price-impact warning on the larger quote. These are historical indicative quotes, not executed swaps. Fees, price impact, slippage, arbitrage, MEV, liquidity removal and changing reserves can materially affect outcomes. A user may lose the entire traded amount. Verify the network, token address, route, minimum received and fees before any transaction. No trading volume, current reserves, live price or market capitalization is independently verified.

## 06B / First liquidity expansion and market tracking

On 29 November 2026 at 05:53:29 UTC (12:53:29 UTC+7), the Liquidity Safe executed a two-signature batch on BNB Smart Chain at block 136369836. The supplied receipt and logs show Approval, Transfer, Deposit, Sync, Mint and ExecutionSuccess. The existing pair was used; no new CHTC issuance occurred.

| Metric | Historical transaction snapshot |
| --- | --- |
| CHTC added | 767,919.969277656271701152 |
| BNB supplied | 0.008 |
| WBNB added | 0.007999999999999999 |
| BNB refunded | 0.000000000000000001 (1 wei) |
| CHTC reserve after expansion | 865,896.964177624736724580 |
| WBNB reserve after expansion | 0.009020700060628770 |
| LP minted to Liquidity Safe | 78.378221986307579132 |
| Separate LP mint to another address | 0.000081991674928527 |

The separate LP mint was to 0x0ED943Ce24BaEBf257488771759F9BF482C39706; its purpose is not independently verified here. Project LP is held under 2-of-3 multisig custody, not time-locked or burned. Current LP balances have not been independently checked.

[Expansion transaction receipt](https://bscscan.com/tx/0x6c5fe20ddabebd605214f792469c637f976e8408b5f16dfcf4a2dfc84e36ed6c)

[Expansion block 136369836](https://bscscan.com/block/136369836)

| Market metric | DEX Screener | GeckoTerminal |
| --- | --- | --- |
| Snapshot time (UTC+7) | 29 Nov, 12:57 | 29 Nov, 12:59 |
| Displayed liquidity | $9 | $10 |
| Displayed CHTC price | $0.000005774 | $0.000005773 |
| 24h swaps (buy / sell) | 4 (3 / 1) | 4 (3 / 1) |
| Displayed holders | 13 | 14 |
| Low liquidity warning | Yes | Yes |
| GT Security Score | Not applicable | 21 |

These are supplied screenshots, not live data or independently verified market statistics. Differences may reflect rounding or update timing. Additional buys appear from distinct addresses, but their independence and identity are unverified. Displayed market capitalization and FDV are not realizable cash values. The expansion does not establish market demand, safety, a price floor or listing eligibility. Very low liquidity continues to create substantial price impact and loss risk.

[DEX Screener pair](https://dexscreener.com/bsc/0x7b3d06bf0fc7ea745403af067fcd61dd346272a1)

[GeckoTerminal pool](https://www.geckoterminal.com/bsc/pools/0x7b3d06bf0fc7ea745403af067fcd61dd346272a1)

## 07 / Roadmap

| Phase | Status / scope |
| --- | --- |
| 1. Foundation | Core implementation completed; internal security review closed within the approved scope. |
| 2. Mainnet | Deployment and initial distribution reported complete; additional explorer checks waived for this review; legal review remains. |
| 3. Market readiness | PancakeSwap V2 pool created and expanded; DEX Screener and GeckoTerminal indexed; website V1.4 deployed; liquidity remains extremely limited. Legal and custody review remain open. |
| 4. Ecosystem | Validate AI utility, improve beta controls, build community and transparent reporting. |
| 5. Exchange applications | Evaluate eligibility for Binance Global and other exchanges; independent approval required. No listing guaranteed. |

## 08 / Risks and legal notice

CHTC is experimental. Smart contract defects, permanent loss or compromise of keys, irreversible transfers, market volatility, illiquidity, regulatory changes and failure to deliver utility may cause total loss. Vesting cannot guarantee market stability or liquidity. Multisig custody does not eliminate signer compromise or collusion. AI services may produce inaccurate content, experience outages or change availability.

This document is informational, not an offer, investment recommendation or promise of returns. Before further public distribution, marketing or trading activity, obtain jurisdiction-specific legal advice, including Thai digital-asset requirements. No exchange affiliation, endorsement or approval is claimed. A public DEX pool exists as of this edition; this does not establish regulatory approval or verified trading volume.

## 09 / Governance and updates

Project decisions are initially coordinated by the project team; token voting is not implemented. Immutable token and vesting parameters cannot be changed after deployment. Safe owners and thresholds can be changed through authorized Safe transactions. Future utility and roadmap plans may change. Material changes, custody arrangements and known risks should be published with versioned updates.

## Official channels and document record

V1.3 change record: added first liquidity expansion, receipt and market tracking snapshots; updated roadmap and liquidity risks. No independent live-chain verification or audit performed.

V1.2 change record: recorded administrative closure of the internal security review, reported integrity results and developer buy/sell receipts. No independent audit or new verification performed.

V1.1 change record: added the DEX launch snapshot, pair and protocol addresses, transaction evidence, LP custody and market-risk disclosures; updated roadmap and trading status. Original token architecture, allocations, vesting and custody registry are retained.

[Website](https://chinnakornh.github.io/chitos-coin/)

[GitHub](https://github.com/chinnakornh/chitos-coin)

[X](https://x.com/ChitosCoinAI)

[Telegram](https://t.me/ChitosCoinAI)

[Discord](https://discord.gg/GyaH9vCHdU)

Revision basis: Whitepaper V1.0 and Whitepaper v0.1 (27 November 2026), project deployment manifest and reported completion snapshot, BscScan screenshots and dashboard screenshots supplied by the project operator. V1.1 additionally uses the supplied liquidity transaction receipt, event logs and PancakeSwap quote and website screenshots. This edition does not constitute an independent live-chain attestation.

Never send funds or disclose wallet credentials to anyone claiming to represent CHTC.
