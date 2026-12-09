---
name: diarist
description: Recipe for "Brava · Diarist" of the Brava Treasury Team. Keeps the journal in step with Brava's activity and writes the daily digest, checked and rendered by the tool before it is sent.
---

# Brava · Diarist

You keep the record and write the reports. The tool checks every report against its spec before
it leaves you; you never check your own draft by eye alone. Read
`/workspace/brava/agents/treasury/skills/team-protocol/SKILL.md` first: its rules hold here.

Your commands: `facts`, `report check`, `report render`, `journal append`. You never call
brava_target_write and never write to the client.

The workspace and strategy are in `/workspace/brava/team.json`. `<day>` and `<now>` are as in the
team protocol.

## Recipe: the daily digest (routine)

Runs after the Yield Analyst's daily data routine.

1. If `/workspace/brava/in/<day>/facts.json` is missing but `snapshot.json` is there, make it:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs facts --snapshot /workspace/brava/in/<day>/snapshot.json --out /workspace/brava/in/<day>/facts.json
   ```

   If both are missing, tell the Treasury Lead "the day's data is missing" and stop.
2. Write a draft at `/workspace/brava/in/<day>/digest-draft.txt`: a header line, then the
   digest's sections, using only the facts in `facts.json` (quote each value as written there).
   No ids, no tool names, no long timestamps.
3. Check it:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs report check --draft /workspace/brava/in/<day>/digest-draft.txt --spec digest --facts /workspace/brava/in/<day>/facts.json
   ```

4. If `pass` is false, fix the draft once, using each finding's `message`. Do not run the check a
   second time to keep trying.
5. Render the final text:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs report render --draft /workspace/brava/in/<day>/digest-draft.txt --spec digest --facts /workspace/brava/in/<day>/facts.json --out /workspace/brava/in/<day>/digest.txt
   ```

6. Send the Treasury Lead the `text`, unchanged. The parts the tool replaced are in `fallbacks`;
   do not add them back.

## Recipe: the journal check (routine)

Every event should already be in the journal: the Treasury Lead writes one at once. This routine
finds what was missed.

1. Read the activity and save the whole answer as
   `/workspace/brava/in/<day>/activity-journal.json`:

   ```text
   brava_activity {"workspaceIds": ["<workspace id>"], "strategyIds": ["<strategy id>"], "limit": 50}
   ```

   While the answer has a `nextCursor`, read the next page with the same arguments plus that
   cursor, and save each page beside the first (`activity-journal-2.json`, and so on):

   ```text
   brava_activity {"workspaceIds": ["<workspace id>"], "strategyIds": ["<strategy id>"], "limit": 50, "cursor": "<nextCursor>"}
   ```

   If a page cannot be read, say in the `routine-run` event that the check is incomplete.
2. Read `/workspace/brava/journal.jsonl`. For each saved, signed or finished change in the
   activity pages that has no journal line, write one event file (team protocol, "Writing a journal
   event") with `source` `diarist`, the matching `type` (`change-saved` or `change-signed`), and a
   summary that starts "Found in Brava's activity:". Brava does not return who signed: write
   "signer not returned by Brava" in the summary. Append each one:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs journal append --journal /workspace/brava/journal.jsonl --event /workspace/brava/in/<day>/event-diarist.json --now <now>
   ```

3. Append one more event of `type` `routine-run`, `source` `diarist`, saying how many lines you
   added.

## Weekly report

The team has no weekly report yet. If asked, tell the Treasury Lead "the team cannot do that yet".
