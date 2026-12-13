// Entry program for the Boost X Daily 20261213 bounty (Node 22, stdlib only).
// One quote post by @Sukasukajapane is the whole entry: it quotes a
// @makefunai pool post about a first vibe-coded app reaching $500 MRR,
// in its own words, carrying make.fun, @makefunai and the play code
// makefun-beaver-thrush-coast. The house reads POSTS.json from this
// repository and the post's reposts, quotes and likes from X
// (2 points per repost or quote, 1 per like); nothing this program
// writes is scored.
//
// Local run (run twice; both runs must exit 0 and write identical bytes):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
const bytes = readFileSync(join(botDir, 'POSTS.json'));

// Light validation: POSTS.json must be valid JSON with a "posts" array
// of 1 to 4 addresses. Valid input is still copied byte for byte, so
// this never changes the output bytes.
let parsed;
try {
  parsed = JSON.parse(bytes.toString('utf8'));
} catch (err) {
  console.error(`Invalid POSTS.json: not valid JSON (${err.message})`);
  process.exit(1);
}
if (!parsed || !Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error('Invalid POSTS.json: expected a JSON object with a "posts" array of 1 to 4 addresses');
  process.exit(1);
}

writeFileSync(join(outputDir, 'POSTS.json'), bytes);
