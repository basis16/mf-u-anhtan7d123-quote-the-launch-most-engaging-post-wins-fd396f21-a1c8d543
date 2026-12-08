// Entry helper for "Quote the Launch": hands the grader the link to the
// X post that carries this entry, by copying POST.json into /output.
// The post itself is read by the house from X; this file only moves the link.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(repoRoot, 'POST.json');

const parsed = JSON.parse(readFileSync(sourcePath, 'utf8'));

const url = parsed && parsed.url;
if (typeof url !== 'string'
  || (!url.startsWith('https://x.com/') && !url.startsWith('https://twitter.com/'))) {
  throw new Error('POST.json must name a post url starting with https://x.com/ or https://twitter.com/');
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/POST.json', JSON.stringify(parsed, null, 2) + '\n');
console.log(`Wrote /output/POST.json for ${url}`);
