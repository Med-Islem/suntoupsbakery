import { getDessertBySlug, getDessertSlug, type DessertId, type QuizMode } from '../data/quizData';
import type { DrinkId, ToppingId } from '../components/PairingArt';
import type { HatId } from './stickerBook';

export type DownloadTarget = 'postcard' | 'receipt' | 'match';
export type BrowserPlatform = 'android' | 'ios' | 'other';

export interface ExternalDownloadParams {
  dessertId: DessertId;
  mode: QuizMode;
  target: DownloadTarget;
  lang: 'en' | 'ar';
  dark: boolean;
  playerName?: string;
  drink?: DrinkId;
  toppings?: ToppingId[];
  bites?: number;
  hat?: HatId;
  friendId?: DessertId;
  secondaryId?: DessertId | null;
}

export interface RestoredResultParams {
  dessertId: DessertId;
  mode: QuizMode;
  autoDownload: DownloadTarget | null;
  playerName: string;
  drink: DrinkId;
  toppings: ToppingId[];
  bites: number;
  hat: HatId | null;
  friendId: DessertId | null;
  secondaryId: DessertId | null;
}

const VALID_DRINKS = new Set<DrinkId>(['none', 'matcha', 'cocoa', 'strawberryMilk', 'espresso']);
const VALID_TOPPINGS = new Set<ToppingId>([
  'whippedCream',
  'berry',
  'catCookie',
  'caramel',
  'goldenStar',
  'honeyHeart',
]);
const VALID_HATS = new Set<HatId>(['classic', 'bowtie', 'sunglasses', 'crown', 'golden', 'nightcap']);
const VALID_TARGETS = new Set<DownloadTarget>(['postcard', 'receipt', 'match']);

/**
 * Detects embedded in-app browsers (Facebook Messenger, Instagram, TikTok, etc.)
 * where programmatic PNG blob downloads are commonly blocked or silently fail.
 */
export function isInAppBrowser(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /FBAN|FBAV|FB_IAB|FBIOS|FBMD|Messenger|Instagram|BytedanceWebview|TikTok|musical_ly|Snapchat|LinkedInApp|Line\/|Twitter|KAKAOTALK|MicroMessenger/i.test(
    ua
  );
}

/**
 * Returns the mobile OS platform so we can choose Android intent:// redirection
 * or Safari open-in-browser guidance on iOS.
 */
export function getBrowserPlatform(): BrowserPlatform {
  if (typeof navigator === 'undefined') return 'other';
  const ua = navigator.userAgent || '';
  if (/Android/i.test(ua)) return 'android';
  if (
    /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  ) {
    return 'ios';
  }
  return 'other';
}

/**
 * Builds a URL pointing to the current deployment that restores the user's
 * customized dessert card and triggers the requested PNG download in their default browser.
 */
export function buildExternalBrowserResultUrl(params: ExternalDownloadParams): string {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('res', getDessertSlug(params.dessertId));
  url.searchParams.set('mode', params.mode);
  url.searchParams.set('dl', params.target);
  url.searchParams.set('lang', params.lang);
  url.searchParams.set('theme', params.dark ? 'dark' : 'light');

  const trimmedName = (params.playerName ?? '').trim().slice(0, 28);
  if (trimmedName) {
    url.searchParams.set('name', trimmedName);
  }
  if (params.drink && params.drink !== 'none') {
    url.searchParams.set('drink', params.drink);
  }
  if (params.toppings && params.toppings.length > 0) {
    url.searchParams.set('tops', params.toppings.join(','));
  }
  if (params.bites && params.bites > 0) {
    url.searchParams.set('bites', String(Math.min(3, Math.max(0, Math.round(params.bites)))));
  }
  if (params.hat && params.hat !== 'classic') {
    url.searchParams.set('hat', params.hat);
  }
  if (params.friendId) {
    url.searchParams.set('friend', getDessertSlug(params.friendId));
  }
  if (params.secondaryId && params.secondaryId !== 17) {
    url.searchParams.set('sub', getDessertSlug(params.secondaryId));
  }

  return url.toString();
}

/**
 * On Android WebViews (like Messenger), attempts to launch the system's default
 * browser via an intent:// URL with a safe fallback back to the HTTP URL.
 * Returns true if a redirect was attempted.
 */
export function tryRedirectToDefaultBrowser(targetUrl: string): boolean {
  if (getBrowserPlatform() !== 'android') return false;
  try {
    const parsed = new URL(targetUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const scheme = parsed.protocol.replace(':', '');
    const withoutScheme = `${parsed.host}${parsed.pathname}${parsed.search}${parsed.hash}`;
    const fallback = encodeURIComponent(targetUrl);
    const intentUrl = `intent://${withoutScheme}#Intent;scheme=${scheme};action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;S.browser_fallback_url=${fallback};end`;
    window.location.href = intentUrl;
    return true;
  } catch {
    return false;
  }
}

/**
 * Reads and strictly validates any restored result params from window.location.search.
 */
export function parseRestoredResultFromUrl(): RestoredResultParams | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const dessert = getDessertBySlug(params.get('res'));
    if (!dessert) return null;

    const mode: QuizMode = params.get('mode') === 'chaotic' ? 'chaotic' : 'cozy';
    const rawDl = params.get('dl') as DownloadTarget | null;
    const autoDownload: DownloadTarget | null =
      rawDl && VALID_TARGETS.has(rawDl) ? rawDl : null;

    const playerName = (params.get('name') ?? '').trim().slice(0, 28);

    const rawDrink = params.get('drink') as DrinkId | null;
    const drink: DrinkId = rawDrink && VALID_DRINKS.has(rawDrink) ? rawDrink : 'none';

    const rawTops = (params.get('tops') ?? '').split(',').filter(Boolean);
    const toppings: ToppingId[] = Array.from(
      new Set(rawTops.filter((id): id is ToppingId => VALID_TOPPINGS.has(id as ToppingId)))
    );

    const rawBites = Number(params.get('bites') ?? '0');
    const bites = Number.isFinite(rawBites) ? Math.min(3, Math.max(0, Math.round(rawBites))) : 0;

    const rawHat = params.get('hat') as HatId | null;
    const hat: HatId | null = rawHat && VALID_HATS.has(rawHat) ? rawHat : null;

    const friendDessert = getDessertBySlug(params.get('friend'));
    const secondaryDessert = getDessertBySlug(params.get('sub'));

    return {
      dessertId: dessert.id,
      mode,
      autoDownload,
      playerName,
      drink,
      toppings,
      bites,
      hat,
      friendId: friendDessert?.id ?? null,
      secondaryId: secondaryDessert && secondaryDessert.id !== 17 ? secondaryDessert.id : null,
    };
  } catch {
    return null;
  }
}

/**
 * Removes the one-shot ?dl= query param after arrival so refreshing won't trigger
 * another automatic download.
 */
export function clearAutoDownloadParamFromUrl(): void {
  try {
    const url = new URL(window.location.href);
    if (!url.searchParams.has('dl')) return;
    url.searchParams.delete('dl');
    window.history.replaceState({}, '', url.toString());
  } catch {
    // Ignore history API errors
  }
}
