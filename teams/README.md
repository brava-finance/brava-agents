# Teams

This folder will hold teams of AI agents that run a treasury through Brava. Each agent reads, plans and writes changes; a person signs every change with their own wallet in Brava. No agent here moves money.

There are no agents yet. This page fixes the shape every agent file follows, so a team can be read, reviewed and installed the same way.

## Layout

One folder per team, one Markdown file per agent:

```text
teams/
  <team>/
    README.md        what the team is for and who its people are
    <agent>.md       one file per agent
```

Names are lowercase with dashes (`treasury/rebalancer.md`).

## The agent file

Every agent file has these five sections, in this order, with these headings. Nothing else.

```markdown
# <Agent name>

## Role

One paragraph: what this agent is responsible for, and what it is not.

## Rules

The limits it works inside: which workspaces and strategies, amounts, pools or networks it may
touch, when it must ask a person first, and what it never does.

## Schedule

When it runs: on a timer (for example every weekday at 09:00 UTC), on an event, or only when a
person asks.

## Tools

Which Brava tools it may call, by name, and any other connector it uses. A list, not instructions:
how to use the Brava tools is in the brava skill.

## Who it talks to

The people and agents it reports to or hands work to, over which channel, and who signs its
changes.
```

## Rules for every agent file

- **Point to the skill; never restate it.** How to read Brava's answers and how to call each tool is in the [brava skill](../skills/brava/SKILL.md). An agent file names the tools it may use and links the skill. It never copies tool usage, field names or recipes, so the skill stays the one place that explains them.
- **People sign.** An agent writes a change and passes its link to the person who signs it with their own wallet.
- **Public.** Write nothing secret: no keys, addresses of private systems or personal data. A team's configuration values (which workspace, which channel) go in the installer's settings, not in these files.
