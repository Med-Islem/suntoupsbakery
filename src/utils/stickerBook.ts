import { REGULAR_DESSERT_IDS, type DessertId } from '../data/quizData';

const STORAGE_KEY = 'which-dessert-stickers-v1';
const HAT_STORAGE_KEY = 'which-dessert-hat-v1';

export type HatId = 'classic' | 'bowtie' | 'sunglasses' | 'crown' | 'golden';

export interface HatOption {
  id: HatId;
  label: string;
  requiredRegular: number;
  unlockNote: string;
}

export const HAT_OPTIONS: HatOption[] = [
  { id: 'classic', label: 'Classic Chef', requiredRegular: 0, unlockNote: 'Starter hat' },
  { id: 'bowtie', label: 'Party Bowtie', requiredRegular: 3, unlockNote: 'Bake 3 desserts' },
  { id: 'sunglasses', label: 'Tiny Shades', requiredRegular: 6, unlockNote: 'Bake 6 desserts' },
  { id: 'crown', label: 'Berry Crown', requiredRegular: 9, unlockNote: 'Bake 9 desserts' },
  { id: 'golden', label: 'Golden Chef', requiredRegular: 12, unlockNote: 'Bake 12 desserts' },
];

/**
 * Counts how many regular (1–16) desserts have been unlocked.
 */
export function countRegularUnlocked(ids: DessertId[]): number {
  const regularSet = new Set<DessertId>(REGULAR_DESSERT_IDS);
  return ids.filter((id) => regularSet.has(id)).length;
}

/**
 * Safely reads unlocked dessert stickers (1–17) from localStorage.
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
      if (Number.isInteger(n) && n >= 1 && n <= 17) {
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

export function loadSelectedHat(unlockedIds?: DessertId[]): HatId {
  try {
    const raw = window.localStorage.getItem(HAT_STORAGE_KEY) as HatId | null;
    const found = HAT_OPTIONS.find((h) => h.id === raw);
    if (!found) return 'classic';
    const ids = unlockedIds ?? loadUnlockedStickers();
    if (countRegularUnlocked(ids) >= found.requiredRegular) {
      return found.id;
    }
    return 'classic';
  } catch {
    return 'classic';
  }
}

export function saveSelectedHat(hat: HatId): void {
  try {
    window.localStorage.setItem(HAT_STORAGE_KEY, hat);
  } catch {
    // Ignore storage quota or private browsing errors cleanly
  }
}
