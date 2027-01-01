import { buildCatalog } from './catalog-builder.mjs';

const result = await buildCatalog({ rootDir: process.cwd() });
console.log(
  `Generated public/catalog.json with ${result.count} figures (${result.approvedDraftsCount} approved drafts, ${result.sizeKb} KB).`
);
