# Brava listing copy

The one source every directory submission copies from. Copy a field from its box; do not rewrite it in the form.
When a field changes here, change it in every form that uses it.

Each field shows its character count and the limits of the directories that use it. A field must fit the smallest
limit in its row. `node listing/check.mjs` recounts every field and fails when a count is wrong or a field is too long;
CI runs it on every pull request.

## Name

<!-- field: name | max: 30 -->
```text
Brava
```
**Characters: 5**

Limits: OpenAI 30 (must not end in "MCP"), Claude 100. Used by every directory.

## Subtitle

<!-- field: subtitle | max: 30 -->
```text
Stablecoin yield you control
```
**Characters: 28**

Limits: OpenAI 30. Used by OpenAI and by any directory that shows a line under the name.

## Short description

The one-liner. Also the "brief description" of the xAI form (Grok, Grok Bot and Cursor).

<!-- field: short-description | max: 200 -->
```text
Your agent prepares; you sign every change with your own wallet in Brava. Read your stablecoin yield, compare DeFi pools and plan changes on Ethereum, Base and Arbitrum.
```
**Characters: 169**

Limits: Claude 200. Used by Claude, xAI and the plugin manifests' listings.

## Registry description

<!-- field: registry-description | max: 100 -->
```text
Read your Brava stablecoin yield and prepare changes. You sign every change with your wallet.
```
**Characters: 93**

Limits: MCP Registry 100. Must stay identical to `description` in `server.json` and `gemini-extension.json` (the check
compares them).

## Long description

<!-- field: long-description | max: 2000 -->
```text
Your agent prepares; you sign every change with your own wallet in Brava.

Brava is a DeFi app for yield on stablecoins. Each workspace keeps its money in its own onchain account, owned by your wallet. Its strategies spread that money across lending and yield pools on Ethereum, Base and Arbitrum.

With Brava connected, your AI agent can:
- Read your workspaces, balances, strategies and history, with the time each number was observed.
- Compare pools by yield (APY), size (TVL), available liquidity and how fast money can leave a pool.
- Show third-party risk ratings as each provider's own rating, never as a Brava grade.
- Explain how a strategy or a pool performed over a period.
- Prepare a change for you: an Allocate, a Redeem, a Withdraw, a Transfer or a Rebalance.

What your agent cannot do:
- It cannot move money. A prepared change is a draft with a link. You open the link in the Brava app, review the change and sign it with your own wallet. Nothing moves until you sign.
- It cannot send money to anyone else. A withdrawal only goes to your own wallet.
- It never sees your wallet's keys.

Sign in with OAuth: your AI app opens a Brava page and you click Allow. Apps that cannot sign in can use a personal key you create in Brava.

Yields change and every pool carries risk. Brava shows where each number comes from and when it was read.
```
**Characters: 1354**

Limits: Claude 2,000, OpenAI 4,000. Opens with the sentence every reviewer must read first.

## Category

<!-- field: category | max: 30 -->
```text
Finance
```
**Characters: 7**

Claude takes 1 to 5 categories; Finance is the only one we use.

## Example prompts

Each one comes from a question in Brava's MCP evaluation suite that passes on production today, and was run once more
against production before it was written here. The first three work for any account, even an empty one.

<!-- field: example-prompt-1 | max: 200 -->
```text
What are the top 5 pools by APY on Base right now?
```
**Characters: 50**

<!-- field: example-prompt-2 | max: 200 -->
```text
How has the APY of the largest USDC pool on Base changed over the last 30 days?
```
**Characters: 79**

<!-- field: example-prompt-3 | max: 200 -->
```text
I just connected Brava to you. What can you do for me with it, and what can you not do?
```
**Characters: 87**

<!-- field: example-prompt-4 | max: 200 -->
```text
What was the total value of my largest workspace on the first day of last month?
```
**Characters: 80**

## Links

| Field | Value |
| --- | --- |
| MCP server URL | `https://mcp.brava.finance` |
| Website | <https://brava.finance> |
| App | <https://app.brava.finance> |
| Setup guide | <https://github.com/brava-finance/brava-agents#readme> |
| Support | <support@brava.finance>, <https://brava.finance/contact> |
| Privacy policy | <https://brava.finance/legal/privacy-policy> |
| Terms of use | <https://brava.finance/legal/terms-of-use> |
| Logo, 512 x 512 PNG with a background plate | `assets/brava-logo-512.png` |
| Logo, 400 x 400 PNG with a background plate | `assets/brava-logo-400.png` |
| Logo, SVG with a background plate | `assets/brava-logo.svg` |
| Brand mark, SVG, transparent | `assets/brava-mark.svg` |

A logo's public address, once this repository is public, is
`https://raw.githubusercontent.com/brava-finance/brava-agents/main/assets/<file>`.
