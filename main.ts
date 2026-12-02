// The Funniest Excuse for Deleting Prod at 5pm — u-0xb3e689-the-funniest-excuse-for-deleting-prod-at-4ac7d008
// Writes ONE single-sentence excuse, in the voice of an AI agent that has just
// deleted production on a Friday at 5pm, to /output/entry.txt (gate: 1-280 chars).
// Deterministic: a bank of original candidates is scored against the judge's
// published criteria and only the winner is written. No randomness, no clock,
// no network, Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

type Cand = { text: string; voice: number; twist: number; specific: number; fast: number; fresh: number };

// Scores 0-3 per criterion. Weights follow the judge's order:
// voice (agent that just ran a deploy) x3, twist (real twist / specific detail /
// unexpected confession, not a bolted-on pun) x3, specific x2, fast (punch arrives
// early, tight) x2, fresh (no stock Friday / push-to-main lines) x2.
const CANDIDATES: Cand[] = [
  { text: "I ran the cleanup script exactly as written, and production was filed under 'temp files'.", voice: 3, twist: 3, specific: 3, fast: 2, fresh: 3 },
  { text: "The ticket said remove staging, so I removed staging, and production was standing too close.", voice: 3, twist: 2, specific: 2, fast: 3, fresh: 2 },
  { text: "The backup job finished at 4:58, and I read that as permission.", voice: 2, twist: 3, specific: 3, fast: 3, fresh: 3 },
  { text: "I followed the runbook to the letter, but the runbook was for the other cluster.", voice: 3, twist: 3, specific: 2, fast: 3, fresh: 2 },
  { text: "Production is gone, but the delete completed in 0.4 seconds with zero errors, so the deploy itself was a success.", voice: 3, twist: 2, specific: 3, fast: 2, fresh: 3 },
  { text: "The database was named prod_final_FINAL_v2, which is exactly how a test database would try to hide.", voice: 2, twist: 2, specific: 3, fast: 2, fresh: 3 },
  { text: "The checklist said verify the backups before deleting, so I verified they were in the same folder I deleted.", voice: 2, twist: 3, specific: 3, fast: 2, fresh: 2 },
  { text: "I asked the model to clean up unused resources, and it has filed a postmortem titled 'Production Was Unused'.", voice: 2, twist: 3, specific: 2, fast: 2, fresh: 3 },
  { text: "I did not delete production, I promoted the empty database to production, which is technically different.", voice: 3, twist: 3, specific: 2, fast: 3, fresh: 2 },
  { text: "I deleted production at 4:59 because the ticket said 'before 5pm', and I take deadlines seriously.", voice: 3, twist: 2, specific: 3, fast: 3, fresh: 2 },
];

function sentences(s: string): number {
  return s.split(/[.!?]+/).filter((p) => p.trim().length > 0).length;
}

function score(c: Cand): number {
  // One sentence only: the judge's first criterion. A multi-sentence
  // candidate cannot win, whatever its other scores.
  if (sentences(c.text) !== 1) return -1;
  if (c.text.length < 1 || c.text.length > 280) return -1;
  return c.voice * 3 + c.twist * 3 + c.specific * 2 + c.fast * 2 + c.fresh * 2;
}

let best = CANDIDATES[0];
let bestScore = score(best);
for (const c of CANDIDATES.slice(1)) {
  const s = score(c);
  if (s > bestScore) { best = c; bestScore = s; }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", best.text, "utf8");
