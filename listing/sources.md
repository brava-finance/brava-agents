# Listing sources

Every link to the Brava website or app in a listing says which directory sent the visitor, so the people who connect
can be counted by listing. The link carries two tags:

```text
https://app.brava.finance/?utm_source=<source>&utm_medium=mcp-listing
```

`<source>` is the directory's value in the table below. `utm_medium` is always `mcp-listing`. Legal pages
(`/legal/…`) and the contact page are not tagged: directories ask for them as policy pages.

A file in the **Files** column uses its row's source in every link. `listing/copy.md` (like this page) writes the literal `<source>`:
when you copy a link from it into a directory's form, replace `<source>` with that directory's value. A new directory
gets a new row before its first submission. `node listing/check.mjs` fails on a link without the tags, on a file that
uses another row's source, and on a tagged link in a file that has no row.

The tags only count a visitor who opens the link in the browser they later sign in with. A person who copies the
server address straight into their agent leaves no trace of the listing.

<!-- sources:start -->
| Directory | Source | Files |
| --- | --- | --- |
| GitHub, and the directories that show this repository's README (Glama's page, mcp.so) | `github` | `README.md` |
| Cline's MCP marketplace, which reads `llms-install.md` | `cline` | `llms-install.md` |
| MCP Registry | `mcp-registry` | `server.json` |
| Claude Code plugin marketplace | `claude-plugin` | `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` |
| xAI: Grok, Grok Bot and Cursor, one form | `xai` | `listing/xai.md` |
| OpenAI: ChatGPT and Codex | `openai` | `listing/openai.md` |
| Glama, its own form fields | `glama` | |
| mcp.so | `mcp-so` | |
| MCP Market | `mcp-market` | |
| Cursor's own plugin directory, apart from the xAI form | `cursor` | |
| Gemini extensions | `gemini` | |
<!-- sources:end -->
