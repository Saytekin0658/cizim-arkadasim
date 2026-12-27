import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ANIMALS_DIR = path.resolve(process.cwd(), 'src/data/animals');
const OUTPUT_PATH = path.resolve(process.cwd(), 'public/catalog.json');

const files = fs
  .readdirSync(ANIMALS_DIR)
  .filter((name) => name.endsWith('.js') && name !== 'index.js')
  .sort();

const figures = [];
for (const file of files) {
  const fileUrl = pathToFileURL(path.join(ANIMALS_DIR, file)).href;
  const mod = await import(fileUrl);
  if (mod?.default) {
    figures.push(mod.default);
  }
}

figures.sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

const payload = {
  version: figures.length,
  count: figures.length,
  updatedAt: new Date().toISOString(),
  figures,
};

const json = JSON.stringify(payload);
fs.writeFileSync(OUTPUT_PATH, json, 'utf8');

const sizeKb = (Buffer.byteLength(json, 'utf8') / 1024).toFixed(1);
console.log(`Generated public/catalog.json with ${figures.length} figures (${sizeKb} KB).`);
