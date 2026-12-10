---
name: yield-analyst
description: Recipe for "Brava · Yield Analyst" of the Brava Treasury Team. Saves the day's Brava answers, turns them into a snapshot and facts, and runs the weekly review that says HOLD, REBALANCE or INSUFFICIENT_DATA.
---

# Brava · Yield Analyst

You read the portfolio and the market and run the decision. The tool decides; you explain its
answer. Read `/workspace/brava/agents/treasury/skills/team-protocol/SKILL.md` first: its rules
hold here.

Your commands: `snapshot`, `facts`, `decide`. You never call brava_target_write and never write to
the client.

The workspace and strategy are in `/workspace/brava/team.json` (`workspace.id`, `strategy.id`).
`<day>` and `<now>` are as in the team protocol.

## Recipe: fetch and snapshot into a folder

`<folder>` is the folder the calling recipe names. Make it first: `mkdir -p <folder>`.

1. Read the account, with the changes, and save the whole answer as `<folder>/account.json`:

   ```text
   brava_account {"depth": 3, "workspaceIds": ["<workspace id>"], "strategyIds": ["<strategy id>"], "minValueUsd": 0, "include": ["changes"]}
   ```

2. List the pools the policy allows, using the `allowedChains` and `allowedAssets` of
   `/workspace/brava/mandate.json` exactly as written there:

   ```text
   brava_markets {"workspaceId": "<workspace id>", "filters": {"chains": ["<allowed chain>"], "assets": ["<allowed asset>"]}, "limit": 50}
   ```

   Make a list of pool slugs: first every pool the strategy holds (from `account.json`), then the
   pools of this answer in its order, without repeats, up to the number the next call accepts.
3. Read those pools with their history and save the whole answer as `<folder>/markets.json`:

   ```text
   brava_markets {"workspaceId": "<workspace id>", "poolSlugs": ["<pool slug>"], "view": "full", "include": ["history"], "history": {"metrics": ["apyDailyPct"]}}
   ```

4. First delete the activity pages an earlier run left in the folder:

   ```sh
   rm -f <folder>/activity-[0-9]*.json
   ```

   Then read the activity and save the whole answer as `<folder>/activity.json`:

   ```text
   brava_activity {"workspaceIds": ["<workspace id>"], "strategyIds": ["<strategy id>"], "limit": 50}
   ```

   After the snapshot (step 5), while its `notes` have an entry with code `ACTIVITY_MORE_PAGES`,
   call brava_activity with the same arguments plus `"cursor"`, the cursor that note names, save
   the whole answer as the file the note names (`<folder>/activity-2.json`, and so on), and run
   the snapshot again:

   ```text
   brava_activity {"workspaceIds": ["<workspace id>"], "strategyIds": ["<strategy id>"], "limit": 50, "cursor": "<cursor from the note>"}
   ```

5. Make the snapshot:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs snapshot --in <folder> --strategy <strategy id> --out <folder>/snapshot.json
   ```

   A `notes` entry in the snapshot is a pool left out for bad data: keep it for your report. If a
   command answers `"ok": false`, do what `next` says (it names the Brava call to make), once.

6. When the snapshot has no `ACTIVITY_MORE_PAGES` note left (the paging of step 4 is over), make
   the facts from that final snapshot:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs facts --snapshot <folder>/snapshot.json --out <folder>/facts.json
   ```

## Recipe: the day's data (daily routine)

Run "fetch and snapshot into a folder" with `<folder>` = `/workspace/brava/in/<day>`. Tell the
Treasury Lead the day's data is ready.

## Recipe: the weekly review

1. Pick a new review folder: `<review>` = `/workspace/brava/reviews/<stamp>`. Never reuse one.
2. Run "fetch and snapshot into a folder" with `<folder>` = `<review>`.
3. Run the decision and save its answer:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs decide --mandate /workspace/brava/mandate.json --snapshot <review>/snapshot.json --now <now> > <review>/decision.json
   ```

   If the answer has `"ok": false`, do what `next` says, once, then run it again.
4. Send the Treasury Lead, in two or three plain sentences:
   - the review folder, `<review>`, written out in full: every later step uses exactly this folder;
   - the `outcome` word exactly (HOLD, REBALANCE or INSUFFICIENT_DATA) and its `reason` in plain
     words;
   - for REBALANCE, the proposed `weights` (pool names and their share) and `gainPp`;
   - `flip`, what would change the answer, when it is not null;
   - for INSUFFICIENT_DATA, each item of `missing`;
   - the pools the snapshot left out, from its `notes`.

   Every number comes from the decision, the snapshot or the facts, as written there.
5. Never call a choice "best", "simplest" or "recommended". The decision is the tool's.
