import QRCode from 'qrcode';
import { RECEIPT_EXTRAS, getFriendVerdict, type FriendVerdict } from '../data/bakeryExtras';
import { DESSERT_CARD_THEMES, type CornerMotifKind, type DessertCardTheme } from '../data/dessertThemes';
import { DESSERTS, getDessertSlug, type Dessert, type QuizMode } from '../data/quizData';
import {
  DRINK_SVG_MARKUP,
  TOPPING_SVG_MARKUP,
  type DrinkId,
  type ToppingId,
} from '../components/PairingArt';
import type { HatId } from './stickerBook';

/**
 * Live public domain stamped subtly onto downloaded Postcard & Bakery Receipt PNGs.
 */
export const SHARE_SITE_URL = 'suntoupsbakery.netlify.app';
export const SHARE_SITE_LINK = 'https://suntoupsbakery.netlify.app';

export type ExportLang = 'en' | 'ar';

export function buildChallengeUrl(dessert: Dessert): string {
  return `${SHARE_SITE_LINK}/?from=${getDessertSlug(dessert.id)}`;
}

/** Localized strings used directly on exported PNG cards (Postcard, Receipt, Match). */
function getExportLabels(lang: ExportLang) {
  if (lang === 'ar') {
    return {
      bakeryUpper: 'مخبز سانتوب',
      kickerCozy: 'أي حلوى أنت؟',
      kickerChaotic: 'أي حلوى أنت؟ · الوضع الفوضوي',
      kickerSecret: 'انفتحت القائمة السرية',
      ribbonDefaultCozy: 'طازجة من المخبز!',
      ribbonDefaultChaotic: 'طلب فوضوي طازج!',
      ribbonDefaultSecret: 'طلب منتصف الليل السري!',
      ribbonNamedCozy: (name: string) => `مخبوزة خصيصاً لـ ${name}!`,
      ribbonNamedChaotic: (name: string) => `طلب فوضوي لـ ${name}!`,
      fluffiness: 'الهشاشة',
      chaosLevel: 'مستوى الفوضى',
      bestTime: 'أفضل وقت',
      statSweetness: 'الحلاوة',
      statSpice: 'البهار',
      statFluff: 'النعومة',
      statChaos: 'الفوضى',
      superpower: 'القوة الخارقة',
      weakness: 'نقطة الضعف',
      orderDrink: 'مشروب المقهى',
      orderSong: 'جو الأغنية',
      orderWeather: 'الطقس المثالي',
      orderRedFlag: 'العلامة الحمراء',
      bestFriend: 'أفضل صديق حلو',
      bakeryRival: 'منافس المخبز',
      stampCozy: '© 2026 M&M · مخبوزة مع سانتوب',
      stampChaotic: '© 2026 M&M · محمّصة مع سانتوب',
      stampSleepy: '© 2026 M&M · أحلام سعيدة مع سانتوب',
      chaosStampTop: 'فوضى',
      chaosStampBottom: 'معتمدة',
      scanToPlay: 'امسح للعب',
      receiptCounterCozy: (n: string) => `الركن الدافئ · طلب رقم #${n}`,
      receiptCounterNight: (n: string) => `مخبز منتصف الليل · طلب رقم #${n}`,
      receiptCounterChaotic: (n: string) => `الركن الفوضوي · طلب رقم #${n}`,
      receiptFor: (name: string) => `باسم: ${name}`,
      receiptRowFluff: '1× الهشاشة',
      receiptRowChaos: '1× طاقة الفوضى',
      receiptRowTime: '1× أفضل وقت',
      receiptRowExtra: (item: string) => `1× ${item}`,
      receiptFree: 'مجاناً',
      receiptNibbles: (b: number) => `${b}× قضمة سرية`,
      receiptCaught: 'انكشفت',
      receiptBestFriend: (name: string) => `أفضل صديق: ${name}`,
      receiptRival: (name: string) => `منافس المخبز: ${name}`,
      receiptNote: (note: string) => `ملاحظة: ${note}`,
      receiptTotalDue: 'الإجمالي المطلوب',
      receiptScan: 'امسح الكود لتخبز توأمك!',
      matchHeader: 'مخبز سانتوب · توافق الطاقة',
      matchSub: 'توافق الطاقة',
      midnightBadge: '★ طبعة مخبز منتصف الليل ★',
      mostLikelyLabel: 'الأكثر احتمالاً أن',
    };
  }
  return {
    bakeryUpper: 'SUNTOUP’S BAKERY',
    kickerCozy: 'Which Dessert Are You?',
    kickerChaotic: 'Which Dessert Are You?  ·  Chaotic mode',
    kickerSecret: 'SECRET MENU UNLOCKED',
    ribbonDefaultCozy: 'Fresh from the bakery!',
    ribbonDefaultChaotic: 'Fresh chaotic order!',
    ribbonDefaultSecret: 'Midnight Secret Order!',
    ribbonNamedCozy: (name: string) => `Baked for ${name}!`,
    ribbonNamedChaotic: (name: string) => `Chaotic order for ${name}!`,
    fluffiness: 'Fluffiness',
    chaosLevel: 'Chaos level',
    bestTime: 'Best time',
    statSweetness: 'Sweetness',
    statSpice: 'Spice',
    statFluff: 'Fluff',
    statChaos: 'Chaos',
    superpower: 'Superpower',
    weakness: 'Weakness',
    orderDrink: 'Café drink',
    orderSong: 'Song vibe',
    orderWeather: 'Ideal weather',
    orderRedFlag: 'Red flag',
    bestFriend: 'Best friend',
    bakeryRival: 'Bakery rival',
    stampCozy: '© 2026 M&M · Baked with Suntoup',
    stampChaotic: '© 2026 M&M · Toasted with Suntoup',
    stampSleepy: '© 2026 M&M · Sweet dreams with Suntoup',
    chaosStampTop: 'CHAOS',
    chaosStampBottom: 'CERTIFIED',
    scanToPlay: 'Scan to play',
    receiptCounterCozy: (n: string) => `COZY COUNTER · ORDER #${n}`,
    receiptCounterNight: (n: string) => `MIDNIGHT BAKERY · ORDER #${n}`,
    receiptCounterChaotic: (n: string) => `CHAOTIC COUNTER · ORDER #${n}`,
    receiptFor: (name: string) => `FOR: ${name.toUpperCase()}`,
    receiptRowFluff: '1x Fluffiness',
    receiptRowChaos: '1x Chaos vibe',
    receiptRowTime: '1x Best time',
    receiptRowExtra: (item: string) => `1x ${item}`,
    receiptFree: 'FREE',
    receiptNibbles: (b: number) => `${b}x Sneaky nibble${b > 1 ? 's' : ''}`,
    receiptCaught: 'CAUGHT',
    receiptBestFriend: (name: string) => `Best friend: ${name}`,
    receiptRival: (name: string) => `Bakery rival: ${name}`,
    receiptNote: (note: string) => `Note: ${note}`,
    receiptTotalDue: 'TOTAL DUE',
    receiptScan: 'Scan to bake your twin!',
    matchHeader: 'SUNTOUP’S BAKERY · VIBE MATCH',
    matchSub: 'vibe match',
    midnightBadge: '★ Midnight Bakery Edition ★',
    mostLikelyLabel: 'MOST LIKELY TO',
  };
}

function getFontFamily(isRtl: boolean, kind: 'display' | 'body'): string {
  if (isRtl) {
    return kind === 'display'
      ? '"Baloo Bhaijaan 2", Fredoka, system-ui, sans-serif'
      : '"Baloo Bhaijaan 2", Nunito, system-ui, sans-serif';
  }
  return kind === 'display'
    ? 'Fredoka, system-ui, sans-serif'
    : 'Nunito, system-ui, sans-serif';
}

async function loadExportFonts(isRtl: boolean): Promise<void> {
  if (!document.fonts) return;
  try {
    await document.fonts.ready;
    if (isRtl) {
      await Promise.all([
        document.fonts.load('700 40px "Baloo Bhaijaan 2"'),
        document.fonts.load('600 22px "Baloo Bhaijaan 2"'),
      ]);
    }
  } catch {
    // Proceed safely with loaded fallback fonts
  }
}

function getSuntoupSealSvg(chaotic: boolean, hat: HatId = 'classic', sleepy = false): string {
  const isGolden = hat === 'golden';
  const isCrown = hat === 'crown';
  const isNightcap = hat === 'nightcap';
  const isSleepy = (sleepy || isNightcap) && !chaotic;

  const hatSvg = isNightcap
    ? `<g>
        <path d="M26 30 C27 14 44 8 56 14 C65 18 70 25 71 33 C66 30 62 28 58 30 Z" fill="#463866" stroke="#241932" stroke-width="2.6" stroke-linejoin="round"/>
        <circle cx="40" cy="19" r="1.7" fill="#E8C98F"/>
        <circle cx="51" cy="17" r="1.4" fill="#E8C98F"/>
        <circle cx="58" cy="23" r="1.3" fill="#DDD0EE"/>
        <rect x="25" y="26" width="36" height="7" rx="3.5" fill="#EAE0D5" stroke="#241932" stroke-width="2.5"/>
        <circle cx="71" cy="34" r="4.6" fill="#EAE0D5" stroke="#241932" stroke-width="2.4"/>
        <circle cx="69.5" cy="32.5" r="1.4" fill="#FFFBF2" opacity="0.8"/>
      </g>`
    : isCrown
      ? `<g>
          <path d="M28 29 L29 14 L38 22 L44 10 L50 22 L59 14 L60 29 Z" fill="#E67A6F" stroke="#4A2F27" stroke-width="2.6" stroke-linejoin="round"/>
          <circle cx="44" cy="11" r="2.6" fill="#9EB37E" stroke="#4A2F27" stroke-width="1.8"/>
          <circle cx="38" cy="24" r="1.4" fill="#FFFBF2"/>
          <circle cx="50" cy="24" r="1.4" fill="#FFFBF2"/>
          <rect x="30" y="25" width="28" height="5.5" rx="2.75" fill="#F8E7C4" stroke="#4A2F27" stroke-width="2.4"/>
        </g>`
      : `<g>
          <path d="M31 28 C26 24 27 16 34 15 C36 9 43 8 44 12 C45 8 52 9 54 15 C61 16 62 24 57 28 Z" fill="${isGolden ? '#F2C87B' : '#FFFBF2'}" stroke="#4A2F27" stroke-width="2.8" stroke-linejoin="round"/>
          <rect x="33" y="25" width="22" height="6" rx="3" fill="${isGolden ? '#D99A5B' : chaotic ? '#F2B8A8' : '#F8E7C4'}" stroke="#4A2F27" stroke-width="2.6"/>
          ${isGolden ? '<path d="M40 16 L43 13 L46 16" stroke="#FFFBF2" stroke-width="2" stroke-linecap="round"/>' : ''}
        </g>`;

  const eyesSvg = chaotic
    ? `<circle cx="34" cy="48" r="5" fill="#FFFBF2" stroke="#4A2F27" stroke-width="2.4"/><circle cx="34" cy="48" r="2" fill="#4A2F27"/>
       <circle cx="54" cy="48" r="5" fill="#FFFBF2" stroke="#4A2F27" stroke-width="2.4"/><circle cx="54" cy="48" r="2" fill="#4A2F27"/>`
    : isSleepy
      ? `<path d="M29.5 48.5 Q34 52 38.5 48.5" stroke="#4A2F27" stroke-width="2.7" stroke-linecap="round" fill="none"/>
         <path d="M49.5 48.5 Q54 52 58.5 48.5" stroke="#4A2F27" stroke-width="2.7" stroke-linecap="round" fill="none"/>
         <path d="M68 22 A8 8 0 1 0 72 34 A6 6 0 1 1 68 22 Z" fill="#E8C98F" stroke="#4A2F27" stroke-width="1.7" stroke-linejoin="round"/>`
      : `<circle cx="34" cy="48" r="3.4" fill="#4A2F27"/><circle cx="32.9" cy="46.9" r="1.2" fill="#FFFBF2"/>
         <circle cx="54" cy="48" r="3.4" fill="#4A2F27"/><circle cx="52.9" cy="46.9" r="1.2" fill="#FFFBF2"/>`;

  const mouthSvg = chaotic
    ? `<ellipse cx="44" cy="59" rx="3.2" ry="3.6" fill="#4A2F27"/>`
    : `<path d="M39.5 57.5 Q42 60.5 44 57.5 Q46 60.5 48.5 57.5" fill="none" stroke="#4A2F27" stroke-width="2.1" stroke-linecap="round"/>`;

  const chaosDecor = chaotic
    ? `<path d="M66 36 C69.5 41.5 69.5 44.5 66 44.5 C62.5 44.5 62.5 41.5 66 36 Z" fill="#C7D6B0" stroke="#4A2F27" stroke-width="1.8"/>
       <path d="M13 18 L17 24 M19 14 L20 21" stroke="#B85A43" stroke-width="2.6" stroke-linecap="round"/>`
    : '';

  const shadesSvg =
    hat === 'sunglasses'
      ? `<g>
          <rect x="26" y="42" width="14" height="10" rx="4" fill="#4A2F27" stroke="#4A2F27" stroke-width="1.5"/>
          <rect x="48" y="42" width="14" height="10" rx="4" fill="#4A2F27" stroke="#4A2F27" stroke-width="1.5"/>
          <line x1="40" y1="45" x2="48" y2="45" stroke="#4A2F27" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="29" y1="45" x2="34" y2="49" stroke="#FFFBF2" stroke-width="1.5" stroke-linecap="round" opacity="0.55"/>
          <line x1="51" y1="45" x2="56" y2="49" stroke="#FFFBF2" stroke-width="1.5" stroke-linecap="round" opacity="0.55"/>
        </g>`
      : '';

  const bowtieSvg =
    hat === 'bowtie'
      ? `<g>
          <path d="M44 63 L34 58 L34 68 Z" fill="#E68A7B" stroke="#4A2F27" stroke-width="2" stroke-linejoin="round"/>
          <path d="M44 63 L54 58 L54 68 Z" fill="#E68A7B" stroke="#4A2F27" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="44" cy="63" r="3" fill="#FFFBF2" stroke="#4A2F27" stroke-width="1.8"/>
        </g>`
      : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="88" height="88" viewBox="0 0 88 88" fill="none">
    <rect x="8" y="68" width="12" height="7" rx="3.5" fill="#D99A5B" stroke="#4A2F27" stroke-width="2.8"/>
    <rect x="68" y="68" width="12" height="7" rx="3.5" fill="#D99A5B" stroke="#4A2F27" stroke-width="2.8"/>
    <rect x="18" y="65" width="52" height="13" rx="5" fill="#E9C393" stroke="#4A2F27" stroke-width="3"/>
    <path d="M66 64 C77 62 79 49 71 46 C67 45 66 50 69 52" stroke="#4A2F27" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M66 64 C77 62 79 49 71 46 C67 45 66 50 69 52" stroke="#F3B77B" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M24 41 L20 22 Q20 19 24 21 L36 31 Z" fill="#F3B77B" stroke="#4A2F27" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M25 36 L24 26 L31 32 Z" fill="#F2B8A8"/>
    <path d="M64 41 L68 22 Q68 19 64 21 L52 31 Z" fill="#F3B77B" stroke="#4A2F27" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M63 36 L64 26 L57 32 Z" fill="#F2B8A8"/>
    <path d="M20 54 C20 35 30 28 44 28 C58 28 68 35 68 54 C68 65 62 69 44 69 C26 69 20 65 20 54 Z" fill="#F3B77B" stroke="#4A2F27" stroke-width="3.2"/>
    <ellipse cx="44" cy="57" rx="14" ry="8.5" fill="#FFFBF2"/>
    <path d="M39 30 V35 M44 29 V36 M49 30 V35" stroke="#D98B4E" stroke-width="2.6" stroke-linecap="round"/>
    <g${chaotic ? ' transform="rotate(-13 44 27)"' : ''}>${hatSvg}</g>
    ${chaosDecor}
    <ellipse cx="27" cy="54" rx="5.2" ry="3.2" fill="#F2B8A8" opacity="0.9"/>
    <ellipse cx="61" cy="54" rx="5.2" ry="3.2" fill="#F2B8A8" opacity="0.9"/>
    ${eyesSvg}
    <path d="M42.2 53 L45.8 53 L44 55.2 Z" fill="#E68A7B" stroke="#4A2F27" stroke-width="1.2" stroke-linejoin="round"/>
    ${mouthSvg}
    ${shadesSvg}
    ${bowtieSvg}
    <ellipse cx="32" cy="67" rx="5.5" ry="4" fill="#FFFBF2" stroke="#4A2F27" stroke-width="2.6"/>
    <ellipse cx="56" cy="67" rx="5.5" ry="4" fill="#FFFBF2" stroke="#4A2F27" stroke-width="2.6"/>
  </svg>`;
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  fill: string,
  alpha = 1
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(cx, cy - size);
  ctx.lineTo(cx + size * 0.28, cy - size * 0.28);
  ctx.lineTo(cx + size, cy);
  ctx.lineTo(cx + size * 0.28, cy + size * 0.28);
  ctx.lineTo(cx, cy + size);
  ctx.lineTo(cx - size * 0.28, cy + size * 0.28);
  ctx.lineTo(cx - size, cy);
  ctx.lineTo(cx - size * 0.28, cy - size * 0.28);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawNightStarsAndMoon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.save();
  // Soft atmospheric starfield clipped inside the Midnight Bakery card
  const starStep = 120;
  for (let py = y + 54; py < y + h - 40; py += starStep) {
    const rowIdx = Math.floor((py - y) / starStep);
    const shift = rowIdx % 2 === 0 ? 0 : 60;
    for (let px = x + 48 + shift; px < x + w - 40; px += starStep) {
      const hash = ((px * 13 + py * 7) % 100) / 100;
      if (hash > 0.62) {
        drawFourPointStar(ctx, px, py, 6 + hash * 5, '#DCBA87', 0.22 + hash * 0.16);
      } else if (hash > 0.34) {
        ctx.fillStyle = hash > 0.48 ? 'rgba(234, 224, 213, 0.22)' : 'rgba(182, 162, 206, 0.24)';
        ctx.beginPath();
        ctx.arc(px + 22, py - 12, 2.2 + hash * 1.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        drawFourPointStar(ctx, px - 10, py + 18, 4.5, '#C89D6C', 0.2);
      }
    }
  }

  // Subtle dainty crescent moon in the upper corner
  const mx = x + 78;
  const my = y + 84;
  ctx.save();
  ctx.globalAlpha = 0.72;
  ctx.fillStyle = '#DFBE86';
  ctx.beginPath();
  ctx.arc(mx, my, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#221A29';
  ctx.beginPath();
  ctx.arc(mx + 8, my - 5, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  drawFourPointStar(ctx, mx + 26, my - 10, 6, '#EAE0D5', 0.55);
  drawFourPointStar(ctx, x + w - 76, y + 76, 8, '#DCBA87', 0.6);
  drawFourPointStar(ctx, x + w - 96, y + 96, 4.5, '#C4AECE', 0.45);
  ctx.restore();
}

function drawChaosCertifiedStamp(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  topLabel: string,
  bottomLabel: string,
  isRtl: boolean,
  dark: boolean,
  radius = 60
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(isRtl ? -0.18 : 0.18);

  const ink = dark ? '#E2907E' : '#B85A43';
  const fillBg = dark ? 'rgba(43, 27, 36, 0.92)' : 'rgba(255, 251, 242, 0.9)';

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = fillBg;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = ink;
  ctx.stroke();

  ctx.beginPath();
  ctx.setLineDash([7, 5]);
  ctx.arc(0, 0, radius - 9, 0, Math.PI * 2);
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = ink;
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = ink;
  ctx.textAlign = 'center';
  const fam = getFontFamily(isRtl, 'display');
  ctx.font = `700 ${Math.round(radius * 0.31)}px ${fam}`;
  ctx.fillText(topLabel, 0, -radius * 0.1);
  ctx.font = `700 ${Math.round(radius * 0.21)}px ${fam}`;
  ctx.fillText(bottomLabel, 0, radius * 0.18);
  ctx.font = `700 ${Math.round(radius * 0.22)}px ${fam}`;
  ctx.fillText('★ ★ ★', 0, radius * 0.48);

  ctx.restore();
}

export interface GeneratedCardPng {
  blob: Blob;
  fileName: string;
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

function triggerBlobDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = fileName;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawHeart(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  fill: string,
  stroke?: string,
  lineWidth = 2.4
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  ctx.moveTo(0, size * 0.65);
  ctx.bezierCurveTo(-size * 1.1, size * 0.05, -size * 1.05, -size * 0.85, 0, -size * 0.28);
  ctx.bezierCurveTo(size * 1.05, -size * 0.85, size * 1.1, size * 0.05, 0, size * 0.65);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
  ctx.restore();
}

function drawCornerMotif(
  ctx: CanvasRenderingContext2D,
  kind: CornerMotifKind,
  cx: number,
  cy: number,
  size: number,
  fill: string,
  dark = false
) {
  if (dark) {
    drawFourPointStar(ctx, cx, cy, size, '#DCBA87', 0.85);
    return;
  }
  ctx.save();
  ctx.translate(cx, cy);
  if (kind === 'heart') {
    drawHeart(ctx, 0, 0, size, fill, '#4A2F27', 2.2);
  } else if (kind === 'star') {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? size * 0.95 : size * 0.45;
      const px = Math.cos(ang) * rad;
      const py = Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = '#4A2F27';
    ctx.lineWidth = 2.2;
    ctx.stroke();
  } else if (kind === 'leaf') {
    ctx.beginPath();
    ctx.moveTo(-size * 0.65, size * 0.65);
    ctx.quadraticCurveTo(-size * 0.65, -size * 0.65, size * 0.7, -size * 0.7);
    ctx.quadraticCurveTo(size * 0.7, size * 0.65, -size * 0.65, size * 0.65);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = '#4A2F27';
    ctx.lineWidth = 2.2;
    ctx.stroke();
  } else if (kind === 'bean') {
    ctx.rotate(-0.45);
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.85, size * 0.58, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = '#4A2F27';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-size * 0.55, 0);
    ctx.quadraticCurveTo(0, size * 0.25, size * 0.55, 0);
    ctx.strokeStyle = '#FFFBF2';
    ctx.lineWidth = 1.8;
    ctx.stroke();
  } else if (kind === 'sparkle') {
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.28, -size * 0.28);
    ctx.lineTo(size, 0);
    ctx.lineTo(size * 0.28, size * 0.28);
    ctx.lineTo(0, size);
    ctx.lineTo(-size * 0.28, size * 0.28);
    ctx.lineTo(-size, 0);
    ctx.lineTo(-size * 0.28, -size * 0.28);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = '#4A2F27';
    ctx.lineWidth = 2.2;
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-size * 0.35, -size * 0.35);
    ctx.lineTo(0, -size * 0.85);
    ctx.lineTo(size * 0.35, -size * 0.35);
    ctx.fillStyle = '#9EB37E';
    ctx.fill();
    ctx.strokeStyle = '#4A2F27';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, size * 0.12, size * 0.65, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = '#4A2F27';
    ctx.lineWidth = 2.2;
    ctx.stroke();
  }
  ctx.restore();
}

function drawCardPattern(
  ctx: CanvasRenderingContext2D,
  theme: DessertCardTheme,
  width: number,
  height: number
) {
  ctx.save();
  if (theme.pattern === 'confetti') {
    for (let py = 92; py < height - 80; py += 76) {
      const shift = Math.floor(py / 76) % 2 === 0 ? 0 : 38;
      for (let px = 88 + shift; px < width - 80; px += 76) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(((px + py) % 60) * 0.05 - 0.5);
        ctx.fillStyle = theme.patternColor;
        drawRoundedRect(ctx, -7, -3, 14, 6, 3);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = 'rgba(255, 251, 242, 0.55)';
        ctx.beginPath();
        ctx.arc(px + 28, py + 24, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (theme.pattern === 'beans') {
    for (let py = 104; py < height - 80; py += 78) {
      const shift = Math.floor(py / 78) % 2 === 0 ? 0 : 39;
      for (let px = 94 + shift; px < width - 80; px += 78) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(shift === 0 ? -0.45 : 0.45);
        ctx.fillStyle = theme.patternColor;
        ctx.beginPath();
        ctx.ellipse(0, 0, 9, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = theme.cardBg;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-5, 0);
        ctx.quadraticCurveTo(0, 2.5, 5, 0);
        ctx.stroke();
        ctx.restore();
      }
    }
  } else if (theme.pattern === 'gingham') {
    ctx.fillStyle = theme.patternColor;
    for (let x = 64; x < width - 64; x += 64) {
      ctx.fillRect(x, 66, 32, height - 136);
    }
    for (let y = 66; y < height - 70; y += 64) {
      ctx.fillRect(64, y, width - 128, 32);
    }
  } else if (theme.pattern === 'diamonds') {
    ctx.strokeStyle = theme.patternColor;
    ctx.lineWidth = 2.6;
    const step = 62;
    for (let py = 66; py < height - 50; py += step) {
      for (let px = 64; px < width - 40; px += step) {
        ctx.beginPath();
        ctx.moveTo(px + step / 2, py);
        ctx.lineTo(px + step, py + step / 2);
        ctx.lineTo(px + step / 2, py + step);
        ctx.lineTo(px, py + step / 2);
        ctx.closePath();
        ctx.stroke();
      }
    }
  } else if (theme.pattern === 'chips') {
    ctx.fillStyle = theme.patternColor;
    for (let py = 100; py < height - 80; py += 74) {
      const shift = Math.floor(py / 74) % 2 === 0 ? 0 : 37;
      for (let px = 94 + shift; px < width - 80; px += 74) {
        ctx.beginPath();
        ctx.arc(px, py, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(px + 28, py + 28, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (theme.pattern === 'stripes') {
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.rotate(-0.55);
    ctx.fillStyle = theme.patternColor;
    for (let sx = -950; sx < 950; sx += 54) {
      ctx.fillRect(sx, -950, 22, 1900);
    }
    ctx.restore();
  } else if (theme.pattern === 'sparkles') {
    for (let py = 102; py < height - 80; py += 82) {
      const shift = Math.floor(py / 82) % 2 === 0 ? 0 : 41;
      for (let px = 96 + shift; px < width - 80; px += 82) {
        drawFourPointStar(
          ctx,
          px,
          py,
          9,
          shift === 0 ? theme.patternColor : 'rgba(255, 251, 242, 0.72)'
        );
      }
    }
  } else if (theme.pattern === 'hearts') {
    for (let py = 104; py < height - 80; py += 80) {
      const shift = Math.floor(py / 80) % 2 === 0 ? 0 : 40;
      for (let px = 98 + shift; px < width - 80; px += 80) {
        drawHeart(ctx, px, py, 9, theme.patternColor);
      }
    }
  } else if (theme.pattern === 'waves') {
    ctx.strokeStyle = theme.patternColor;
    ctx.lineWidth = 5;
    for (let py = 92; py < height - 76; py += 58) {
      ctx.beginPath();
      for (let px = 64; px < width - 64; px += 64) {
        ctx.moveTo(px, py);
        ctx.quadraticCurveTo(px + 16, py - 12, px + 32, py);
        ctx.quadraticCurveTo(px + 48, py + 12, px + 64, py);
      }
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawScallopedDoily(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  baseRadius: number,
  accentStroke: string,
  scallops = 20,
  fillColor = '#FFFBF2',
  darkGlow = false
) {
  ctx.save();
  if (darkGlow) {
    const grad = ctx.createRadialGradient(cx, cy, baseRadius * 0.4, cx, cy, baseRadius + 46);
    grad.addColorStop(0, 'rgba(220, 186, 135, 0.24)');
    grad.addColorStop(1, 'rgba(220, 186, 135, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, baseRadius + 46, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = fillColor;
  for (let i = 0; i < scallops; i++) {
    const angle = (i / scallops) * Math.PI * 2;
    const sx = cx + Math.cos(angle) * (baseRadius - 8);
    const sy = cy + Math.sin(angle) * (baseRadius - 8);
    ctx.beginPath();
    ctx.arc(sx, sy, 26, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(cx, cy, baseRadius - 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.setLineDash([7, 9]);
  ctx.lineWidth = 3;
  ctx.strokeStyle = accentStroke;
  ctx.arc(cx, cy, baseRadius - 20, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function loadSvgElementToImage(svgEl: SVGSVGElement, size = 420): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const clone = svgEl.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', String(size));
    clone.setAttribute('height', String(size));
    const serialized = new XMLSerializer().serializeToString(clone);
    const blob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

function drawSvgMarkup(
  ctx: CanvasRenderingContext2D,
  svgMarkup: string,
  x: number,
  y: number,
  w: number,
  h: number
): Promise<void> {
  return new Promise((resolve) => {
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, x, y, w, h);
      URL.revokeObjectURL(url);
      resolve();
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve();
    };
    img.src = url;
  });
}

export interface ExportCardOptions {
  dessert: Dessert;
  mode: QuizMode;
  lang?: ExportLang;
  dark?: boolean;
  playerName?: string;
  friendName?: string;
  rivalName?: string;
  mostLikelyTo?: string;
  drink?: DrinkId;
  toppings?: ToppingId[];
  hat?: HatId;
  dessertSvgEl: SVGSVGElement | null;
  friendSvgEl?: SVGSVGElement | null;
  rivalSvgEl?: SVGSVGElement | null;
  /** Only enabled for Share so Save card stays clean and QR-free. */
  includeQr?: boolean;
}

/**
 * Builds the collectible opaque PNG bakery postcard as a Blob for sharing or download.
 * Supports English/Arabic (RTL with Baloo Bhaijaan 2) and cozy Midnight Bakery dark edition.
 */
export async function buildResultCardPngBlob({
  dessert,
  mode,
  lang = 'en',
  dark = false,
  playerName = '',
  friendName,
  rivalName,
  mostLikelyTo = '',
  drink = 'none',
  toppings = [],
  hat = 'classic',
  dessertSvgEl,
  friendSvgEl = null,
  rivalSvgEl = null,
  includeQr = false,
}: ExportCardOptions): Promise<GeneratedCardPng | null> {
  try {
    const isRtl = lang === 'ar';
    const isChaotic = mode === 'chaotic';
    const labels = getExportLabels(lang);
    const displayFont = getFontFamily(isRtl, 'display');
    const bodyFont = getFontFamily(isRtl, 'body');

    await loadExportFonts(isRtl);

    const cleanName = playerName.trim().slice(0, 24);
    const cleanMostLikely = mostLikelyTo.trim();
    const yOff = cleanMostLikely ? 88 : 0;
    const width = 1080;
    const height = (includeQr ? 1634 : 1586) + yOff;
    const offsetX = 40;
    const offsetY = 42;
    const exportWidth = 1000;
    const exportHeight = (includeQr ? 1548 : 1500) + yOff;

    const canvas = document.createElement('canvas');
    canvas.width = exportWidth;
    canvas.height = exportHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    if ('direction' in ctx) {
      ctx.direction = isRtl ? 'rtl' : 'ltr';
    }

    const resolvedFriendName = friendName ?? DESSERTS[dessert.bestFriendId].name;
    const resolvedRivalName = rivalName ?? DESSERTS[dessert.rivalId].name;
    const theme = DESSERT_CARD_THEMES[dessert.id];

    // Cohesive surface & ink tokens (light pastel vs deep velvet Midnight Bakery)
    const outerBg = dark
      ? isChaotic
        ? '#1A1118'
        : '#15101A'
      : isChaotic
        ? '#FCE9DC'
        : '#FFF6E9';
    const cardBg = dark ? (isChaotic ? '#281C26' : '#221A29') : theme.cardBg;
    const cardBorder = dark ? '#D5AF78' : '#4A2F27';
    const dashColor = dark ? 'rgba(213, 175, 120, 0.42)' : theme.frameDash;
    const panelBg = dark ? '#2D2335' : '#FFFBF2';
    const panelBorder = dark ? 'rgba(213, 175, 120, 0.25)' : 'rgba(74, 47, 39, 0.22)';
    const inkPrimary = dark ? '#EAE0D5' : '#4A2F27';
    const inkMuted = dark ? '#B8A49B' : '#6C4B40';
    const accentGold = dark ? '#DCBA87' : theme.titleColor;
    const ribbonBg = dark ? '#382B40' : theme.ribbonBg;
    const ribbonTail = dark ? '#2A2031' : theme.ribbonTail;
    const doilyFill = dark ? '#E4D3BE' : '#FFFBF2';
    const doilyDash = dark ? '#C89D6C' : theme.accentStroke;
    const trackBg = dark ? '#1B1421' : theme.cardBg;
    const superpowerBg = dark ? '#253126' : theme.superpowerBg;
    const weaknessBg = dark ? '#3A232A' : theme.weaknessBg;
    const qrFrameFill = dark ? '#E8D8C2' : theme.ribbonBg;
    const qrInk = dark ? '#2A1C16' : theme.titleColor;
    const qrLight = dark ? '#E8D8C2' : '#FFFBF2';

    // Fill entire canvas solidly (Instagram flattens transparent PNG pixels to black)
    ctx.fillStyle = outerBg;
    ctx.fillRect(0, 0, exportWidth, exportHeight);
    ctx.save();
    ctx.translate(-offsetX, -offsetY);

    // Main rounded postcard with gentle drop shadow
    ctx.save();
    ctx.shadowColor = dark ? 'rgba(4, 2, 8, 0.55)' : 'rgba(74, 47, 39, 0.14)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    drawRoundedRect(ctx, 64, 66, width - 128, height - 136, 56);
    ctx.fillStyle = cardBg;
    ctx.fill();
    ctx.restore();

    ctx.save();
    drawRoundedRect(ctx, 64, 66, width - 128, height - 136, 56);
    ctx.clip();
    if (dark) {
      drawNightStarsAndMoon(ctx, 64, 66, width - 128, height - 136);
    } else {
      drawCardPattern(ctx, theme, width, height);
    }
    ctx.restore();

    drawRoundedRect(ctx, 64, 66, width - 128, height - 136, 56);
    ctx.lineWidth = dark ? 5 : 8;
    ctx.strokeStyle = cardBorder;
    ctx.stroke();

    // Inner dashed gold/pastry-ticket border
    ctx.save();
    drawRoundedRect(ctx, 90, 92, width - 180, height - 188, 40);
    ctx.setLineDash([12, 10]);
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = dashColor;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Symmetrical corner motifs inside frame
    drawCornerMotif(ctx, theme.cornerMotif, 134, 138, 14, theme.cornerLeftColor, dark);
    drawCornerMotif(ctx, theme.cornerMotif, width - 134, 138, 14, theme.cornerRightColor, dark);
    drawCornerMotif(ctx, theme.cornerMotif, 134, height - 142, 12, theme.cornerRightColor, dark);
    drawCornerMotif(ctx, theme.cornerMotif, width - 134, height - 142, 12, theme.cornerLeftColor, dark);

    // Subtle quiz subtitle
    ctx.textAlign = 'center';
    ctx.fillStyle = dark ? '#C8B2A4' : '#6C4B40';
    ctx.font = `700 24px ${bodyFont}`;
    const kickerText = dark && !isChaotic && !dessert.isSecret
      ? `${labels.kickerCozy}  ·  ${labels.midnightBadge}`
      : isChaotic
        ? labels.kickerChaotic
        : dessert.isSecret
          ? labels.kickerSecret
          : labels.kickerCozy;
    ctx.fillText(kickerText, width / 2, 134, width - 310);

    // Personalized ribbon badge
    const ribbonText = cleanName
      ? isChaotic
        ? labels.ribbonNamedChaotic(cleanName)
        : labels.ribbonNamedCozy(cleanName)
      : isChaotic
        ? labels.ribbonDefaultChaotic
        : dessert.isSecret
          ? labels.ribbonDefaultSecret
          : labels.ribbonDefaultCozy;

    ctx.font = `700 32px ${displayFont}`;
    const ribbonTextW = ctx.measureText(ribbonText).width;
    const ribbonW = Math.min(width - 260, Math.max(360, ribbonTextW + 96));
    const ribbonH = 56;
    const ribbonX = (width - ribbonW) / 2;
    const ribbonY = 154;

    // Ribbon notch tails
    ctx.fillStyle = ribbonTail;
    ctx.strokeStyle = cardBorder;
    ctx.lineWidth = dark ? 3.2 : 4;
    ctx.beginPath();
    ctx.moveTo(ribbonX + 18, ribbonY + 12);
    ctx.lineTo(ribbonX - 24, ribbonY + 12);
    ctx.lineTo(ribbonX - 10, ribbonY + ribbonH / 2);
    ctx.lineTo(ribbonX - 24, ribbonY + ribbonH - 12);
    ctx.lineTo(ribbonX + 18, ribbonY + ribbonH - 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(ribbonX + ribbonW - 18, ribbonY + 12);
    ctx.lineTo(ribbonX + ribbonW + 24, ribbonY + 12);
    ctx.lineTo(ribbonX + ribbonW + 10, ribbonY + ribbonH / 2);
    ctx.lineTo(ribbonX + ribbonW + 24, ribbonY + ribbonH - 12);
    ctx.lineTo(ribbonX + ribbonW - 18, ribbonY + ribbonH - 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    drawRoundedRect(ctx, ribbonX, ribbonY, ribbonW, ribbonH, 28);
    ctx.fillStyle = ribbonBg;
    ctx.fill();
    ctx.lineWidth = dark ? 3.4 : 4.5;
    ctx.strokeStyle = cardBorder;
    ctx.stroke();

    ctx.fillStyle = dark ? '#EAE0D5' : '#4A2F27';
    ctx.textAlign = 'center';
    ctx.font = `700 30px ${displayFont}`;
    ctx.fillText(ribbonText, width / 2, ribbonY + 38, ribbonW - 44);

    // Scalloped doily medallion behind dessert (candlelit oat parchment in dark mode!)
    const doilyY = 374;
    drawScallopedDoily(ctx, width / 2, doilyY, 132, doilyDash, 20, doilyFill, dark);

    // Draw hero dessert SVG
    if (dessertSvgEl) {
      try {
        const img = await loadSvgElementToImage(dessertSvgEl, 420);
        ctx.drawImage(img, width / 2 - 132, doilyY - 132, 264, 264);
      } catch {
        // Keep scalloped doily if SVG export fails
      }
    }

    // Selected Café Drink beside the doily
    if (drink !== 'none') {
      await drawSvgMarkup(ctx, DRINK_SVG_MARKUP[drink], width / 2 + 128, doilyY + 26, 98, 98);
    }

    // Selected Extra Toppings around the doily (supports 4 standard + 2 bonus mini-game toppings)
    const toppingSlots = [
      { x: width / 2 - 208, y: doilyY - 94 },
      { x: width / 2 - 216, y: doilyY + 24 },
      { x: width / 2 + 132, y: doilyY - 92 },
      { x: width / 2 - 140, y: doilyY + 86 },
      { x: width / 2 + 58, y: doilyY - 128 },
      { x: width / 2 + 148, y: doilyY - 16 },
    ];
    for (let i = 0; i < toppings.length && i < toppingSlots.length; i++) {
      await drawSvgMarkup(
        ctx,
        TOPPING_SVG_MARKUP[toppings[i]],
        toppingSlots[i].x,
        toppingSlots[i].y,
        74,
        74
      );
    }

    // Decorative sparkle dots around doily
    ctx.fillStyle = dark ? '#DCBA87' : theme.sparkleA;
    ctx.beginPath();
    ctx.arc(width / 2 - 182, doilyY - 62, 6.5, 0, Math.PI * 2);
    ctx.arc(width / 2 + 186, doilyY + 42, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = dark ? '#C4AECE' : theme.sparkleB;
    ctx.beginPath();
    ctx.arc(width / 2 + 180, doilyY - 58, 7.5, 0, Math.PI * 2);
    ctx.arc(width / 2 - 178, doilyY + 52, 6, 0, Math.PI * 2);
    ctx.fill();

    // Dessert name
    ctx.fillStyle = inkPrimary;
    ctx.textAlign = 'center';
    ctx.font = `700 60px ${displayFont}`;
    ctx.fillText(dessert.name, width / 2, 570, width - 220);

    // Title pill underneath dessert name
    ctx.font = `600 30px ${displayFont}`;
    const titleW = Math.min(width - 240, ctx.measureText(dessert.title).width + 64);
    drawRoundedRect(ctx, (width - titleW) / 2, 588, titleW, 50, 25);
    ctx.fillStyle = panelBg;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = panelBorder;
    ctx.stroke();

    ctx.fillStyle = accentGold;
    ctx.fillText(dessert.title, width / 2, 623, titleW - 30);

    // Optional cute "Most likely to..." ribbon right under title pill
    if (cleanMostLikely) {
      const rbX = 166;
      const rbW = width - 332;
      const rbY = 656;
      const rbH = 74;
      ctx.save();
      drawRoundedRect(ctx, rbX, rbY, rbW, rbH, 20);
      ctx.fillStyle = dark ? '#322638' : '#F8E7C4';
      ctx.fill();
      ctx.setLineDash([7, 6]);
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = dark ? 'rgba(213, 175, 120, 0.55)' : 'rgba(74, 47, 39, 0.35)';
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      ctx.textAlign = 'center';
      ctx.fillStyle = accentGold;
      ctx.font = `700 15px ${displayFont}`;
      ctx.fillText(`★ ${labels.mostLikelyLabel} ★`, width / 2, rbY + 26, rbW - 36);

      ctx.fillStyle = inkPrimary;
      ctx.font = `600 22px ${displayFont}`;
      ctx.fillText(cleanMostLikely, width / 2, rbY + 56, rbW - 40);
    }

    // Short cozy summary
    ctx.fillStyle = inkPrimary;
    ctx.font = `600 24px ${bodyFont}`;
    const descLines = wrapText(ctx, dessert.summary, 760);
    descLines.slice(0, 1).forEach((ln) => ctx.fillText(ln, width / 2, 674 + yOff, 790));

    // Three mini Baking Report cards
    const cardGap = 18;
    const trioX = 122;
    const trioW = (width - 244 - cardGap * 2) / 3;
    const trioY = 700 + yOff;
    const trioH = 114;

    const reportItems = [
      { label: labels.fluffiness, value: `${dessert.fluffiness}%`, bar: true },
      { label: labels.chaosLevel, value: dessert.chaosLabel, bar: false },
      { label: labels.bestTime, value: dessert.bestTimeToEat, bar: false },
    ];
    reportItems.forEach((item, idx) => {
      const visualIdx = isRtl ? 2 - idx : idx;
      const cx = trioX + visualIdx * (trioW + cardGap);
      drawRoundedRect(ctx, cx, trioY, trioW, trioH, 22);
      ctx.fillStyle = panelBg;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = panelBorder;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = inkMuted;
      ctx.font = `700 19px ${bodyFont}`;
      ctx.fillText(item.label, cx + trioW / 2, trioY + 32, trioW - 24);

      if (item.bar) {
        ctx.fillStyle = inkPrimary;
        ctx.font = `700 30px ${displayFont}`;
        ctx.fillText(item.value, cx + trioW / 2, trioY + 69);

        const barW = trioW - 54;
        const barX = cx + 27;
        const barY = trioY + 84;
        drawRoundedRect(ctx, barX, barY, barW, 13, 6.5);
        ctx.fillStyle = trackBg;
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = panelBorder;
        ctx.stroke();

        const fillW = Math.max(16, (barW * dessert.fluffiness) / 100);
        const fillStartX = isRtl ? barX + barW - fillW : barX;
        drawRoundedRect(ctx, fillStartX, barY, fillW, 13, 6.5);
        ctx.fillStyle = dark ? '#D5AF78' : theme.barFill;
        ctx.fill();
      } else {
        ctx.fillStyle = inkPrimary;
        ctx.font = `700 20px ${displayFont}`;
        const lines = wrapText(ctx, item.value, trioW - 30).slice(0, 2);
        const startY = lines.length === 1 ? trioY + 72 : trioY + 62;
        lines.forEach((ln, lIdx) => ctx.fillText(ln, cx + trioW / 2, startY + lIdx * 24, trioW - 22));
      }
    });

    // 4-Stat Personality Mini Meter (2x2)
    const statY = 832 + yOff;
    const statH = 112;
    drawRoundedRect(ctx, 122, statY, width - 244, statH, 24);
    ctx.fillStyle = panelBg;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = panelBorder;
    ctx.stroke();

    const statDefs: Array<{ label: string; value: number; fill: string }> = [
      { label: labels.statSweetness, value: dessert.stats.sweetness, fill: dark ? '#C47D72' : '#E68A7B' },
      { label: labels.statSpice, value: dessert.stats.spice, fill: dark ? '#C6905B' : '#D99A5B' },
      { label: labels.statFluff, value: dessert.stats.fluff, fill: dark ? '#8BA372' : '#9EB37E' },
      { label: labels.statChaos, value: dessert.stats.chaos, fill: dark ? '#A482A8' : '#B87A9E' },
    ];
    statDefs.forEach((s, idx) => {
      const logicalCol = idx % 2;
      const col = isRtl ? 1 - logicalCol : logicalCol;
      const row = Math.floor(idx / 2);
      const cellW = (width - 244 - 72) / 2;
      const sx = 152 + col * (cellW + 14);
      const sy = statY + 34 + row * 48;

      ctx.textAlign = isRtl ? 'right' : 'left';
      ctx.fillStyle = inkPrimary;
      ctx.font = `700 18px ${displayFont}`;
      ctx.fillText(s.label, isRtl ? sx + cellW : sx, sy);

      ctx.textAlign = isRtl ? 'left' : 'right';
      ctx.fillStyle = inkMuted;
      ctx.font = `700 17px ${bodyFont}`;
      ctx.fillText(`${s.value}%`, isRtl ? sx : sx + cellW, sy);

      drawRoundedRect(ctx, sx, sy + 9, cellW, 13, 6.5);
      ctx.fillStyle = trackBg;
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = panelBorder;
      ctx.stroke();

      const fillW = Math.max(14, (cellW * s.value) / 100);
      drawRoundedRect(ctx, isRtl ? sx + cellW - fillW : sx, sy + 9, fillW, 13, 6.5);
      ctx.fillStyle = s.fill;
      ctx.fill();
    });

    // Side-by-side Superpower & Weakness cards
    const halfGap = 18;
    const halfW = (width - 244 - halfGap) / 2;
    const swY = 962 + yOff;
    const swH = 136;
    const leftBoxX = isRtl ? 122 + halfW + halfGap : 122;
    const rightBoxX = isRtl ? 122 : 122 + halfW + halfGap;

    drawRoundedRect(ctx, leftBoxX, swY, halfW, swH, 24);
    ctx.fillStyle = superpowerBg;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = dark ? 'rgba(139, 163, 114, 0.38)' : 'rgba(74, 47, 39, 0.22)';
    ctx.stroke();
    drawHeart(
      ctx,
      isRtl ? leftBoxX + 30 : leftBoxX + halfW - 30,
      swY + 28,
      7.5,
      dark ? '#9EB37E' : '#FFFBF2',
      dark ? '#253126' : 'rgba(74, 47, 39, 0.45)',
      2
    );

    ctx.textAlign = isRtl ? 'right' : 'left';
    const spTextX = isRtl ? leftBoxX + halfW - 26 : leftBoxX + 26;
    ctx.fillStyle = dark ? '#D4E4C3' : '#4A2F27';
    ctx.font = `700 22px ${displayFont}`;
    ctx.fillText(labels.superpower, spTextX, swY + 36);
    ctx.fillStyle = inkPrimary;
    ctx.font = `600 20px ${bodyFont}`;
    wrapText(ctx, dessert.superpower, halfW - 52)
      .slice(0, 3)
      .forEach((ln, i) => ctx.fillText(ln, spTextX, swY + 67 + i * 25, halfW - 48));

    drawRoundedRect(ctx, rightBoxX, swY, halfW, swH, 24);
    ctx.fillStyle = weaknessBg;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = dark ? 'rgba(196, 125, 114, 0.38)' : 'rgba(74, 47, 39, 0.22)';
    ctx.stroke();
    drawHeart(
      ctx,
      isRtl ? rightBoxX + 30 : rightBoxX + halfW - 30,
      swY + 28,
      7.5,
      dark ? '#D29288' : '#FFFBF2',
      dark ? '#3A232A' : 'rgba(74, 47, 39, 0.45)',
      2
    );

    const wkTextX = isRtl ? rightBoxX + halfW - 26 : rightBoxX + 26;
    ctx.fillStyle = dark ? '#ECC4BC' : '#4A2F27';
    ctx.font = `700 22px ${displayFont}`;
    ctx.fillText(labels.weakness, wkTextX, swY + 36);
    ctx.fillStyle = inkPrimary;
    ctx.font = `600 20px ${bodyFont}`;
    wrapText(ctx, dessert.weakness, halfW - 52)
      .slice(0, 3)
      .forEach((ln, i) => ctx.fillText(ln, wkTextX, swY + 67 + i * 25, halfW - 48));

    // Official Bakery Order strip (2x2)
    const ordY = 1116 + yOff;
    const ordH = 112;
    drawRoundedRect(ctx, 122, ordY, width - 244, ordH, 24);
    ctx.fillStyle = panelBg;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = panelBorder;
    ctx.stroke();

    const orderItems = [
      { label: labels.orderDrink, value: dessert.order.drink },
      { label: labels.orderSong, value: dessert.order.songVibe },
      { label: labels.orderWeather, value: dessert.order.weather },
      { label: labels.orderRedFlag, value: dessert.order.redFlag },
    ];
    orderItems.forEach((item, idx) => {
      const logicalCol = idx % 2;
      const col = isRtl ? 1 - logicalCol : logicalCol;
      const row = Math.floor(idx / 2);
      const cellW = (width - 244 - 72) / 2;
      const ox = 152 + col * (cellW + 14);
      const oy = ordY + 38 + row * 46;
      const textX = isRtl ? ox + cellW : ox;
      ctx.textAlign = isRtl ? 'right' : 'left';
      ctx.fillStyle = accentGold;
      ctx.font = `700 15px ${displayFont}`;
      ctx.fillText(isRtl ? item.label : item.label.toUpperCase(), textX, oy - 12, cellW);
      ctx.fillStyle = inkPrimary;
      ctx.font = `700 18px ${bodyFont}`;
      ctx.fillText(item.value, textX, oy + 10, cellW);
    });

    // Best Friend & Bakery Rival mini-cards with actual mini dessert art
    const frY = 1246 + yOff;
    const frH = 104;

    const drawBuddyCard = async (
      bx: number,
      label: string,
      name: string,
      svgEl: SVGSVGElement | null
    ) => {
      drawRoundedRect(ctx, bx, frY, halfW, frH, 24);
      ctx.fillStyle = panelBg;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = panelBorder;
      ctx.stroke();

      const imgX = isRtl ? bx + halfW - 96 : bx + 14;
      if (svgEl) {
        if (dark) {
          ctx.fillStyle = '#E4D3BE';
          ctx.beginPath();
          ctx.arc(imgX + 41, frY + 52, 41, 0, Math.PI * 2);
          ctx.fill();
        }
        try {
          const bImg = await loadSvgElementToImage(svgEl, 140);
          ctx.drawImage(bImg, imgX + 4, frY + 15, 74, 74);
        } catch {
          // Keep text readable
        }
      }
      ctx.textAlign = isRtl ? 'right' : 'left';
      const tx = svgEl
        ? isRtl
          ? bx + halfW - 108
          : bx + 108
        : isRtl
          ? bx + halfW - 26
          : bx + 26;
      ctx.fillStyle = inkMuted;
      ctx.font = `700 18px ${bodyFont}`;
      ctx.fillText(label, tx, frY + 42);
      ctx.fillStyle = inkPrimary;
      ctx.font = `700 24px ${displayFont}`;
      ctx.fillText(name, tx, frY + 73, halfW - (svgEl ? 124 : 46));
    };

    await drawBuddyCard(leftBoxX, labels.bestFriend, resolvedFriendName, friendSvgEl);
    await drawBuddyCard(rightBoxX, labels.bakeryRival, resolvedRivalName, rivalSvgEl);

    // Dashed ticket divider above Suntoup seal
    ctx.save();
    ctx.beginPath();
    ctx.setLineDash([8, 8]);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = dark ? 'rgba(213, 175, 120, 0.34)' : 'rgba(74, 47, 39, 0.22)';
    ctx.moveTo(156, 1374 + yOff);
    ctx.lineTo(width - 156, 1374 + yOff);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    if (isChaotic) {
      drawChaosCertifiedStamp(
        ctx,
        isRtl ? 196 : width - 196,
        214,
        labels.chaosStampTop,
        labels.chaosStampBottom,
        isRtl,
        dark,
        62
      );
    }

    const stampText = isChaotic
      ? labels.stampChaotic
      : dark
        ? labels.stampSleepy
        : labels.stampCozy;
    const sealMarkup = getSuntoupSealSvg(isChaotic, hat, dark && !isChaotic);

    if (includeQr) {
      const iconSize = 52;
      const stampIconY = 1406 + yOff;
      const dividerX = isRtl ? 348 : 732;
      const sealX = isRtl ? width - 236 : 184;
      const textX = isRtl ? sealX - 14 : sealX + iconSize + 14;

      await drawSvgMarkup(ctx, sealMarkup, sealX, stampIconY, iconSize, iconSize);

      ctx.textAlign = isRtl ? 'right' : 'left';
      ctx.fillStyle = inkPrimary;
      ctx.font = `700 22px ${displayFont}`;
      ctx.fillText(stampText, textX, stampIconY + 30, 450);

      if (SHARE_SITE_URL) {
        ctx.save();
        if ('direction' in ctx) ctx.direction = 'ltr';
        ctx.textAlign = isRtl ? 'right' : 'left';
        ctx.fillStyle = accentGold;
        ctx.font = '700 19px Nunito, system-ui, sans-serif';
        ctx.fillText(SHARE_SITE_URL, textX, stampIconY + 62, 450);
        ctx.restore();
      }

      // Vertical dashed postage divider
      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([6, 7]);
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = dark ? 'rgba(213, 175, 120, 0.42)' : theme.accentStroke;
      ctx.moveTo(dividerX, 1398 + yOff);
      ctx.lineTo(dividerX, 1506 + yOff);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      const qrBoxSize = 98;
      const qrBoxX = isRtl ? 200 : 782;
      const qrBoxY = 1392 + yOff;
      const qrSize = 84;
      const qrX = qrBoxX + (qrBoxSize - qrSize) / 2;
      const qrY = qrBoxY + (qrBoxSize - qrSize) / 2;

      try {
        const qrDataUrl = await QRCode.toDataURL(buildChallengeUrl(dessert), {
          width: 240,
          margin: 1,
          color: { dark: qrInk, light: qrLight },
          errorCorrectionLevel: 'M',
        });

        drawRoundedRect(ctx, qrBoxX - 4, qrBoxY - 4, qrBoxSize + 8, qrBoxSize + 8, 20);
        ctx.fillStyle = qrFrameFill;
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = dark ? '#D5AF78' : theme.titleColor;
        ctx.stroke();

        await new Promise<void>((resolve) => {
          const qrImg = new Image();
          qrImg.onload = () => {
            ctx.save();
            drawRoundedRect(ctx, qrX, qrY, qrSize, qrSize, 10);
            ctx.clip();
            ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);
            ctx.restore();
            resolve();
          };
          qrImg.onerror = () => resolve();
          qrImg.src = qrDataUrl;
        });

        ctx.textAlign = 'center';
        ctx.fillStyle = accentGold;
        ctx.font = `700 16px ${displayFont}`;
        ctx.fillText(labels.scanToPlay, qrBoxX + qrBoxSize / 2, qrBoxY + qrBoxSize + 24);
      } catch {
        // Keep clean postcard footer if QR generation fails
      }
    } else {
      ctx.font = `700 22px ${displayFont}`;
      const stampTextW = Math.min(width - 260, ctx.measureText(stampText).width);
      const iconSize = 48;
      const iconGap = 12;
      const groupW = iconSize + iconGap + stampTextW;
      const stampIconY = (SHARE_SITE_URL ? 1394 : 1408) + yOff;

      if (isRtl) {
        const groupRight = (width + groupW) / 2;
        await drawSvgMarkup(ctx, sealMarkup, groupRight - iconSize, stampIconY, iconSize, iconSize);
        ctx.textAlign = 'right';
        ctx.fillStyle = inkPrimary;
        ctx.fillText(stampText, groupRight - iconSize - iconGap, stampIconY + 31);
      } else {
        const stampStartX = (width - groupW) / 2;
        await drawSvgMarkup(ctx, sealMarkup, stampStartX, stampIconY, iconSize, iconSize);
        ctx.textAlign = 'left';
        ctx.fillStyle = inkPrimary;
        ctx.fillText(stampText, stampStartX + iconSize + iconGap, stampIconY + 31);
      }

      if (SHARE_SITE_URL) {
        ctx.save();
        if ('direction' in ctx) ctx.direction = 'ltr';
        ctx.textAlign = 'center';
        ctx.fillStyle = inkMuted;
        ctx.font = '700 19px Nunito, system-ui, sans-serif';
        ctx.fillText(SHARE_SITE_URL, width / 2, stampIconY + 70);
        ctx.restore();
      }
    }

    ctx.restore();

    const dessertSlug = getDessertSlug(dessert.id);
    const nameSlug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const suffix = `${dark ? '-night' : ''}${isRtl ? '-ar' : ''}`;
    const fileName = nameSlug
      ? `which-dessert-${nameSlug}-${dessertSlug}${suffix}.png`
      : `which-dessert-${dessertSlug}${suffix}.png`;

    const blob = await canvasToBlob(canvas);
    if (!blob) return null;
    return { blob, fileName };
  } catch {
    return null;
  }
}

export async function downloadResultCardPng(options: ExportCardOptions): Promise<boolean> {
  const result = await buildResultCardPngBlob(options);
  if (!result) return false;
  triggerBlobDownload(result.blob, result.fileName);
  return true;
}

export interface ExportReceiptOptions {
  dessert: Dessert;
  mode: QuizMode;
  lang?: ExportLang;
  dark?: boolean;
  playerName?: string;
  friendName?: string;
  rivalName?: string;
  receiptExtra?: { lineItem: string; totalLine: string; orderNote: string };
  bites?: number;
  hat?: HatId;
  dessertSvgEl: SVGSVGElement | null;
}

/**
 * Builds the crinkled zigzag-edged Bakery Receipt PNG as a Blob for sharing or download.
 * Supports Arabic RTL (Baloo Bhaijaan 2) and Midnight Bakery dark edition.
 */
export async function buildReceiptCardPngBlob({
  dessert,
  mode,
  lang = 'en',
  dark = false,
  playerName = '',
  friendName,
  rivalName,
  receiptExtra,
  bites = 0,
  hat = 'classic',
  dessertSvgEl,
}: ExportReceiptOptions): Promise<GeneratedCardPng | null> {
  try {
    const isRtl = lang === 'ar';
    const isChaotic = mode === 'chaotic';
    const labels = getExportLabels(lang);
    const displayFont = getFontFamily(isRtl, 'display');
    const bodyFont = getFontFamily(isRtl, 'body');

    await loadExportFonts(isRtl);

    const cleanName = playerName.trim().slice(0, 24);
    const resolvedFriend = friendName ?? DESSERTS[dessert.bestFriendId].name;
    const resolvedRival = rivalName ?? DESSERTS[dessert.rivalId].name;
    const extra = receiptExtra ?? RECEIPT_EXTRAS[dessert.id];
    const orderNumber = String(100 + dessert.id * 37 + (isChaotic ? 99 : 0)).padStart(4, '0');

    const rowCount = bites > 0 ? 5 : 4;
    const cursorY = cleanName ? 228 : 194;
    const itemsStartY = cursorY + 350;
    const rowEndY = itemsStartY + 46 + rowCount * 44;
    const metaY = rowEndY + 38;
    const qrY = metaY + 220;
    const qrSize = 136;
    const scanLabelY = qrY + qrSize + 40;
    const stampDividerY = scanLabelY + 24;
    const stampY = stampDividerY + 18;
    const siteUrlY = stampY + 66;

    const canvasW = 780;
    const padX = 36;
    const padTop = 34;
    const paperW = canvasW - padX * 2;
    const toothH = 22;
    const teethCount = 16;
    const toothW = paperW / teethCount;
    const bottomContentClearance = 38;
    const paperBottomY = (SHARE_SITE_URL ? siteUrlY + 6 : stampY + 44) + bottomContentClearance + toothH;
    const canvasH = paperBottomY + 36;

    const canvas = document.createElement('canvas');
    canvas.width = canvasW;
    canvas.height = canvasH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    if ('direction' in ctx) {
      ctx.direction = isRtl ? 'rtl' : 'ltr';
    }

    const outerBg = dark
      ? isChaotic
        ? '#1A1118'
        : '#140F19'
      : isChaotic
        ? '#F4DDD0'
        : '#F5E6D3';
    const paperFill = dark ? '#221A29' : '#FFFBF2';
    const paperStroke = dark ? '#D5AF78' : '#4A2F27';
    const dashColor = dark ? 'rgba(213, 175, 120, 0.36)' : 'rgba(74, 47, 39, 0.34)';
    const inkPrimary = dark ? '#EAE0D5' : '#4A2F27';
    const inkMuted = dark ? '#B8A49B' : '#6C4B40';
    const inkAccent = dark ? '#DCBA87' : '#9B5E2A';

    // Fill entire canvas solidly so Instagram Stories never paints zigzag cutouts black
    ctx.fillStyle = outerBg;
    ctx.fillRect(0, 0, canvasW, canvasH);

    // Draw zigzag thermal-paper receipt silhouette
    ctx.beginPath();
    ctx.moveTo(padX, padTop + toothH);
    for (let i = 0; i < teethCount; i++) {
      ctx.lineTo(padX + i * toothW + toothW / 2, padTop);
      ctx.lineTo(padX + (i + 1) * toothW, padTop + toothH);
    }
    ctx.lineTo(padX + paperW, paperBottomY - toothH);
    for (let i = teethCount; i > 0; i--) {
      ctx.lineTo(padX + i * toothW - toothW / 2, paperBottomY);
      ctx.lineTo(padX + (i - 1) * toothW, paperBottomY - toothH);
    }
    ctx.closePath();

    ctx.save();
    ctx.shadowColor = dark ? 'rgba(4, 2, 8, 0.6)' : 'rgba(74, 47, 39, 0.16)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = paperFill;
    ctx.fill();
    ctx.restore();
    ctx.lineWidth = dark ? 4.5 : 6;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = paperStroke;
    ctx.stroke();

    if (dark) {
      drawFourPointStar(ctx, padX + 54, 96, 8, '#DCBA87', 0.65);
      drawFourPointStar(ctx, padX + paperW - 54, 96, 8, '#DCBA87', 0.65);
      drawFourPointStar(ctx, padX + 58, paperBottomY - 68, 6, '#C4AECE', 0.45);
      drawFourPointStar(ctx, padX + paperW - 58, paperBottomY - 68, 6, '#C4AECE', 0.45);
    }

    const drawDashLine = (y: number, overrideColor?: string) => {
      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([10, 9]);
      ctx.lineWidth = 3;
      ctx.strokeStyle = overrideColor ?? dashColor;
      ctx.moveTo(padX + 44, y);
      ctx.lineTo(padX + paperW - 44, y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    };

    // Header
    ctx.textAlign = 'center';
    ctx.fillStyle = inkPrimary;
    ctx.font = `700 42px ${displayFont}`;
    ctx.fillText(labels.bakeryUpper, canvasW / 2, 124);

    ctx.fillStyle = inkMuted;
    ctx.font = `700 22px ${bodyFont}`;
    ctx.fillText(
      isChaotic
        ? labels.receiptCounterChaotic(orderNumber)
        : dark
          ? labels.receiptCounterNight(orderNumber)
          : labels.receiptCounterCozy(orderNumber),
      canvasW / 2,
      162
    );

    if (cleanName) {
      ctx.fillStyle = inkAccent;
      ctx.font = `700 26px ${displayFont}`;
      ctx.fillText(labels.receiptFor(cleanName), canvasW / 2, 202);
    }

    drawDashLine(cursorY);

    // Mini hero dessert SVG (candlelit warm oat medallion in dark mode)
    if (dark) {
      drawScallopedDoily(ctx, canvasW / 2, cursorY + 126, 102, '#C89D6C', 16, '#E4D3BE', true);
    }
    if (dessertSvgEl) {
      try {
        const img = await loadSvgElementToImage(dessertSvgEl, 320);
        const artSize = dark ? 184 : 216;
        ctx.drawImage(
          img,
          canvasW / 2 - artSize / 2,
          cursorY + (dark ? 34 : 18),
          artSize,
          artSize
        );
      } catch {
        // Keep receipt typography cleanly visible
      }
    }

    ctx.fillStyle = inkPrimary;
    ctx.font = `700 50px ${displayFont}`;
    ctx.fillText(dessert.name, canvasW / 2, cursorY + 278, paperW - 88);

    ctx.fillStyle = inkAccent;
    ctx.font = `600 26px ${displayFont}`;
    ctx.fillText(dessert.title, canvasW / 2, cursorY + 318, paperW - 88);

    drawDashLine(itemsStartY);

    const rows: Array<[string, string, string?]> = [
      [labels.receiptRowFluff, `${dessert.fluffiness}%`],
      [labels.receiptRowChaos, dessert.chaosLabel],
      [labels.receiptRowTime, dessert.bestTimeToEat],
      [labels.receiptRowExtra(extra.lineItem), labels.receiptFree],
    ];
    if (bites > 0) {
      rows.push([labels.receiptNibbles(bites), labels.receiptCaught, inkAccent]);
    }

    let rowY = itemsStartY + 46;
    rows.forEach(([labelText, valueText, color]) => {
      ctx.textAlign = isRtl ? 'right' : 'left';
      ctx.fillStyle = color ?? inkMuted;
      ctx.font = `700 22px ${bodyFont}`;
      ctx.fillText(labelText, isRtl ? padX + paperW - 48 : padX + 48, rowY, 370);

      ctx.textAlign = isRtl ? 'left' : 'right';
      ctx.fillStyle = color ?? inkPrimary;
      ctx.font = `700 22px ${bodyFont}`;
      ctx.fillText(valueText, isRtl ? padX + 48 : padX + paperW - 48, rowY, 270);
      rowY += 44;
    });

    drawDashLine(rowY - 6);

    ctx.textAlign = isRtl ? 'right' : 'left';
    const metaX = isRtl ? padX + paperW - 48 : padX + 48;
    ctx.font = `700 22px ${bodyFont}`;
    ctx.fillStyle = inkPrimary;
    ctx.fillText(labels.receiptBestFriend(resolvedFriend), metaX, metaY, paperW - 96);
    ctx.fillText(labels.receiptRival(resolvedRival), metaX, metaY + 38, paperW - 96);
    ctx.fillStyle = inkMuted;
    ctx.font = isRtl ? `600 21px ${bodyFont}` : `italic 600 21px ${bodyFont}`;
    ctx.fillText(labels.receiptNote(extra.orderNote), metaX, metaY + 76, paperW - 96);

    drawDashLine(metaY + 106);

    ctx.textAlign = 'center';
    ctx.fillStyle = inkMuted;
    ctx.font = `700 21px ${bodyFont}`;
    ctx.fillText(labels.receiptTotalDue, canvasW / 2, metaY + 146);

    ctx.fillStyle = inkPrimary;
    ctx.font = `700 32px ${displayFont}`;
    ctx.fillText(extra.totalLine, canvasW / 2, metaY + 188, paperW - 90);

    // Real scannable QR code (warm espresso on parchment at night so every scanner reads it!)
    try {
      const qrDataUrl = await QRCode.toDataURL(SHARE_SITE_LINK, {
        width: 272,
        margin: 1,
        color: {
          dark: dark ? '#2A1C16' : '#4A2F27',
          light: dark ? '#E8D8C2' : '#FFFBF2',
        },
        errorCorrectionLevel: 'M',
      });
      await new Promise<void>((resolve) => {
        const qrImg = new Image();
        qrImg.onload = () => {
          const qx = (canvasW - qrSize) / 2;
          drawRoundedRect(ctx, qx - 10, qrY - 10, qrSize + 20, qrSize + 20, 18);
          ctx.fillStyle = dark ? '#E8D8C2' : '#FFFBF2';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = dark ? '#D5AF78' : 'rgba(74, 47, 39, 0.25)';
          ctx.stroke();
          ctx.drawImage(qrImg, qx, qrY, qrSize, qrSize);
          resolve();
        };
        qrImg.onerror = () => resolve();
        qrImg.src = qrDataUrl;
      });
    } catch {
      // Leave clean space if QR fails
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = inkMuted;
    ctx.font = `700 19px ${bodyFont}`;
    ctx.fillText(labels.receiptScan, canvasW / 2, scanLabelY);

    drawDashLine(stampDividerY, dark ? 'rgba(213, 175, 120, 0.24)' : 'rgba(74, 47, 39, 0.2)');

    if (isChaotic) {
      drawChaosCertifiedStamp(
        ctx,
        isRtl ? 142 : canvasW - 142,
        232,
        labels.chaosStampTop,
        labels.chaosStampBottom,
        isRtl,
        dark,
        54
      );
    }

    ctx.save();
    if ('direction' in ctx) ctx.direction = 'ltr';
    const stampText = '© 2026 M&M · Suntoup';
    ctx.font = '700 22px Fredoka, system-ui, sans-serif';
    const stampTextW = ctx.measureText(stampText).width;
    const iconSize = 46;
    const iconGap = 10;
    const stampStartX = (canvasW - (iconSize + iconGap + stampTextW)) / 2;

    await drawSvgMarkup(
      ctx,
      getSuntoupSealSvg(isChaotic, hat, dark && !isChaotic),
      stampStartX,
      stampY,
      iconSize,
      iconSize
    );
    ctx.textAlign = 'left';
    ctx.fillStyle = inkPrimary;
    ctx.font = '700 22px Fredoka, system-ui, sans-serif';
    ctx.fillText(stampText, stampStartX + iconSize + iconGap, stampY + 29);

    if (SHARE_SITE_URL) {
      ctx.textAlign = 'center';
      ctx.fillStyle = inkMuted;
      ctx.font = '700 18px Nunito, system-ui, sans-serif';
      ctx.fillText(SHARE_SITE_URL, canvasW / 2, siteUrlY);
    }
    ctx.restore();

    const dessertSlug = getDessertSlug(dessert.id);
    const nameSlug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const suffix = `${dark ? '-night' : ''}${isRtl ? '-ar' : ''}`;
    const fileName = nameSlug
      ? `bakery-receipt-${nameSlug}-${dessertSlug}${suffix}.png`
      : `bakery-receipt-${dessertSlug}${suffix}.png`;

    const blob = await canvasToBlob(canvas);
    if (!blob) return null;
    return { blob, fileName };
  } catch {
    return null;
  }
}

export async function downloadReceiptCardPng(options: ExportReceiptOptions): Promise<boolean> {
  const result = await buildReceiptCardPngBlob(options);
  if (!result) return false;
  triggerBlobDownload(result.blob, result.fileName);
  return true;
}

export interface ExportMatchCardOptions {
  myDessert: Dessert;
  friendDessert: Dessert;
  lang?: ExportLang;
  dark?: boolean;
  verdict?: FriendVerdict;
  hat?: HatId;
  mySvgEl: SVGSVGElement | null;
  friendSvgEl: SVGSVGElement | null;
  includeQr?: boolean;
}

/**
 * Builds an opaque Bestie / Couple Match PNG card comparing two desserts side-by-side.
 * Supports Arabic RTL (Baloo Bhaijaan 2) and Midnight Bakery dark edition.
 */
export async function buildMatchCardPngBlob({
  myDessert,
  friendDessert,
  lang = 'en',
  dark = false,
  verdict: customVerdict,
  hat = 'classic',
  mySvgEl,
  friendSvgEl,
  includeQr = false,
}: ExportMatchCardOptions): Promise<GeneratedCardPng | null> {
  try {
    const isRtl = lang === 'ar';
    const labels = getExportLabels(lang);
    const displayFont = getFontFamily(isRtl, 'display');
    const bodyFont = getFontFamily(isRtl, 'body');

    await loadExportFonts(isRtl);

    const verdict = customVerdict ?? getFriendVerdict(myDessert.id, friendDessert.id);
    const leftTheme = DESSERT_CARD_THEMES[myDessert.id];
    const rightTheme = DESSERT_CARD_THEMES[friendDessert.id];

    const width = 1000;
    const height = includeQr ? 820 : 760;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    if ('direction' in ctx) {
      ctx.direction = isRtl ? 'rtl' : 'ltr';
    }

    const outerBg = dark ? '#140F19' : '#FFF6E9';
    const cardStroke = dark ? '#D5AF78' : '#4A2F27';
    const panelBg = dark ? '#2D2335' : '#FFFBF2';
    const inkPrimary = dark ? '#EAE0D5' : '#4A2F27';
    const inkMuted = dark ? '#B8A49B' : '#6C4B40';
    const accentGold = dark ? '#DCBA87' : '#9B5E2A';
    const doilyFill = dark ? '#E4D3BE' : '#FFFBF2';

    // 100% opaque background (no black Instagram edges!)
    ctx.fillStyle = outerBg;
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.shadowColor = dark ? 'rgba(4, 2, 8, 0.58)' : 'rgba(74, 47, 39, 0.14)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    drawRoundedRect(ctx, 32, 32, width - 64, height - 64, 46);
    ctx.fillStyle = dark ? '#221A29' : '#FFFBF2';
    ctx.fill();
    ctx.restore();

    // Split wash inside card
    ctx.save();
    drawRoundedRect(ctx, 32, 32, width - 64, height - 64, 46);
    ctx.clip();
    if (dark) {
      ctx.fillStyle = '#241B2D';
      ctx.fillRect(32, 32, (width - 64) / 2, height - 64);
      ctx.fillStyle = '#2B1F2E';
      ctx.fillRect(width / 2, 32, (width - 64) / 2, height - 64);
      drawNightStarsAndMoon(ctx, 32, 32, width - 64, height - 64);
    } else {
      ctx.fillStyle = leftTheme.cardBg;
      ctx.fillRect(32, 32, (width - 64) / 2, height - 64);
      ctx.fillStyle = rightTheme.cardBg;
      ctx.fillRect(width / 2, 32, (width - 64) / 2, height - 64);
    }
    ctx.restore();

    drawRoundedRect(ctx, 32, 32, width - 64, height - 64, 46);
    ctx.lineWidth = dark ? 5 : 7;
    ctx.strokeStyle = cardStroke;
    ctx.stroke();

    // Inner dashed frame
    ctx.save();
    drawRoundedRect(ctx, 56, 56, width - 112, height - 112, 34);
    ctx.setLineDash([10, 9]);
    ctx.lineWidth = 3;
    ctx.strokeStyle = dark ? 'rgba(213, 175, 120, 0.36)' : 'rgba(74, 47, 39, 0.22)';
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Header
    ctx.textAlign = 'center';
    ctx.fillStyle = inkMuted;
    ctx.font = `700 22px ${bodyFont}`;
    ctx.fillText(labels.matchHeader, width / 2, 108);

    // Compatibility pill header
    drawRoundedRect(ctx, width / 2 - 210, 128, 420, 52, 26);
    ctx.fillStyle = panelBg;
    ctx.fill();
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = cardStroke;
    ctx.stroke();
    ctx.fillStyle = inkPrimary;
    ctx.font = `700 26px ${displayFont}`;
    ctx.fillText(verdict.badge, width / 2, 163, 386);

    // Two medallions flanking compatibility score
    const medallionY = 336;
    const myX = isRtl ? width - 252 : 252;
    const frX = isRtl ? 252 : width - 252;
    drawScallopedDoily(
      ctx,
      myX,
      medallionY,
      108,
      dark ? '#C89D6C' : leftTheme.accentStroke,
      16,
      doilyFill,
      dark
    );
    drawScallopedDoily(
      ctx,
      frX,
      medallionY,
      108,
      dark ? '#C89D6C' : rightTheme.accentStroke,
      16,
      doilyFill,
      dark
    );

    if (mySvgEl) {
      try {
        const img = await loadSvgElementToImage(mySvgEl, 300);
        ctx.drawImage(img, myX - 102, medallionY - 102, 204, 204);
      } catch {
        // Safe fallback
      }
    }
    if (friendSvgEl) {
      try {
        const img = await loadSvgElementToImage(friendSvgEl, 300);
        ctx.drawImage(img, frX - 102, medallionY - 102, 204, 204);
      } catch {
        // Safe fallback
      }
    }

    // Center score badge
    drawRoundedRect(ctx, width / 2 - 76, medallionY - 56, 152, 112, 30);
    ctx.fillStyle = panelBg;
    ctx.fill();
    ctx.lineWidth = 3.6;
    ctx.strokeStyle = cardStroke;
    ctx.stroke();

    ctx.fillStyle = accentGold;
    ctx.font = `700 44px ${displayFont}`;
    ctx.fillText(`${verdict.score}%`, width / 2, medallionY + 4);
    ctx.fillStyle = inkMuted;
    ctx.font = `700 18px ${bodyFont}`;
    ctx.fillText(labels.matchSub, width / 2, medallionY + 34);

    // Dessert names under medallions
    ctx.fillStyle = inkPrimary;
    ctx.font = `700 32px ${displayFont}`;
    ctx.fillText(myDessert.name, myX, 492, 280);
    ctx.fillText(friendDessert.name, frX, 492, 280);

    // Verdict copy card
    drawRoundedRect(ctx, 96, 520, width - 192, 108, 24);
    ctx.fillStyle = panelBg;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = dark ? 'rgba(213, 175, 120, 0.28)' : 'rgba(74, 47, 39, 0.22)';
    ctx.stroke();

    ctx.fillStyle = inkPrimary;
    ctx.font = `600 22px ${bodyFont}`;
    const lines = wrapText(ctx, verdict.line, width - 260).slice(0, 2);
    const startY = lines.length === 1 ? 582 : 566;
    lines.forEach((ln, idx) => ctx.fillText(ln, width / 2, startY + idx * 30, width - 240));

    // Footer
    const footerY = height - (includeQr ? 112 : 90);
    ctx.save();
    if ('direction' in ctx) ctx.direction = 'ltr';
    if (includeQr) {
      await drawSvgMarkup(ctx, getSuntoupSealSvg(false, hat, dark), 116, footerY - 14, 46, 46);
      ctx.textAlign = 'left';
      ctx.fillStyle = inkPrimary;
      ctx.font = '700 20px Fredoka, system-ui, sans-serif';
      ctx.fillText('© 2026 M&M · Suntoup’s Bakery', 174, footerY + 12);
      ctx.fillStyle = inkMuted;
      ctx.font = '700 18px Nunito, system-ui, sans-serif';
      ctx.fillText(SHARE_SITE_URL, 174, footerY + 38);

      try {
        const qrDataUrl = await QRCode.toDataURL(buildChallengeUrl(myDessert), {
          width: 180,
          margin: 1,
          color: {
            dark: dark ? '#2A1C16' : '#4A2F27',
            light: dark ? '#E8D8C2' : '#FFFBF2',
          },
          errorCorrectionLevel: 'M',
        });
        const qSize = 72;
        const qx = width - 178;
        const qy = footerY - 30;
        drawRoundedRect(ctx, qx - 6, qy - 6, qSize + 12, qSize + 12, 16);
        ctx.fillStyle = dark ? '#E8D8C2' : '#FFFBF2';
        ctx.fill();
        ctx.lineWidth = 2.8;
        ctx.strokeStyle = cardStroke;
        ctx.stroke();

        await new Promise<void>((resolve) => {
          const qrImg = new Image();
          qrImg.onload = () => {
            ctx.drawImage(qrImg, qx, qy, qSize, qSize);
            resolve();
          };
          qrImg.onerror = () => resolve();
          qrImg.src = qrDataUrl;
        });
      } catch {
        // Keep clean footer if QR fails
      }
    } else {
      const label = `© 2026 M&M · ${SHARE_SITE_URL}`;
      ctx.font = '700 20px Fredoka, system-ui, sans-serif';
      const tw = ctx.measureText(label).width;
      const sx = (width - (40 + 10 + tw)) / 2;
      await drawSvgMarkup(ctx, getSuntoupSealSvg(false, hat, dark), sx, footerY - 12, 40, 40);
      ctx.textAlign = 'left';
      ctx.fillStyle = inkPrimary;
      ctx.fillText(label, sx + 50, footerY + 15);
    }
    ctx.restore();

    const suffix = `${dark ? '-night' : ''}${isRtl ? '-ar' : ''}`;
    const fileName = `dessert-match-${getDessertSlug(myDessert.id)}-${getDessertSlug(friendDessert.id)}${suffix}.png`;
    const blob = await canvasToBlob(canvas);
    if (!blob) return null;
    return { blob, fileName };
  } catch {
    return null;
  }
}

export async function downloadMatchCardPng(options: ExportMatchCardOptions): Promise<boolean> {
  const result = await buildMatchCardPngBlob(options);
  if (!result) return false;
  triggerBlobDownload(result.blob, result.fileName);
  return true;
}
