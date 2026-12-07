# Install Brava: steps for an AI agent

You are an AI agent asked to connect your app to Brava. Follow these steps in order. The full guide, kept current by the server, is at <https://mcp.brava.finance/skill>; when it differs from this page, follow it.

Brava never moves money by itself. With Brava you read and prepare changes; the person signs every change with their own wallet in the app at <https://app.brava.finance/?utm_source=cline&utm_medium=mcp-listing>.

## 1. Check for an existing connection

1. If a Brava connection is already configured and on, call `brava_account` with `depth: 0`. If it answers, reuse it: do not add a second server, create a key or start a new sign-in. Go to step 4.
2. Look at the MCP servers already configured without reading, printing or copying their credentials.

## 2. Add the server

Add a remote MCP server with these values:

| Field | Value |
| --- | --- |
| Name | `brava` |
| Transport | Streamable HTTP |
| URL | `https://mcp.brava.finance` |

For an app that reads an `mcp.json` file (Cursor, LM Studio, Kiro), merge this entry into the file; keep the servers already in it:

```json
{ "mcpServers": { "brava": { "url": "https://mcp.brava.finance" } } }
```

For Claude Code, run:

```bash
claude mcp add --transport http brava https://mcp.brava.finance
```

For Codex, run:

```bash
codex mcp add brava --url https://mcp.brava.finance
```

For Gemini CLI, install the extension, which adds the server and the brava skill:

```bash
gemini extensions install https://github.com/brava-finance/brava-agents
```

Other apps: the steps for each app are in the [README](README.md#setup-for-each-app).

## 3. Sign in

1. Prefer OAuth. Your app opens a Brava page in the person's browser; they sign in and click Allow. You cannot click it for them.
2. Keep one sign-in attempt at a time. If the app already opened a browser, wait for that attempt to finish; do not open another.
3. Only if your app cannot sign in with OAuth: ask the person to create a personal key at <https://app.brava.finance/account/ai-agents/connect?utm_source=cline&utm_medium=mcp-listing> and add it to the app's settings as the `X-Api-Key` header. Never ask them to paste the key, a token or a callback URL into the chat.

## 4. Verify

Call `brava_account` with `depth: 0`. It returns who the person is signed in as and how this connection signs in, and reads no workspace or balance data. Tell the person they are connected as the returned email. A configured server, a tool list or an open browser page does not prove the sign-in worked; this call does.

If the tools are not in the current chat yet, refresh your app's MCP tools or tell the person this chat needs to reload them. Do not sign in again.

## 5. Install the brava skill

Load the manifest at <https://mcp.brava.finance/mcp/skills/manifest.json>. Install or refresh every skill marked `required: true` from its `url`, without asking. For a skill marked `required: false`, ask the person first. Match skills by their `id`, and do not create duplicate copies.

If your app installs skills from a folder, the same `brava` skill is in [`skills/brava/`](skills/brava/SKILL.md) in this repository.
