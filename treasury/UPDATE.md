# Brava Treasury Team: update to treasury-v0.4.1

A treasury team is no longer updated in place. To move to treasury-v0.4.1 from any earlier version, paste
the install message into the Grok Bot that installed the team:
https://github.com/brava-finance/brava-agents/blob/treasury-v0.4.1/treasury.md

Its step 0 finds the earlier team, asks you to reply "clear", keeps its files in a backup folder,
deletes its bots and routines and installs the team fresh. Your policy, journal, team.json and install id
are brought back with `brava-treasury migrate` (step 2 of the install message) when the new tool
accepts them; anything it does not accept stays in the backup folder and you are told why. A team
already on treasury-v0.4.1 is kept as it is.
