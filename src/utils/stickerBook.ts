import type { DessertId } from '../data/quizData';

const STORAGE_KEY = 'which-dessert-stickers-v1';

/**
 * Safely reads unlocked dessert stickers from localStorage (no backend or accounts).
 */
export function loadUnlockedStickers(): DessertId[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const valid = new Set<DessertId>();
    for (const item of parsed) {
      const n = Number(item);
      if (Number.isInteger(n) && n >= 1 && n <= 12) {
        valid.add(n as DessertId);
      }
    }
    return Array.from(valid).sort((a, b) => a - b);
  } catch {
    return [];
  }
}

/**
 * Unlocks a dessert sticker in localStorage and returns the updated list.
 */
export function unlockSticker(id: DessertId): DessertId[] {
  const existing = loadUnlockedStickers();
  if (existing.includes(id)) return existing;
  const next = [...existing, id].sort((a, b) => a - b);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private browsing errors cleanly
  }
  return next;
}
