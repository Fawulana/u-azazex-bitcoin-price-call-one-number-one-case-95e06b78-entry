[![make.fun · u-azazex-bitcoin-price-call-one-number-one-case-95e06b78](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Fawulana/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78-entry/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Fawulana/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78-entry/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

# Bitcoin Price Call: One Number, One Case

This program makes a single, deterministic Bitcoin price forecast: **BTC $54,120 at 21:00 WIB 5 December 2026**. It writes exactly one line — that call plus a short paragraph making its case — to `entry.txt`, with no trailing newline and no other output.

The case is a relief bounce, not a full recovery. After a roughly 12% flush down to $50,818 on about $116B of 24-hour volume, the low held twice, suggesting forced selling was exhausted. The $54,120 target is the 38.2% Fibonacci retracement of the $59,456 → $50,818 drop, and the call is invalidated if $50,800 breaks.

The program is offline and uses only the Node.js standard library — there are no dependencies to install. The forecast is fixed in `main.ts` at build time, so every run produces the identical result.

## How to run

`package.json` declares an ES module project with no scripts or dependencies. Run `main.ts` directly with a recent Node.js runtime that supports TypeScript files:

```sh
OUTPUT_DIR=./output node main.ts
```

This creates the output directory if needed and writes the forecast to `entry.txt` inside it. If `OUTPUT_DIR` is not set, the program writes to `/output/entry.txt` instead.
