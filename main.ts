// Entry program for the "Quote the Launch: Most Engaging Post Wins" bounty on
// make.fun (Node 22, standard library only). The entry itself is a post on X: the
// picture (launch.png) and the text (POST_TEXT.md) are posted from a public X
// account, and POST.json names that post. This program only copies POST.json from
// the repository root into the output directory, where the house reads it and then
// writes its own reading of the post's counts. Nothing this program writes about
// the post is scored.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POST.json'), join(outDir, 'POST.json'));
} catch (err) {
  console.error(`Could not copy POST.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
