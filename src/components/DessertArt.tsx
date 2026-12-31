import { createContext, useContext, useId, type RefObject } from 'react';
import { DESSERTS, type DessertId } from '../data/quizData';
import {
  DARK_SPRINKLE_STROKE,
  getSprinkleColor,
  pickSprinkleShape,
} from '../utils/sprinkles';

const SleepyContext = createContext(false);

export const DESSERT_CRUMB_COLORS: Record<DessertId, { fill: string; speck: string }> = {
  1: { fill: '#F4D5A3', speck: '#D6A669' },
  2: { fill: '#EAD0B3', speck: '#8A5C48' },
  3: { fill: '#F1CFA2', speck: '#A3683E' },
  4: { fill: '#F5ECD6', speck: '#9BB07E' },
  5: { fill: '#ECC48E', speck: '#5C382D' },
  6: { fill: '#FBE9BF', speck: '#C88240' },
  7: { fill: '#F4D3A1', speck: '#D69A58' },
  8: { fill: '#DFC78E', speck: '#8DA36C' },
  9: { fill: '#F8EAE0', speck: '#E2C5B6' },
  10: { fill: '#FBEED4', speck: '#C9945E' },
  11: { fill: '#6E4234', speck: '#4A2F27' },
  12: { fill: '#F6D8A4', speck: '#C77938' },
  13: { fill: '#C8D8A8', speck: '#708A51' },
  14: { fill: '#FBF0D6', speck: '#E08A7B' },
  15: { fill: '#F2C98A', speck: '#B8773A' },
  16: { fill: '#E4A86B', speck: '#8F4D26' },
  17: { fill: '#6C567E', speck: '#4A2F27' },
};

interface BiteCluster {
  x: number;
  y: number;
  /** Tooth scallops around the bite edge */
  teeth: Array<{ dx: number; dy: number; r: number }>;
}

const BITE_CLUSTERS: Record<DessertId, [BiteCluster, BiteCluster, BiteCluster]> = {
  1: [
    { x: 147, y: 84, teeth: [{ dx: -6, dy: -12, r: 10 }, { dx: 0, dy: 0, r: 12 }, { dx: -5, dy: 12, r: 10 }] },
    { x: 53, y: 86, teeth: [{ dx: 6, dy: -11, r: 10 }, { dx: 0, dy: 0, r: 12 }, { dx: 6, dy: 11, r: 10 }] },
    { x: 146, y: 146, teeth: [{ dx: -3, dy: -10, r: 9 }, { dx: 2, dy: 1, r: 10.5 }, { dx: -4, dy: 11, r: 9 }] },
  ],
  2: [
    { x: 155, y: 88, teeth: [{ dx: -4, dy: -11, r: 10 }, { dx: 2, dy: 0, r: 11.5 }, { dx: -4, dy: 12, r: 10 }] },
    { x: 45, y: 90, teeth: [{ dx: 4, dy: -11, r: 10 }, { dx: -2, dy: 0, r: 11.5 }, { dx: 4, dy: 12, r: 10 }] },
    { x: 152, y: 144, teeth: [{ dx: -4, dy: -10, r: 9.5 }, { dx: 2, dy: 1, r: 11 }, { dx: -5, dy: 11, r: 9.5 }] },
  ],
  3: [
    { x: 150, y: 84, teeth: [{ dx: -6, dy: -12, r: 10.5 }, { dx: 1, dy: 0, r: 12 }, { dx: -5, dy: 12, r: 10 }] },
    { x: 50, y: 86, teeth: [{ dx: 6, dy: -11, r: 10.5 }, { dx: -1, dy: 0, r: 12 }, { dx: 5, dy: 12, r: 10 }] },
    { x: 148, y: 140, teeth: [{ dx: -5, dy: -10, r: 9.5 }, { dx: 2, dy: 1, r: 11 }, { dx: -5, dy: 11, r: 9.5 }] },
  ],
  4: [
    { x: 155, y: 66, teeth: [{ dx: -6, dy: -11, r: 9.5 }, { dx: 1, dy: 0, r: 11 }, { dx: -4, dy: 11, r: 9 }] },
    { x: 45, y: 68, teeth: [{ dx: 6, dy: -11, r: 9.5 }, { dx: -1, dy: 0, r: 11 }, { dx: 4, dy: 11, r: 9 }] },
    { x: 152, y: 142, teeth: [{ dx: -5, dy: -10, r: 9.5 }, { dx: 2, dy: 1, r: 11 }, { dx: -6, dy: 10, r: 9.5 }] },
  ],
  5: [
    { x: 150, y: 70, teeth: [{ dx: -8, dy: -11, r: 10.5 }, { dx: 0, dy: 0, r: 12 }, { dx: -4, dy: 12, r: 10 }] },
    { x: 50, y: 72, teeth: [{ dx: 8, dy: -11, r: 10.5 }, { dx: 0, dy: 0, r: 12 }, { dx: 4, dy: 12, r: 10 }] },
    { x: 146, y: 142, teeth: [{ dx: -5, dy: -11, r: 10 }, { dx: 2, dy: 1, r: 11.5 }, { dx: -6, dy: 11, r: 10 }] },
  ],
  6: [
    { x: 146, y: 88, teeth: [{ dx: -7, dy: -8, r: 8.5 }, { dx: 1, dy: 0, r: 10 }, { dx: -5, dy: 9, r: 8.5 }] },
    { x: 54, y: 88, teeth: [{ dx: 7, dy: -8, r: 8.5 }, { dx: -1, dy: 0, r: 10 }, { dx: 5, dy: 9, r: 8.5 }] },
    { x: 118, y: 102, teeth: [{ dx: -8, dy: 1, r: 8.5 }, { dx: 2, dy: -2, r: 9.5 }, { dx: 12, dy: -3, r: 8 }] },
  ],
  7: [
    { x: 150, y: 66, teeth: [{ dx: -8, dy: -11, r: 10.5 }, { dx: 0, dy: 0, r: 12 }, { dx: -3, dy: 12, r: 10 }] },
    { x: 50, y: 68, teeth: [{ dx: 8, dy: -11, r: 10.5 }, { dx: 0, dy: 0, r: 12 }, { dx: 3, dy: 12, r: 10 }] },
    { x: 148, y: 138, teeth: [{ dx: -5, dy: -10, r: 10 }, { dx: 2, dy: 1, r: 11.5 }, { dx: -6, dy: 10, r: 9.5 }] },
  ],
  8: [
    { x: 149, y: 92, teeth: [{ dx: -6, dy: -10, r: 9.5 }, { dx: 2, dy: 0, r: 11 }, { dx: -5, dy: 11, r: 9.5 }] },
    { x: 51, y: 92, teeth: [{ dx: 6, dy: -10, r: 9.5 }, { dx: -2, dy: 0, r: 11 }, { dx: 5, dy: 11, r: 9.5 }] },
    { x: 151, y: 143, teeth: [{ dx: -4, dy: -9, r: 9 }, { dx: 2, dy: 1, r: 10.5 }, { dx: -5, dy: 10, r: 9 }] },
  ],
  9: [
    { x: 147, y: 76, teeth: [{ dx: -6, dy: -11, r: 10 }, { dx: 1, dy: 0, r: 11.5 }, { dx: -4, dy: 12, r: 10 }] },
    { x: 53, y: 78, teeth: [{ dx: 6, dy: -11, r: 10 }, { dx: -1, dy: 0, r: 11.5 }, { dx: 4, dy: 12, r: 10 }] },
    { x: 147, y: 142, teeth: [{ dx: -5, dy: -10, r: 9.5 }, { dx: 2, dy: 1, r: 11 }, { dx: -6, dy: 10, r: 9.5 }] },
  ],
  10: [
    { x: 149, y: 96, teeth: [{ dx: -6, dy: -10, r: 9.5 }, { dx: 1, dy: 0, r: 11 }, { dx: -5, dy: 11, r: 9.5 }] },
    { x: 48, y: 98, teeth: [{ dx: 6, dy: -10, r: 9.5 }, { dx: -1, dy: 0, r: 11 }, { dx: 5, dy: 11, r: 9.5 }] },
    { x: 150, y: 146, teeth: [{ dx: -4, dy: -9, r: 9.5 }, { dx: 2, dy: 1, r: 10.5 }, { dx: -6, dy: 10, r: 9 }] },
  ],
  11: [
    { x: 148, y: 78, teeth: [{ dx: -7, dy: -10, r: 9.5 }, { dx: 1, dy: 0, r: 11 }, { dx: -4, dy: 11, r: 9.5 }] },
    { x: 52, y: 80, teeth: [{ dx: 7, dy: -10, r: 9.5 }, { dx: -1, dy: 0, r: 11 }, { dx: 4, dy: 11, r: 9.5 }] },
    { x: 152, y: 146, teeth: [{ dx: -4, dy: -9, r: 9.5 }, { dx: 2, dy: 1, r: 11 }, { dx: -6, dy: 10, r: 9.5 }] },
  ],
  12: [
    { x: 148, y: 94, teeth: [{ dx: -5, dy: -11, r: 10 }, { dx: 1, dy: 0, r: 11.5 }, { dx: -5, dy: 11, r: 9.5 }] },
    { x: 52, y: 94, teeth: [{ dx: 5, dy: -11, r: 10 }, { dx: -1, dy: 0, r: 11.5 }, { dx: 5, dy: 11, r: 9.5 }] },
    { x: 148, y: 142, teeth: [{ dx: -4, dy: -9, r: 9.5 }, { dx: 2, dy: 1, r: 11 }, { dx: -6, dy: 10, r: 9.5 }] },
  ],
  13: [
    { x: 146, y: 78, teeth: [{ dx: -6, dy: -10, r: 9.5 }, { dx: 1, dy: 0, r: 11 }, { dx: -4, dy: 11, r: 9.5 }] },
    { x: 54, y: 80, teeth: [{ dx: 6, dy: -10, r: 9.5 }, { dx: -1, dy: 0, r: 11 }, { dx: 4, dy: 11, r: 9.5 }] },
    { x: 146, y: 142, teeth: [{ dx: -4, dy: -9, r: 9.5 }, { dx: 2, dy: 1, r: 10.5 }, { dx: -6, dy: 10, r: 9 }] },
  ],
  14: [
    { x: 150, y: 96, teeth: [{ dx: -6, dy: -10, r: 9.5 }, { dx: 1, dy: 0, r: 11 }, { dx: -5, dy: 11, r: 9.5 }] },
    { x: 48, y: 98, teeth: [{ dx: 6, dy: -10, r: 9.5 }, { dx: -1, dy: 0, r: 11 }, { dx: 5, dy: 11, r: 9.5 }] },
    { x: 149, y: 146, teeth: [{ dx: -4, dy: -9, r: 9.5 }, { dx: 2, dy: 1, r: 10.5 }, { dx: -6, dy: 10, r: 9 }] },
  ],
  15: [
    { x: 152, y: 94, teeth: [{ dx: -6, dy: -10, r: 9.5 }, { dx: 1, dy: 0, r: 11 }, { dx: -4, dy: 11, r: 9.5 }] },
    { x: 48, y: 94, teeth: [{ dx: 6, dy: -10, r: 9.5 }, { dx: -1, dy: 0, r: 11 }, { dx: 4, dy: 11, r: 9.5 }] },
    { x: 148, y: 132, teeth: [{ dx: -4, dy: -9, r: 9 }, { dx: 2, dy: 1, r: 10 }, { dx: -5, dy: 10, r: 8.5 }] },
  ],
  16: [
    { x: 136, y: 66, teeth: [{ dx: -5, dy: -9, r: 9 }, { dx: 2, dy: 0, r: 10.5 }, { dx: -3, dy: 10, r: 9 }] },
    { x: 64, y: 66, teeth: [{ dx: 5, dy: -9, r: 9 }, { dx: -2, dy: 0, r: 10.5 }, { dx: 3, dy: 10, r: 9 }] },
    { x: 142, y: 140, teeth: [{ dx: -4, dy: -9, r: 9 }, { dx: 2, dy: 1, r: 10.5 }, { dx: -5, dy: 10, r: 9 }] },
  ],
  17: [
    { x: 148, y: 74, teeth: [{ dx: -6, dy: -10, r: 9.5 }, { dx: 1, dy: 0, r: 11 }, { dx: -5, dy: 11, r: 9.5 }] },
    { x: 52, y: 74, teeth: [{ dx: 6, dy: -10, r: 9.5 }, { dx: -1, dy: 0, r: 11 }, { dx: 5, dy: 11, r: 9.5 }] },
    { x: 148, y: 140, teeth: [{ dx: -4, dy: -9, r: 9.5 }, { dx: 2, dy: 1, r: 10.5 }, { dx: -5, dy: 10, r: 9 }] },
  ],
};

function renderBiteTeeth(cluster: BiteCluster, extraRadius = 0, fill = 'black') {
  return cluster.teeth.map((t, idx) => (
    <circle
      key={idx}
      cx={cluster.x + t.dx}
      cy={cluster.y + t.dy}
      r={t.r + extraRadius}
      fill={fill}
    />
  ));
}

function renderBiteCrumbSpecks(cluster: BiteCluster, speckColor: string) {
  const dirX = cluster.x >= 100 ? -1 : 1;
  return cluster.teeth.map((t, idx) => {
    const cx = cluster.x + t.dx + dirX * (t.r + 5.6);
    const cy = cluster.y + t.dy + (idx === 0 ? -1.5 : idx === 2 ? 1.5 : 0);
    const cx2 = cluster.x + t.dx + dirX * (t.r + 4.4);
    const cy2 = cluster.y + t.dy + (idx === 0 ? 4.5 : idx === 2 ? -4.5 : 4.2);
    return (
      <g key={idx}>
        <circle cx={cx} cy={cy} r={idx === 1 ? 1.7 : 1.3} fill={speckColor} opacity="0.72" />
        <circle cx={cx2} cy={cy2} r={1.15} fill={speckColor} opacity="0.55" />
      </g>
    );
  });
}

const SETTLED_CRUMBS = [
  // Bite 1 (right)
  { cx: 141, cy: 171, r: 2.9, minBite: 1, speck: false },
  { cx: 151, cy: 174, r: 2.1, minBite: 1, speck: true },
  { cx: 133, cy: 175, r: 1.7, minBite: 1, speck: false },
  // Bite 2 (left)
  { cx: 58, cy: 171, r: 2.8, minBite: 2, speck: false },
  { cx: 48, cy: 175, r: 2.0, minBite: 2, speck: true },
  { cx: 67, cy: 176, r: 1.6, minBite: 2, speck: false },
  // Bite 3 (extra)
  { cx: 125, cy: 176, r: 2.4, minBite: 3, speck: true },
  { cx: 158, cy: 170, r: 1.8, minBite: 3, speck: false },
  { cx: 145, cy: 178, r: 1.6, minBite: 3, speck: false },
];

function renderDessertBodyClipShape(id: DessertId) {
  switch (id) {
    case 1:
      return (
        <>
          <path d="M56 112 L68 162 Q100 171 132 162 L144 112 Z" />
          <path d="M46 110 C42 92 56 80 74 80 H126 C144 80 158 92 154 110 C142 120 128 118 118 111 C108 121 92 121 82 111 C72 118 58 120 46 110 Z" />
          <path d="M62 84 C60 64 78 52 100 52 C122 52 140 64 138 84 Z" />
        </>
      );
    case 2:
      return <rect x="40" y="76" width="120" height="84" rx="16" />;
    case 3:
      return <ellipse cx="100" cy="112" rx="62" ry="50" />;
    case 4:
      return (
        <>
          <path d="M40 124 H160 C160 152 138 160 100 160 C62 160 40 152 40 124 Z" />
          <rect x="40" y="88" width="120" height="38" rx="8" />
          <path d="M40 90 C40 54 64 42 100 42 C136 42 160 54 160 90 Z" />
        </>
      );
    case 5:
      return <circle cx="100" cy="102" r="63" />;
    case 6:
      return <ellipse cx="100" cy="89" rx="60" ry="20" />;
    case 7:
      return <circle cx="100" cy="100" r="64" />;
    case 8:
      return (
        <>
          <rect x="42" y="96" width="116" height="62" rx="12" />
          <path d="M100 48 L158 96 L100 112 L42 96 Z" />
        </>
      );
    case 9:
      return <path d="M48 80 C48 48 152 48 152 80 L154 138 C154 168 46 168 46 138 Z" />;
    case 10:
      return (
        <>
          <rect x="42" y="96" width="116" height="66" rx="12" />
          <path d="M42 98 L128 58 L158 98 Z" />
        </>
      );
    case 11:
      return (
        <>
          <rect x="38" y="88" width="124" height="74" rx="14" />
          <path d="M39 90 L60 56 H140 L161 90 Z" />
        </>
      );
    case 12:
      return (
        <>
          <rect x="42" y="130" width="116" height="30" rx="15" />
          <rect x="44" y="106" width="112" height="30" rx="15" />
          <rect x="46" y="76" width="108" height="34" rx="17" />
        </>
      );
    case 13:
      return <ellipse cx="100" cy="112" rx="58" ry="52" />;
    case 14:
      return (
        <>
          <rect x="42" y="92" width="116" height="68" rx="12" />
          <path d="M42 94 L124 58 L158 94 Z" />
        </>
      );
    case 15:
      return (
        <path d="M36 132 C34 90 62 66 100 66 C138 66 166 90 164 132 C164 148 150 154 140 146 C130 138 118 134 100 134 C82 134 70 138 60 146 C50 154 36 148 36 132 Z" />
      );
    case 16:
      return (
        <>
          <rect x="50" y="54" width="38" height="106" rx="16" transform="rotate(-10 69 107)" />
          <rect x="108" y="58" width="38" height="102" rx="16" transform="rotate(10 127 109)" />
          <rect x="66" y="114" width="68" height="46" rx="12" />
        </>
      );
    case 17:
      return <rect x="44" y="58" width="112" height="102" rx="22" />;
  }
}

export interface TossedSprinkle {
  id: number;
  /** Normalized 0..1 position inside the dessert's sprinkle surface */
  u: number;
  v: number;
  rotate: number;
  color: string;
  colorIndex?: number;
  delayMs?: number;
  dropY?: number;
  swayX?: number;
  spinStart?: number;
}

interface DessertArtProps {
  id: DessertId;
  size?: number;
  className?: string;
  blink?: boolean;
  sleepy?: boolean;
  dark?: boolean;
  label?: string;
  bites?: number;
  tossedSprinkles?: TossedSprinkle[];
  svgRef?: RefObject<SVGSVGElement | null>;
}

/**
 * Exact edible surface zone (in 200x200 SVG coords) for each dessert's tossed sprinkles,
 * keeping them squarely on the frosting/top and off the face, donut hole, or empty background.
 */
const SPRINKLE_BOUNDS: Record<DessertId, { x: number; y: number; w: number; h: number }> = {
  1: { x: 58, y: 58, w: 84, h: 46 },   // Cupcake frosting tiers
  2: { x: 48, y: 80, w: 104, h: 14 },  // Tiramisu cocoa top
  3: { x: 56, y: 60, w: 88, h: 32 },   // Cinnamon roll icing cap
  4: { x: 60, y: 47, w: 80, h: 13 },   // Macaron upper dome (safely above eyes at cy=70)
  5: { x: 56, y: 50, w: 88, h: 34 },   // Cookie top half (above eyes at cy=104)
  6: { x: 56, y: 76, w: 88, h: 24 },   // Crème brûlée caramelized top
  7: { x: 50, y: 46, w: 100, h: 46 },  // Donut glaze ring (hole masked out!)
  8: { x: 60, y: 58, w: 80, h: 42 },   // Baklava diamond top
  9: { x: 58, y: 58, w: 84, h: 30 },   // Marshmallow top dome
  10: { x: 68, y: 66, w: 72, h: 24 },  // Cheesecake top wedge
  11: { x: 56, y: 62, w: 88, h: 22 },  // Brownie fudge top
  12: { x: 58, y: 79, w: 84, h: 16 },  // Pancake syrup top
  13: { x: 60, y: 68, w: 80, h: 22 },  // Matcha roll sponge rim
  14: { x: 66, y: 66, w: 74, h: 22 },  // Shortcake whipped cream top
  15: { x: 58, y: 72, w: 84, h: 20 },  // Croissant golden ridge (above eyes at cy=106)
  16: { x: 56, y: 60, w: 88, h: 40 },  // Churros sugar shafts
  17: { x: 56, y: 66, w: 88, h: 22 },  // Midnight waffle upper grid
};

function pointInTriangle(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number
): boolean {
  const d1 = (px - bx) * (ay - by) - (ax - bx) * (py - by);
  const d2 = (px - cx) * (by - cy) - (bx - cx) * (py - cy);
  const d3 = (px - ax) * (cy - ay) - (cx - ax) * (py - ay);
  const hasNeg = d1 < 0 || d2 < 0 || d3 < 0;
  const hasPos = d1 > 0 || d2 > 0 || d3 > 0;
  return !(hasNeg && hasPos);
}

/** Exact geometric hit test so tossed sprinkles always land strictly on edible frosting/top. */
function isOnDessertSurface(id: DessertId, x: number, y: number): boolean {
  switch (id) {
    case 1: {
      // Cupcake top dome or lower ruffled tier
      const top = ((x - 100) / 33) ** 2 + ((y - 80) / 24) ** 2 <= 1 && y <= 84;
      const mid = ((x - 100) / 46) ** 2 + ((y - 98) / 16) ** 2 <= 1 && y >= 81 && y <= 105;
      return top || mid;
    }
    case 2:
      return x >= 50 && x <= 150 && y >= 81 && y <= 93;
    case 3:
      return ((x - 100) / 43) ** 2 + ((y - 90) / 30) ** 2 <= 1 && y <= 92;
    case 4:
      return ((x - 100) / 42) ** 2 + ((y - 68) / 21) ** 2 <= 1 && y >= 47 && y <= 60;
    case 5:
      return Math.hypot(x - 100, y - 102) <= 53 && y <= 84;
    case 6:
      return ((x - 100) / 45) ** 2 + ((y - 88) / 11.5) ** 2 <= 1;
    case 7: {
      const outer = ((x - 100) / 51) ** 2 + ((y - 90) / 44) ** 2 <= 1 && y <= 92;
      const hole = Math.hypot(x - 100, y - 96) >= 26.5;
      return outer && hole;
    }
    case 8: {
      // Diamond top (100,56)-(146,94)-(100,104)-(54,94)
      const normX = Math.abs(x - 100) / 42;
      if (y < 57 || y > 100) return false;
      const t = y <= 92 ? (y - 57) / 35 : (100 - y) / 8;
      return normX <= Math.max(0, t);
    }
    case 9:
      return ((x - 100) / 44) ** 2 + ((y - 82) / 26) ** 2 <= 1 && y <= 88;
    case 10:
      return pointInTriangle(x, y, 60, 91, 126, 65, 146, 91);
    case 11: {
      if (y < 63 || y > 84) return false;
      const halfW = 34 + ((y - 63) / 21) * 16;
      return Math.abs(x - 100) <= halfW;
    }
    case 12:
      return ((x - 100) / 45) ** 2 + ((y - 87) / 10) ** 2 <= 1;
    case 13:
      return ((x - 100) / 45) ** 2 + ((y - 92) / 28) ** 2 <= 1 && y <= 89;
    case 14:
      return pointInTriangle(x, y, 60, 88, 123, 64, 145, 88);
    case 15:
      return ((x - 100) / 46) ** 2 + ((y - 104) / 31) ** 2 <= 1 && y <= 91;
    case 16: {
      // Two tilted churro sticks (no sprinkles floating in the gap between them!)
      const leftStick = (() => {
        const dx = x - 69;
        const dy = y - 106;
        const ang = (10 * Math.PI) / 180;
        const lx = dx * Math.cos(ang) - dy * Math.sin(ang);
        const ly = dx * Math.sin(ang) + dy * Math.cos(ang);
        return Math.abs(lx) <= 11 && ly >= -44 && ly <= -2;
      })();
      const rightStick = (() => {
        const dx = x - 127;
        const dy = y - 108;
        const ang = (-10 * Math.PI) / 180;
        const lx = dx * Math.cos(ang) - dy * Math.sin(ang);
        const ly = dx * Math.sin(ang) + dy * Math.cos(ang);
        return Math.abs(lx) <= 11 && ly >= -42 && ly <= -2;
      })();
      return leftStick || rightStick;
    }
    case 17:
      return x >= 56 && x <= 144 && y >= 67 && y <= 88;
  }
}

/** Samples a well-spaced normalized (u, v) sprinkle landing spot strictly inside this dessert's edible surface. */
export function sampleSprinkleSpot(
  id: DessertId,
  existing: TossedSprinkle[] = []
): { u: number; v: number } {
  const zone = SPRINKLE_BOUNDS[id];
  const minDist = id === 2 || id === 4 || id === 12 ? 9.5 : 11.5;

  for (let attempt = 0; attempt < 42; attempt++) {
    const u = Math.random();
    const v = Math.random();
    const x = zone.x + u * zone.w;
    const y = zone.y + v * zone.h;
    if (!isOnDessertSurface(id, x, y)) continue;

    if (attempt < 28) {
      const tooClose = existing.some((s) => {
        const ex = zone.x + s.u * zone.w;
        const ey = zone.y + s.v * zone.h;
        return Math.hypot(x - ex, y - ey) < minDist;
      });
      if (tooClose) continue;
    }
    return { u, v };
  }

  return { u: 0.5 + (Math.random() - 0.5) * 0.3, v: 0.45 + (Math.random() - 0.5) * 0.2 };
}

function renderSprinkleClipShape(id: DessertId) {
  switch (id) {
    case 1:
      return (
        <>
          <path d="M48 110 C44 92 58 80 74 80 H126 C142 80 156 92 152 110 C140 118 126 116 118 110 C108 118 92 118 82 110 C74 116 60 118 48 110 Z" />
          <path d="M62 84 C60 64 78 52 100 52 C122 52 140 64 138 84 Z" />
        </>
      );
    case 2:
      return <rect x="42" y="77" width="116" height="20" rx="8" />;
    case 3:
      return <path d="M46 98 C52 66 76 55 100 55 C124 55 148 66 154 98 Z" />;
    case 4:
      return <path d="M42 89 C42 54 65 43 100 43 C135 43 158 54 158 89 Z" />;
    case 5:
      return <circle cx="100" cy="102" r="60" />;
    case 6:
      return <ellipse cx="100" cy="88" rx="52" ry="15" />;
    case 7:
      return <path d="M40 94 C42 57 68 40 100 40 C132 40 158 57 160 94 C155 104 146 94 140 102 C133 111 126 98 118 102 C112 106 108 94 100 94 C92 94 88 106 82 102 C74 98 67 111 60 102 C54 94 45 104 40 94 Z" />;
    case 8:
      return <path d="M100 50 L154 96 L100 110 L46 96 Z" />;
    case 9:
      return <path d="M50 82 C50 51 150 51 150 82 L151 102 H49 Z" />;
    case 10:
      return <path d="M46 96 L128 60 L154 96 Z" />;
    case 11:
      return <path d="M42 88 L61 58 H139 L158 88 Z" />;
    case 12:
      return <rect x="48" y="77" width="104" height="24" rx="12" />;
    case 13:
      return <ellipse cx="100" cy="112" rx="54" ry="48" />;
    case 14:
      return <path d="M46 92 L124 60 L154 92 Z" />;
    case 15:
      return <path d="M40 128 C38 92 64 68 100 68 C136 68 162 92 160 128 Z" />;
    case 16:
      return (
        <>
          <rect x="52" y="56" width="34" height="100" rx="14" transform="rotate(-10 69 106)" />
          <rect x="110" y="60" width="34" height="96" rx="14" transform="rotate(10 127 108)" />
        </>
      );
    case 17:
      return <rect x="48" y="62" width="104" height="94" rx="18" />;
  }
}

const STROKE = '#4A2F27';
const BLUSH = '#F2B8A8';
const CREAM_HI = '#FFFBF2';

/**
 * Reusable sweet, minimal face with rosy cheeks and optional gentle blink.
 */
function CuteFace({
  cx,
  cy,
  eyeGap = 20,
  eyeRadius = 5.2,
  cheekGap = 9,
  cheekRx = 8.5,
  cheekRy = 5,
  cheekOpacity = 0.85,
  blink = false,
  mood = 'happy',
  bites = 0,
}: {
  cx: number;
  cy: number;
  eyeGap?: number;
  eyeRadius?: number;
  cheekGap?: number;
  cheekRx?: number;
  cheekRy?: number;
  cheekOpacity?: number;
  blink?: boolean;
  mood?: 'happy' | 'sleepy' | 'cheeky' | 'calm' | 'goofy';
  bites?: number;
}) {
  const contextSleepy = useContext(SleepyContext);
  const effectiveMood = contextSleepy && bites === 0 ? 'sleepy' : mood;
  const leftX = cx - eyeGap;
  const rightX = cx + eyeGap;
  const eyeClass = blink && bites < 3 && effectiveMood !== 'sleepy' ? 'mascot-eye' : undefined;

  return (
    <g>
      {/* Rosy cheeks (even rosier when panicked from bites!) */}
      <ellipse
        cx={leftX - cheekGap}
        cy={cy + 7.5}
        rx={bites >= 2 ? cheekRx + 1 : cheekRx}
        ry={cheekRy}
        fill={BLUSH}
        opacity={bites >= 2 ? 0.96 : cheekOpacity}
      />
      <ellipse
        cx={rightX + cheekGap}
        cy={cy + 7.5}
        rx={bites >= 2 ? cheekRx + 1 : cheekRx}
        ry={cheekRy}
        fill={BLUSH}
        opacity={bites >= 2 ? 0.96 : cheekOpacity}
      />

      {/* Tiny nervous cartoon sweat drop on 2+ bites */}
      {bites >= 2 && (
        <path
          d={`M${rightX + 12} ${cy - 15} C${rightX + 17} ${cy - 8} ${rightX + 17} ${cy - 3} ${rightX + 12} ${cy - 3} C${rightX + 7} ${cy - 3} ${rightX + 7} ${cy - 8} ${rightX + 12} ${cy - 15} Z`}
          fill="#DCEEF7"
          stroke={STROKE}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      )}

      {/* Eyes */}
      {bites >= 3 ? (
        <g stroke={STROKE} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d={`M${leftX - 5.5} ${cy - 4} L${leftX + 1.5} ${cy} L${leftX - 5.5} ${cy + 4}`} />
          <path d={`M${rightX + 5.5} ${cy - 4} L${rightX - 1.5} ${cy} L${rightX + 5.5} ${cy + 4}`} />
        </g>
      ) : effectiveMood === 'sleepy' && bites === 0 ? (
        <g stroke={STROKE} strokeWidth="3.4" strokeLinecap="round" fill="none">
          <path d={`M${leftX - 6} ${cy} Q${leftX} ${cy + 5.5} ${leftX + 6} ${cy}`} />
          <path d={`M${rightX - 6} ${cy} Q${rightX} ${cy + 5.5} ${rightX + 6} ${cy}`} />
        </g>
      ) : (
        <g>
          <g className={eyeClass}>
            <circle cx={leftX} cy={cy} r={bites === 1 ? eyeRadius + 0.8 : eyeRadius} fill={STROKE} />
            <circle cx={leftX - eyeRadius * 0.34} cy={cy - eyeRadius * 0.34} r={eyeRadius * 0.42} fill={CREAM_HI} />
          </g>
          <g className={eyeClass}>
            <circle cx={rightX} cy={cy} r={bites === 1 ? eyeRadius + 0.8 : eyeRadius} fill={STROKE} />
            <circle cx={rightX - eyeRadius * 0.34} cy={cy - eyeRadius * 0.34} r={eyeRadius * 0.42} fill={CREAM_HI} />
          </g>
        </g>
      )}

      {/* Mouth reacts to bites! */}
      {bites === 1 ? (
        <ellipse
          cx={cx}
          cy={cy + 10.5}
          rx="4.6"
          ry="5.4"
          fill="#E59888"
          stroke={STROKE}
          strokeWidth="2.6"
        />
      ) : bites >= 2 ? (
        <path
          d={`M${cx - 8} ${cy + 10.5} Q${cx - 4} ${cy + 6.5} ${cx} ${cy + 10.5} Q${cx + 4} ${cy + 14.5} ${cx + 8} ${cy + 10.5}`}
          fill="none"
          stroke={STROKE}
          strokeWidth="3"
          strokeLinecap="round"
        />
      ) : mood === 'goofy' ? (
        <path
          d={`M${cx - 7.5} ${cy + 6.5} Q${cx} ${cy + 18.5} ${cx + 7.5} ${cy + 6.5} Z`}
          fill="#E59888"
          stroke={STROKE}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      ) : mood === 'cheeky' ? (
        <path
          d={`M${cx - 6.5} ${cy + 8.5} Q${cx + 1.5} ${cy + 13.5} ${cx + 7.5} ${cy + 5.5}`}
          fill="none"
          stroke={STROKE}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      ) : effectiveMood === 'sleepy' ? (
        <path
          d={`M${cx - 5.5} ${cy + 8} Q${cx} ${cy + 12} ${cx + 5.5} ${cy + 8}`}
          fill="none"
          stroke={STROKE}
          strokeWidth="2.9"
          strokeLinecap="round"
        />
      ) : mood === 'calm' ? (
        <path
          d={`M${cx - 6} ${cy + 7.5} Q${cx} ${cy + 12.5} ${cx + 6} ${cy + 7.5}`}
          fill="none"
          stroke={STROKE}
          strokeWidth="3"
          strokeLinecap="round"
        />
      ) : (
        <path
          d={`M${cx - 7} ${cy + 6.5} Q${cx} ${cy + 15.5} ${cx + 7} ${cy + 6.5}`}
          fill="none"
          stroke={STROKE}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

/**
 * Hand-crafted, clean, rosy-cheeked SVG illustrations for all 12 desserts.
 * Uses unique React useId() mask/clip IDs so multiple instances never collide.
 */
export function DessertArt({
  id,
  size = 200,
  className = '',
  blink = false,
  sleepy = false,
  dark = false,
  label,
  bites = 0,
  tossedSprinkles = [],
  svgRef,
}: DessertArtProps) {
  const reactId = useId().replace(/:/g, '');
  const dessert = DESSERTS[id];
  const ariaLabel = label ?? dessert.altText;
  const maskId = `dessert-mask-${reactId}-${id}`;
  const clipId = `dessert-clip-${reactId}-${id}`;
  const bodyClipId = `dessert-body-clip-${reactId}-${id}`;
  const sprinkleClipId = `dessert-sprinkle-clip-${reactId}-${id}`;
  const hasCutoutBites = bites > 0 && id !== 6;
  const needsMask = hasCutoutBites || id === 7;
  const activeBites = hasCutoutBites ? BITE_CLUSTERS[id].slice(0, Math.min(3, bites)) : [];
  const crumbPalette = DESSERT_CRUMB_COLORS[id];

  return (
    <SleepyContext.Provider value={sleepy}>
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      role="img"
      aria-label={ariaLabel}
      className={className}
    >
      <defs>
        {needsMask && (
          <mask id={maskId}>
            <rect x="0" y="0" width="200" height="200" fill="white" />
            {/* True transparent donut hole (matches any background or PNG card!) */}
            {id === 7 && <circle cx="100" cy="96" r="20" fill="black" />}
            {/* Realistic scalloped tooth-mark bite silhouettes per dessert */}
            {activeBites.map((cluster, cIdx) => (
              <g key={cIdx}>{renderBiteTeeth(cluster, 0, 'black')}</g>
            ))}
          </mask>
        )}

        {hasCutoutBites && (
          <clipPath id={bodyClipId}>
            {renderDessertBodyClipShape(id)}
          </clipPath>
        )}

        {id === 2 && (
          <clipPath id={clipId}>
            <rect x="40" y="76" width="120" height="84" rx="16" />
          </clipPath>
        )}
        {id === 10 && (
          <clipPath id={clipId}>
            <rect x="42" y="96" width="116" height="66" rx="12" />
          </clipPath>
        )}
        {id === 11 && (
          <clipPath id={clipId}>
            <rect x="38" y="88" width="124" height="74" rx="14" />
          </clipPath>
        )}

        {tossedSprinkles.length > 0 && (
          <clipPath id={sprinkleClipId}>
            {renderSprinkleClipShape(id)}
          </clipPath>
        )}
      </defs>

      {/* Soft grounded oval shadow */}
      <ellipse
        cx="100"
        cy="174"
        rx={id === 1 || id === 9 ? 50 : 62}
        ry="9"
        fill={STROKE}
        opacity="0.11"
      />

      <g mask={needsMask ? `url(#${maskId})` : undefined}>
        {id === 1 && (
          /* 1. Cupcake — The Party Sprinkle */
          <g>
            {/* Pleated wrapper cup */}
            <path
              d="M56 112 L68 162 Q100 171 132 162 L144 112 Z"
              fill="#E7BE8A"
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            <path d="M76 118 L81 162" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" opacity="0.22" />
            <path d="M124 118 L119 162" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" opacity="0.22" />
            {/* Tiny warm rim strip */}
            <path
              d="M55 112 Q100 120 145 112"
              fill="none"
              stroke="#D2A26C"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.65"
            />

            {/* Lower plush frosting cloud */}
            <path
              d="M46 110 C42 92 56 80 74 80 H126 C144 80 158 92 154 110 C142 120 128 118 118 111 C108 121 92 121 82 111 C72 118 58 120 46 110 Z"
              fill="#F5CEC3"
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Upper frosting swirl tier */}
            <path
              d="M62 84 C60 64 78 52 100 52 C122 52 140 64 138 84 C126 92 74 92 62 84 Z"
              fill="#F2B8A8"
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Frosting gloss highlights */}
            <path d="M62 98 C66 90 74 86 82 86" stroke={CREAM_HI} strokeWidth="4.5" strokeLinecap="round" opacity="0.78" />
            <path d="M77 72 C82 64 90 60 97 60" stroke={CREAM_HI} strokeWidth="4" strokeLinecap="round" opacity="0.75" />

            {/* Sprinkles (balanced & tidy) */}
            <rect x="74" y="96" width="11" height="4.8" rx="2.4" fill="#C7D6B0" transform="rotate(-18 79 98)" stroke={STROKE} strokeWidth="1.6" />
            <rect x="114" y="94" width="11" height="4.8" rx="2.4" fill="#D99A5B" transform="rotate(20 119 96)" stroke={STROKE} strokeWidth="1.6" />
            <rect x="112" y="68" width="10" height="4.5" rx="2.2" fill="#FFFBF2" transform="rotate(-22 117 70)" stroke={STROKE} strokeWidth="1.6" />
            <circle cx="62" cy="102" r="2.6" fill="#F8E7C4" stroke={STROKE} strokeWidth="1.4" />

            {/* Cherry tucked cleanly on top */}
            <path d="M100 32 C102 20 112 16 119 19" stroke="#6E8550" strokeWidth="3.4" strokeLinecap="round" fill="none" />
            <circle cx="100" cy="43" r="11.5" fill="#E68A7B" stroke={STROKE} strokeWidth="3.8" />
            <circle cx="96" cy="39" r="3" fill={CREAM_HI} opacity="0.85" />

            <CuteFace cx={100} cy={137} eyeGap={17} eyeRadius={4.9} cheekGap={7.5} cheekRx={7.5} cheekRy={4.5} blink={blink} mood="happy" bites={bites} />
          </g>
        )}

        {id === 2 && (
          /* 2. Tiramisu — The Sleepy Sophisticate */
          <g>
            {/* Cozy ceramic plate */}
            <ellipse cx="100" cy="162" rx="72" ry="12" fill={CREAM_HI} stroke={STROKE} strokeWidth="3.8" />

            {/* Clipped rounded cake block & layers (zero corner overflow!) */}
            <g clipPath={`url(#${clipId})`}>
              <rect x="40" y="76" width="120" height="84" fill="#F8E7C4" />
              {/* Ladyfinger base layer */}
              <rect x="40" y="138" width="120" height="22" fill="#C4936B" />
              {/* Espresso seam line */}
              <rect x="40" y="96" width="120" height="12" fill="#B6835C" />
              {/* Top cocoa dusting */}
              <rect x="40" y="76" width="120" height="20" fill="#8A5C48" />
              {/* Soft mascarpone center band for high-contrast face */}
              <rect x="40" y="108" width="120" height="30" fill="#FFFBF2" opacity="0.88" />
            </g>

            {/* Clean outer cake border */}
            <rect x="40" y="76" width="120" height="84" rx="16" fill="none" stroke={STROKE} strokeWidth="4.2" />

            {/* Crisp horizontal divider strokes */}
            <line x1="42" y1="96" x2="158" y2="96" stroke={STROKE} strokeWidth="2.8" opacity="0.45" />
            <line x1="42" y1="138" x2="158" y2="138" stroke={STROKE} strokeWidth="2.6" opacity="0.35" />

            {/* Whipped cream dollops nestled on the cocoa top */}
            <circle cx="64" cy="74" r="11" fill={CREAM_HI} stroke={STROKE} strokeWidth="3.6" />
            <circle cx="100" cy="69" r="14" fill={CREAM_HI} stroke={STROKE} strokeWidth="3.6" />
            <circle cx="136" cy="74" r="11" fill={CREAM_HI} stroke={STROKE} strokeWidth="3.6" />

            {/* Tiny coffee bean perched cleanly */}
            <g transform="translate(100 54) rotate(-18)">
              <ellipse cx="0" cy="0" rx="8.5" ry="6" fill={STROKE} />
              <path d="M-5 -1 Q0 2.5 5 1" stroke="#C89B73" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            </g>

            {/* Subtle cocoa speckles */}
            <circle cx="72" cy="87" r="2" fill="#4A2F27" opacity="0.5" />
            <circle cx="126" cy="86" r="2" fill="#4A2F27" opacity="0.5" />
            <circle cx="108" cy="89" r="1.6" fill="#4A2F27" opacity="0.4" />

            {/* Gentle sleepy steam curl */}
            <path d="M161 60 C156 52 165 46 160 39" stroke="#B68B6D" strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.65" />

            {/* Sweet sleepy face centered cleanly in bright mascarpone band */}
            <CuteFace cx={100} cy={121} eyeGap={21} blink={blink} mood="sleepy" bites={bites} />
          </g>
        )}

        {id === 3 && (
          /* 3. Cinnamon Roll — The Human Hug */
          <g>
            {/* Warm cozy plate */}
            <ellipse cx="100" cy="162" rx="70" ry="11" fill={CREAM_HI} stroke={STROKE} strokeWidth="3.6" opacity="0.9" />

            {/* Plump bun body */}
            <ellipse cx="100" cy="112" rx="62" ry="50" fill="#E8B87E" stroke={STROKE} strokeWidth="4.2" />

            {/* Soft baked inner swirl visible cleanly on top crown */}
            <path
              d="M62 100 C60 78 82 67 104 69 C126 71 140 86 135 102 C131 114 114 118 102 112"
              fill="none"
              stroke="#A3683E"
              strokeWidth="6.5"
              strokeLinecap="round"
              opacity="0.72"
            />
            <path
              d="M78 96 C78 84 92 78 106 81 C116 83 120 92 115 99"
              fill="none"
              stroke="#A3683E"
              strokeWidth="5.5"
              strokeLinecap="round"
              opacity="0.65"
            />

            {/* Cozy icing cap hugging just the upper crown with soft rounded drips */}
            <path
              d="M44 98 C50 66 76 54 100 54 C124 54 150 66 156 98 C148 104 140 94 134 103 C128 112 120 98 112 100 C104 102 98 92 90 100 C82 108 74 94 66 102 C58 110 50 102 44 98 Z"
              fill={CREAM_HI}
              stroke={STROKE}
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            <path d="M68 70 C80 62 94 60 108 61" stroke="#F8E7C4" strokeWidth="4.8" strokeLinecap="round" opacity="0.88" />

            {/* Unobstructed rosy face resting on warm golden bun */}
            <CuteFace cx={100} cy={130} eyeGap={20} cheekGap={9} blink={blink} mood="happy" bites={bites} />
          </g>
        )}

        {id === 4 && (
          /* 4. Macaron — The Delicate Perfectionist */
          <g>
            {/* Bottom rounded shell */}
            <path
              d="M40 124 H160 C160 152 138 160 100 160 C62 160 40 152 40 124 Z"
              fill="#C7D6B0"
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Lower ruffled macaron foot */}
            <rect x="40" y="114" width="120" height="12" rx="6" fill="#B6C89C" stroke={STROKE} strokeWidth="3.2" />

            {/* Soft vanilla cream filling */}
            <rect x="43" y="96" width="114" height="20" rx="10" fill={CREAM_HI} stroke={STROKE} strokeWidth="3.6" />

            {/* Upper ruffled macaron foot */}
            <rect x="40" y="88" width="120" height="12" rx="6" fill="#B6C89C" stroke={STROKE} strokeWidth="3.2" />

            {/* Top pillowy shell */}
            <path
              d="M40 90 C40 54 64 42 100 42 C136 42 160 54 160 90 Z"
              fill="#C7D6B0"
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />

            {/* Soft glossy shell highlight */}
            <path d="M58 72 C64 59 78 52 94 51" stroke={CREAM_HI} strokeWidth="5" strokeLinecap="round" opacity="0.82" />

            {/* Tiny neat blush bow tucked cleanly on upper right curve */}
            <g transform="translate(136 53) rotate(22)">
              <path d="M0 0 L-11 -6 L-10 6 Z" fill={BLUSH} stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" />
              <path d="M0 0 L11 -6 L10 6 Z" fill={BLUSH} stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" />
              <circle cx="0" cy="0" r="4.2" fill={BLUSH} stroke={STROKE} strokeWidth="2.6" />
            </g>

            {/* Centered calm face on upper dome */}
            <CuteFace cx={100} cy={70} eyeGap={21} cheekGap={9} blink={blink} mood="calm" bites={bites} />
          </g>
        )}

        {id === 5 && (
          /* 5. Chocolate Chip Cookie — The Trusty Buddy */
          <g>
            {/* Plump slightly-organic round cookie */}
            <path
              d="M100 38 C134 38 162 63 162 102 C162 140 135 166 100 166 C65 166 38 140 38 102 C38 63 66 38 100 38 Z"
              fill="#E3B178"
              stroke={STROKE}
              strokeWidth="4.2"
            />
            {/* Soft toasted inner rim highlight */}
            <path d="M56 78 C62 58 80 48 100 48" stroke="#F8E7C4" strokeWidth="5.5" strokeLinecap="round" opacity="0.72" />

            {/* Evenly balanced, matching outlined chocolate chips */}
            <path d="M64 65 Q72 55 80 66 Q73 76 64 65 Z" fill="#6D4336" stroke={STROKE} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M119 63 Q127 54 134 66 Q126 75 119 63 Z" fill="#6D4336" stroke={STROKE} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M132 126 Q141 119 146 131 Q138 139 132 126 Z" fill="#6D4336" stroke={STROKE} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M54 128 Q63 120 69 133 Q59 140 54 128 Z" fill="#6D4336" stroke={STROKE} strokeWidth="2.4" strokeLinejoin="round" />
            <circle cx="99" cy="57" r="4.8" fill="#6D4336" stroke={STROKE} strokeWidth="2.2" />
            <circle cx="99" cy="147" r="6" fill="#6D4336" stroke={STROKE} strokeWidth="2.4" />

            {/* Sweet trusty face with generous breathing room */}
            <CuteFace cx={100} cy={104} eyeGap={21} cheekGap={9} blink={blink} mood="happy" bites={bites} />
          </g>
        )}

        {id === 6 && (
          /* 6. Crème Brûlée — The Secret Softie */
          <g>
            {/* Fluted ceramic ramekin bowl */}
            <path
              d="M36 92 L46 150 C48 164 152 164 154 150 L164 92 Z"
              fill={CREAM_HI}
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Gentle vertical ceramic flutes framing the face cleanly */}
            <path d="M55 112 L60 151" stroke="#E4D2B7" strokeWidth="4" strokeLinecap="round" />
            <path d="M145 112 L140 151" stroke="#E4D2B7" strokeWidth="4" strokeLinecap="round" />

            {/* Ramekin rim oval */}
            <ellipse cx="100" cy="89" rx="64" ry="22" fill="#F8E7C4" stroke={STROKE} strokeWidth="4.2" />

            {/* Glossy caramelized sugar top */}
            <ellipse cx="100" cy="88" rx="54" ry="16" fill="#D99A5B" stroke={STROKE} strokeWidth="3.2" />
            {/* Gloss sheen + subtle crack line */}
            <path d="M114 82 Q128 83 137 88" stroke={CREAM_HI} strokeWidth="3.8" strokeLinecap="round" opacity="0.78" />
            <path d="M68 85 L81 91 L76 96" stroke="#FFFBF2" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />

            {/* Realistic spoon-scooped vanilla custard craters inside intact ramekin! */}
            {bites >= 1 && (
              <g>
                <ellipse cx="131" cy="88" rx="15" ry="7.8" fill="#FBE9BF" stroke={STROKE} strokeWidth="2.5" />
                <path d="M119 91 C124 94 138 94 143 90" fill="none" stroke="#E5C689" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="128" cy="87" r="1.2" fill="#8A5C48" opacity="0.6" />
                <circle cx="136" cy="89" r="1.0" fill="#8A5C48" opacity="0.55" />
                <path d="M114 85 L120 83 L118 89" fill="none" stroke={STROKE} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
            {bites >= 2 && (
              <g>
                <ellipse cx="70" cy="88" rx="15" ry="7.6" fill="#FBE9BF" stroke={STROKE} strokeWidth="2.5" />
                <path d="M58 91 C63 94 77 94 82 90" fill="none" stroke="#E5C689" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="67" cy="87" r="1.2" fill="#8A5C48" opacity="0.6" />
                <circle cx="75" cy="89" r="1.0" fill="#8A5C48" opacity="0.55" />
                <path d="M84 85 L88 89 L82 92" fill="none" stroke={STROKE} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
            {bites >= 3 && (
              <g>
                <ellipse cx="101" cy="95" rx="17" ry="7" fill="#FBE9BF" stroke={STROKE} strokeWidth="2.5" />
                <path d="M88 97 C94 100 109 100 115 96" fill="none" stroke="#E5C689" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="96" cy="94" r="1.15" fill="#8A5C48" opacity="0.6" />
                <circle cx="107" cy="95" r="1.05" fill="#8A5C48" opacity="0.55" />
              </g>
            )}

            {/* Little plump raspberry nested right on the custard */}
            <g transform="translate(100 72)">
              <path d="M-8 -8 C-11 -16 -3 -17 0 -10" fill="#9EB37E" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M8 -8 C11 -16 3 -17 0 -10" fill="#9EB37E" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
              <circle cx="0" cy="0" r="10.5" fill="#E68A7B" stroke={STROKE} strokeWidth="3.4" />
              <circle cx="-3.5" cy="-3.5" r="2.6" fill={CREAM_HI} opacity="0.82" />
            </g>

            {/* Shy cheeky face peacefully centered on the ceramic bowl */}
            <CuteFace cx={100} cy={131} eyeGap={21} blink={blink} mood="cheeky" bites={bites} />
          </g>
        )}

        {id === 7 && (
          /* 7. Donut — The Happy Chaos */
          <g>
            {/* Golden dough ring (hole punched cleanly via SVG mask!) */}
            <circle cx="100" cy="100" r="64" fill="#E5B278" stroke={STROKE} strokeWidth="4.2" />

            {/* Strawberry frosting glaze wrapping naturally above the face */}
            <path
              d="M39 94 C41 56 67 38 100 38 C133 38 159 56 161 94 C156 106 146 94 140 104 C133 114 126 98 118 104 C112 108 108 94 100 94 C92 94 88 108 82 104 C74 98 67 114 60 104 C54 94 44 106 39 94 Z"
              fill={BLUSH}
              stroke={STROKE}
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            {/* Inner hole outline ring (extra width compensates for mask clipping half the stroke) */}
            <circle cx="100" cy="96" r="21.2" fill="none" stroke={STROKE} strokeWidth="6.2" />

            {/* Frosting sheen */}
            <path d="M57 74 C63 60 76 52 88 51" stroke={CREAM_HI} strokeWidth="5" strokeLinecap="round" opacity="0.8" />

            {/* Playful tidy sprinkles */}
            <rect x="65" y="64" width="12" height="5" rx="2.5" fill="#C7D6B0" transform="rotate(-32 71 66)" stroke={STROKE} strokeWidth="1.6" />
            <rect x="115" y="55" width="12" height="5" rx="2.5" fill="#F8E7C4" transform="rotate(24 121 57)" stroke={STROKE} strokeWidth="1.6" />
            <rect x="134" y="79" width="11" height="5" rx="2.5" fill="#D99A5B" transform="rotate(-18 139 81)" stroke={STROKE} strokeWidth="1.6" />
            <rect x="52" y="88" width="10" height="4.5" rx="2.2" fill="#FFFBF2" transform="rotate(34 57 90)" stroke={STROKE} strokeWidth="1.6" />

            {/* Happy goofy face resting cleanly inside the plush lower dough ring */}
            <CuteFace
              cx={100}
              cy={138}
              eyeGap={19}
              eyeRadius={4.8}
              cheekGap={8}
              cheekRx={7.5}
              cheekRy={4.5}
              blink={blink}
              mood="goofy"
              bites={bites}
            />
          </g>
        )}

        {id === 8 && (
          /* 8. Baklava — The Wise Honey */
          <g>
            {/* Warm cream plate */}
            <ellipse cx="100" cy="162" rx="70" ry="12" fill="#F8E7C4" stroke={STROKE} strokeWidth="3.8" />

            {/* Plump front-facing layered phyllo block */}
            <rect x="42" y="96" width="116" height="62" rx="12" fill="#E3B372" stroke={STROKE} strokeWidth="4.2" />
            {/* Subtle crisp phyllo edge stripes (keeping center calm for face!) */}
            <line x1="48" y1="112" x2="64" y2="112" stroke="#B67E3F" strokeWidth="3" strokeLinecap="round" />
            <line x1="136" y1="112" x2="152" y2="112" stroke="#B67E3F" strokeWidth="3" strokeLinecap="round" />
            <line x1="48" y1="146" x2="152" y2="146" stroke="#B67E3F" strokeWidth="3" strokeLinecap="round" opacity="0.65" />

            {/* Top golden diamond lid sitting cleanly flush */}
            <path
              d="M100 48 L158 96 L100 112 L42 96 Z"
              fill="#EFC985"
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Crushed pistachio crown */}
            <path
              d="M100 62 L126 83 L100 94 L74 83 Z"
              fill="#C7D6B0"
              stroke={STROKE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <circle cx="92" cy="80" r="2.8" fill="#9EB37E" />
            <circle cx="108" cy="82" r="2.8" fill="#9EB37E" />
            <circle cx="100" cy="72" r="2.4" fill="#9EB37E" />
            <circle cx="100" cy="86" r="2.4" fill="#9EB37E" />

            {/* One cute golden honey drip on top left edge */}
            <path
              d="M66 102 V112 C66 116 71 116 71 112 V103"
              fill="#D99A5B"
              stroke={STROKE}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Serene wise face with zero overlapping lines */}
            <CuteFace cx={100} cy={128} eyeGap={19} cheekGap={8} blink={blink} mood="calm" bites={bites} />
          </g>
        )}

        {id === 9 && (
          /* 9. Marshmallow — The Floating Daydreamer */
          <g>
            {/* Tiny gentle twinkle sparkle */}
            <path
              d="M36 74 L39 65 L42 74 L51 77 L42 80 L39 89 L36 80 L27 77 Z"
              fill="#F8E7C4"
              stroke={STROKE}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <circle cx="160" cy="68" r="4.5" fill={BLUSH} stroke={STROKE} strokeWidth="2.2" />

            {/* Squishy pillowy marshmallow body (seamless single outline, no double rim!) */}
            <path
              d="M48 80 C48 48 152 48 152 80 L154 138 C154 168 46 168 46 138 Z"
              fill={CREAM_HI}
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Soft warm top shading */}
            <path
              d="M64 68 C78 60 122 60 136 68"
              fill="none"
              stroke="#F8E7C4"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* Cozy blush base tint */}
            <path
              d="M58 144 C74 156 126 156 142 144"
              fill="none"
              stroke={BLUSH}
              strokeWidth="7"
              strokeLinecap="round"
              opacity="0.32"
            />

            {/* Sweet sleepy face */}
            <CuteFace cx={100} cy={112} eyeGap={21} cheekGap={9} blink={blink} mood="sleepy" bites={bites} />
          </g>
        )}

        {id === 10 && (
          /* 10. Cheesecake — The Calm Boss */
          <g>
            {/* Warm cream plate */}
            <ellipse cx="100" cy="162" rx="70" ry="12" fill="#F8E7C4" stroke={STROKE} strokeWidth="3.8" />

            {/* Front cream cake block + flush graham cracker crust clipped cleanly */}
            <g clipPath={`url(#${clipId})`}>
              <rect x="42" y="96" width="116" height="66" fill={CREAM_HI} />
              <rect x="42" y="142" width="116" height="20" fill="#CE9861" />
              {/* Gentle strawberry sauce drip peeking off top-left corner */}
              <path
                d="M42 96 H108 C104 106 96 102 92 108 C88 114 82 102 74 110 C68 116 62 100 54 108 C48 114 44 106 42 104 Z"
                fill={BLUSH}
              />
            </g>

            {/* Clean cake front border */}
            <rect x="42" y="96" width="116" height="66" rx="12" fill="none" stroke={STROKE} strokeWidth="4.2" />
            <line x1="44" y1="142" x2="156" y2="142" stroke={STROKE} strokeWidth="2.8" opacity="0.5" />

            {/* Classic angled cheesecake top wedge */}
            <path
              d="M42 98 L128 58 L158 98 Z"
              fill="#F8E7C4"
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Soft glaze highlight along wedge */}
            <path d="M58 91 L120 64" stroke={CREAM_HI} strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />

            {/* Cute crown strawberry seated cleanly on the wedge */}
            <g transform="translate(114 64) rotate(-8)">
              <path d="M-7 -12 L0 -18 L7 -12" fill="#9EB37E" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
              <path
                d="M0 -13 C11 -13 15 -2 10 9 C6 16 -6 16 -10 9 C-15 -2 -11 -13 0 -13 Z"
                fill="#E68A7B"
                stroke={STROKE}
                strokeWidth="3.6"
              />
              <circle cx="-3" cy="-2" r="1.4" fill="#F8E7C4" />
              <circle cx="4" cy="2" r="1.4" fill="#F8E7C4" />
            </g>

            {/* Serene calm face on crisp cream body */}
            <CuteFace cx={100} cy={121} eyeGap={21} cheekGap={9} blink={blink} mood="calm" bites={bites} />
          </g>
        )}

        {id === 11 && (
          /* 11. Brownie — The Cozy Rebel */
          <g>
            {/* Front rich milk-fudge square (warm enough for crisp cocoa eyes!) */}
            <g clipPath={`url(#${clipId})`}>
              <rect x="38" y="88" width="124" height="74" fill="#8D5F4F" />
              {/* Subtle baked bottom shade */}
              <rect x="38" y="148" width="124" height="16" fill="#774C3D" opacity="0.55" />
            </g>
            <rect x="38" y="88" width="124" height="74" rx="14" fill="none" stroke={STROKE} strokeWidth="4.2" />

            {/* Glossy crinkly top trapezoid */}
            <path
              d="M39 90 L60 56 H140 L161 90 Z"
              fill="#A67462"
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Delicate crinkle lines */}
            <path
              d="M68 74 L86 67 L106 75 L126 67"
              fill="none"
              stroke="#C99C8B"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.78"
            />
            <path d="M56 82 L68 64" stroke={CREAM_HI} strokeWidth="3.5" strokeLinecap="round" opacity="0.32" />

            {/* Tiny sweet blush heart centered neatly on top */}
            <path
              d="M100 84 C100 84 91 77 91 72 C91 68 96 67 100 71 C104 67 109 68 109 72 C109 77 100 84 100 84 Z"
              fill={BLUSH}
              stroke={STROKE}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />

            {/* Tidy dark fudge chunks tucked low in the corners */}
            <rect x="49" y="140" width="11" height="9" rx="3" fill={STROKE} opacity="0.42" />
            <rect x="140" y="139" width="11" height="9" rx="3" fill={STROKE} opacity="0.42" />

            {/* Cheeky sweet face popping clearly against warm milk-fudge */}
            <CuteFace
              cx={100}
              cy={120}
              eyeGap={21}
              cheekOpacity={0.95}
              blink={blink}
              mood="cheeky"
              bites={bites}
            />
          </g>
        )}

        {id === 12 && (
          /* 12. Pancake Stack — The Sunshine Builder */
          <g>
            {/* Cream plate */}
            <ellipse cx="100" cy="162" rx="72" ry="12" fill={CREAM_HI} stroke={STROKE} strokeWidth="3.8" />

            {/* Bottom fluffy pancake */}
            <rect x="42" y="130" width="116" height="30" rx="15" fill="#DDA05C" stroke={STROKE} strokeWidth="4" />
            {/* Middle fluffy pancake */}
            <rect x="44" y="106" width="112" height="30" rx="15" fill="#E8B270" stroke={STROKE} strokeWidth="4" />
            {/* Top fluffy pancake */}
            <rect x="46" y="76" width="108" height="34" rx="17" fill="#F2C88B" stroke={STROKE} strokeWidth="4.2" />

            {/* Glossy maple syrup cap framing the face cleanly (NO drips over the eyes!) */}
            <path
              d="M52 84 C60 72 140 72 148 84 C146 96 138 112 132 112 C126 112 128 96 120 96 C110 96 106 102 100 102 C94 102 90 96 80 96 C72 96 72 116 66 116 C60 116 54 96 52 84 Z"
              fill="#C77938"
              stroke={STROKE}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Syrup sheen */}
            <path d="M68 84 C76 80 86 79 94 79" stroke="#F8E7C4" strokeWidth="3.4" strokeLinecap="round" opacity="0.55" />

            {/* Cozy melting butter pat seated neatly on center top */}
            <rect
              x="82"
              y="62"
              width="36"
              height="18"
              rx="6"
              fill="#FFFBF2"
              stroke={STROKE}
              strokeWidth="3.8"
            />
            <path d="M90 68 L108 68" stroke="#F8E7C4" strokeWidth="3.2" strokeLinecap="round" />

            {/* Joyful sunshine face sitting cleanly on the unobstructed middle pancake */}
            <CuteFace
              cx={100}
              cy={124}
              eyeGap={19}
              eyeRadius={4.9}
              cheekGap={8}
              blink={blink}
              mood="happy"
              bites={bites}
            />
          </g>
        )}

        {id === 13 && (
          /* 13. Matcha Roll Cake — The Quiet Aesthetic Icon */
          <g>
            {/* Soft ceramic plate */}
            <ellipse cx="100" cy="164" rx="68" ry="11" fill={CREAM_HI} stroke={STROKE} strokeWidth="3.8" />
            {/* Tiny back matcha sponge body */}
            <ellipse cx="100" cy="112" rx="58" ry="52" fill="#8DA66C" stroke={STROKE} strokeWidth="4.2" />
            {/* Inner soft matcha ring highlight */}
            <ellipse cx="100" cy="112" rx="45" ry="40" fill="#B6C997" stroke={STROKE} strokeWidth="2.4" opacity="0.7" />
            {/* Fluffy cream swirl center */}
            <ellipse cx="100" cy="112" rx="37" ry="33" fill={CREAM_HI} stroke={STROKE} strokeWidth="3.4" />
            {/* Delicate swiss-roll spiral curve */}
            <path
              d="M72 95 C80 78 122 76 128 102 C133 125 110 139 88 134 C72 130 66 113 76 100"
              fill="none"
              stroke="#9EB37E"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Top whipped dollop & tiny green tea leaf */}
            <path
              d="M116 56 C128 50 136 60 124 66 C116 68 112 61 116 56 Z"
              fill="#7A9459"
              stroke={STROKE}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M84 62 C82 48 98 44 104 52 C110 44 124 50 116 64 Z"
              fill={CREAM_HI}
              stroke={STROKE}
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
            {/* Subtle matcha dust dots */}
            <circle cx="62" cy="84" r="2.2" fill="#637A46" opacity="0.6" />
            <circle cx="138" cy="138" r="2.2" fill="#637A46" opacity="0.6" />
            <circle cx="142" cy="88" r="1.8" fill="#637A46" opacity="0.5" />
            <CuteFace
              cx={100}
              cy={113}
              eyeGap={16}
              eyeRadius={4.6}
              cheekGap={7}
              cheekRx={7.2}
              cheekRy={4.2}
              blink={blink}
              mood="calm"
              bites={bites}
            />
          </g>
        )}

        {id === 14 && (
          /* 14. Strawberry Shortcake — The Soft Main Character */
          <g>
            {/* Dainty cream plate */}
            <ellipse cx="100" cy="162" rx="70" ry="12" fill={CREAM_HI} stroke={STROKE} strokeWidth="3.8" />
            {/* Layered sponge cake body */}
            <rect x="42" y="92" width="116" height="68" rx="12" fill="#FBE8C8" stroke={STROKE} strokeWidth="4.2" />
            {/* Middle strawberry cream layer */}
            <rect x="44" y="128" width="112" height="12" fill="#F2B8A8" />
            <rect x="44" y="140" width="112" height="7" fill={CREAM_HI} />
            <line x1="42" y1="128" x2="158" y2="128" stroke={STROKE} strokeWidth="2.8" />
            <line x1="42" y1="147" x2="158" y2="147" stroke={STROKE} strokeWidth="2.8" />
            {/* Soft frosting top wedge with scalloped drips */}
            <path
              d="M42 94 L124 58 L158 94 C150 104 140 94 132 100 C122 106 112 94 100 94 C88 94 78 106 68 100 C60 94 50 104 42 94 Z"
              fill={CREAM_HI}
              stroke={STROKE}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Glossy pink strawberry crown */}
            <path
              d="M84 66 C84 50 100 43 108 46 C116 49 120 62 110 73 C102 80 86 78 84 66 Z"
              fill="#E67A6F"
              stroke={STROKE}
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
            <path d="M97 50 L102 41 L107 49 L115 47 L110 53" fill="#9EB37E" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="95" cy="60" r="1.4" fill="#FFFBF2" opacity="0.85" />
            <circle cx="104" cy="65" r="1.4" fill="#FFFBF2" opacity="0.85" />
            <circle cx="99" cy="70" r="1.2" fill="#FFFBF2" opacity="0.8" />
            {/* Soft main-character face */}
            <CuteFace
              cx={100}
              cy={113}
              eyeGap={19}
              eyeRadius={4.7}
              cheekOpacity={0.95}
              blink={blink}
              mood="happy"
              bites={bites}
            />
          </g>
        )}

        {id === 15 && (
          /* 15. Croissant — The Flaky Perfectionist */
          <g>
            <ellipse cx="100" cy="158" rx="64" ry="11" fill="#4A2F27" opacity="0.11" />
            {/* Curved golden croissant silhouette */}
            <path
              d="M36 132 C34 90 62 66 100 66 C138 66 166 90 164 132 C164 148 150 154 140 146 C130 138 118 134 100 134 C82 134 70 138 60 146 C50 154 36 148 36 132 Z"
              fill="#E3A864"
              stroke={STROKE}
              strokeWidth="4.4"
              strokeLinejoin="round"
            />
            {/* Flaky golden segment folds */}
            <path d="M62 78 C58 98 58 118 66 140" stroke={STROKE} strokeWidth="3.4" strokeLinecap="round" opacity="0.7" fill="none" />
            <path d="M138 78 C142 98 142 118 134 140" stroke={STROKE} strokeWidth="3.4" strokeLinecap="round" opacity="0.7" fill="none" />
            {/* Bright toasted center puff */}
            <path
              d="M72 72 C82 65 118 65 128 72 C133 88 131 112 125 134 C112 132 88 132 75 134 C69 112 67 88 72 72 Z"
              fill="#F0BC76"
              stroke={STROKE}
              strokeWidth="3"
              opacity="0.78"
            />
            {/* Butter sheen highlights */}
            <path d="M84 78 Q100 72 116 78" stroke="#FFFBF2" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" fill="none" />
            <path d="M48 106 Q52 96 58 90" stroke="#FFFBF2" strokeWidth="2.8" strokeLinecap="round" opacity="0.55" fill="none" />
            <CuteFace
              cx={100}
              cy={106}
              eyeGap={18}
              eyeRadius={4.7}
              cheekGap={7.5}
              blink={blink}
              mood="calm"
              bites={bites}
            />
          </g>
        )}

        {id === 16 && (
          /* 16. Churros — The Spontaneous Side-Quest */
          <g>
            <ellipse cx="100" cy="162" rx="64" ry="11" fill="#4A2F27" opacity="0.11" />
            {/* Left leaning crispy churro */}
            <g transform="rotate(-11 72 108)">
              <rect x="52" y="54" width="38" height="106" rx="16" fill="#DC9A5C" stroke={STROKE} strokeWidth="4.2" />
              <line x1="63" y1="62" x2="63" y2="148" stroke="#B66B36" strokeWidth="3" strokeLinecap="round" />
              <line x1="79" y1="62" x2="79" y2="148" stroke="#F6D09E" strokeWidth="2.6" strokeLinecap="round" opacity="0.78" />
            </g>
            {/* Right leaning crispy churro */}
            <g transform="rotate(11 128 108)">
              <rect x="110" y="56" width="38" height="104" rx="16" fill="#E3A468" stroke={STROKE} strokeWidth="4.2" />
              <line x1="121" y1="64" x2="121" y2="148" stroke="#B66B36" strokeWidth="3" strokeLinecap="round" />
              <line x1="137" y1="64" x2="137" y2="148" stroke="#F6D09E" strokeWidth="2.6" strokeLinecap="round" opacity="0.78" />
            </g>
            {/* Cinnamon-sugar sparkles */}
            <circle cx="52" cy="78" r="2.2" fill="#FFFBF2" stroke={STROKE} strokeWidth="1" />
            <circle cx="150" cy="84" r="2.4" fill="#FFFBF2" stroke={STROKE} strokeWidth="1" />
            <circle cx="98" cy="72" r="2.5" fill="#E5B26B" stroke={STROKE} strokeWidth="1" />
            {/* Cute shared dipping cocoa cup up front! */}
            <path
              d="M66 116 H134 L126 156 Q100 162 74 156 Z"
              fill="#7A4C3E"
              stroke={STROKE}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <ellipse cx="100" cy="116" rx="34" ry="8" fill="#59352B" stroke={STROKE} strokeWidth="3.6" />
            <ellipse cx="92" cy="115" rx="9" ry="2.2" fill="#A67462" opacity="0.7" />
            {/* Cheeky grin on the warm cocoa dip */}
            <CuteFace
              cx={100}
              cy={136}
              eyeGap={13}
              eyeRadius={3.8}
              cheekGap={6.5}
              cheekRx={6}
              cheekRy={3.5}
              cheekOpacity={0.9}
              blink={blink}
              mood="goofy"
              bites={bites}
            />
          </g>
        )}

        {id === 17 && (
          /* 17. Midnight Waffle — Secret Menu Legend */
          <g>
            {/* Starry lavender shadow */}
            <ellipse cx="100" cy="164" rx="64" ry="11" fill="#564270" opacity="0.18" />
            {/* Rounded square dark-cocoa midnight waffle */}
            <rect x="44" y="58" width="112" height="102" rx="22" fill="#6D5783" stroke={STROKE} strokeWidth="4.4" />
            {/* Cozy waffle pockets grid */}
            <g fill="#534069" opacity="0.82">
              <rect x="58" y="72" width="18" height="16" rx="4" />
              <rect x="91" y="72" width="18" height="16" rx="4" />
              <rect x="124" y="72" width="18" height="16" rx="4" />
              <rect x="58" y="132" width="18" height="16" rx="4" />
              <rect x="91" y="132" width="18" height="16" rx="4" />
              <rect x="124" y="132" width="18" height="16" rx="4" />
            </g>
            {/* Cream crescent moon pat on top center */}
            <path
              d="M100 42 C87 42 78 51 78 62 C78 72 88 79 100 79 C91 74 88 64 93 55 C95 50 100 46 108 45 C106 43 103 42 100 42 Z"
              fill="#F8E7C4"
              stroke={STROKE}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Floating golden sugar stars */}
            <path d="M128 46 L131 53 L138 56 L131 59 L128 66 L125 59 L118 56 L125 53 Z" fill="#F2C87B" stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
            <circle cx="64" cy="54" r="3.6" fill="#F2C87B" stroke={STROKE} strokeWidth="1.8" />
            <circle cx="144" cy="96" r="2.6" fill="#FFFBF2" opacity="0.88" />
            <circle cx="56" cy="108" r="2.4" fill="#FFFBF2" opacity="0.82" />
            {/* Tiny warm face band for high readability */}
            <rect x="60" y="96" width="80" height="32" rx="14" fill="#8C74A3" opacity="0.92" />
            <CuteFace
              cx={100}
              cy={110}
              eyeGap={19}
              eyeRadius={4.8}
              cheekOpacity={0.95}
              blink={blink}
              mood="cheeky"
              bites={bites}
            />
          </g>
        )}

        {/* User-tossed sprinkles fall onto exact valid surface spots (clipped for bites/donut hole only on settled PNGs) */}
        {tossedSprinkles.length > 0 && (
          <g clipPath={hasCutoutBites ? `url(#${sprinkleClipId})` : undefined} aria-hidden="true">
            {tossedSprinkles.map((s) => {
              const zone = SPRINKLE_BOUNDS[id];
              const sx = zone.x + s.u * zone.w;
              const sy = zone.y + s.v * zone.h;
              const fill =
                s.colorIndex !== undefined ? getSprinkleColor(s.colorIndex, dark) : s.color;
              const stroke = dark ? DARK_SPRINKLE_STROKE : STROKE;
              const shape = pickSprinkleShape(s.id, dark);
              const animStyle = {
                ['--sx0' as string]: `${(s.swayX ?? 0).toFixed(1)}px`,
                ['--sy0' as string]: `${(-(s.dropY ?? 72)).toFixed(1)}px`,
                ['--sr0' as string]: `${s.spinStart ?? -95}deg`,
                ['--sr1' as string]: `${(s.id % 2 === 0 ? 12 : -12)}deg`,
                ['--sr2' as string]: `${(s.id % 2 === 0 ? -6 : 6)}deg`,
                ['--sdelay' as string]: `${s.delayMs ?? 0}ms`,
                ['--sdur' as string]: '540ms',
                transformBox: 'fill-box' as const,
                transformOrigin: 'center center',
              };
              const shadowStyle = {
                ['--sdelay' as string]: `${s.delayMs ?? 0}ms`,
                ['--sdur' as string]: '540ms',
                transformBox: 'fill-box' as const,
                transformOrigin: 'center center',
              };

              return (
                <g key={s.id} transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`}>
                  {/* Tiny soft shadow sitting right on the frosting */}
                  <ellipse
                    cx="0"
                    cy={shape === 'pearl' ? 2.1 : 1.7}
                    rx={shape === 'pearl' ? 3.2 : shape === 'star' ? 3.8 : 5.2}
                    ry={shape === 'pearl' ? 1.5 : 1.7}
                    fill={dark ? '#050811' : STROKE}
                    className="animate-sprinkle-shadow"
                    style={shadowStyle}
                  />
                  {/* Gravity-falling animated wrapper */}
                  <g className="animate-sprinkle-toss" style={animStyle}>
                    <g transform={`rotate(${s.rotate})`}>
                      {shape === 'star' ? (
                        <path
                          d="M0 -5.6 L1.5 -1.6 L5.6 0 L1.5 1.6 L0 5.6 L-1.5 1.6 L-5.6 0 L-1.5 -1.6 Z"
                          fill={fill}
                          stroke={stroke}
                          strokeWidth="1.25"
                          strokeLinejoin="round"
                        />
                      ) : shape === 'pearl' ? (
                        <>
                          <circle
                            cx="0"
                            cy="0"
                            r="3.2"
                            fill={fill}
                            stroke={stroke}
                            strokeWidth="1.35"
                          />
                          <circle
                            cx="-1.05"
                            cy="-1.05"
                            r="0.95"
                            fill={dark ? '#E8ECF5' : '#FFFBF2'}
                            opacity={dark ? 0.72 : 0.68}
                          />
                        </>
                      ) : (
                        <>
                          <rect
                            x="-5.6"
                            y="-2.4"
                            width="11.2"
                            height="4.8"
                            rx="2.4"
                            fill={fill}
                            stroke={stroke}
                            strokeWidth="1.35"
                          />
                          <line
                            x1="-3.1"
                            y1="-0.9"
                            x2="2.6"
                            y2="-0.9"
                            stroke={dark ? '#E8ECF5' : '#FFFBF2'}
                            strokeWidth="1.15"
                            strokeLinecap="round"
                            opacity={dark ? 0.48 : 0.45}
                          />
                        </>
                      )}
                    </g>
                  </g>
                </g>
              );
            })}
          </g>
        )}
        {/* Seamless exposed interior crumb cross-section & crisp scalloped tooth outline */}
        {hasCutoutBites && (
          <g clipPath={`url(#${bodyClipId})`} aria-hidden="true">
            {/* Soft inner shading edge separating crumb from light frostings/fillings */}
            {activeBites.map((cluster, cIdx) => (
              <g key={`shade-${cIdx}`} opacity="0.28">
                {renderBiteTeeth(cluster, 11.4, crumbPalette.speck)}
              </g>
            ))}
            {/* Exposed interior sponge/dough/fudge crumb band */}
            {activeBites.map((cluster, cIdx) => (
              <g key={`crumb-${cIdx}`}>{renderBiteTeeth(cluster, 9.2, crumbPalette.fill)}</g>
            ))}
            {/* Tiny interior crumb pores */}
            {activeBites.map((cluster, cIdx) => (
              <g key={`speck-${cIdx}`}>{renderBiteCrumbSpecks(cluster, crumbPalette.speck)}</g>
            ))}
            {/* Crisp scalloped cocoa outline matching the dessert line weight (zero internal seams) */}
            {activeBites.map((cluster, cIdx) => (
              <g key={`edge-${cIdx}`}>{renderBiteTeeth(cluster, 2.8, STROKE)}</g>
            ))}
          </g>
        )}
      </g>

      {/* Cute settled crumbs resting on the plate/shadow after taking bites */}
      {bites > 0 && (
        <g aria-hidden="true">
          {SETTLED_CRUMBS.filter((c) => bites >= c.minBite).map((c, idx) => (
            <circle
              key={idx}
              cx={c.cx}
              cy={c.cy}
              r={c.r}
              fill={c.speck ? crumbPalette.speck : crumbPalette.fill}
              stroke={STROKE}
              strokeWidth="1.35"
            />
          ))}
        </g>
      )}
    </svg>
    </SleepyContext.Provider>
  );
}
