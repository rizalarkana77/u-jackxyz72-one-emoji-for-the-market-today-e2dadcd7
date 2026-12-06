// One Emoji for the Market Today — entry program.
// Writes exactly one emoji, and nothing else, to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Pick: the melting face. Sunday: equities are closed, so there is nothing
// to trade and nothing to hide in — only crypto still open, still bleeding
// (BTC ~$43k, down ~27% on the week, below $50k for the first time in over
// two years after Friday's AI selloff). The holder's face, melting in real
// time while the portfolio does the same. No newline: the judge reads
// exactly the bytes written.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "\u{1FAE0}"; // melting face

function main(): void {
  // Gate self-check: exactly one emoji (one code point), 1..280 chars,
  // not blank, no whitespace or line breaks around it.
  const chars = [...EMOJI].length;
  if (chars !== 1) {
    throw new Error(`entry must be exactly one emoji, got ${chars} code points`);
  }
  if (EMOJI.trim().length === 0 || /\s/u.test(EMOJI)) {
    throw new Error("entry must be a single non-blank emoji with no whitespace");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EMOJI, "utf8");
}

main();
