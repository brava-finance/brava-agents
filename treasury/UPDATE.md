# Brava Treasury Team: update to treasury-v0.1.1

Paste this whole message into the Grok Bot that installed the treasury team.

What treasury-v0.1.1 fixes: the weekly review and the daily compliance check could not read the saved
policy and stopped. The team's policy, its kept versions, the journal and the review folders stay
as they are. The five bots and their skills do not change.

Follow the steps in order. When a step says STOP, stop and tell me in one line which step and why.

## Step 1: check the team's files

Run `git -C /workspace/brava/agents describe --tags --exact-match`.

- It prints `treasury-v0.1.1`: already done. Go to step 3.
- It prints an older treasury tag (`treasury-v` and a lower version than treasury-v0.1.1): go on.
- It prints a newer treasury tag: STOP. The team is already past this update; tell me what it printed.
- Anything else, or the folder is missing: STOP. Tell me what it printed. A team that was never installed uses the install message, not this one.

Run `git -C /workspace/brava/agents status --porcelain`. If it prints anything, STOP: the team's files were edited by hand. Tell me what it printed.

## Step 2: move the files to treasury-v0.1.1

```sh
git -C /workspace/brava/agents fetch --depth 1 origin tag treasury-v0.1.1
git -C /workspace/brava/agents checkout --quiet treasury-v0.1.1
git -C /workspace/brava/agents describe --tags --exact-match
```

The last command must print `treasury-v0.1.1`. If it does not, STOP and tell me what it printed.

## Step 3: check the tool and record the tag

```sh
node /workspace/brava/agents/treasury/brava-treasury.mjs doctor --in /workspace/brava
```

If `ok` is not true, or `node.supported` is false, STOP and tell me the answer (for Node, `node.version` and `node.minimum`). Then set `"tag"` in `/workspace/brava/team.json` to `"treasury-v0.1.1"` and change nothing else in that file.

## Step 4: tell me

Tell me in one line: "Treasury team updated to treasury-v0.1.1." Then ask Brava · Treasury Lead to run the weekly review.
