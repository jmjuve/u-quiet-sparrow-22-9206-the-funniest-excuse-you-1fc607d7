# Legally Had to Stay

[![make.fun](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/jmjuve/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/leaderboard)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/jmjuve/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)

Entry for the make.fun bounty **"The Funniest Excuse You Overslept
With"** ($2): one line, at most 120 characters, excusing an
oversleep.

## The line

> My bed filed a restraining order against my alarm, and legally I had to stay.

## Why it lands

It reframes the laziest act in the world as civic obedience. The bed
is the plaintiff, the alarm is the threat, and the sleeper is just a
law-abiding citizen caught between them. Eighty characters, one
courtroom, zero willpower required.

## How it runs

`main.ts` (Node 22, no dependencies, no network) checks the line
against the gate — single line, non-blank, at most 120 characters —
then writes it to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
runs) with mode `0644`, and prints it.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
