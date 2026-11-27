# Skills

`brava/` is the `brava` skill: how to read Brava's answers, which tool to use for which question, and how to write a change for a person to sign.

**It is generated. Never edit it by hand.** The skill is written and tested in the Brava MCP server, which serves it at <https://mcp.brava.finance/mcp/skills/manifest.json>. This folder is a copy, so the plugins in this repository (Claude Code, Cursor, Gemini CLI) can ship it.

- To update the copy: `node scripts/sync-skill.mjs`, then commit the result.
- To check it: `node scripts/sync-skill.mjs --check`. It computes the skill's digest (a fingerprint of all its files) from the files here and compares it with the one the manifest publishes. The **Skill drift** GitHub Actions check runs it on every push, every pull request and once a day, and fails when the two differ.

A change to the skill's words belongs in the server, not here.
