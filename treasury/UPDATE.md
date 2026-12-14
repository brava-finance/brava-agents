# Brava Treasury Team: update to treasury-v0.2.0-rc2

> **Test build (release candidate).** This is treasury-v0.2.0-rc2, for Brava internal testing only. The final release will be treasury-v0.2.0.

Paste this whole message into the Grok Bot that installed the treasury team.

What treasury-v0.2.0-rc2 fixes and adds: the weekly review and the daily compliance check can read the saved
policy; the decision compares the strategy's own holdings with its target (unallocated money no
longer counts); a banned protocol written as a name ("Aave") is applied; the 7-day yield window
decides; the Yield Analyst reads older activity pages when the tool asks. The policy can now hold
risk rules: the Policy Officer offers a risk preset and the Yield Analyst grades every pool before
the weekly decision. The weekly review also prices each move (its one-off cost, how many days the
extra yield takes to pay it back, and its effect on the year's yield), and the policy can hold two
optional limits, the longest payback and the highest cost of a move. Brava does not quote move
costs yet, so with either limit set a week that would move answers "not enough data" and the
money stays where it is, unless a broken limit forces the move. Version 0.2.0 adds: three optional limits in the policy, the least a pool must let you withdraw now (`minWithdrawableUsd`; a pool with no figure is left out), a lowest yield (`minApyPct`, the APY floor) and a least share in Low-graded pools (`minLowPct`, the Low share); a spike rule, which grades a pool when its 7-day yield and today's yield are far apart; `mandate check --markets`, which says whether the limits can place all the money with today's pools and, if not, which limit blocks and the value that would work; `mandate profiles`, which shows example starting policies with a notice; a policy interview that asks one question at a time, always offers the risk preset and has you confirm every value; a small tolerance band, so a tiny drift over a limit is not called broken, and a little room under each limit; setup that asks which strategy to start from; and a transfer between two strategies is one change with one card, one signature and one review link. After each weekly review the
Diarist writes the weekly report as a PDF and one pool report per pool in play, up to eight, with any more named in the weekly report (its figures, yield
history, grade, checks against the policy and share now and after), and the Treasury Lead tells me
where they are. The team's policy, its kept versions, the journal and the review folders stay as
they are. The five bots stay; they read their updated skills again in step 4.

Follow the steps in order. When a step says STOP, stop and tell me in one line which step and why.

## Step 1: check the team's files

Run `git -C /workspace/brava/agents status --porcelain`. If it prints anything, STOP: the team's files were edited by hand. Tell me what it printed.

Then run `git -C /workspace/brava/agents describe --tags --exact-match`.

- It prints `treasury-v0.2.0-rc2`: the files are already there. Go to step 3.
- It prints an older treasury tag (`treasury-v` and a lower version than treasury-v0.2.0-rc2): go on.
- It prints a newer treasury tag: STOP. The team is already past this update; tell me what it printed.
- Anything else, or the folder is missing: STOP. Tell me what it printed. A team that was never installed uses the install message, not this one; so does a team from Brava's first test, before the tool: the install message clears it first.

## Step 2: move the files to treasury-v0.2.0-rc2

```sh
git -C /workspace/brava/agents fetch --depth 1 origin tag treasury-v0.2.0-rc2
git -C /workspace/brava/agents checkout --quiet treasury-v0.2.0-rc2
git -C /workspace/brava/agents describe --tags --exact-match
```

The last command must print `treasury-v0.2.0-rc2`. If it does not, STOP and tell me what it printed.

## Step 3: check the tool and record the tag

```sh
node /workspace/brava/agents/treasury/brava-treasury.mjs doctor --in /workspace/brava
```

If `ok` is not true, or `node.supported` is false, STOP and tell me the answer (for Node, `node.version` and `node.minimum`). Then set `"tag"` in `/workspace/brava/team.json` to `"treasury-v0.2.0-rc2"` and change nothing else in that file.

## Step 4: the bots read their skills again

Send each of the five bots this message, with `<its skill>` replaced by its own file, and nothing else:

> Read these two files in full, now: `/workspace/brava/agents/treasury/skills/team-protocol/SKILL.md`,
> then `<its skill>`. They changed in treasury-v0.2.0-rc2 and replace what you read before. Then reply with exactly the echo line written under the rules of the team protocol, with your own name.

| Bot | Its skill |
| --- | --- |
| Brava · Treasury Lead | `/workspace/brava/agents/treasury/skills/treasury-lead/SKILL.md` |
| Brava · Policy Officer | `/workspace/brava/agents/treasury/skills/policy-officer/SKILL.md` |
| Brava · Yield Analyst | `/workspace/brava/agents/treasury/skills/yield-analyst/SKILL.md` |
| Brava · Allocator | `/workspace/brava/agents/treasury/skills/allocator/SKILL.md` |
| Brava · Diarist | `/workspace/brava/agents/treasury/skills/diarist/SKILL.md` |

Put each reply, exactly as it came, in `/workspace/brava/team.json` (one row per role, replacing that role's old row), then run `node /workspace/brava/agents/treasury/brava-treasury.mjs team status --team /workspace/brava/team.json`. If `"ready"` is not true, STOP and tell me which bot is not ready.

The rules changed in treasury-v0.2.0-rc2, so the check code in the echo line changed too: a row a bot sent before this update fails `team status` until that bot has read the new team protocol and replied, which proves it read it again.

## Step 5: tell me

Tell me in one line: "Treasury team updated to treasury-v0.2.0-rc2." Then ask Brava · Treasury Lead to run the weekly review.
