# Community Center verification

Standalone page: community/index.html. Source retrieved after commit. Address comparison is local, case-insensitive, validates 40 hexadecimal characters, and does not verify chain state or checksum. No wallet connection or external scripts. Browser deployment and interaction tests remain pending.

Manual test cases: official address matches; a different valid address does not match; malformed input is rejected; mixed-case official address matches. Verify mobile layout and external links. No payments or token rewards.

## Follow-up
Founder screenshot confirms deployed page renders. Equivalent comparison logic tested against official mixed-case and lowercase addresses, a different valid address, malformed input and surrounding whitespace; expected results obtained. Actual browser form submission and mobile layout remain unverified.

Founder screenshot confirms actual browser form submission with official token address and expected match message. Negative browser cases and new liquidity reference checker remain unverified in browser.
