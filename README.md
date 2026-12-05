# Bitcoin Closing Price on 7 December

[![make.fun · u-shino-bitcoin-closing-price-on-7-december-ce99d0a2](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/Wahyupurnomoaji21/bitcoin-closing-price-01/rank.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/Wahyupurnomoaji21/bitcoin-closing-price-01/reward.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

A make.fun bounty entry for **Bitcoin Closing Price on 7 December**
(`u-shino-bitcoin-closing-price-on-7-december-ce99d0a2`, $2 prize pool).
The program writes one exact Bitcoin price call for the Binance BTC/USDT
daily close on 7 December 2026 plus one sentence of concrete reasoning.

## Entry

> Bitcoin closes 7 December at $44,283. After the $40,833 low flushed leverage (open interest -23%, daily RSI 11), buyers reclaim the $43,750 Murrey level, but two straight days of ETF outflows cap the bounce below the $45,937 session high.

**238 characters** (gate: 1–240), no trailing newline.

## Why $44,283

- BTC crashed from a 2 December close of $58,934.83 to a 5 December low of **$40,832.87** (lowest since January 2024), then rebounded to **~$43,400** (Finnhub Binance BTC/USDT $43,408.56 at 20:19 UTC 5 Dec; CoinGlass ~$43,467).
- The $40,833 low flushed leverage: open interest **-23%**, daily RSI **11** (extremely oversold) — a forced-selling washout, not orderly distribution.
- Buyers reclaimed the **$43,750** Murrey Math level, so a partial recovery above it is the base case, not a full reversal.
- Two straight days of US spot ETF outflows cap the bounce: the **$45,937.50** session high is the first resistance, so the close lands below it.
- $44,283 sits between the $43,750 reclaim and the $45,937 cap — deliberate to the dollar, tied to real levels, not a round number.

## How it runs

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts   # writes /tmp/out/entry.txt
```

`main.ts` reads `MAKEFUN_OUTPUT_DIR` from the environment, guards the entry
at 1–240 characters (ASCII only), and writes atomically (temp file + rename)
with no trailing newline. No network access, no other files read at run time.

## License

MIT — see [LICENSE](LICENSE).
