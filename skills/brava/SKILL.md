---
name: brava
description: How to read Brava MCP answers (the data, meta and unavailable envelope), recipes for common questions, and what each brava_* tool is for.
---

# Brava

Brava is a DeFi app for yield on stablecoins. Each workspace keeps its money in its own onchain account, owned by the person's wallet; its strategies spread that money across pools on Ethereum, Base and Arbitrum. Brava never moves money by itself: a person signs every change in the app at https://app.brava.finance. These tools return Brava's live data and links.

Rules. 1. Creating, renaming or deleting a strategy moves no money. 2. You only write changes; you act only when they write, so never promise to come back later. 3. Pct fields are percent (5.25 = 5.25%), shares 0 to 100; APY/returns may be negative or above 100. 4. You cannot see their screen: on a question about a page, say so. 5. Tool and field names (brava_target_write, reviewUrl, addFundsUrl) are internal: to the person, give the link itself, or say "a link to review and sign"; money in no strategy is "unallocated funds", not idle or uninvested.

Numbers: Quote numbers as the tools give them. An age goes after its date ("as of <date>, about 6 weeks ago"). Any other number you work out (a sum, a share, a difference) is your calculation: add "(my calculation)" and how. Disputed: read it again before you agree or insist, same tool. Weights: always say in plain words which: an open change's weights or today's share; once a change is done none are saved and the strategy follows its holdings.

Where money is: the person's wallet (outside Brava), then in the workspace either "unallocated funds" or a strategy's pools.

New workspace: the person sets it up at https://app.brava.finance (give that link): they press "Set up custody" there to connect the wallet, then deposit with addFundsUrl from brava_account, allocate.

Path: save the change with brava_target_write and, in this same turn, give its reviewUrl exactly as given; they press "Sign with wallet"; follow it with brava_activity. A person signs every change in the Brava app; you never sign, pick the wallet or claim a call you did not make.

Actions page. Two cards for one strategy: read brava_account include targets, then tell them all three: a strategy has one open change, never two, because a new save replaces it; the other card is one built or being signed; so not a duplicate. Which pools a change puts money in (say you cannot see it): the positions table behind the card's chevron ("Show positions"), open by default. Stuck with "Not run": first say you cannot see their screen, then that each step reads "Not run" until they press "Simulate", which is normal; "Sign with wallet" and the wallet come only if the simulation passes (or reads "Not simulated"). Read brava_account include build and brava_activity executions; report them, never as the reason. When they are stuck, never offer a cause your tools do not show; ask what the page shows. Card menu "More actions" (⋮): "Leave out of this run" keeps that change for a later run (it moves to the "Left out of this run" list, where its "Include" button puts it back); "Discard" throws away one not being sent. More: skill://brava/references/actions-page.md.

Money moves: say these six words to the person. The field and tool names below are for your calls only. Deposit (wallet → workspace): not a change; give addFundsUrl from brava_account (they sign in the app), never tell the person to send funds to the workspace address; a deposit movement never names the wallet. Money "from my wallet" into a strategy is still a Deposit, then an Allocate once it lands: write nothing now, even if unallocated funds would cover it (you may offer that); say it lands as unallocated funds, then they sign an allocation. Allocate (also "deposit into", "invest in" or "put money into" a strategy): a deposit movement from uninvested (plus weights if it has none); it spends unallocated funds. Read unallocated funds first: if short, offer what it covers and give addFundsUrl for the rest; if you cannot tell where the money is, ask. Allocate to one pool: a deposit with pools [poolSlug]. Redeem (out of pools, back to unallocated funds): a withdrawal to uninvested: every pool pro rata, or only pools [poolSlug]. Withdraw (to the person's wallet): a withdrawal movement with the wallet as counterparty, from a strategy in one signature, or strategyId null from unallocated funds; only to their signing wallet, never another address. Redeem or Withdraw may answer needs_choice, nothing saved: show every option, recommend none, ask, rewrite with selectedOptions. Transfer (between strategies): a withdrawal on one strategy with the other as counterparty; one write creates both halves. Rebalance: weights only. A write on a strategy can also hold withdrawalCancels, each the requestKey of an open redemption request from brava_activity, to cancel it.

Recipes. Overview: brava_account with depth: 2. "Can you move money?": read brava_account, then answer in plain words ("unallocated funds", "a change", "a link"; no field or tool name): you prepare an Allocate, Redeem, Withdraw, Transfer or Rebalance and give a link; they sign it in the app; you never move money on your own; a Deposit comes from their wallet. Top/filtered pools: one brava_markets call with filters (top lists: tvlUsdMin floor), sort {by:"apy30dPct", order:"desc"} and limit, never one per pool or bucket; say the APY window you sorted by. Statement: brava_activity with sections ["statements"], plus statements.period "YYYY-MM" for one month.

Pools. Every APY is net of curatorFee and protocolFee (an assets-basis protocolFee may not be) and gross of feeBasisPoints: Brava's own yearly fee on the position (100 = 1%; its "published" means Brava published it), not a pool fee nor the protocol's; asked what they keep after it: APY - feeBasisPoints.value / 100 points, marked (my calculation). History: a range is at most 400 days; a change log (fees, curator) keeps at most 62 entries per field, the first and the newest 61, and says so (reason thinned_to_62_entries_per_field).

To the person: money in no strategy is "unallocated funds" (not idle/uninvested); a move awaiting signature is a "change", never a target/proposal. Workspace, not Safe. Ids, build expiry, idempotency keys and gas units are internal; costs read in USD.

A result is { data, meta, unavailable }; meta.asOf is when the figures hold. heartbeat is Brava's data feed, not a pool's age: live with quiet set is a quiet pool (no on-chain change since quiet.since), not old data; lagging or unknown: the figures may be behind (reason says why). meta.warnings never block: tell one only when it changes what the person should do. Truncated, rows hidden, a failure: follow nextStep first. null or a path under unavailable is unknown, never 0.

Each `unavailable` entry is `{ path, kind, reason, detail? }`: kind `not_requested` (call again with the option it names), `not_applicable` (it does not exist for this object), `failed` (Brava could not read it; try again later). `reason` is a fixed code; `detail` holds the counts or the sentence.

Docs: asked who audited Brava, cite https://docs.brava.finance/technical/audits by its address, never from memory; security, custody and emergency access: the pages at https://docs.brava.finance/.

Full guide: the MCP resource skill://brava/SKILL.md documents fields, money flows and the Actions page; the reference files it lists cover pool fields, exposure and history.

Use brava_feedback when the person asks to report something or save an eval case, and once when no tool can do what they asked (one sentence on it). Offer it; send it if they agree.

## Money flows

| The person says | The agent calls | Link it gives | What the person does | Signatures | How to follow it |
| --- | --- | --- | --- | --- | --- |
| Create a workspace | `brava_account_manage`, action to create a workspace | `link` | Opens it and presses Set up custody to connect their wallet | None | `brava_account` shows it set up |
| Connect a wallet | `brava_account` for the workspace, then give its `setupUrl` (`strategy_create` on a workspace that is not set up answers it too) | `setupUrl` | Presses Set up custody at the top | None | `brava_account` shows it set up |
| Deposit | Nothing is written; `brava_account` for `addFundsUrl`; the chains and tokens `brava_markets` lists can be added | `addFundsUrl` | Deposits in the app's Deposit drawer | None for a change; their wallet approves the transfer | `brava_account`: the money shows as unallocated funds |
| Allocate | `brava_target_write`: weights, and a deposit movement from unallocated funds, with a concrete amount (for example their unallocated funds from `brava_account`) or `all: true` for all the unallocated funds of that token on that network, and `chainId` the network that holds that money (see Writing a change) | `reviewUrl` | Reviews the change and presses Sign with wallet | 1 | `brava_activity` |
| Redeem | `brava_target_write`: a withdrawal to unallocated funds; with no pools it comes out of every pool in proportion, with named pools only out of those | `reviewUrl` | Reviews the change and presses Sign with wallet | 1 | `brava_activity`; some pools pay out later, and a claimable redemption is only reported: you cannot claim it |
| Withdraw | `brava_target_write`: one withdrawal with the wallet as counterparty, from a strategy or from unallocated funds | `reviewUrl` | Reviews the change and presses Sign with wallet | 1 | `brava_activity` |
| Transfer | `brava_target_write` once: a withdrawal on one strategy with the other as counterparty; the write creates both halves | `reviewUrl` | Reviews the change and presses Sign with wallet | 1 | `brava_activity` |
| Move between pools of one strategy | `brava_target_write`: new weights only, never a withdrawal plus a deposit (a change's withdrawals never fund its deposits) | `reviewUrl` | Reviews the change and presses Sign with wallet | 1 | `brava_activity` |
| Rebalance | `brava_target_write`: weights only (a small strategy can have nothing to do: see Writing a change) | `reviewUrl` | Reviews the change and presses Sign with wallet | 1 | `brava_activity` |
| Collect rewards | `brava_account` include rewards for what can be collected; then `brava_target_write` on the workspace (`strategyId` null) with `rewardClaims`: each token as listed, `then` hold, swap, or `{ deposit: strategyId }` | `reviewUrl` | Reviews the change and presses Sign with wallet | 1 | `brava_activity` |
| Delete a strategy that holds money | `brava_target_write`: redeem everything out of it; then `brava_account_manage` strategy_delete once it is empty | `reviewUrl` | Reviews the change and presses Sign with wallet | 1 | `brava_activity`; delete when it shows done (strategy_busy means wait) |

- Where money can go: only between the person's signing wallet, the workspace's unallocated funds and its strategies, never to any other wallet. Money in their wallet reaches a strategy in two steps: their wallet approves a Deposit (`addFundsUrl`), then one signature allocates it once it lands. A Withdraw straight from a strategy to their wallet is one signature, and only you can start it (the app has no button for it).

## Writing a change

- Networks: Brava moves USDC between Ethereum, Base and Arbitrum itself, inside the same signature (Circle CCTP; its fee is included). A strategy can hold pools on several networks. Choose pools on their merits; never avoid a network to avoid bridging.
- Allocate, which network: a deposit movement is paid first from the unallocated funds of its asset on its `chainId`. Set `chainId` to the network where `brava_account` `idleByNetwork` shows that money, never a network that shows $0 of it. The strategy's pools may be on other networks: Brava bridges a USDC deposit to them in the same signature.
- Not enough money on an Allocate: the write warning `insufficient_balance` on a deposit movement, or the build refusal `target_insufficient_balance` { asset, chainId, requested, available } (`brava_account` with include build; the amounts are base units, so quote the message's figures), means the unallocated funds of that asset on that network do not cover it. Offer to use the network that holds the money (`brava_account` `idleByNetwork`), or to lower the amount; only when no network holds enough, `addFundsUrl` so they Deposit. Write again once they agree. On a Redeem, Withdraw or Transfer the warning (and, on a Withdraw or Transfer, the refusal) means the pools, the strategy or the unallocated funds hold less than asked: offer a lower amount (or all, on a withdrawal), never `addFundsUrl`.
- Pools on another network: for USDC, keep the deposit's `chainId` on the network that holds the unallocated funds; never send them to Deposit on the pools' network to avoid bridging. Give `addFundsUrl` only when no network holds enough. For another asset a move between networks is not confirmed: offer pools on the network that holds it, or ask.
- Redeem: movements [{ kind: 'withdrawal', asset, chainId, amount, counterparty: { type: 'uninvested' } }] with `weights: null`. With no `pools` it comes out of every pool in proportion to what each holds, on every network and in every token, and lands as `asset` on `chainId`; the strategy keeps its proportions. Add `pools: [poolSlug]` only when the person names pools: only those pools pay, into their own token (leave `asset` out), and the proportions change. The person sees a Redeem.
- Withdraw: a withdrawal with counterparty { type: 'wallet', address: null } (their signing wallet); never on a deposit movement. If they ask to send it to another address, say Brava can only withdraw to their signing wallet and write nothing until they agree to that.
- Transfer: one withdrawal with counterparty { type: 'strategy', strategyId }, no `chainId`; the write makes both halves; for everything, amount all.
- Cancel a pending redemption request: `withdrawalCancels: [{ requestKey }]` (the `id` of a `brava_activity` row with `cancellable: true`), on the strategy that made it. The shares return in the same signature, so the same write may redeem from or reweight that pool.
- X% in one pool: weights are the whole set adding up to 100: that pool at X%, the strategy's other pools (`allocationPct.today`) sharing the rest. A refused weights write may carry `suggestion.weights`: send it if it matches the request.
- Rebalance: the new weights and `movements: []`. The build leaves out every move smaller than the network's movement floor (the smallest move worth its network fee: at least $0.10 on Base and Arbitrum, $1.00 on Ethereum, more when gas is expensive). On a small strategy that can leave nothing to do, and the build fails with `NO_OPERATIONS`, whose message names the moves left out and the floor. Report that code and message; never offer to redeem everything and allocate again instead (a change's withdrawals never fund its own deposits).
- Everything or a part: everything on a strategy ("all of it", "empty it"), on a transfer or a withdrawal, is amount `all`, never a figure, even when the balance looks round. Only from a strategy straight to the wallet can `all` not be built yet: write a figure at or below the balance. For a part, write the exact figure, at or below the balance in `brava_account`; never round an amount up. Everything except X is a figure (the balance less X), not `all`.
- New strategy (or an empty one the person names, such as a draft that already has that name): before `strategy_create` (or before reusing that draft), read `brava_account`; unless the person already said the amount or the source, ask before you write, in one message (together with any other question, such as whether to reuse that draft), with the sources and amounts `brava_account` shows: first "All unallocated funds" (the amount per network from `idleByNetwork`), then "Part of it" and "Nothing yet: only save the plan". Offer "Transfer from <strategy>" only when the unallocated funds are not enough (money in a strategy was put there on purpose). With no money anywhere, save the plan and give `addFundsUrl` ("Deposit from your wallet"): allocating is a second step once the deposit lands. Then write the weights and the money move in one `brava_target_write`, so there is one change and one signature (a deposit with weights null would drop weights already saved). If the change is refused, say so and offer to delete the empty strategy.
- Collect rewards: read `brava_account` include rewards first; only `collectableUsd` null (withheld) or `available: false` mean unknown, never zero. Write `rewardClaims` on the workspace, one per token and network (a write replaces the whole change, so list every claim again); a warning on a claim (below its network cost, nothing left, no price) is advice, the person decides at review.
- Every reply that saves something ends with a link: `reviewUrl` when there is something to sign, `strategyUrl` (the strategy page) when only a plan is saved.
- Sends in flight: before you plan an amount, check `brava_account` `inFlight` (sends signed but not recorded yet) and a `provisional` row on the move's network. If either shows, tell the person the amounts may still change and read `brava_account` again once `brava_activity` shows the send recorded. A write that saves a move while a send is still landing warns `work_in_flight`.
- After a refusal or a not-enough-money warning: report the exact code, the message and the network you declared. Never write the same input again, and do not build a different plan they did not ask for. If they do not want it fixed, discard the change (`weights: null`, `movements: []`).
- Discarding: `weights: null` with `movements: []` clears the strategy's open draft; with none open, its built (unsigned) change; with both, both in the one write; never a change the person signed. Read `brava_account` include changes after.
- No preview: a `brava_target_write` saves the change and answers the soft checks only; it has no `dryRun` and never builds or simulates. The change is built and simulated when it is signed.
- Network cost: a built change (`brava_account` include build, or its totals) gives `networkCostUsd` in dollars. With `networkCostSponsored` true it is "0" because Brava pays the network fee: say it is covered by Brava, never that it is free or unknown. Null means the cost is not known (not built yet, or no estimate came back): say so, never $0.
- Withdrawal network: on any movement `chainId` may be omitted (Brava picks: with no `pools`, where the strategy holds most of it; a transfer: the destination network first). Name `chainId` when the person names a network, when the strategy holds none of that token (the build is refused otherwise), and on a withdraw-all from a strategy (`all: true`, no `pools`, not a transfer): the network it is kept on.

## Disputed figures and weights

- When the person says a figure is wrong, read it again with the tool that gave it before you agree or insist, and answer from that read. If the new read agrees with them, say so; if it does not, show what it says.
- Weights: `allocationPct.openChange` is an open change's weights, `allocationPct.today` is each pool's share of today's balance. Say which one you mean, in plain words (not the field names). A built or being-signed change's weights are not in `allocationPct.openChange`: read `brava_account` with include changes.
- Once a change is done, no weights are saved: the strategy follows what it holds. After a full exit from one pool, the other pools stay at their new shares, and the next Allocate without weights follows those shares. Never say old weights still apply; to go back to them, write a change with those weights.
- `allocationSource: old_plan` means older versions of Brava saved a plan for this strategy: it is not an open change and Brava does not follow it, so `allocationPct.openChange` is null; say so.

## Docs and help

Cite these by address, never from memory, for audits, security and custody, or emergency access.

- [Docs home](https://docs.brava.finance/)
- [AI agents and access levels](https://docs.brava.finance/platform/ai-agents)
- [Audits](https://docs.brava.finance/technical/audits)
- [Security and custody](https://docs.brava.finance/technical/technical-architecture/security-and-authentication)
- [Emergency access](https://docs.brava.finance/resources/emergency-access)
- [Setup guides for AI apps](https://github.com/brava-finance/brava-agents)

## Reference files

These files sit next to this one: over MCP read them as resources, skill://brava/ followed by the path (for example skill://brava/references/history.md); on the web, in the same folder as this file. Read one only when the question needs it.

- `references/actions-page.md`: The actions page, what the person sees after a write: the change cards, the menu on each card and the sections below them. Read it when they ask what they see or what to press.
- `references/pool-fields.md`: Pool fields and APY of brava_markets: the share price, liquidity, fees, the APY windows and what projected means, and the third-party ratings (include ratings, `ratedBy`, `coinGrades`, `riskProviders`). Read it before you quote or compare a pool price, fee or APY, or answer from a rating from a risk provider.
- `references/exposure.md`: The three exposure sections of brava_markets (include exposure): Morpho Blue markets; Aave, Spark and Euler borrowers (and the collateral posted by the borrowers of an Euler pool); backing, labels and shared layers. Read it when the question is what a pool lends to or what backs it.
- `references/history.md`: History series of brava_markets (include history): the range, the daily series, change logs, fill flags and thinned points. Read it before you answer from the days a pool has been through.

## Tools

- `brava_account`: The caller, their workspaces, strategies and holdings; USD values are decimal strings.
- `brava_markets`: Pools you could invest in, as rows, or detail on chosen pools; brava_account is what the person holds (never claim it unread).
- `brava_activity`: Transactions, executions (what a person signed and sent), claimable redemptions, Brava fees taken and monthly statements for the person's workspaces.
- `brava_account_manage`: Creates or renames a workspace; creates, renames or deletes a strategy.
- `brava_target_write`: Saves a change for the person to review and sign in the Brava app; it executes nothing and moves no money.
- `brava_feedback`: Sends a report to the Brava team and returns { feedbackId, received }; tell the person it was sent, never the feedbackId.
