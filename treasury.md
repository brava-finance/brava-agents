# Brava Treasury Team: install message v0.4 (treasury-v0.2.0-rc2)

> **Test build (release candidate).** This is treasury-v0.2.0-rc2, for Brava internal testing only. The final release will be treasury-v0.2.0.

Paste this whole message into your main Grok Bot.

You are setting up a treasury team of five Grok Bots for me, on top of Brava (an app for yield on
stablecoins). You, the bot reading this, are the installer: you keep your current role and your
other jobs; the treasury team lives in its own bots. A small command-line tool, `brava-treasury`,
computes every number for the team; no bot works a number out itself. I sign every change in the
Brava app; no bot signs.

Follow the steps in order. Do not skip a step. When a step says STOP, stop and tell me in one line
which step and why.

**Pasting this message again changes nothing that works.** Every step first checks what already
exists: keep what works, fix only what is missing or broken, and say "already done" for the rest.

## Three rules for the whole install

- Only Brava · Treasury Lead ever writes to me; the other four bots never send me any message, not even a greeting.
- Every policy change, including the first version and any restore, is shown to me in full and saved only after I reply "confirm".
- Do not continue until `team status` answers `"ready": true`.

## Step 0: clear a team from the first test

Brava's first treasury test, before the `brava-treasury` tool, left a team that this install does
not update: its bots hold older rules and its routines and files have older shapes. It is there when
`/workspace/brava/agents` does not exist and at least one of these does: the file
`/workspace/brava/config.json`, the file `/workspace/brava/mandate.json`, or a bot named
"Brava · Treasury Lead". If it is not there, say "no team from the first test" and go to step 1.

If it is there, tell me in one short message: you found a treasury team from Brava's first test;
it must be cleared before the new team is installed; its files are kept in a backup folder, not
deleted; its policy is not carried over, so the Treasury Lead will ask me for it again. Ask me to
reply "clear" and WAIT. Any other answer: STOP.

On "clear":

1. Move the old files aside; never delete them:

   ```sh
   mv /workspace/brava "/workspace/brava-first-test-$(date -u +%Y%m%dT%H%M%SZ)"
   ```

   Tell me the backup folder's name.
2. Delete each of these routines that exists: "Brava daily digest", "Brava daily compliance",
   "Brava journal check", "Brava weekly review".
3. Delete each of these bots that exists: "Brava · Treasury Lead", "Brava · Policy Officer",
   "Brava · Yield Analyst", "Brava · Allocator", "Brava · Diarist".
4. Remove from your own memory the rule about "Brava · Treasury Lead"; step 5 saves the new one.
5. If you could not delete a routine or a bot, list the ones left and tell me: "Please delete these
   in Grok, then reply done." WAIT for "done", then check again. If one is still there, STOP.

Then go to step 1.

## Step 1: check the computer

Run `node --version` on your computer and tell me the result in one line. If Node is missing,
STOP. Step 2 checks that the version is new enough.

## Step 2: get the team's files (pinned to treasury-v0.2.0-rc2)

Everything lives in `/workspace/brava`, never in `/tmp`.

1. If `/workspace/brava/agents` exists, run `git -C /workspace/brava/agents describe --tags --exact-match`.
   - It prints `treasury-v0.2.0-rc2`: already done.
   - It prints anything else: STOP. Tell me what it printed and that this install message is
     pinned to `treasury-v0.2.0-rc2`. To update an existing team, use https://github.com/brava-finance/brava-agents/blob/treasury-v0.2.0-rc2/treasury/UPDATE.md instead.
2. Otherwise:

   ```sh
   mkdir -p /workspace/brava
   git clone --depth 1 --branch treasury-v0.2.0-rc2 https://github.com/brava-finance/brava-agents /workspace/brava/agents
   ```

3. Check the tool runs on this computer:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs doctor --in /workspace/brava
   ```

   If `ok` is not true, or `node.supported` is false, STOP and tell me `node.version` and
   `node.minimum`.

## Step 3: connect Brava

If a custom MCP server named brava is not connected yet, add one at https://mcp.brava.finance (say
"custom MCP server", not a catalog app) and tell me: "Click Add it, then Authorize, then Allow on
Brava's page." Then call brava_account with depth 0. If it fails, STOP and tell me what you saw.

## Step 4: workspace first, then strategy

If `/workspace/brava/team.json` exists, keep it: tell me its workspace and strategy names and say
"already done". Changing them is not part of this install.

Otherwise:

1. Call brava_account with depth 1 and list my workspaces by name. Ask me which ONE workspace, and
   WAIT for my answer.
2. Call brava_account with depth 3 for that workspace (depth 3 is the one that lists each
   strategy's pools) and list its strategies, each with its name, its value in USD and its pools,
   as Brava returned them. If a name looks automatic (like
   "Strategy 61" or "Untitled strategy"), say so. Ask me which strategy to start from: a funded one (one that already
   holds money) or a new one. WAIT for my answer. If I want to put money in first, give me the
   `addFundsUrl` from brava_account as a link. If I choose a new one, ask me its name, WAIT for
   my answer, then call brava_account_manage with `{"action": "strategy_create", "workspaceId":
   "<workspace id>", "name": "<the name I gave>"}` and use the `strategyId` and `name` of the
   `strategy` it returns. It moves no money. If it fails, STOP and tell me what you saw.
3. Write `/workspace/brava/team.json`:

   ```json
   {"schema": "team.v1", "tag": "treasury-v0.2.0-rc2", "workspace": {"id": "<workspace id>", "name": "<workspace name>"}, "strategy": {"id": "<strategy id>", "name": "<strategy name>"}, "bots": []}
   ```

## Step 5: remember one rule for yourself

If you have not saved it yet, save this in your own memory: "For anything about my Brava treasury,
ask the bot 'Brava · Treasury Lead' and pass its answer to me unchanged. Never call
brava_target_write myself." Keep your current role and other jobs as they are.

## Step 6: create the team

These five bots, with exactly these names. Each reads two files: the team protocol and its own
skill.

| Bot | `role` | Its skill |
| --- | --- | --- |
| Brava · Treasury Lead | `lead` | `/workspace/brava/agents/treasury/skills/treasury-lead/SKILL.md` |
| Brava · Policy Officer | `policy-officer` | `/workspace/brava/agents/treasury/skills/policy-officer/SKILL.md` |
| Brava · Yield Analyst | `yield-analyst` | `/workspace/brava/agents/treasury/skills/yield-analyst/SKILL.md` |
| Brava · Allocator | `allocator` | `/workspace/brava/agents/treasury/skills/allocator/SKILL.md` |
| Brava · Diarist | `diarist` | `/workspace/brava/agents/treasury/skills/diarist/SKILL.md` |

1. Check the team as it is now:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs team status --team /workspace/brava/team.json
   ```

   If `ready` is true and all five bots still exist under their exact names: already done, go to
   step 7. If one was deleted, remove its row from `team.json` and go on: only that bot is created
   and asked again.
2. For each role whose `installed` is false, create the bot with exactly its name (if a bot with
   that name already exists, use it; never make a second one).
3. Send each bot whose `ready` is false this first message, and nothing else:

   > Read these two files in full, now: `/workspace/brava/agents/treasury/skills/team-protocol/SKILL.md`,
   > then `<its skill>`. They are your instructions. Then reply with exactly the echo line written
   > under the rules of the team protocol, with your own name.

   Do not tell the bot what the echo line says. The check code in it comes from the rules file;
   `team status` checks the reply you record, not who wrote it, so record only what the bot itself
   answered. The echo has the form `Ready: <name>, rules 1-<n> received, check <code>`.
4. Put each bot's reply, exactly as it came, in `team.json`: one row per role,
   `{"role": "<role>", "name": "<bot name>", "reply": "<its reply>"}`, replacing that role's old
   row. Run `team status` again.
5. For each bot whose `ready` is still false, send the first message once more, record the new
   reply and run `team status` again. If any bot is still not ready, STOP and tell me which ones.
   Never tell me a bot is ready because it said so: only `team status` decides.

If you cannot create bots at all, STOP and tell me in one line.

## Step 7: hand over

Tell me: "The team is installed. Open 'Brava · Treasury Lead' and say start." Your part ends here.
The Treasury Lead then writes the policy with me, runs the first review, asks my time zone, creates
the routines and sends me a setup report, as its skill says. After each Monday review, the
Treasury Lead also tells me where the weekly report file is (a PDF on the team's computer), where
each pool report is (one PDF per pool in play, up to eight, next to it; any more pools are named in the weekly report), and how to open or download them in Grok.
