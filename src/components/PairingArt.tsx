export type DrinkId = 'none' | 'matcha' | 'cocoa' | 'strawberryMilk' | 'espresso';
export type ToppingId =
  | 'whippedCream'
  | 'berry'
  | 'catCookie'
  | 'caramel'
  | 'goldenStar'
  | 'honeyHeart';

export interface DrinkOption {
  id: DrinkId;
  label: string;
  shortLabel: string;
}

export interface ToppingOption {
  id: ToppingId;
  label: string;
  shortLabel: string;
  bonus?: boolean;
}

export const DRINK_OPTIONS: DrinkOption[] = [
  { id: 'none', label: 'No drink', shortLabel: 'None' },
  { id: 'matcha', label: 'Iced Matcha', shortLabel: 'Matcha' },
  { id: 'cocoa', label: 'Hot Cocoa', shortLabel: 'Cocoa' },
  { id: 'strawberryMilk', label: 'Strawberry Milk', shortLabel: 'Berry milk' },
  { id: 'espresso', label: 'Espresso', shortLabel: 'Espresso' },
];

export const TOPPING_OPTIONS: ToppingOption[] = [
  { id: 'whippedCream', label: 'Whipped Cream', shortLabel: 'Whipped' },
  { id: 'berry', label: 'Fresh Berry', shortLabel: 'Berry' },
  { id: 'catCookie', label: 'Mini Cat Cookie', shortLabel: 'Cat cookie' },
  { id: 'caramel', label: 'Caramel Drizzle', shortLabel: 'Caramel' },
  { id: 'goldenStar', label: 'Golden Star Cookie', shortLabel: 'Gold star', bonus: true },
  { id: 'honeyHeart', label: 'Honey Glaze Heart', shortLabel: 'Honey heart', bonus: true },
];

export const DRINK_SVG_MARKUP: Record<Exclude<DrinkId, 'none'>, string> = {
  matcha: `<svg xmlns="http://www.w3.org/2000/svg" width="84" height="84" viewBox="0 0 84 84" fill="none">
    <path d="M48 10 L56 6 L44 38" stroke="#4A2F27" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M48 10 L56 6 L44 38" stroke="#F2B8A8" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M22 28 H62 L56 72 Q42 77 28 72 Z" fill="#FFFBF2" stroke="#4A2F27" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M25 40 H59 L55 70 Q42 74 29 70 Z" fill="#9EB37E"/>
    <rect x="30" y="45" width="9" height="8" rx="2" fill="#FFFBF2" opacity="0.72" transform="rotate(-12 34 49)"/>
    <rect x="44" y="51" width="8" height="8" rx="2" fill="#FFFBF2" opacity="0.68" transform="rotate(14 48 55)"/>
    <ellipse cx="42" cy="28" rx="22" ry="6" fill="#DCE7CB" stroke="#4A2F27" stroke-width="3.4"/>
    <circle cx="36" cy="59" r="2.2" fill="#4A2F27"/>
    <circle cx="48" cy="59" r="2.2" fill="#4A2F27"/>
    <path d="M39 63 Q42 66 45 63" stroke="#4A2F27" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  cocoa: `<svg xmlns="http://www.w3.org/2000/svg" width="84" height="84" viewBox="0 0 84 84" fill="none">
    <path d="M34 18 Q30 12 35 7" stroke="#D99A5B" stroke-width="2.8" stroke-linecap="round" opacity="0.8"/>
    <path d="M46 17 Q50 11 45 6" stroke="#D99A5B" stroke-width="2.8" stroke-linecap="round" opacity="0.8"/>
    <path d="M58 40 C69 40 69 58 56 59" stroke="#4A2F27" stroke-width="8" stroke-linecap="round"/>
    <path d="M58 40 C69 40 69 58 56 59" stroke="#E68A7B" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M18 30 H60 V58 C60 70 51 74 39 74 C27 74 18 70 18 58 Z" fill="#F2B8A8" stroke="#4A2F27" stroke-width="3.6" stroke-linejoin="round"/>
    <ellipse cx="39" cy="30" rx="21" ry="6.5" fill="#7D4F40" stroke="#4A2F27" stroke-width="3.4"/>
    <rect x="27" y="24" width="9" height="8" rx="3" fill="#FFFBF2" stroke="#4A2F27" stroke-width="2.2"/>
    <rect x="40" y="25" width="9" height="8" rx="3" fill="#FFFBF2" stroke="#4A2F27" stroke-width="2.2"/>
    <circle cx="32" cy="52" r="2.4" fill="#4A2F27"/>
    <circle cx="46" cy="52" r="2.4" fill="#4A2F27"/>
    <path d="M36 56 Q39 59 42 56" stroke="#4A2F27" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,
  strawberryMilk: `<svg xmlns="http://www.w3.org/2000/svg" width="84" height="84" viewBox="0 0 84 84" fill="none">
    <path d="M50 8 L58 6 L46 34" stroke="#4A2F27" stroke-width="5.2" stroke-linecap="round"/>
    <path d="M50 8 L58 6 L46 34" stroke="#C7D6B0" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M22 28 L30 16 H54 L62 28 V70 Q62 75 56 75 H28 Q22 75 22 70 Z" fill="#FFFBF2" stroke="#4A2F27" stroke-width="3.6" stroke-linejoin="round"/>
    <rect x="24" y="42" width="36" height="22" fill="#F2B8A8"/>
    <line x1="22" y1="28" x2="62" y2="28" stroke="#4A2F27" stroke-width="3"/>
    <circle cx="42" cy="53" r="6" fill="#E67A6F" stroke="#4A2F27" stroke-width="2"/>
    <path d="M39 46 L42 42 L45 46" fill="#9EB37E" stroke="#4A2F27" stroke-width="1.6"/>
  </svg>`,
  espresso: `<svg xmlns="http://www.w3.org/2000/svg" width="84" height="84" viewBox="0 0 84 84" fill="none">
    <ellipse cx="42" cy="68" rx="28" ry="7" fill="#FFFBF2" stroke="#4A2F27" stroke-width="3.2"/>
    <path d="M56 44 C65 44 65 56 54 57" stroke="#4A2F27" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M56 44 C65 44 65 56 54 57" stroke="#F8E7C4" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M24 36 H58 V54 C58 63 50 67 41 67 C32 67 24 63 24 54 Z" fill="#F8E7C4" stroke="#4A2F27" stroke-width="3.6" stroke-linejoin="round"/>
    <ellipse cx="41" cy="36" rx="17" ry="5.5" fill="#5E3A2E" stroke="#4A2F27" stroke-width="3.2"/>
    <path d="M34 25 Q31 19 36 14" stroke="#8A5C48" stroke-width="2.6" stroke-linecap="round" opacity="0.72"/>
    <path d="M47 24 Q50 18 45 13" stroke="#8A5C48" stroke-width="2.6" stroke-linecap="round" opacity="0.72"/>
    <circle cx="35" cy="52" r="2.2" fill="#4A2F27"/>
    <circle cx="47" cy="52" r="2.2" fill="#4A2F27"/>
  </svg>`,
};

export const TOPPING_SVG_MARKUP: Record<ToppingId, string> = {
  whippedCream: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60" fill="none">
    <path d="M12 42 C8 34 15 26 22 26 C20 19 29 12 31 8 C35 15 41 19 39 26 C46 26 53 34 48 42 C42 48 18 48 12 42 Z" fill="#FFFBF2" stroke="#4A2F27" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M22 33 Q30 37 38 33" stroke="#E8D8C2" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,
  berry: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60" fill="none">
    <path d="M16 32 C16 18 24 14 30 14 C36 14 44 18 44 32 C44 42 35 49 30 49 C25 49 16 42 16 32 Z" fill="#E67A6F" stroke="#4A2F27" stroke-width="3.2"/>
    <path d="M21 16 L30 9 L39 16 L34 21 L30 15 L26 21 Z" fill="#9EB37E" stroke="#4A2F27" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="25" cy="29" r="1.8" fill="#FFFBF2"/>
    <circle cx="35" cy="31" r="1.8" fill="#FFFBF2"/>
    <circle cx="30" cy="39" r="1.8" fill="#FFFBF2"/>
  </svg>`,
  catCookie: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60" fill="none">
    <path d="M16 24 L14 12 L24 18 Z" fill="#E3A864" stroke="#4A2F27" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M44 24 L46 12 L36 18 Z" fill="#E3A864" stroke="#4A2F27" stroke-width="2.8" stroke-linejoin="round"/>
    <ellipse cx="30" cy="34" rx="18" ry="15" fill="#E3A864" stroke="#4A2F27" stroke-width="3.2"/>
    <circle cx="23" cy="33" r="2.2" fill="#4A2F27"/>
    <circle cx="37" cy="33" r="2.2" fill="#4A2F27"/>
    <path d="M26 39 Q30 42 34 39" stroke="#4A2F27" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,
  caramel: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60" fill="none">
    <path d="M12 22 C20 12 26 34 32 22 C38 10 46 32 48 20 C52 34 44 48 30 48 C16 48 8 34 12 22 Z" fill="#D99A5B" stroke="#4A2F27" stroke-width="3" stroke-linejoin="round"/>
    <path d="M19 30 Q26 24 31 32" stroke="#F8E7C4" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`,
  goldenStar: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60" fill="none">
    <path d="M30 8 L36.5 21.5 L51 23.4 L40.5 33.4 L43 48 L30 41 L17 48 L19.5 33.4 L9 23.4 L23.5 21.5 Z" fill="#F2C87B" stroke="#4A2F27" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="25" cy="29" r="2.1" fill="#4A2F27"/>
    <circle cx="35" cy="29" r="2.1" fill="#4A2F27"/>
    <path d="M27 34 Q30 37 33 34" stroke="#4A2F27" stroke-width="2" stroke-linecap="round"/>
    <circle cx="23" cy="21" r="2.4" fill="#FFFBF2" opacity="0.72"/>
  </svg>`,
  honeyHeart: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60" fill="none">
    <path d="M30 48 C30 48 10 35 10 21 C10 13.5 16 9 22 9 C25.8 9 28.6 11.4 30 14 C31.4 11.4 34.2 9 38 9 C44 9 50 13.5 50 21 C50 35 30 48 30 48 Z" fill="#E8BA7E" stroke="#4A2F27" stroke-width="3" stroke-linejoin="round"/>
    <path d="M18 18 C19.5 14 23 13 25 14" stroke="#FFFBF2" stroke-width="2.6" stroke-linecap="round" opacity="0.75"/>
    <circle cx="24" cy="25" r="2" fill="#4A2F27"/>
    <circle cx="36" cy="25" r="2" fill="#4A2F27"/>
    <path d="M27 30 Q30 33 33 30" stroke="#4A2F27" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
};

export function DrinkArt({ id, size = 56, className = '' }: { id: Exclude<DrinkId, 'none'>; size?: number; className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{
        __html: DRINK_SVG_MARKUP[id].replace(
          'width="84" height="84"',
          `width="${size}" height="${size}"`
        ),
      }}
    />
  );
}

export function ToppingArt({ id, size = 40, className = '' }: { id: ToppingId; size?: number; className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{
        __html: TOPPING_SVG_MARKUP[id].replace(
          'width="60" height="60"',
          `width="${size}" height="${size}"`
        ),
      }}
    />
  );
}
