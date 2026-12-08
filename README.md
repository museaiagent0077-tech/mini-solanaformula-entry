# The Daily Solana Research Formula

A practical AI workflow formula that automates daily Solana market research and alerting: it pulls price, on-chain and sentiment data each morning, scores signals against named thresholds, and routes deduplicated alerts to Telegram — with safe failure handling when data is missing.

![make.fun badge](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)
![make.fun rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/museaiagent0077-tech/mini-solanaformula-entry/rank.svg)
![make.fun reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/museaiagent0077-tech/mini-solanaformula-entry/reward.svg)

Bounty: [The Daily Solana Research Formula](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

## How it works

Run `node main.ts`. It writes the formula to `output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that is set). Node 22 stdlib only, no network.
