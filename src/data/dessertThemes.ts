import type { DessertId } from './quizData';

export type CardPatternKind =
  | 'confetti'
  | 'beans'
  | 'gingham'
  | 'diamonds'
  | 'chips'
  | 'stripes'
  | 'sparkles'
  | 'hearts'
  | 'waves';

export type CornerMotifKind = 'heart' | 'star' | 'leaf' | 'bean' | 'sparkle' | 'berry';

export interface DessertCardTheme {
  /** Outer postcard background tint (always warm & readable under #4A2F27 text) */
  cardBg: string;
  /** Ribbon banner fill */
  ribbonBg: string;
  /** Slightly darker ribbon notch tail */
  ribbonTail: string;
  /** Subtle title text hue inside cream pill */
  titleColor: string;
  /** Dashed doily circle & fluffiness progress bar color */
  accentStroke: string;
  barFill: string;
  /** Inner dashed frame line color */
  frameDash: string;
  /** Background motif pattern */
  pattern: CardPatternKind;
  patternColor: string;
  /** Tiny decorative corner motifs */
  cornerMotif: CornerMotifKind;
  cornerLeftColor: string;
  cornerRightColor: string;
  /** Sparkle dots flanking the scalloped doily */
  sparkleA: string;
  sparkleB: string;
  /** Superpower & weakness soft card tints */
  superpowerBg: string;
  weaknessBg: string;
}

/**
 * Cozy, high-contrast per-dessert card themes shared between ResultScreen and PNG export.
 */
export const DESSERT_CARD_THEMES: Record<DessertId, DessertCardTheme> = {
  // 1. Cupcake — Strawberry confetti party
  1: {
    cardBg: '#FDE4DC',
    ribbonBg: '#F2B8A8',
    ribbonTail: '#E4A18F',
    titleColor: '#9E4E43',
    accentStroke: 'rgba(230, 138, 123, 0.55)',
    barFill: '#E68A7B',
    frameDash: 'rgba(135, 67, 58, 0.24)',
    pattern: 'confetti',
    patternColor: 'rgba(242, 184, 168, 0.55)',
    cornerMotif: 'heart',
    cornerLeftColor: '#F2B8A8',
    cornerRightColor: '#C7D6B0',
    sparkleA: '#E68A7B',
    sparkleB: '#C7D6B0',
    superpowerBg: '#DCE7CB',
    weaknessBg: '#F9D1C7',
  },
  // 2. Tiramisu — Warm mocha latte café
  2: {
    cardBg: '#EFE2D3',
    ribbonBg: '#DFB690',
    ribbonTail: '#C89B73',
    titleColor: '#6D4336',
    accentStroke: 'rgba(138, 92, 74, 0.45)',
    barFill: '#9B6B51',
    frameDash: 'rgba(74, 47, 39, 0.25)',
    pattern: 'beans',
    patternColor: 'rgba(138, 92, 74, 0.16)',
    cornerMotif: 'bean',
    cornerLeftColor: '#8A5C48',
    cornerRightColor: '#C89B73',
    sparkleA: '#8A5C48',
    sparkleB: '#D99A5B',
    superpowerBg: '#E1E6D2',
    weaknessBg: '#EBD3C4',
  },
  // 3. Cinnamon Roll — Honey-butter cozy gingham
  3: {
    cardBg: '#F9E8C6',
    ribbonBg: '#E7BC83',
    ribbonTail: '#D2A163',
    titleColor: '#8F5528',
    accentStroke: 'rgba(217, 154, 91, 0.55)',
    barFill: '#D99A5B',
    frameDash: 'rgba(115, 70, 35, 0.22)',
    pattern: 'gingham',
    patternColor: 'rgba(217, 154, 91, 0.16)',
    cornerMotif: 'star',
    cornerLeftColor: '#E3B178',
    cornerRightColor: '#F2B8A8',
    sparkleA: '#D99A5B',
    sparkleB: '#F2B8A8',
    superpowerBg: '#DCE7CB',
    weaknessBg: '#F6D6C4',
  },
  // 4. Macaron — Dainty Parisian pistachio
  4: {
    cardBg: '#E5EED7',
    ribbonBg: '#C7D6B0',
    ribbonTail: '#AFC295',
    titleColor: '#566D40',
    accentStroke: 'rgba(158, 179, 126, 0.62)',
    barFill: '#9EB37E',
    frameDash: 'rgba(74, 94, 52, 0.24)',
    pattern: 'diamonds',
    patternColor: 'rgba(158, 179, 126, 0.25)',
    cornerMotif: 'leaf',
    cornerLeftColor: '#C7D6B0',
    cornerRightColor: '#F2B8A8',
    sparkleA: '#9EB37E',
    sparkleB: '#F2B8A8',
    superpowerBg: '#D3E1BC',
    weaknessBg: '#F8D7CE',
  },
  // 5. Chocolate Chip Cookie — Golden biscuit warmth
  5: {
    cardBg: '#F6E2C2',
    ribbonBg: '#E3B178',
    ribbonTail: '#CB9659',
    titleColor: '#7B4A28',
    accentStroke: 'rgba(196, 140, 82, 0.52)',
    barFill: '#C78A4B',
    frameDash: 'rgba(74, 47, 39, 0.26)',
    pattern: 'chips',
    patternColor: 'rgba(109, 67, 54, 0.16)',
    cornerMotif: 'star',
    cornerLeftColor: '#D99A5B',
    cornerRightColor: '#8A5C48',
    sparkleA: '#D99A5B',
    sparkleB: '#8A5C48',
    superpowerBg: '#DCE7CB',
    weaknessBg: '#F2D0BD',
  },
  // 6. Crème Brûlée — Toasted vanilla custard
  6: {
    cardBg: '#FBF0D2',
    ribbonBg: '#E6BA7A',
    ribbonTail: '#CF9F5B',
    titleColor: '#915726',
    accentStroke: 'rgba(217, 154, 91, 0.52)',
    barFill: '#D99A5B',
    frameDash: 'rgba(130, 84, 38, 0.22)',
    pattern: 'stripes',
    patternColor: 'rgba(217, 154, 91, 0.14)',
    cornerMotif: 'berry',
    cornerLeftColor: '#E68A7B',
    cornerRightColor: '#D99A5B',
    sparkleA: '#E68A7B',
    sparkleB: '#D99A5B',
    superpowerBg: '#E0E8CF',
    weaknessBg: '#F8D4C8',
  },
  // 7. Donut — Sweet rosy glaze & sprinkles
  7: {
    cardBg: '#FCE2DA',
    ribbonBg: '#F2B8A8',
    ribbonTail: '#E19F8D',
    titleColor: '#9E4D42',
    accentStroke: 'rgba(242, 184, 168, 0.72)',
    barFill: '#E68A7B',
    frameDash: 'rgba(120, 58, 52, 0.22)',
    pattern: 'confetti',
    patternColor: 'rgba(199, 214, 176, 0.65)',
    cornerMotif: 'heart',
    cornerLeftColor: '#C7D6B0',
    cornerRightColor: '#E68A7B',
    sparkleA: '#F2B8A8',
    sparkleB: '#D99A5B',
    superpowerBg: '#DCE7CB',
    weaknessBg: '#F9D1C7',
  },
  // 8. Baklava — Golden honey & pistachio lattice
  8: {
    cardBg: '#ECEFD9',
    ribbonBg: '#DCC07E',
    ribbonTail: '#C5A55F',
    titleColor: '#69622B',
    accentStroke: 'rgba(190, 166, 98, 0.55)',
    barFill: '#B5A158',
    frameDash: 'rgba(84, 78, 36, 0.24)',
    pattern: 'diamonds',
    patternColor: 'rgba(217, 154, 91, 0.2)',
    cornerMotif: 'leaf',
    cornerLeftColor: '#C7D6B0',
    cornerRightColor: '#D99A5B',
    sparkleA: '#C7D6B0',
    sparkleB: '#D99A5B',
    superpowerBg: '#D8E3C3',
    weaknessBg: '#F4DFBF',
  },
  // 9. Marshmallow — Dreamy cloud-blush sparkles
  9: {
    cardBg: '#F9EEEB',
    ribbonBg: '#F2C9BE',
    ribbonTail: '#E0B0A4',
    titleColor: '#8E5A54',
    accentStroke: 'rgba(242, 184, 168, 0.58)',
    barFill: '#E3A498',
    frameDash: 'rgba(128, 86, 80, 0.2)',
    pattern: 'sparkles',
    patternColor: 'rgba(242, 184, 168, 0.55)',
    cornerMotif: 'sparkle',
    cornerLeftColor: '#F2B8A8',
    cornerRightColor: '#F8E7C4',
    sparkleA: '#F2B8A8',
    sparkleB: '#C7D6B0',
    superpowerBg: '#E1E9D6',
    weaknessBg: '#F7D7D0',
  },
  // 10. Cheesecake — Whipped vanilla & strawberry stripe
  10: {
    cardBg: '#FBF3DE',
    ribbonBg: '#F2C0B3',
    ribbonTail: '#DFA596',
    titleColor: '#9A4E43',
    accentStroke: 'rgba(230, 138, 123, 0.48)',
    barFill: '#E08E7F',
    frameDash: 'rgba(112, 74, 52, 0.22)',
    pattern: 'stripes',
    patternColor: 'rgba(242, 184, 168, 0.22)',
    cornerMotif: 'berry',
    cornerLeftColor: '#E68A7B',
    cornerRightColor: '#C7D6B0',
    sparkleA: '#E68A7B',
    sparkleB: '#D99A5B',
    superpowerBg: '#DCE7CB',
    weaknessBg: '#F8D4C9',
  },
  // 11. Brownie — Cozy milk-fudge & dusty rose hearts
  11: {
    cardBg: '#E7D5CB',
    ribbonBg: '#D8A39A',
    ribbonTail: '#C18B81',
    titleColor: '#693B32',
    accentStroke: 'rgba(141, 95, 79, 0.48)',
    barFill: '#8D5F4F',
    frameDash: 'rgba(74, 47, 39, 0.26)',
    pattern: 'hearts',
    patternColor: 'rgba(141, 95, 79, 0.16)',
    cornerMotif: 'heart',
    cornerLeftColor: '#D8A39A',
    cornerRightColor: '#8D5F4F',
    sparkleA: '#D8A39A',
    sparkleB: '#8D5F4F',
    superpowerBg: '#DAE1CC',
    weaknessBg: '#E9CCC5',
  },
  // 12. Pancake Stack — Sunny maple waves
  12: {
    cardBg: '#FAE8BD',
    ribbonBg: '#E5B26B',
    ribbonTail: '#CE9850',
    titleColor: '#8D5122',
    accentStroke: 'rgba(209, 138, 56, 0.5)',
    barFill: '#C77938',
    frameDash: 'rgba(116, 68, 30, 0.24)',
    pattern: 'waves',
    patternColor: 'rgba(217, 154, 91, 0.2)',
    cornerMotif: 'star',
    cornerLeftColor: '#E5B26B',
    cornerRightColor: '#F2B8A8',
    sparkleA: '#C77938',
    sparkleB: '#C7D6B0',
    superpowerBg: '#DCE7CB',
    weaknessBg: '#F7D2BC',
  },
  // 13. Matcha Roll Cake — Serene sage & cream tea house
  13: {
    cardBg: '#E4ECD7',
    ribbonBg: '#BDD0A3',
    ribbonTail: '#A4BB87',
    titleColor: '#4E6637',
    accentStroke: 'rgba(138, 166, 104, 0.6)',
    barFill: '#8DA66C',
    frameDash: 'rgba(70, 94, 48, 0.25)',
    pattern: 'waves',
    patternColor: 'rgba(138, 166, 104, 0.2)',
    cornerMotif: 'leaf',
    cornerLeftColor: '#B3C996',
    cornerRightColor: '#F2B8A8',
    sparkleA: '#8DA66C',
    sparkleB: '#F8E7C4',
    superpowerBg: '#D4E2BD',
    weaknessBg: '#F6DDD3',
  },
  // 14. Strawberry Shortcake — Blush berry & whipped cream
  14: {
    cardBg: '#FDE8E2',
    ribbonBg: '#F4B8AE',
    ribbonTail: '#E39D92',
    titleColor: '#9E4A42',
    accentStroke: 'rgba(230, 138, 123, 0.56)',
    barFill: '#E68A7B',
    frameDash: 'rgba(138, 66, 58, 0.22)',
    pattern: 'hearts',
    patternColor: 'rgba(242, 184, 168, 0.45)',
    cornerMotif: 'berry',
    cornerLeftColor: '#E68A7B',
    cornerRightColor: '#C7D6B0',
    sparkleA: '#E68A7B',
    sparkleB: '#F8E7C4',
    superpowerBg: '#DCE7CB',
    weaknessBg: '#FAD3CC',
  },
  // 15. Croissant — Warm butter & sunlit Parisian stripes
  15: {
    cardBg: '#F9E9CA',
    ribbonBg: '#E7BE7D',
    ribbonTail: '#CFA25D',
    titleColor: '#8B5424',
    accentStroke: 'rgba(209, 146, 68, 0.55)',
    barFill: '#D49449',
    frameDash: 'rgba(116, 70, 32, 0.23)',
    pattern: 'stripes',
    patternColor: 'rgba(217, 154, 91, 0.16)',
    cornerMotif: 'star',
    cornerLeftColor: '#E3B178',
    cornerRightColor: '#C7D6B0',
    sparkleA: '#D99A5B',
    sparkleB: '#F2B8A8',
    superpowerBg: '#DCE7CB',
    weaknessBg: '#F7D5BE',
  },
  // 16. Churros — Toasted cinnamon-sugar fiesta
  16: {
    cardBg: '#F7DFC6',
    ribbonBg: '#E4A076',
    ribbonTail: '#CA845A',
    titleColor: '#8A4426',
    accentStroke: 'rgba(200, 120, 70, 0.55)',
    barFill: '#C87846',
    frameDash: 'rgba(118, 56, 30, 0.24)',
    pattern: 'confetti',
    patternColor: 'rgba(200, 120, 70, 0.25)',
    cornerMotif: 'sparkle',
    cornerLeftColor: '#E4A076',
    cornerRightColor: '#D99A5B',
    sparkleA: '#C87846',
    sparkleB: '#F2B8A8',
    superpowerBg: '#E2E7CE',
    weaknessBg: '#F6CDB9',
  },
  // 17. Midnight Waffle — Rare warm twilight cocoa & starlight gold
  17: {
    cardBg: '#E6DFEE',
    ribbonBg: '#C8B9DC',
    ribbonTail: '#AD9BC4',
    titleColor: '#564270',
    accentStroke: 'rgba(128, 106, 160, 0.55)',
    barFill: '#8B79A8',
    frameDash: 'rgba(74, 47, 39, 0.28)',
    pattern: 'sparkles',
    patternColor: 'rgba(217, 154, 91, 0.36)',
    cornerMotif: 'star',
    cornerLeftColor: '#E5B26B',
    cornerRightColor: '#C8B9DC',
    sparkleA: '#D99A5B',
    sparkleB: '#8B79A8',
    superpowerBg: '#DCE7CB',
    weaknessBg: '#EBD3DE',
  },
};
