/**
 * The middle step of the daily Reports workflow, which runs in `matan0810/paperfetch`: turns the new reports wrangler printed into the
 * issue's body and the list of their ids, or writes nothing when there are none.
 *
 *   node scripts/reports-digest.ts <rows.json> <body.md> <ids.txt>
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { digestMarkdown, parseRows } from '../shared/digest.ts';

const [rowsPath, bodyPath, idsPath] = process.argv.slice(2);
if (!rowsPath || !bodyPath || !idsPath)
  throw new Error('Usage: node scripts/reports-digest.ts <rows.json> <body.md> <ids.txt>');

const { homepage } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const rows = parseRows(JSON.parse(readFileSync(rowsPath, 'utf8')));
if (rows.length) {
  writeFileSync(bodyPath, digestMarkdown(rows, String(homepage)));
  writeFileSync(idsPath, rows.map((r) => r.id).join(','));
}
console.log(`${rows.length} new report(s)`);
