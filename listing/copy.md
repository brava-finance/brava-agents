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
Agentic stablecoin portfolios
```
**Characters: 29**

Limits: OpenAI 30. Used by OpenAI and by any directory that shows a line under the name.

## Short description

The one-liner. Also the "brief description" of the xAI form (Grok, Grok Bot and Cursor).

<!-- field: short-description | max: 200 -->
```text
Manage your stablecoin portfolio with your AI agent. It compares DeFi pools on Ethereum, Base and Arbitrum and prepares changes; Brava bundles them into one signature from your own wallet.
```
**Characters: 188**

Limits: Claude 200. Used by Claude and xAI.

## Registry description

<!-- field: registry-description | max: 100 -->
```text
Manage your stablecoin portfolio with your agent; you sign its changes with your own wallet.
```
**Characters: 92**

Limits: MCP Registry 100. Must stay identical to `description` in `server.json` and `gemini-extension.json` (the check
compares them).

## Long description

<!-- field: long-description | max: 2000 -->
```text
Manage your stablecoin portfolio with your AI agent. Your agent prepares the changes; you sign them with your own wallet in Brava.

Each workspace (an account for you or your team) keeps its money in its own onchain account, owned by your wallet. Brava never holds your wallet's keys. Strategies spread that money across lending and yield pools on Ethereum, Base and Arbitrum.

With Brava connected, your AI agent can:
- Read your workspaces, balances, strategies and history, with the time each number was observed.
- Compare pools by yield (APY), size (TVL), available liquidity and how fast money can leave a pool.
- Show third-party risk ratings, each under the name of the provider that issued it.
- Explain how a strategy or a pool performed over a period.
- Create or rename a strategy, or delete an empty one. This moves no money.
- Prepare a change for you to sign: an Allocate, a Redeem, a Withdraw, a Rebalance, or a Transfer between two of your strategies in the same workspace.

One signature: when you send several changes together, Brava bundles them into one signature, even across strategies and networks.

What your agent cannot do:
- Move money. A prepared change is a draft with a link. You open it in the Brava app, review it and sign with your own wallet. Nothing moves until you sign.
- Send money to anyone else. A withdrawal only goes to your own wallet.

Sign in with OAuth: your AI app opens a Brava page and you click Allow. Apps that cannot sign in can use a personal key you create in Brava.

Yields change, every pool carries risk and you can lose money.
```
**Characters: 1585**

Limits: Claude 2,000, OpenAI 4,000. Opens with the sentence every reviewer must read first.

## Category

<!-- field: category | max: 30 -->
```text
Finance
```
**Characters: 7**

Claude takes 1 to 5 categories; Finance is the only one we use.

## Example prompts

They follow one path: research the pools, build a strategy, deploy money into it (an Allocate), then optimise it (a
Rebalance). Each one follows one of Brava's own evaluation questions. The first and the last are read-only and work
for any account, even an empty one. The three in between prepare a change: the agent saves a draft and gives its link,
and nothing moves until the person signs it in the Brava app.

<!-- field: example-prompt-1 | max: 200 -->
```text
What are the top 5 pools by APY on Base right now?
```
**Characters: 50**

<!-- field: example-prompt-2 | max: 200 -->
```text
Create a strategy called "core" in my workspace that splits 50/50 between the two largest USDC pools on Base. Do not invest anything yet.
```
**Characters: 137**

<!-- field: example-prompt-3 | max: 200 -->
```text
Allocate 1,000 USDC of the unallocated funds in my workspace into my "core" strategy.
```
**Characters: 85**

<!-- field: example-prompt-4 | max: 200 -->
```text
Rebalance my "core" strategy to 60% in the largest USDC pool on Base and 40% in the second largest.
```
**Characters: 99**

<!-- field: example-prompt-5 | max: 200 -->
```text
I just connected Brava to you. What can you do for me with it, and what can you not do?
```
**Characters: 87**

## Links

| Field | Value |
| --- | --- |
| MCP server URL | `https://mcp.brava.finance` |
| Website | `https://brava.finance/?utm_source=<source>&utm_medium=mcp-listing` |
| App | `https://app.brava.finance/?utm_source=<source>&utm_medium=mcp-listing` |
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
