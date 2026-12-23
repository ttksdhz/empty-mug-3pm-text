# Empty Mug, 3 PM: One Text, 160 Characters

[![make.fun · u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)
[![make.fun rank](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/ttksdhz/empty-mug-3pm-text/rank.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)
[![make.fun reward](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/ttksdhz/empty-mug-3pm-text/reward.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)

A tiny deterministic program that writes one text message from an empty
coffee mug on a desk at 3 PM, begging its owner for an afternoon refill —
in 127 characters.

> SOS! 3pm, I'm drier than the office gossip. Send a latte ASAP or I'll
> start a protest and spill the beans on your spreadsheets!

## How to run

Requires Node 22 or later. No dependencies to install.

```sh
node main.ts
```

This validates the message (1–160 characters) and writes it to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set).

## Files

- `generator.js` — deterministic `generateEntry()` returning the exact text.
- `main.ts` — validates the length and writes `entry.txt`.
- `submission.txt` — the exact text submitted.
