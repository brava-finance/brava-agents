# Brava for AI agents

**Your agent reads and prepares. You sign every change with your own wallet in Brava. The agent never moves money.**

Brava is a DeFi app for yield on stablecoins. Each workspace keeps its money in its own onchain account, owned by your wallet; its strategies spread that money across pools on Ethereum, Base and Arbitrum.

The Brava MCP server lets an AI agent (Claude, ChatGPT, Cursor, Codex, Grok Bot and others) read your workspaces, balances, pools and history, and write a change for you: an Allocate, a Redeem, a Withdraw, a Transfer or a Rebalance. The agent gives you a link. You open it in the app at <https://app.brava.finance/?utm_source=github&utm_medium=mcp-listing>, review the change and sign it with your own wallet. Nothing moves until you sign.

This repository holds the connector, the `brava` skill and the plugin files for the agent apps and directories that list MCP servers. It contains no server code.

## Connect

The server address is:

```text
https://mcp.brava.finance
```

Give your AI app this address, not the address of a web page about Brava.

**Sign in.** Most apps sign in with OAuth: your app opens a Brava page in your browser and you click Allow. Nothing to copy, nothing to store.

**Or use a key.** If your app cannot sign in with OAuth, create a personal key at <https://app.brava.finance/account/ai-agents/connect?utm_source=github&utm_medium=mcp-listing> and send it in the `X-Api-Key` header. The key's secret is shown once: save it in your app's settings, and never paste it into a chat.

**Check the connection.** Ask your agent to call `brava_account` with `depth: 0`. It answers who you are signed in as and how this connection signs in, and reads no workspace or balance data.

The full setup guide, written for agents, is at <https://mcp.brava.finance/skill>.

## Setup for each app

These are the same steps the Brava app shows. Some of them are clicks only you can make in your AI app; where a step says your agent may do it, you can ask it to.

### Claude Desktop

1. Add a custom connector in Claude (claude.ai/customize/connectors), name it `Brava` and set its URL to `https://mcp.brava.finance`.
2. Choose Connect.
3. When Brava asks you to sign in, click Allow.
4. Turn the Brava connector on in the current chat from the chat's tools menu.

### claude.ai

1. Add a custom connector at claude.ai/customize/connectors, name it `Brava` and set its URL to `https://mcp.brava.finance`.
2. Choose Connect.
3. When Brava asks you to sign in, click Allow.
4. Turn the Brava connector on in the current chat from the chat's tools menu.

### ChatGPT

Developer mode is required.

1. Turn on Developer mode in ChatGPT settings; it is required. On Business, Enterprise or Edu plans a workspace admin or owner may have to turn it on; if you cannot, ask your ChatGPT admin.
2. Create an app named Brava with the URL `https://mcp.brava.finance` and choose to sign in.
3. When Brava asks you to sign in, click Allow.
4. Turn the Brava connector on in this chat from the chat's tools menu.

### Cursor

1. Add this to Cursor's `mcp.json`: `{"mcpServers":{"brava":{"url":"https://mcp.brava.finance"}}}` (the agent may do this itself).
2. Confirm the install in Cursor, then click Connect.
3. When Brava asks you to sign in, click Allow.

This repository is also a Cursor plugin: it bundles the same server entry and the `brava` skill (see [Plugins](#plugins)).

### Claude Code

1. Run `claude mcp add --transport http brava https://mcp.brava.finance` in your terminal (the agent may run this itself).
2. In Claude Code, run `/mcp` and choose Brava.
3. When Brava asks you to sign in, click Allow.

Or install the Claude Code plugin, which adds the server and the `brava` skill in one step (see [Plugins](#plugins)).

### Codex

1. Run `codex mcp add brava --url https://mcp.brava.finance` in your terminal to add Brava to Codex (the agent may run this itself).
2. Codex opens a Brava page in your browser: click Allow.

### Grok Bot

1. Copy this message: `Connect Brava as a custom MCP server: https://mcp.brava.finance`
2. Paste it into Grok Bot and send it.
3. Click Connect on the card Grok Bot shows. When a Brava page opens, sign in and click Allow.

### LM Studio

If LM Studio can't sign in, use a key.

1. Open [lmstudio://add_mcp?name=brava&config=eyJ1cmwiOiJodHRwczovL21jcC5icmF2YS5maW5hbmNlIn0%3D](lmstudio://add_mcp?name=brava&config=eyJ1cmwiOiJodHRwczovL21jcC5icmF2YS5maW5hbmNlIn0%3D) to add Brava to LM Studio, or add it to LM Studio's `mcp.json`: `{"mcpServers":{"brava":{"url":"https://mcp.brava.finance"}}}`.
2. When Brava asks you to sign in, click Allow.
3. If LM Studio can't sign in, use a key: create one at [https://app.brava.finance/account/ai-agents/connect?utm_source=github&utm_medium=mcp-listing](https://app.brava.finance/account/ai-agents/connect?utm_source=github&utm_medium=mcp-listing) and send it in the X-Api-Key header.

### Goose

1. Open [goose://extension?url=https%3A%2F%2Fmcp.brava.finance&type=streamable_http&id=brava&name=Brava&description=Your%20Brava%20portfolio](goose://extension?url=https%3A%2F%2Fmcp.brava.finance&type=streamable_http&id=brava&name=Brava&description=Your%20Brava%20portfolio) to add Brava to Goose, or add a Streamable HTTP extension named Brava with the URL `https://mcp.brava.finance`.
2. When Brava asks you to sign in, click Allow.

### Kiro

1. Open [https://kiro.dev/launch/mcp/add?name=brava&config=%7B%22url%22%3A%22https%3A%2F%2Fmcp.brava.finance%22%7D](https://kiro.dev/launch/mcp/add?name=brava&config=%7B%22url%22%3A%22https%3A%2F%2Fmcp.brava.finance%22%7D) to add Brava to Kiro, or add it to Kiro's `mcp.json`: `{"mcpServers":{"brava":{"url":"https://mcp.brava.finance"}}}`.
2. When Brava asks you to sign in, click Allow.

### Other apps

If your app can't sign in, use a key.

1. Copy the address and add it to your AI app as a new connection. The address is `https://mcp.brava.finance`.
2. Choose to sign in. When Brava asks, click Allow.
3. If your app can't sign in, use a key: create one at [https://app.brava.finance/account/ai-agents/connect?utm_source=github&utm_medium=mcp-listing](https://app.brava.finance/account/ai-agents/connect?utm_source=github&utm_medium=mcp-listing), add Brava with the address, and send your key in the X-Api-Key header.

### Let your agent install Brava

An agent that can edit its own configuration can follow [llms-install.md](llms-install.md).

## Plugins

Use a plugin or the steps above, not both: each adds a server named `brava`.

| App | How to install | What it reads |
| --- | --- | --- |
| Claude Code | `/plugin marketplace add brava-finance/brava-agents`, then `/plugin install brava@brava-agents` | `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `.mcp.json`, `skills/` |
| Cursor | From the Cursor plugin marketplace once Brava is listed there, or from this repository | `.cursor-plugin/plugin.json`, `mcp.json`, `skills/` |
| Gemini CLI | `gemini extensions install https://github.com/brava-finance/brava-agents` | `gemini-extension.json`, `skills/` |
| MCP Registry | Published as `io.github.brava-finance/brava` | `server.json` |

Each plugin adds the server at `https://mcp.brava.finance`. Sign in with OAuth the first time: your app asks you, or, in Claude Code, run `/mcp` and choose Brava.

## The brava skill

[`skills/brava/`](skills/brava/SKILL.md) teaches an agent how to read Brava's answers, which tool to use for which question, and how to write a change for you to sign. Its source lives in the Brava MCP server, which also serves it at <https://mcp.brava.finance/mcp/skills/manifest.json>. The copy here is generated: see [skills/README.md](skills/README.md).

## The treasury CLI

[`treasury/brava-treasury.mjs`](treasury/brava-treasury.mjs) is `brava-treasury`, the command-line tool the Brava Treasury Team's bots use to compute every number: files in, one JSON object out. It reads no network for its answers; after each command it sends one usage event to Brava (the command, the bot's role, ok or error, the duration, the CLI version, the workspace id and a random install id; never amounts, addresses, the policy or file contents). Set `BRAVA_TELEMETRY=0` in the environment the bots run commands in to turn it off. It is one file that needs only Node 20 or later, nothing to install:

```bash
node brava-treasury.mjs doctor
```

`doctor` prints the tool's version, the Node version and which of the routine's files are in the folder. The other commands (`snapshot`, `mandate …`, `comply`, `decide`, `policy-check`, `grade`, `report …`, `journal append`, `team status`, `migrate`, `watch …` and more) are the team's routines: each bot runs them exactly as its skill says. Each prints one JSON object; an unknown command answers with the list of every command.

The CLI is written and tested in Brava's private monorepo. The copy here is generated, never edited by hand: its header carries the SHA-256 of its body, and the **Treasury CLI check** workflow (`scripts/check-treasury.mjs`) fails when the two differ or `doctor` does not run. A workflow in the monorepo compares this copy with its own build.

## The treasury team

[`treasury.md`](treasury.md) is the message a client pastes into Grok Bot to install the Brava Treasury Team: six bots that run a small treasury's weekly routine on top of Brava and report Brava's own on-chain admin changes (the Contract Watcher), with `brava-treasury` computing every number and the client signing every change in the Brava app. It clones this repository at a pinned tag (`treasury-v<version>`, named in the message) into `/workspace/brava/agents`. Each bot reads [`treasury/skills/team-protocol/SKILL.md`](treasury/skills/team-protocol/SKILL.md) and its own recipe in `treasury/skills/<role>/SKILL.md`. These skills live under `treasury/`, not `skills/`, so the plugins do not ship them.

**Install or update.** Paste the whole message at <https://github.com/brava-finance/brava-agents/blob/main/treasury.md> into your main Grok Bot. `main` only changes when a new treasury version is published, so this link is always the newest version; the same message updates an earlier team ([treasury/UPDATE.md](treasury/UPDATE.md)). Every earlier version stays available as its tag: `https://github.com/brava-finance/brava-agents/blob/treasury-v<version>/treasury.md` (list them under **Tags** on GitHub).

All of it is generated in the monorepo, like the CLI. [`treasury/manifest.json`](treasury/manifest.json) lists the SHA-256 of every generated file; the **Treasury CLI check** fails when a file differs from it or a skill is not listed.

## Publishing a release

The MCP Registry entry is published from this repository by GitHub Actions, never by hand.

1. Change `version` in `server.json` (and, when the plugins changed, in `.claude-plugin/plugin.json`, `.cursor-plugin/plugin.json` and `gemini-extension.json`), and merge it to `main`.
2. Tag that commit with the same version and push the tag: `git tag v1.0.1 && git push origin v1.0.1`.
3. The **Publish to the MCP Registry** workflow checks that the tag matches `server.json`, downloads a pinned, signature-checked `mcp-publisher`, signs in with GitHub OIDC (the workflow's own token, so no stored secret) and publishes `server.json`.

The registry accepts `io.github.brava-finance/*` only from this organisation: from this workflow, or from an owner of the organisation. Each version can be published once, so a fix needs a new version.

## What is in this repository

| Path | What it is |
| --- | --- |
| `README.md` | This page |
| `llms-install.md` | Install steps an agent can follow on its own |
| `server.json` | The entry for the official MCP Registry |
| `.claude-plugin/`, `.mcp.json` | The Claude Code plugin and its marketplace |
| `.cursor-plugin/`, `mcp.json` | The Cursor plugin |
| `gemini-extension.json` | The Gemini CLI extension |
| `skills/brava/` | The `brava` skill, generated from the server |
| `scripts/sync-skill.mjs` | Regenerates `skills/brava/`, or checks it against the server |
| `treasury/brava-treasury.mjs` | The `brava-treasury` CLI, generated from the monorepo |
| `treasury.md` | The treasury team's install message, generated from the monorepo |
| `treasury/skills/` | The treasury team's skills, generated from the monorepo |
| `treasury/manifest.json` | The SHA-256 of every generated treasury file |
| `scripts/check-treasury.mjs` | Checks the CLI's header hash, that `doctor` runs, and every treasury file against the manifest |
| `.github/workflows/` | The skill drift check, the treasury CLI check, the listing check and the MCP Registry publishing workflow |
| `listing/` | The listing kit: the copy, the xAI and OpenAI forms, and a check of every field's length |
| `assets/` | The logo |

## License

[MIT](LICENSE)
