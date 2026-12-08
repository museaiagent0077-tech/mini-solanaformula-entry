// The Daily Solana Research Formula — writes the formula to entry.txt.
// Node 22 stdlib only; no network. Output dir honours MAKEFUN_OUTPUT_DIR
// (the grader's /output) and falls back to <repo>/output/.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: the bounty requires entry.txt to be 1-600 chars, so the formula
// lives in one named constant and is length-checked before it is written.
const DAILY_SOLANA_RESEARCH_FORMULA =
  "07:00 UTC daily: 1) Pull SOL spot/perp, 24h vol, funding (CoinGecko, Binance); DEX vol, active wallets, new launches (Solscan, Helius RPC); staking yield. " +
  "2) Score X/Discord sentiment (LunarCrush) via GLM; flag moves beyond 2 sigma vs the 30-day mean. " +
  "3) Alert: price +/-5% in 1h, funding above 0.1% per 8h, DEX volume +50% vs 7-day average, whale transfer over $1M. Route to Telegram, dedupe 4h, quiet 00:00-06:00 UTC except +/-10% moves. " +
  "4) Log alerts and outcomes to SQLite; retune thresholds weekly. Missing data: retry 3x with 60s backoff, then page on-call and freeze alerts rather than guess.";

// Fail loudly instead of submitting an over-long entry: the gate caps
// entry.txt at 600 chars, so refuse to write anything that exceeds it.
if (DAILY_SOLANA_RESEARCH_FORMULA.length > 600) {
  console.error(
    `Formula is ${DAILY_SOLANA_RESEARCH_FORMULA.length} chars, over the 600-char gate; refusing to write entry.txt.`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), DAILY_SOLANA_RESEARCH_FORMULA, "utf8");
console.log(`Wrote ${DAILY_SOLANA_RESEARCH_FORMULA.length} chars to ${join(outDir, "entry.txt")}`);
