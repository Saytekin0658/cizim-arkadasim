export const REMOTE_CATALOG_URL =
  import.meta.env.VITE_CATALOG_URL ||
  'https://cizim-arkadasim.vercel.app/catalog.json';

const REMOTE_FIGURES_KEY = 'cizim_remote_figures_v1';
const FETCH_TIMEOUT_MS = 8000;

function isValidFigure(fig) {
  return (
    Boolean(fig) &&
    typeof fig === 'object' &&
    typeof fig.id === 'string' &&
    fig.id.length > 0 &&
    typeof fig.name === 'string' &&
    typeof fig.viewBox === 'string' &&
    Array.isArray(fig.fills) &&
    Array.isArray(fig.steps) &&
    fig.steps.length > 0 &&
    fig.steps.every((step) => step && Array.isArray(step.paths))
  );
}

export function getCachedRemoteFigures() {
  try {
    const raw = window.localStorage.getItem(REMOTE_FIGURES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isValidFigure) : [];
  } catch {
    return [];
  }
}

export function mergeFigures(builtInAnimals, remoteFigures = []) {
  const byId = new Map();
  for (const fig of builtInAnimals) {
    if (fig?.id) byId.set(fig.id, fig);
  }
  for (const fig of remoteFigures) {
    if (isValidFigure(fig)) {
      byId.set(fig.id, fig);
    }
  }
  return Array.from(byId.values()).sort(
    (a, b) => (a.order ?? 999) - (b.order ?? 999)
  );
}

/**
 * Fetches updated/new figures from Vercel catalog.json and stores only the delta
 * vs builtInAnimals in localStorage so offline mode continues to work seamlessly.
 */
export async function syncRemoteCatalog(builtInAnimals) {
  if (import.meta.env.DEV) return null;
  if (typeof fetch === 'undefined') return null;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return null;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const res = await fetch(REMOTE_CATALOG_URL, {
      cache: 'no-cache',
      signal: controller.signal,
    });
    if (!res.ok) return null;

    const data = await res.json();
    if (!Array.isArray(data?.figures)) return null;

    const builtInMap = new Map(builtInAnimals.map((a) => [a.id, JSON.stringify(a)]));
    const deltaFigures = data.figures.filter((fig) => {
      if (!isValidFigure(fig)) return false;
      const existingSerialized = builtInMap.get(fig.id);
      return !existingSerialized || existingSerialized !== JSON.stringify(fig);
    });

    try {
      window.localStorage.setItem(REMOTE_FIGURES_KEY, JSON.stringify(deltaFigures));
    } catch {
      // Ignore storage quota or private-mode errors
    }

    return mergeFigures(builtInAnimals, deltaFigures);
  } catch {
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
}
