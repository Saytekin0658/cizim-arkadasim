import { normalizeFigure } from '../ageGroups';

const modules = import.meta.glob('./*.js', { eager: true });

export const draftFigures = Object.entries(modules)
  .filter(([filePath]) => !filePath.endsWith('/index.js'))
  .map(([, mod]) => mod.default)
  .filter(Boolean)
  .map((fig) => ({
    ...normalizeFigure(fig),
    isDraft: true,
  }))
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
