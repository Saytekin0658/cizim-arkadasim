const modules = import.meta.glob('./*.js', { eager: true });

export const animals = Object.entries(modules)
  .filter(([filePath]) => !filePath.endsWith('/index.js'))
  .map(([, mod]) => mod.default)
  .filter(Boolean)
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

export function getAnimalById(id) {
  return animals.find((animal) => animal.id === id) || null;
}
