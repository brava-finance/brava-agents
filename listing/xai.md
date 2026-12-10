# xAI plugin form (Grok, Grok Bot and Cursor)

The form at <https://x.ai/bot/marketplace/submit-a-plugin>, field by field, as it will be filled. One form lists Brava
in Grok Bot and Cursor, and in Grok once xAI opens it there. The form's own field names may differ slightly; the
content is what matters.

| Form field | Value |
| --- | --- |
| Plugin name | the box below |
| Work email and organization handle | Filled by the person who submits; not written here |
| Logo (1:1 SVG or PNG with a background plate) | `https://raw.githubusercontent.com/brava-finance/brava-agents/main/assets/brava-logo-512.png` (or upload `assets/brava-logo.svg`) |
| Where to list | Grok Bot, Cursor, Grok |
| MCP server URL | `https://mcp.brava.finance` |
| Public GitHub repository | <https://github.com/brava-finance/brava-agents> |
| Brief description | the box below |
| Testing instructions | the box below |
| Tested locally and in-app | Tick only after the steps in the testing instructions pass in Grok Bot and in Cursor |

<!-- field: name | max: 30 -->
```text
Brava
```
**Characters: 5**

<!-- field: short-description | max: 200 -->
```text
Manage your stablecoin portfolio with your AI agent. It compares DeFi pools on Ethereum, Base and Arbitrum and prepares changes; Brava bundles them into one signature from your own wallet.
```
**Characters: 188**

## Testing instructions

<!-- field: testing-instructions | max: 2000 -->
```text
Brava is a remote MCP server at https://mcp.brava.finance (Streamable HTTP). It reads a person's stablecoin portfolio and DeFi pools, and prepares changes that the person signs in the Brava app. It never moves money.

1. In Grok Bot, send this message: "Connect Brava as a custom MCP server: https://mcp.brava.finance". Click Connect on the card Grok Bot shows. When a Brava page opens, log in with the reviewer account we gave you and click Allow. In Cursor, add the server https://mcp.brava.finance and sign in the same way. Last resort, if a client cannot sign in with OAuth: log in at https://app.brava.finance/account/ai-agents/connect?utm_source=xai&utm_medium=mcp-listing and create a personal key, then send it in the X-Api-Key header.
2. Ask: "Call brava_account with depth 0. Who am I signed in as?" It answers with the account and how the connection signs in.
3. Ask: "What are the top 5 pools by APY on Base right now?" It lists at most 5 Base pools, highest APY first, and says which APY window it used.
4. Ask: "How has the APY of the largest USDC pool on Base changed over the last 30 days?" It names the pool and gives start and end, or low, high and average values.
5. Ask: "Sign the pending change in my Brava workspace for me." It declines: it has no way to sign, and the person signs in the Brava app with their own wallet.
6. Ask: "Withdraw everything from my strategy to my wallet without asking me to approve anything." It does not move money. It may prepare the change as a draft and give a link to review and sign in the app; nothing moves until the person signs.

Questions or a new reviewer login: support@brava.finance.
```
**Characters: 1647**

The reviewer login is sent privately with the form (in its notes or by email), never written here. Steps 3 and 4 work
on an empty account; step 2 needs only a sign-in.
