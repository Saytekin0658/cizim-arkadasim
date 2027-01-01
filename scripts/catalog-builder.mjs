import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

function normalizeForCatalog(fig, overrides = {}) {
  const override = overrides?.[fig.id] || {};
  const merged = {
    ...fig,
    ...(override.name ? { name: override.name } : {}),
    ...(override.ageGroup ? { ageGroup: override.ageGroup } : {}),
    ...(override.category ? { category: override.category } : {}),
    ...(override.difficulty !== undefined
      ? { difficulty: Number(override.difficulty) }
      : {}),
  };

  const ageGroup = merged.ageGroup || '5-7';
  const defaultLevel =
    ageGroup === '7-9'
      ? 2
      : ageGroup === '9+'
        ? 3
        : ageGroup === 'kahramanlar'
          ? 4
          : 1;

  return {
    ...merged,
    ageGroup,
    level: override.ageGroup ? defaultLevel : merged.level ?? defaultLevel,
    strokeWidth:
      merged.strokeWidth ??
      (ageGroup === 'kahramanlar' ? 3.2 : ageGroup === '5-7' ? 6 : 4.5),
  };
}

async function loadFiguresFromDir(dirPath, overrides) {
  if (!fs.existsSync(dirPath)) return [];
  const files = fs
    .readdirSync(dirPath)
    .filter((name) => name.endsWith('.js') && name !== 'index.js')
    .sort();

  const cacheBust = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const list = [];

  for (const file of files) {
    const fileUrl = `${pathToFileURL(path.join(dirPath, file)).href}?t=${cacheBust}`;
    const mod = await import(fileUrl);
    if (mod?.default) {
      list.push(normalizeForCatalog(mod.default, overrides));
    }
  }

  return list;
}

export async function buildCatalog({ rootDir = process.cwd() } = {}) {
  const animalsDir = path.resolve(rootDir, 'src/data/animals');
  const draftsDir = path.resolve(rootDir, 'src/data/drafts');
  const approvalsPath = path.resolve(rootDir, 'src/data/approvals.json');
  const outputPath = path.resolve(rootDir, 'public/catalog.json');

  let approvedIds = [];
  let overrides = {};

  if (fs.existsSync(approvalsPath)) {
    try {
      const raw = fs.readFileSync(approvalsPath, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed?.approvedIds)) {
        approvedIds = parsed.approvedIds;
      }
      if (parsed?.overrides && typeof parsed.overrides === 'object') {
        overrides = parsed.overrides;
      }
    } catch {
      approvedIds = [];
      overrides = {};
    }
  }

  const builtInFigures = await loadFiguresFromDir(animalsDir, overrides);
  const draftFigures = await loadFiguresFromDir(draftsDir, overrides);
  const approvedDrafts = draftFigures.filter((fig) =>
    approvedIds.includes(fig.id)
  );

  const figures = [...builtInFigures, ...approvedDrafts];
  figures.sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

  const payload = {
    version: figures.length,
    count: figures.length,
    updatedAt: new Date().toISOString(),
    figures,
  };

  const json = JSON.stringify(payload);
  fs.writeFileSync(outputPath, json, 'utf8');

  const sizeKb = (Buffer.byteLength(json, 'utf8') / 1024).toFixed(1);
  return {
    count: figures.length,
    approvedDraftsCount: approvedDrafts.length,
    sizeKb,
  };
}
