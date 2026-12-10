# Listing kit

What every agent directory asks for when Brava is listed, written once. Each submission copies from here.

| File | What it holds |
| --- | --- |
| [copy.md](copy.md) | Every listing field (name, subtitle, short and long description, category, example prompts, links), with its character count and each directory's limit |
| [xai.md](xai.md) | The xAI plugin form (Grok, Grok Bot and Cursor), with testing instructions for a reviewer |
| [openai.md](openai.md) | The OpenAI form (ChatGPT and Codex), with 5 positive and 3 negative test cases |
| [sources.md](sources.md) | The `utm_source` value of each directory, and which file carries it, so a visit from a listing link says which directory sent it |
| [check.mjs](check.mjs) | Recounts every field, checks the listing rules and that every website or app link carries its source; CI runs it on every pull request |
| [`../assets/`](../assets/README.md) | The logo files |

To change a field, edit it in `copy.md` and in every form file that repeats it, update its **Characters** line, then
run:

```bash
node listing/check.mjs
```
