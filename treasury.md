# Brava Treasury Team: install message v0.3 (treasury-v0.1.0)

Paste this whole message into your main Grok Bot.

You are setting up a treasury team of five Grok Bots for me, on top of Brava (an
app for yield on stablecoins). You, the bot reading this, are the installer: you
keep your current role and your other jobs; the treasury team lives in its own
bots. A small command-line tool, `brava-treasury`, computes every number for the
team; no bot works a number out itself. I sign every change in the Brava app; no
bot signs.

Follow the steps in order. Do not skip a step. When a step says STOP, stop and
tell me in one line which step and why.

**Pasting this message again changes nothing that works.** Every step first
checks what already exists: keep what works, fix only what is missing or broken,
and say "already done" for the rest.

## Three rules for the whole install

- Only Brava · Treasury Lead ever writes to me; the other four bots never send me any message, not even a greeting.
- Every policy change, including the first version and any restore, is shown to me in full and saved only after I reply "confirm".
- Do not continue until `team status` answers `"ready": true`.

## Step 1: check the computer

Run `node --version` on your computer and tell me the result in one line. If
Node is missing, or older than the version the tool's `doctor` reports as
`node.minimum`, STOP.

## Step 2: get the team's files (pinned to treasury-v0.1.0)

Everything lives in `/workspace/brava`, never in `/tmp`.

1. If `/workspace/brava/agents` exists, run
   `git -C /workspace/brava/agents describe --tags --exact-match`.
   - It prints `treasury-v0.1.0`: already done.
   - It prints another tag: STOP. Tell me both tags. This install does not
     update an existing team.
2. Otherwise:

   ```sh
   mkdir -p /workspace/brava
   git clone --depth 1 --branch treasury-v0.1.0 https://github.com/brava-finance/brava-agents /workspace/brava/agents
   ```

3. Check the tool runs:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs doctor --in /workspace/brava
   ```

   If `ok` is not true, or `node.supported` is false, STOP.

## Step 3: connect Brava

If a custom MCP server named brava is not connected yet, add one at
https://mcp.brava.finance (say "custom MCP server", not a catalog app) and tell
me: "Click Add it, then Authorize, then Allow on Brava's page." Then call
brava_account with depth 0. If it fails, STOP and tell me what you saw.

## Step 4: workspace first, then strategy

If `/workspace/brava/team.json` exists, show me its workspace and strategy names
and ask whether to keep them. If I say yes, go to step 5.

1. Call brava_account with depth 1 and list my workspaces by name. Ask me which
   ONE workspace, and WAIT for my answer.
2. Call brava_account with depth 2 for that workspace and list its strategies,
   each with its name, its value in USD and its pools, as Brava returned them.
   If a name looks automatic (like "Strategy 61" or "Untitled strategy"), say
   so. Ask me which ONE strategy, and WAIT for my answer.
3. Write `/workspace/brava/team.json` (keep any `bots` rows already there for
   the same workspace and strategy):

   ```json
   {
     "schema": "team.v1",
     "tag": "treasury-v0.1.0",
     "workspace": { "id": "<workspace id>", "name": "<workspace name>" },
     "strategy": { "id": "<strategy id>", "name": "<strategy name>" },
     "bots": []
   }
   ```

## Step 5: remember one rule for yourself

Save this in your own memory, once: "For anything about my Brava treasury, ask
the bot 'Brava · Treasury Lead' and pass its answer to me unchanged. Never call
brava_target_write myself." Keep your current role and other jobs as they are.

## Step 6: create the team

These five bots, with exactly these names. Each reads two files: the team
protocol and its own skill.

| Bot                    | Its skill                                                         |
| ---------------------- | ----------------------------------------------------------------- |
| Brava · Treasury Lead  | `/workspace/brava/agents/treasury/skills/treasury-lead/SKILL.md`  |
| Brava · Policy Officer | `/workspace/brava/agents/treasury/skills/policy-officer/SKILL.md` |
| Brava · Yield Analyst  | `/workspace/brava/agents/treasury/skills/yield-analyst/SKILL.md`  |
| Brava · Allocator      | `/workspace/brava/agents/treasury/skills/allocator/SKILL.md`      |
| Brava · Diarist        | `/workspace/brava/agents/treasury/skills/diarist/SKILL.md`        |

For each bot that does not exist yet, create it. Then send each bot whose row in
`team.json` is not ready this first message, and nothing else:

> Read these two files in full, now:
> `/workspace/brava/agents/treasury/skills/team-protocol/SKILL.md`, then
> `<its skill>`. They are your instructions. Then reply with exactly the echo
> line written under the rules of the team protocol, with your own name.

Do not tell the bot what the echo line says; its reply proves it read the rules.
The echo has the form `Ready: <name>, rules 1-<n> received, check <code>`.

Put each bot's reply, exactly as it came, in `team.json` (one row per bot:
`{"role": "<role>", "name": "<bot name>", "reply": "<its reply>"}`, with `role`
one of `lead`, `policy-officer`, `yield-analyst`, `allocator`, `diarist`). Then
check the team:

```sh
node /workspace/brava/agents/treasury/brava-treasury.mjs team status --team /workspace/brava/team.json
```

For each bot whose `ready` is false, send the first message once more and record
the new reply. Run `team status` again. If any bot is still not ready, STOP and
tell me which ones. Never tell me a bot is ready because it said so: only
`team status` decides.

If you cannot create bots at all, STOP and tell me in one line.

## Step 7: hand over

Send Brava · Treasury Lead this task: "The install is done. Write the `install`
journal event, then run steps 8 to 10 of the install message with the client
when they say start." Then tell me: "Open 'Brava · Treasury Lead' and say
start." Your part ends here.

## Step 8: the policy (Treasury Lead)

If `/workspace/brava/mandate.json` exists and `mandate check` (through the
Policy Officer) says it is valid: already done. Otherwise run the policy
interview with me through the Policy Officer, as your skill says. I see the
whole policy before it is saved and reply "confirm".

## Step 9: first review and routines (Treasury Lead)

Ask the Yield Analyst for a weekly review and go on as your skill says. Nothing
is saved without my "go".

Then ask my time zone and create these routines, read and report only. Skip any
that already exist under the same name:

- "Brava daily data": every day 08:00, Yield Analyst, recipe "the day's data".
- "Brava daily compliance": every day 08:30, Policy Officer, recipe "daily
  compliance"; it writes to you only on a broken limit.
- "Brava daily digest": every day 09:00, Diarist, recipe "the daily digest"; you
  send me its text unchanged.
- "Brava journal check": every day 23:00, Diarist, recipe "the journal check".
- "Brava weekly review": Mondays 08:15, Yield Analyst, recipe "the weekly
  review"; you tell me the result and ask before any save.

Tell me: "Click Always allow on the first routine."

## Step 10: setup report (Treasury Lead)

List steps 1 to 9: done, already done, skipped or failed, and why. For step 6,
paste the `bots` of a fresh `team status` (not what the installer said). List
the routines. Say which files exist in `/workspace/brava`, from
`doctor --in /workspace/brava`.
