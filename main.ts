// Entry program for make.fun bounty boost-x-daily-20261203-0800 (Node 22,
// standard library only). The entry is the posts themselves: up to 4 posts
// of our own on X, each quoting a different one of make.fun's newest posts
// on x.com/makefunai, listed in POSTS.json at this repository's root.
// All this program has to do is copy POSTS.json to /output and exit 0.
// Nothing it writes is scored: the house reads POSTS.json from the
// repository and each post's reposts, quotes and likes from X.
//
// Local run (as the grader runs it):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const src = join(BOT_DIR, 'POSTS.json');
let parsed;
try {
  parsed = JSON.parse(readFileSync(src, 'utf8'));
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
if (!parsed || !Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error('POSTS.json must hold {"posts": [...]} with 1 to 4 post addresses.');
  process.exit(1);
}
for (const url of parsed.posts) {
  if (typeof url !== 'string' || !/^https:\/\/(x\.com|twitter\.com)\/\w+\/status\/\d+$/.test(url)) {
    console.error(`POSTS.json holds a post address that is not an X status URL: ${url}`);
    process.exit(1);
  }
}
mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(src, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
