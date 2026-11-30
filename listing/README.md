# Listing kit

What every agent directory asks for when Brava is listed, written once. Each submission copies from here.

| File | What it holds |
| --- | --- |
| [copy.md](copy.md) | Every listing field (name, subtitle, short and long description, category, example prompts, links), with its character count and each directory's limit |
| [xai.md](xai.md) | The xAI plugin form (Grok, Grok Bot and Cursor), with testing instructions for a reviewer |
| [openai.md](openai.md) | The OpenAI form (ChatGPT and Codex), with 5 positive and 3 negative test cases |
| [check.mjs](check.mjs) | Recounts every field and checks the listing rules; CI runs it on every pull request |
| [`../assets/`](../assets/README.md) | The logo files |

To change a field, edit it in `copy.md` and in every form file that repeats it, update its **Characters** line, then
run:

```bash
node listing/check.mjs
```
