# CHTC security evidence register

Project documentation, not an independent audit.

| Control | Evidence status | Next verification |
|---|---|---|
| Token source and bytecode | Website reports verified source and internal runtime checks | Retrieve explorer source and deployed bytecode independently |
| Six vesting contracts | Project reports deployment and funding | Reconcile current balances, beneficiaries and release schedules |
| Six Safe wallets | Project reports 2-of-3 and shared owners | Verify current owners, threshold, modules and guards |
| LP lock | Project reports 577.5916 LP until 2027-11-30 | Obtain exact lock ID, receipt, beneficiary and current locked fraction |
| Community checker | Positive browser case confirmed by founder; local logic only | Negative browser cases and liquidity checker deployment |
| Independent audit | Not completed | Obtain scope and quotation before any paid engagement |

Do not publish private keys, recovery phrases, credentials or signer device details. No transactions are required to collect public evidence. No security guarantee is implied.

## LP holder evidence — 2 December 2026
Founder-supplied BscScan screenshot displays PinkLock V2 577.5916 LP (100.0000% rounded), Fee To Address 0.0001 LP, null address 0.0000 LP. Supports near-total locker custody, not individual lock terms. Exact lock ID, beneficiary, expiry and raw balances remain outstanding. Screenshot crop does not show pair address or block; context is the requested CHTC pair holder page.

## PinkLock details evidence — 2 December 2026
Founder-supplied PinkLock details screenshot received 2 December 2026 identifies CHTC/WBNB pair 0x7b3d06bf0fc7ea745403af067fcd61dd346272a1, PancakeSwap, title Chitos Coin Liquidity Lock, 577.5916 LP locked, displayed value USD 68, owner 0x41C889c86E3030C112cF21D9Ecb3846166Fe094F, lock date 2026-11-30 15:04 UTC, unlock date 2027-11-30 09:09 UTC, unlocked amount 0. Consistent with earlier holder screenshot. Lock ID, transaction receipt, raw balances and independent live verification remain outstanding. Displayed USD value is not a live quote or guarantee.

## Direct lock record reference
Founder supplied [PinkLock BSC record #2120608](https://www.pinksale.finance/pinklock/bsc/record/2120608) on 2 December 2026. The identifier is derived from the URL and associated with the preceding screenshots by the founder. Independent live retrieval and transaction hash verification remain outstanding.

## Lock transaction evidence
Founder-supplied BscScan transaction screenshot shows Success at block 136635114, 2026-11-30 15:04:51 UTC, with 577.59158205193570506 Cake-LP transferred from Liquidity Safe to PinkLock V2. Transaction hash transcribed from screenshot: 0x937d56c9a361064a3729d70937ad9912e26d0a769bb061813ae517fb4a671e6f. Consistent with PinkLock record #2120608 and prior holder evidence. Independent live retrieval and log-level pair verification remain pending.
[Transaction receipt](https://bscscan.com/tx/0x937d56c9a361064a3729d70937ad9912e26d0a769bb061813ae517fb4a671e6f)


## RPC custody reconciliation — 2 December 2026
Public RPC check at BNB Smart Chain block 136863524 (2 December 2026 UTC+7) verified the successful LP transfer from Liquidity Safe to 0x407993575c91ce7643a4d4ccacc9a98c36ee1bbe and recipient balance of 577.591582051935705060 LP against total supply 577.591711008132196337 LP (99.9999% truncated). This verifies custody at that block, not individual lock terms, future custody or an audit. PinkLock UI reports unlock 30 November 2027 09:09 UTC. DEX Screener API returned no pair; current USD valuation remains unverified.
