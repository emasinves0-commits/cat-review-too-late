// Cat's honest review entry writer.
// Emits the single-line review text to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ENTRY_TEXT =
  'For a year I cried at the shut door. Now he leaves it open and I walk past. Two stars: too late, and he knows it.';

function validateEntry(text) {
  if (typeof text !== 'string') {
    throw new Error('entry text must be a string');
  }
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry text length ${text.length} is outside 1-280 characters`);
  }
  if (text.includes('\n') || text.includes('\r')) {
    throw new Error('entry text must be a single line');
  }
  if (text !== text.trim()) {
    throw new Error('entry text must not have leading or trailing whitespace');
  }
  return text;
}

function resolveOutputDir() {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return fromEnv;
  }
  const scriptDir = fileURLToPath(new URL('.', import.meta.url));
  return join(scriptDir, 'output');
}

const entry = validateEntry(ENTRY_TEXT);
const outputDir = resolveOutputDir();

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry + '\n', 'utf8');
