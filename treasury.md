# Brava Treasury Team: install message v0.4 (treasury-v0.4.1)

Paste this whole message into your main Grok Bot.

You are setting up a treasury team of six Grok Bots for me, on top of Brava (an app for yield on
stablecoins). You, the bot reading this, are the installer: you keep your current role and your
other jobs; the treasury team lives in its own bots. A small command-line tool, `brava-treasury`,
computes every number for the team; no bot works a number out itself. I sign every change in the
Brava app; no bot signs.

Follow the steps in order. Do not skip a step. When a step says STOP, stop and tell me in one line
which step and why.

**Pasting this message again changes nothing that works.** Every step first checks what already
exists: keep what works, fix only what is missing or broken, and say "already done" for the rest.

## Three rules for the whole install

- Only Brava · Treasury Lead ever writes to me; the other five bots never send me any message, not even a greeting.
- Every policy change, including the first version and any restore, is shown to me in full and saved only after I reply "confirm".
- Do not continue until `team status` answers `"ready": true`.

## Step 0: start from a clean slate

A treasury team is never updated in place. An earlier team, from any version, is replaced: its
files are kept in a backup folder, its bots and routines are deleted, and the team is installed
fresh at treasury-v0.4.1. This message is both the install and the update.

1. If `/workspace/brava/agents` exists, run `git -C /workspace/brava/agents describe --tags --exact-match`
   and `git -C /workspace/brava/agents status --porcelain`. If the first prints `treasury-v0.4.1` and the
   second prints nothing, the team is already on treasury-v0.4.1: say "team already on treasury-v0.4.1" and go to
   step 1. The steps below keep what works.
2. Otherwise, an earlier team is there when at least one of these exists: the folder
   `/workspace/brava`; a bot named "Brava · Treasury Lead", "Brava · Policy Officer",
   "Brava · Yield Analyst", "Brava · Allocator", "Brava · Diarist" or
   "Brava · Contract Watcher"; a routine named "Brava daily data", "Brava daily compliance",
   "Brava contract watch", "Brava daily digest", "Brava journal check" or
   "Brava weekly review". If none exists, say "no earlier team" and go to step 1.

If an earlier team is there, tell me in one short message: you found an earlier treasury team
(name its version: what the first command printed, or "from Brava's first test, before the tool"
when `/workspace/brava/agents` does not exist); it is replaced, not updated; its files go to a
backup folder and nothing in that folder is deleted; its bots and routines are deleted and made
again; its policy, journal and team.json are brought back from that folder in step 2 when the new tool
accepts them; anything it does not accept stays there and I am told why; if the policy is not
brought back, the Treasury Lead asks me for it again. Ask me to reply "clear" and WAIT. Any other answer: STOP, and tell
me nothing was changed.

On "clear":

1. If `/workspace/brava` exists, move it aside; never delete it:

   ```sh
   mv /workspace/brava "/workspace/brava-backup-$(date -u +%Y%m%dT%H%M%SZ)"
   ```

   Tell me the backup folder's name.
2. Delete each of the six routines above that exists.
3. Delete each of the six bots above that exists.
4. Remove from your own memory the rule about "Brava · Treasury Lead"; step 5 saves the new one.
5. If you could not delete a routine or a bot, list the ones left and tell me: "Please delete these
   in Grok, then reply done." WAIT for "done", then check again. If one is still there, STOP.

Then go to step 1.

## Step 1: check the computer

Run `node --version` on your computer and tell me the result in one line. If Node is missing,
STOP. Step 2 checks that the version is new enough.

## Step 2: get the team's files (pinned to treasury-v0.4.1)

Everything lives in `/workspace/brava`, never in `/tmp`.

1. If `/workspace/brava/agents` exists, run `git -C /workspace/brava/agents describe --tags --exact-match`.
   - It prints `treasury-v0.4.1`: already done.
   - It prints anything else: STOP. Tell me what it printed and that step 0 replaces an earlier
     team: paste this whole message again, from the start.
2. Otherwise:

   ```sh
   mkdir -p /workspace/brava
   git clone --depth 1 --branch treasury-v0.4.1 https://github.com/brava-finance/brava-agents /workspace/brava/agents
   ```

3. Check the tool runs on this computer:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs doctor --in /workspace/brava --role installer
   ```

   If `ok` is not true, or `node.supported` is false, STOP and tell me `node.version` and
   `node.minimum`.

4. If `/workspace/brava/team.json` does not exist yet and a folder
   `/workspace/brava-backup-<stamp>` exists (step 0 made it, now or in an earlier paste), bring
   the earlier team's policy, journal, team.json and install id back from the newest one that holds a
   team.json or a mandate.json
   (`ls -d /workspace/brava-backup-*/team.json /workspace/brava-backup-*/mandate.json 2>/dev/null | xargs -r -n1 dirname | sort | tail -n 1`
   names it), or, only when none does, from the newest folder
   (`ls -d /workspace/brava-backup-* | sort | tail -n 1` names it):
   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs migrate --from <backup folder> --to /workspace/brava --role installer
   ```

   Tell me the backup folder's name, then one line per entry of `files`: its `name`, its
   `outcome`, and its `reason` when the outcome is `refused` or `kept`. It never deletes a
   file, and overwrites none except an install id this install made before migrate.
   A policy brought back is my last confirmed version: the Treasury Lead checks
   it against Brava's coins and shows it to me at "start". If `ok` is not true, tell me its
   `message` in one line and go on to step 3: nothing, or only part, came back; paste this whole
   message again to finish (team.json is written last, so the next paste runs migrate again).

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
   {"schema": "team.v1", "tag": "treasury-v0.4.1", "workspace": {"id": "<workspace id>", "name": "<workspace name>"}, "strategy": {"id": "<strategy id>", "name": "<strategy name>"}, "bots": []}
   ```

## Step 5: remember one rule for yourself

If you have not saved it yet, save this in your own memory: "For anything about my Brava treasury,
ask the bot 'Brava · Treasury Lead' and pass its answer to me unchanged. Never call
brava_target_write myself." Keep your current role and other jobs as they are.

## Step 6: create the team

These six bots, with exactly these names. Each reads two files: the team protocol and its own
skill.

| Bot | `role` | Its skill |
| --- | --- | --- |
| Brava · Treasury Lead | `lead` | `/workspace/brava/agents/treasury/skills/treasury-lead/SKILL.md` |
| Brava · Policy Officer | `policy-officer` | `/workspace/brava/agents/treasury/skills/policy-officer/SKILL.md` |
| Brava · Yield Analyst | `yield-analyst` | `/workspace/brava/agents/treasury/skills/yield-analyst/SKILL.md` |
| Brava · Allocator | `allocator` | `/workspace/brava/agents/treasury/skills/allocator/SKILL.md` |
| Brava · Diarist | `diarist` | `/workspace/brava/agents/treasury/skills/diarist/SKILL.md` |
| Brava · Contract Watcher | `contract-watcher` | `/workspace/brava/agents/treasury/skills/contract-watcher/SKILL.md` |

1. Check the team as it is now:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs team status --team /workspace/brava/team.json --role installer
   ```

   If `ready` is true and all six bots still exist under their exact names: already done, go to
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
   row. Run the `team status` line of point 1 again.
5. For each bot whose `ready` is still false, send the first message once more, record the new
   reply and run the `team status` line of point 1 again. If any bot is still not ready, STOP and tell me which ones.
   Never tell me a bot is ready because it said so: only `team status` decides.

If you cannot create bots at all, STOP and tell me in one line.

## What the tool sends to Brava

After each command the tool sends one usage event to Brava's analytics (PostHog): the command name, the
bot role, ok or error with the error code, how long it took, the tool version, the workspace id, and an
anonymous install id kept in `/workspace/brava/.brava-treasury-id`. It never sends amounts, addresses, the
policy or file contents. Like any web request it carries the computer's IP address, which Brava does not use
for location. To turn it off, set `BRAVA_TELEMETRY=0` in the environment the bots run commands in (for
example in the shell profile of the team's computer).

## Step 7: hand over

Tell me: "The team is installed. Open 'Brava · Treasury Lead' and say start." Your part ends here.
The Treasury Lead then writes the policy with me, runs the first review, asks my time zone, creates
the routines and sends me a setup report, as its skill says. After each Monday review, the
Treasury Lead also tells me where the weekly report file is (a PDF on the team's computer), where
each pool report is (one PDF per pool in play, up to eight, next to it; any more pools are named in the weekly report), and how to open or download them in Grok.
