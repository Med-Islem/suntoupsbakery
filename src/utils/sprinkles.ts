export type SprinkleShape = 'jimmie' | 'pearl' | 'star';

export const LIGHT_SPRINKLE_COLORS = [
  '#F2B8A8', // blush frosting
  '#C7D6B0', // pistachio sage
  '#D99A5B', // warm caramel
  '#F8E7C4', // vanilla cream
  '#E68A7B', // coral berry
];

/**
 * Moonlit Bakery dark-mode sprinkle palette:
 * muted celestial tones with enough luminance to read crisply on dark slate & cocoa surfaces.
 */
export const DARK_SPRINKLE_COLORS = [
  '#8FA2C4', // moonlit periwinkle
  '#B8A88D', // antique champagne gold
  '#A479A0', // muted twilight plum
  '#6E948A', // misty night sage
  '#C5D0E4', // soft starlight silver
  '#B88B96', // dusty mauve berry
];

export const LIGHT_SPRINKLE_STROKE = '#4A2F27';
export const DARK_SPRINKLE_STROKE = '#141A29';

export function getSprinkleColor(colorIndex: number, dark: boolean): string {
  const palette = dark ? DARK_SPRINKLE_COLORS : LIGHT_SPRINKLE_COLORS;
  return palette[((colorIndex % palette.length) + palette.length) % palette.length];
}

export function pickSprinkleShape(seed: number, dark: boolean): SprinkleShape {
  const mod = Math.abs(seed) % 10;
  if (dark) {
    // At night, mix in more delicate stardust sparkles and soft sugar pearls
    if (mod === 0 || mod === 4 || mod === 8) return 'star';
    if (mod === 2 || mod === 6) return 'pearl';
    return 'jimmie';
  }
  if (mod === 0 || mod === 5) return 'pearl';
  if (mod === 8) return 'star';
  return 'jimmie';
}
