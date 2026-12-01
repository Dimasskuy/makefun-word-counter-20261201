# Fastest Top-10 Word Counter

[![make.fun · u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4](https://make.fun/badge/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4/Dimasskuy/makefun-word-counter-20261201/rank.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4/Dimasskuy/makefun-word-counter-20261201/reward.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4)

A make.fun entry for [`u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4`](https://make.fun/bounty/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4):
the fastest program that finds the 10 most frequent words in a large text.

## How it works

Pure Node.js, no dependencies, one file (`main.ts`):

- Reads the whole input file into a Buffer once.
- **One byte pass**: A–Z are lowercased in place as the scan goes;
  a word is a maximal run of ASCII letters, every other byte separates
  words (digits, punctuation, bytes ≥ 128 — so `café` holds `caf`).
- Words are counted in a `Map`; the top 10 are kept by insertion
  into a 10-element array (count descending, ties by word in byte
  order) — no full sort.
- No regex, no per-word `toLowerCase()`, no clock reads: two runs
  write the same bytes.

## Results

- Kit's 6 public examples: **6/6 pass**.
- Synthetic checks against an independent Python reference
  (5 MiB natural text, 1.4 MiB / 250,000 distinct words, 3 MiB random
  words, 1 MiB dense non-ASCII, empty, no-letters): **all match**.
- Roughly 0.2 s of program time on a 5 MiB input (plus Node startup,
  which the grader nets off against the null-entry control).

## Run it locally

```sh
mkdir -p out
MAKEFUN_INPUT_DIR=path/to/inputs MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` is plain JavaScript in a `.ts` file (Node 22 strips types
natively). It reads `/input/<id>.in` and writes `/output/<id>.out`
for every case.
