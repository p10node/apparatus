/**
 * Compares one translation file with its reference file.
 *   bun scripts/i18n-parity.ts src/content/vi/apparatus/containers.ts src/content/en/apparatus/containers.ts
 * Prints the differences (missing keys, arrays of different length, empty strings, changed ids, strings still in Vietnamese). Exits with 1 if there are any.
 */
import { resolve } from 'node:path';
import { compareShape, untranslated } from '../src/content/parity.ts';

const [refPath, trPath] = process.argv.slice(2);
if (!refPath || !trPath) {
  console.error('Usage: bun scripts/i18n-parity.ts <reference file> <translated file>');
  process.exit(2);
}
const ref = (await import(resolve(refPath))) as Record<string, unknown>;
const tr = (await import(resolve(trPath))) as Record<string, unknown>;
const issues = [];
for (const name of Object.keys(ref)) {
  if (!(name in tr)) {
    issues.push({ path: name, problem: 'missing export' });
    continue;
  }
  issues.push(...compareShape(ref[name], tr[name], name));
  if (!/\/vi\//.test(trPath)) issues.push(...untranslated(tr[name], name));
}
for (const name of Object.keys(tr)) if (!(name in ref)) issues.push({ path: name, problem: 'extra export' });
for (const i of issues) console.log(`${i.path}: ${i.problem}`);
console.log(issues.length ? `\n${issues.length} to fix.` : 'Exact match.');
process.exit(issues.length ? 1 : 0);
