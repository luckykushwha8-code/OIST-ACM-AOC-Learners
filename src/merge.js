import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

const existing = JSON.parse(readFileSync(join(__dirname, '..', 'data', 'schemes.json'), 'utf-8'));
const additions = JSON.parse(readFileSync(join(__dirname, '..', 'data', 'additions.json'), 'utf-8'));

const existingIds = new Set(existing.map(s => s.id));
const unique = additions.filter(a => !existingIds.has(a.id));

console.log(`Existing: ${existing.length}, Additions: ${additions.length}, Unique new: ${unique.length}, Duplicates skipped: ${additions.length - unique.length}`);

const merged = [...existing, ...unique];
writeFileSync(join(__dirname, '..', 'data', 'schemes.json'), JSON.stringify(merged, null, 2));

console.log(`Total schemes: ${merged.length}`);
