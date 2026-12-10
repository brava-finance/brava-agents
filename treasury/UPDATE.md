# Brava Treasury Team: update to treasury-v0.1.2

Paste this whole message into the Grok Bot that installed the treasury team.

What treasury-v0.1.2 fixes: the weekly review and the daily compliance check can read the saved policy;
the decision compares the strategy's own holdings with its target (unallocated money no longer
counts); a banned protocol written as a name ("Aave") is applied; the 7-day yield window decides;
the Yield Analyst reads older activity pages when the tool asks. The team's policy, its kept
versions, the journal and the review folders stay as they are. The five bots stay; they read their
updated skills again in step 4.

Follow the steps in order. When a step says STOP, stop and tell me in one line which step and why.

## Step 1: check the team's files

Run `git -C /workspace/brava/agents describe --tags --exact-match`.

- It prints `treasury-v0.1.2`: already done. Go to step 3.
- It prints an older treasury tag (`treasury-v` and a lower version than treasury-v0.1.2): go on.
- It prints a newer treasury tag: STOP. The team is already past this update; tell me what it printed.
- Anything else, or the folder is missing: STOP. Tell me what it printed. A team that was never installed uses the install message, not this one.

Run `git -C /workspace/brava/agents status --porcelain`. If it prints anything, STOP: the team's files were edited by hand. Tell me what it printed.

## Step 2: move the files to treasury-v0.1.2

```sh
git -C /workspace/brava/agents fetch --depth 1 origin tag treasury-v0.1.2
git -C /workspace/brava/agents checkout --quiet treasury-v0.1.2
git -C /workspace/brava/agents describe --tags --exact-match
```

The last command must print `treasury-v0.1.2`. If it does not, STOP and tell me what it printed.

## Step 3: check the tool and record the tag

```sh
node /workspace/brava/agents/treasury/brava-treasury.mjs doctor --in /workspace/brava
```

If `ok` is not true, or `node.supported` is false, STOP and tell me the answer (for Node, `node.version` and `node.minimum`). Then set `"tag"` in `/workspace/brava/team.json` to `"treasury-v0.1.2"` and change nothing else in that file.

## Step 4: the bots read their skills again

Send each of the five bots this message, with `<its skill>` replaced by its own file, and nothing else:

> Read these two files in full, now: `/workspace/brava/agents/treasury/skills/team-protocol/SKILL.md`,
> then `<its skill>`. They changed in treasury-v0.1.2 and replace what you read before. Then reply with exactly the echo line written under the rules of the team protocol, with your own name.

| Bot | Its skill |
| --- | --- |
| Brava · Treasury Lead | `/workspace/brava/agents/treasury/skills/treasury-lead/SKILL.md` |
| Brava · Policy Officer | `/workspace/brava/agents/treasury/skills/policy-officer/SKILL.md` |
| Brava · Yield Analyst | `/workspace/brava/agents/treasury/skills/yield-analyst/SKILL.md` |
| Brava · Allocator | `/workspace/brava/agents/treasury/skills/allocator/SKILL.md` |
| Brava · Diarist | `/workspace/brava/agents/treasury/skills/diarist/SKILL.md` |

Put each reply, exactly as it came, in `/workspace/brava/team.json` (one row per role, replacing that role's old row), then run `node /workspace/brava/agents/treasury/brava-treasury.mjs team status --team /workspace/brava/team.json`. If `"ready"` is not true, STOP and tell me which bot is not ready.

The rules changed in treasury-v0.1.2, so the check code in the echo line changed too: a row a bot sent before this update fails `team status` until that bot has read the new team protocol and replied, which proves it read it again.

## Step 5: tell me

Tell me in one line: "Treasury team updated to treasury-v0.1.2." Then ask Brava · Treasury Lead to run the weekly review.
