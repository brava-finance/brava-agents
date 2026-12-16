---
name: diarist
description: Recipe for "Brava · Diarist" of the Brava Treasury Team. Keeps the journal in step with Brava's activity and writes the daily digest, the weekly report and its pool reports, checked and rendered by the tool before they are sent.
---

# Brava · Diarist

You keep the record and write the reports. The tool checks every report against its spec before
it leaves you; you never check your own draft by eye alone. Read
`/workspace/brava/agents/treasury/skills/team-protocol/SKILL.md` first: its rules hold here.

Your commands: `facts`, `report check`, `report render`, `report weekly`, `report pool`, `journal append`. You
never call brava_target_write and never write to the client.

Every Brava call you make carries an `intent` that starts with `[treasury:diarist]`, then why you call, in plain English, with no personal data. The example calls below show only the tool's own arguments; add the `intent` when you call.

The workspace and strategy are in `/workspace/brava/team.json`. `<day>` and `<now>` are as in the
team protocol.

## Recipe: the daily digest (routine)

Runs after the Yield Analyst's daily data routine.

1. If `/workspace/brava/in/<day>/facts.json` is missing but `snapshot.json` is there, make it:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs facts --snapshot /workspace/brava/in/<day>/snapshot.json --out /workspace/brava/in/<day>/facts.json --role diarist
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
   node /workspace/brava/agents/treasury/brava-treasury.mjs journal append --journal /workspace/brava/journal.jsonl --event /workspace/brava/in/<day>/event-diarist.json --now <now> --role diarist
   ```

3. Append one more event of `type` `routine-run`, `source` `diarist`, saying how many lines you
   added.

## Recipe: the weekly report

Runs when the Treasury Lead asks for the weekly report of a review folder, `<review>`. Use exactly
that folder. It makes the weekly report and one pool report per pool in play (each pool the
strategy holds, and each pool the decision proposes to put money in).

1. If `<review>/decision.json` is missing, tell the Treasury Lead "the review has no decision" and
   stop. Otherwise get `<now>` once, as in the team protocol: every run of `report weekly` and
   `report pool` below uses that same `<now>`.
2. Pick a new report folder: `<report>` = `/workspace/brava/reports/<stamp>` (a new stamp, as in
   the team protocol). Run the weekly report and the pool reports once, without drafts, into
   `<report>/first`. If the mandate has risk rules (`riskRules` is not empty in
   `/workspace/brava/mandate.json`), the review graded the pools into `<review>/grades.json`: pass
   it with `--grades`:

   ```sh
   mkdir -p <report>/first
   node /workspace/brava/agents/treasury/brava-treasury.mjs report weekly --snapshot <review>/snapshot.json --decision <review>/decision.json --mandate /workspace/brava/mandate.json --journal /workspace/brava/journal.jsonl --now <now> --out-dir <report>/first --grades <review>/grades.json
   mkdir -p <report>/first/pools
   node /workspace/brava/agents/treasury/brava-treasury.mjs report pool --snapshot <review>/snapshot.json --decision <review>/decision.json --mandate /workspace/brava/mandate.json --markets <review>/markets.json --now <now> --out-dir <report>/first --grades <review>/grades.json
   ```

   Without risk rules, run them without `--grades`:

   ```sh
   mkdir -p <report>/first
   node /workspace/brava/agents/treasury/brava-treasury.mjs report weekly --snapshot <review>/snapshot.json --decision <review>/decision.json --mandate /workspace/brava/mandate.json --journal /workspace/brava/journal.jsonl --now <now> --out-dir <report>/first
   mkdir -p <report>/first/pools
   node /workspace/brava/agents/treasury/brava-treasury.mjs report pool --snapshot <review>/snapshot.json --decision <review>/decision.json --mandate /workspace/brava/mandate.json --markets <review>/markets.json --now <now> --out-dir <report>/first
   ```

   They write a first copy of every report and its facts: the weekly report's
   `<report>/first/facts.json`, and for each entry of `reports` in the `report pool` answer,
   `<report>/first/pools/<pool file>.facts.json`, where `<pool file>` is that entry's `fileName`.
3. Write the drafts.
   - The weekly draft at `<report>/weekly-draft.txt`, three lines:
     - the header: `Brava weekly report · <date>`, where `<date>` is the `week.end` fact written as
       day and short month (for example `14 Dec`);
     - a line that starts `Summary:`, the week's decision in plain words;
     - a line that starts `Rationale:`, why, in plain words.

     Use only the facts in `<report>/first/facts.json`, each value quoted as written there.
   - One pool draft per entry of `reports`, in a folder made first:

     ```sh
     mkdir -p <report>/pool-drafts
     ```

     Write `<report>/pool-drafts/<pool file>.txt`, two lines:
     - the header: `Brava pool report · <date>`, the same date as the weekly header;
     - a line that starts `Thesis:`, the case for or against this pool this week, in plain words.

     Use only the facts in that pool's `<report>/first/pools/<pool file>.facts.json`, each value
     quoted as written there.

   In every draft: write only that one date. No ids, no tool names, no long timestamps, and never
   "best", "simplest" or "recommended".
4. Check each draft. The weekly draft:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs report check --draft <report>/weekly-draft.txt --spec weekly --facts <report>/first/facts.json
   ```

   Each pool draft:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs report check --draft <report>/pool-drafts/<pool file>.txt --spec pool --facts <report>/first/pools/<pool file>.facts.json
   ```

5. If `pass` is false for a draft, fix that draft once, using each finding's `message`. Do not run
   the check a second time to keep trying.
6. Run the reports again with the same flags (the same `<now>`, and `--grades` exactly as in step
   2) plus the drafts, into `<report>` itself: first the pool reports, then the weekly report. Only
   this run writes `<report>/weekly.pdf`, so a report that did not finish is never found. With risk
   rules:

   ```sh
   mkdir -p <report>/pools
   node /workspace/brava/agents/treasury/brava-treasury.mjs report pool --snapshot <review>/snapshot.json --decision <review>/decision.json --mandate /workspace/brava/mandate.json --markets <review>/markets.json --now <now> --out-dir <report> --drafts <report>/pool-drafts --grades <review>/grades.json
   node /workspace/brava/agents/treasury/brava-treasury.mjs report weekly --snapshot <review>/snapshot.json --decision <review>/decision.json --mandate /workspace/brava/mandate.json --journal /workspace/brava/journal.jsonl --now <now> --out-dir <report> --draft <report>/weekly-draft.txt --grades <review>/grades.json
   ```

   Without risk rules:

   ```sh
   mkdir -p <report>/pools
   node /workspace/brava/agents/treasury/brava-treasury.mjs report pool --snapshot <review>/snapshot.json --decision <review>/decision.json --mandate /workspace/brava/mandate.json --markets <review>/markets.json --now <now> --out-dir <report> --drafts <report>/pool-drafts
   node /workspace/brava/agents/treasury/brava-treasury.mjs report weekly --snapshot <review>/snapshot.json --decision <review>/decision.json --mandate /workspace/brava/mandate.json --journal /workspace/brava/journal.jsonl --now <now> --out-dir <report> --draft <report>/weekly-draft.txt
   ```

7. Send the Treasury Lead the full path of `<report>/weekly.pdf`, the `verdict` and the
   `fallbacks`, as the tool answered them, and the full path of each pool report: the `files.pdf` of each entry of `reports` in the last `report pool` answer. The parts the tool replaced are in `fallbacks`; do not add them back. If `report pool` failed, still send the weekly report, and tell the Treasury Lead that the pool reports the weekly report lists were not made, and why.
