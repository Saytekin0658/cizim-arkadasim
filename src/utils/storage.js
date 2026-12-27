const COMPLETED_KEY = 'cizim_completed_v1';
const SOUND_KEY = 'cizim_sound_v1';

export function getCompletedAnimals() {
  try {
    const raw = window.localStorage.getItem(COMPLETED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function markAnimalCompleted(animalId) {
  const current = getCompletedAnimals();
  if (current.includes(animalId)) return current;
  const updated = [...current, animalId];
  try {
    window.localStorage.setItem(COMPLETED_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota or private-mode errors
  }
  return updated;
}

export function getSoundEnabled() {
  try {
    const raw = window.localStorage.getItem(SOUND_KEY);
    if (raw === null) return true;
    return raw === 'true';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled) {
  try {
    window.localStorage.setItem(SOUND_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage quota or private-mode errors
  }
}
