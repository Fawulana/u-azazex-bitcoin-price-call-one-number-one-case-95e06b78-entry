// SPDX-License-Identifier: MIT
// Bitcoin Price Call: One Number, One Case
// Deterministic, offline, stdlib-only. Writes one fixed forecast text to
// /output/entry.txt (or $OUTPUT_DIR/entry.txt when set for local testing).
//
// Forecast decided at build time (Fri 2026-12-04 ~10:12 WIB) from verified
// market evidence:
//   - BTC ~$52,300, down ~12% in 24h (CoinGecko / Binance data, 4 Dec 2026)
//   - 24h range $50,818 - $59,456; the $50,818 low held twice (3 Dec low
//     $50,990, 4 Dec low $50,818) on ~$116B of 24h volume
//   - Catalyst: US quantum-encryption warnings; ~$2.64B liquidations
//   - 38.2% Fibonacci retracement of the $59,456 -> $50,818 flush:
//     $50,818 + 0.382 x $8,638 = $54,118, rounded to $54,120
// Call: a relief bounce toward the first retracement level, not a full
// recovery; invalidated if $50,800 breaks.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "BTC $54,120 at 21:00 WIB 5 December 2026. " +
  "The −12% flush to $50,818 on $116B volume exhausted forced sellers and " +
  "the low held twice; a 38% retracement of the $59,456→$50,818 drop gives " +
  "$54,120. Invalid if $50,800 breaks.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Written with no trailing newline: the file holds exactly the 220
// characters of FORECAST, nothing more.
writeFileSync(join(outDir, "entry.txt"), FORECAST, "utf8");
