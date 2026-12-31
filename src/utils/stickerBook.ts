import { REGULAR_DESSERT_IDS, type DessertId } from '../data/quizData';

const STORAGE_KEY = 'which-dessert-stickers-v1';
const HAT_STORAGE_KEY = 'which-dessert-hat-v1';
const NIGHTCAP_UNLOCK_KEY = 'suntoup-nightcap-unlocked-v1';

export type HatId = 'classic' | 'bowtie' | 'sunglasses' | 'crown' | 'golden' | 'nightcap';

export interface HatOption {
  id: HatId;
  label: string;
  requiredRegular: number;
  unlockNote: string;
  nightUnlock?: boolean;
}

export const HAT_OPTIONS: HatOption[] = [
  { id: 'classic', label: 'Classic Chef', requiredRegular: 0, unlockNote: 'Starter hat' },
  { id: 'bowtie', label: 'Party Bowtie', requiredRegular: 3, unlockNote: 'Bake 3 desserts' },
  { id: 'sunglasses', label: 'Tiny Shades', requiredRegular: 6, unlockNote: 'Bake 6 desserts' },
  { id: 'crown', label: 'Berry Crown', requiredRegular: 9, unlockNote: 'Bake 9 desserts' },
  { id: 'golden', label: 'Golden Chef', requiredRegular: 12, unlockNote: 'Bake 12 desserts' },
  {
    id: 'nightcap',
    label: 'Sleepy Nightcap',
    requiredRegular: 0,
    unlockNote: 'Finish in Night mode',
    nightUnlock: true,
  },
];

/**
 * Counts how many regular (1–16) desserts have been unlocked.
 */
export function countRegularUnlocked(ids: DessertId[]): number {
  const regularSet = new Set<DessertId>(REGULAR_DESSERT_IDS);
  return ids.filter((id) => regularSet.has(id)).length;
}

/**
 * Checks if Suntoup's secret Sleepy Nightcap hat has been unlocked.
 */
export function isNightcapUnlocked(): boolean {
  try {
    return window.localStorage.getItem(NIGHTCAP_UNLOCK_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Unlocks Suntoup's secret Sleepy Nightcap hat.
 * Returns true if this call newly unlocked it.
 */
export function unlockNightcap(): boolean {
  try {
    if (window.localStorage.getItem(NIGHTCAP_UNLOCK_KEY) === '1') {
      return false;
    }
    window.localStorage.setItem(NIGHTCAP_UNLOCK_KEY, '1');
    return true;
  } catch {
    return false;
  }
}

/**
 * Checks whether a specific hat is unlocked for the player.
 */
export function isHatUnlocked(option: HatOption, regularCount: number, nightcapUnlocked?: boolean): boolean {
  if (option.nightUnlock) {
    return nightcapUnlocked ?? isNightcapUnlocked();
  }
  return regularCount >= option.requiredRegular;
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
    if (isHatUnlocked(found, countRegularUnlocked(ids))) {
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

const MINI_GAME_KEY = 'suntoup-mini-game-v1';

export type BonusToppingId = 'goldenStar' | 'honeyHeart';

export interface MiniGameProgress {
  goldenCookies: number;
  totalBaked: number;
  unlockedToppings: BonusToppingId[];
}

export function loadMiniGameProgress(): MiniGameProgress {
  try {
    const raw = window.localStorage.getItem(MINI_GAME_KEY);
    if (!raw) return { goldenCookies: 0, totalBaked: 0, unlockedToppings: [] };
    const parsed = JSON.parse(raw) as Partial<MiniGameProgress>;
    const toppings = Array.isArray(parsed.unlockedToppings)
      ? parsed.unlockedToppings.filter(
          (id): id is BonusToppingId => id === 'goldenStar' || id === 'honeyHeart'
        )
      : [];
    return {
      goldenCookies: Math.max(0, Number(parsed.goldenCookies) || 0),
      totalBaked: Math.max(0, Number(parsed.totalBaked) || 0),
      unlockedToppings: Array.from(new Set(toppings)),
    };
  } catch {
    return { goldenCookies: 0, totalBaked: 0, unlockedToppings: [] };
  }
}

export function recordMiniGameBake(isGolden: boolean): {
  progress: MiniGameProgress;
  newlyUnlocked: BonusToppingId[];
} {
  const current = loadMiniGameProgress();
  const nextToppings = new Set<BonusToppingId>(current.unlockedToppings);
  const newlyUnlocked: BonusToppingId[] = [];

  if (!nextToppings.has('goldenStar')) {
    nextToppings.add('goldenStar');
    newlyUnlocked.push('goldenStar');
  }
  if (isGolden && !nextToppings.has('honeyHeart')) {
    nextToppings.add('honeyHeart');
    newlyUnlocked.push('honeyHeart');
  }

  const next: MiniGameProgress = {
    goldenCookies: current.goldenCookies + (isGolden ? 1 : 0),
    totalBaked: current.totalBaked + 1,
    unlockedToppings: Array.from(nextToppings),
  };

  try {
    window.localStorage.setItem(MINI_GAME_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private browsing errors cleanly
  }

  return { progress: next, newlyUnlocked };
}
