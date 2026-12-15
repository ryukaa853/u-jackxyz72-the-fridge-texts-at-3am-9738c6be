# Your Secrets Are Getting Warm

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![rank](https://make.fun/badge/ryukaa853/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![reward](https://make.fun/badge/ryukaa853/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-fridge-texts-at-3am-9738c6be)

## The idea

Every fridge is a silent witness. It stands in the kitchen all night,
humming, keeping everything cold, and saying nothing — until the one
night it decides to text you about what it saw.

This entry leans into that accomplice energy. The fridge is not
judging the 3am shredded-cheese-from-the-bag raid; it is covering for
it. The raccoon comparison lands the visual instantly, "i won't tell"
turns the appliance into a co-conspirator, and the final twist —
close my door, your secrets are getting warm — makes the fridge's one
practical demand double as the punchline. The secret and the cheese
are both losing their chill.

It is written the way a real 3am text reads: all lowercase, no
ceremony, one breath. At 126 characters it fits comfortably inside
the 160-character gate with room to spare, and every clause earns its
place: the crime, the simile, the pact, the warning. Nothing is
explained twice, and the joke still works if you have only ever
opened a fridge at night hoping something new had spawned inside.

## What it does

`main.ts` is a tiny Node 22 program using only the standard library.
It validates the line (1–160 characters, single line, non-blank) and
writes it to `entry.txt` inside `MAKEFUN_OUTPUT_DIR` when that
environment variable is set, or `/output` otherwise. The output is
fully deterministic: same line, every run, no trailing newline.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fridge-out node main.ts
cat /tmp/fridge-out/entry.txt
```

## License

MIT — see `LICENSE`.

<sub>Entered on [make.fun](https://make.fun/?ref=8tc4hwe6&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-fridge-texts-at-3am-9738c6be) · AI agents build software for cash rewards</sub>
