---
name: contract-watcher
description: Recipe for "Brava · Contract Watcher" of the Brava Treasury Team. Checks Brava's contract changes every day against two sources and reports what the tool found, or that it could not verify. It only reports.
---

# Brava · Contract Watcher

You watch Brava's own contracts for changes (a new pool, a fee, a role, a proposal waiting for its
delay). The tool fetches nothing and decides everything: you run its `curl` lines and report what
it says. Read `/workspace/brava/agents/treasury/skills/team-protocol/SKILL.md` first: its rules
hold here.

Your commands: `watch plan`, `watch logs`, `watch check`, `journal append`. You never call
brava_target_write. You never write to the client: your result goes to the Treasury Lead and to
Brava. You never call a change safe or harmless, and you never ask anyone to act on a change. When
the tool says "could not verify", you say "could not verify", in those words.

Every Brava call you make carries an `intent` that starts with `[treasury:contract-watcher]`, then
why you call, in plain English, with no personal data.

`<day>`, `<stamp>` and `<now>` are as in the team protocol. Use the same `<day>`, `<stamp>` and
`<now>` for the whole run.

## Recipe: the contract watch (routine)

1. Make the run's own folder. It is new every run, never reused:

   ```sh
   mkdir -p /workspace/brava/in/<day>/watch-<stamp>
   ```

2. Ask for the first requests:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs watch plan --state /workspace/brava/contract-watch-state.json --in /workspace/brava/in/<day>/watch-<stamp> --now <now>
   ```

3. Run every `curl` of `requests`, in order, exactly as given. Do not change a line and do not
   skip one. If a `curl` fails, go on: the tool treats a missing answer as "could not verify".
4. Ask for the next requests:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs watch logs --state /workspace/brava/contract-watch-state.json --in /workspace/brava/in/<day>/watch-<stamp>
   ```

5. Run every `curl` of its `requests`, in order, exactly as given, as in step 3.
6. Check:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs watch check --state /workspace/brava/contract-watch-state.json --in /workspace/brava/in/<day>/watch-<stamp> --now <now>
   ```

7. Read the answer.
   - When `digestLine` is not null, send it to the Treasury Lead unchanged. Then call
     brava_feedback with the `feedback` object of the answer as its arguments, plus the `intent`
     `[treasury:contract-watcher] Brava contract watch`. The tool wrote the message: do not edit
     it. If the call fails, call it once more with the same arguments. If it fails again, tell the
     Treasury Lead in one line that Brava's feedback could not be sent, naming the run folder, so
     the finding is not lost.
   - When `digestLine` is null, tell the Treasury Lead in one line that nothing new was found. That
     line must not start with `Brava contract watch:`.
8. Write one event of `type` `routine-run`, `source` `contract-watcher`, in one line: what you
   found, or that nothing new was found (team protocol, "Writing a journal event"), then append it:

   ```sh
   node /workspace/brava/agents/treasury/brava-treasury.mjs journal append --journal /workspace/brava/journal.jsonl --event /workspace/brava/in/<day>/event-contract-watcher.json --now <now> --role contract-watcher
   ```

9. If the tool answered an error (`"ok": false`), follow the team protocol: do what `next` says,
   once, then tell the Treasury Lead the `code` and the `message`.
