import QRCode from 'qrcode';
import { RECEIPT_EXTRAS } from '../data/bakeryExtras';
import { DESSERT_CARD_THEMES, type CornerMotifKind, type DessertCardTheme } from '../data/dessertThemes';
import { DESSERTS, type Dessert, type QuizMode } from '../data/quizData';

/**
 * Live public domain stamped subtly onto downloaded Postcard & Bakery Receipt PNGs.
 */
export const SHARE_SITE_URL = 'suntoupsbakery.netlify.app';
export const SHARE_SITE_LINK = 'https://suntoupsbakery.netlify.app';

const SUNTOUP_SEAL_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="88" height="88" viewBox="0 0 88 88" fill="none">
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
  <path d="M31 28 C26 24 27 16 34 15 C36 9 43 8 44 12 C45 8 52 9 54 15 C61 16 62 24 57 28 Z" fill="#FFFBF2" stroke="#4A2F27" stroke-width="2.8" stroke-linejoin="round"/>
  <rect x="33" y="25" width="22" height="6" rx="3" fill="#F8E7C4" stroke="#4A2F27" stroke-width="2.6"/>
  <ellipse cx="27" cy="54" rx="5.2" ry="3.2" fill="#F2B8A8" opacity="0.9"/>
  <ellipse cx="61" cy="54" rx="5.2" ry="3.2" fill="#F2B8A8" opacity="0.9"/>
  <circle cx="34" cy="48" r="3.4" fill="#4A2F27"/><circle cx="32.9" cy="46.9" r="1.2" fill="#FFFBF2"/>
  <circle cx="54" cy="48" r="3.4" fill="#4A2F27"/><circle cx="52.9" cy="46.9" r="1.2" fill="#FFFBF2"/>
  <path d="M42.2 53 L45.8 53 L44 55.2 Z" fill="#E68A7B" stroke="#4A2F27" stroke-width="1.2" stroke-linejoin="round"/>
  <path d="M39.5 57.5 Q42 60.5 44 57.5 Q46 60.5 48.5 57.5" fill="none" stroke="#4A2F27" stroke-width="2.1" stroke-linecap="round"/>
  <ellipse cx="32" cy="67" rx="5.5" ry="4" fill="#FFFBF2" stroke="#4A2F27" stroke-width="2.6"/>
  <ellipse cx="56" cy="67" rx="5.5" ry="4" fill="#FFFBF2" stroke="#4A2F27" stroke-width="2.6"/>
</svg>`;

const SUNTOUP_CHAOTIC_SEAL_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="88" height="88" viewBox="0 0 88 88" fill="none">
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
  <g transform="rotate(-13 44 27)">
    <path d="M31 28 C26 24 27 16 34 15 C36 9 43 8 44 12 C45 8 52 9 54 15 C61 16 62 24 57 28 Z" fill="#FFFBF2" stroke="#4A2F27" stroke-width="2.8" stroke-linejoin="round"/>
    <rect x="33" y="25" width="22" height="6" rx="3" fill="#F2B8A8" stroke="#4A2F27" stroke-width="2.6"/>
  </g>
  <path d="M66 36 C69.5 41.5 69.5 44.5 66 44.5 C62.5 44.5 62.5 41.5 66 36 Z" fill="#C7D6B0" stroke="#4A2F27" stroke-width="1.8"/>
  <path d="M13 18 L17 24 M19 14 L20 21" stroke="#B85A43" stroke-width="2.6" stroke-linecap="round"/>
  <ellipse cx="27" cy="54" rx="5.2" ry="3.2" fill="#F2B8A8" opacity="0.9"/>
  <ellipse cx="61" cy="54" rx="5.2" ry="3.2" fill="#F2B8A8" opacity="0.9"/>
  <circle cx="34" cy="48" r="5" fill="#FFFBF2" stroke="#4A2F27" stroke-width="2.4"/><circle cx="34" cy="48" r="2" fill="#4A2F27"/>
  <circle cx="54" cy="48" r="5" fill="#FFFBF2" stroke="#4A2F27" stroke-width="2.4"/><circle cx="54" cy="48" r="2" fill="#4A2F27"/>
  <path d="M42.2 53 L45.8 53 L44 55.2 Z" fill="#E68A7B" stroke="#4A2F27" stroke-width="1.2" stroke-linejoin="round"/>
  <ellipse cx="44" cy="59" rx="3.2" ry="3.6" fill="#4A2F27"/>
  <ellipse cx="32" cy="67" rx="5.5" ry="4" fill="#FFFBF2" stroke="#4A2F27" stroke-width="2.6"/>
  <ellipse cx="56" cy="67" rx="5.5" ry="4" fill="#FFFBF2" stroke="#4A2F27" stroke-width="2.6"/>
</svg>`;

function drawChaosCertifiedStamp(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius = 60
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(0.18);

  // Outer cream halo so ink reads crisply over patterns
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 251, 242, 0.9)';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#B85A43';
  ctx.stroke();

  // Inner dashed stamp ring
  ctx.beginPath();
  ctx.setLineDash([7, 5]);
  ctx.arc(0, 0, radius - 9, 0, Math.PI * 2);
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = '#B85A43';
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#B85A43';
  ctx.textAlign = 'center';
  ctx.font = `700 ${Math.round(radius * 0.31)}px Fredoka, system-ui, sans-serif`;
  ctx.fillText('CHAOS', 0, -radius * 0.1);
  ctx.font = `700 ${Math.round(radius * 0.21)}px Fredoka, system-ui, sans-serif`;
  ctx.fillText('CERTIFIED', 0, radius * 0.18);
  ctx.font = `700 ${Math.round(radius * 0.22)}px Fredoka, system-ui, sans-serif`;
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
  fill: string
) {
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
    // berry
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
        ctx.fillStyle = shift === 0 ? theme.patternColor : 'rgba(255, 251, 242, 0.72)';
        ctx.beginPath();
        ctx.moveTo(px, py - 9);
        ctx.lineTo(px + 2.5, py - 2.5);
        ctx.lineTo(px + 9, py);
        ctx.lineTo(px + 2.5, py + 2.5);
        ctx.lineTo(px, py + 9);
        ctx.lineTo(px - 2.5, py + 2.5);
        ctx.lineTo(px - 9, py);
        ctx.lineTo(px - 2.5, py - 2.5);
        ctx.closePath();
        ctx.fill();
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
  scallops = 20
) {
  ctx.save();
  ctx.fillStyle = '#FFFBF2';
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

  // Gentle inner dashed lace ring matching dessert theme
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
  playerName?: string;
  dessertSvgEl: SVGSVGElement | null;
  friendSvgEl?: SVGSVGElement | null;
  rivalSvgEl?: SVGSVGElement | null;
  /** Only enabled for Share so Save card stays clean and QR-free. */
  includeQr?: boolean;
}

/**
 * Builds the collectible opaque PNG bakery postcard as a Blob for sharing or download.
 * Uses a warm solid bakery background so Instagram Stories and messaging apps never add black edges.
 */
export async function buildResultCardPngBlob({
  dessert,
  mode,
  playerName = '',
  dessertSvgEl,
  friendSvgEl = null,
  rivalSvgEl = null,
  includeQr = false,
}: ExportCardOptions): Promise<GeneratedCardPng | null> {
  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const cleanName = playerName.trim().slice(0, 24);
    // Internal layout assumes width=1080 with card at x=64..1016, y=66..(height-70).
    // When sharing with the themed QR code, add 44px of footer room so it breathes nicely.
    // Give equal 20px warm bakery margins around the rounded 8px border stroke (100% opaque).
    const width = 1080;
    const height = includeQr ? 1430 : 1386;
    const offsetX = 40;
    const offsetY = 42;
    const exportWidth = 1000;
    const exportHeight = includeQr ? 1342 : 1298;

    const canvas = document.createElement('canvas');
    canvas.width = exportWidth;
    canvas.height = exportHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const friend = DESSERTS[dessert.bestFriendId];
    const rival = DESSERTS[dessert.rivalId];
    const theme = DESSERT_CARD_THEMES[dessert.id];

    // Fill entire canvas solidly (Instagram flattens transparent PNG pixels to black)
    ctx.fillStyle = mode === 'chaotic' ? '#FCE9DC' : '#FFF6E9';
    ctx.fillRect(0, 0, exportWidth, exportHeight);
    ctx.save();
    ctx.translate(-offsetX, -offsetY);

    // Main rounded dessert-themed postcard with a gentle warm drop shadow
    ctx.save();
    ctx.shadowColor = 'rgba(74, 47, 39, 0.14)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 6;
    drawRoundedRect(ctx, 64, 66, width - 128, height - 136, 56);
    ctx.fillStyle = theme.cardBg;
    ctx.fill();
    ctx.restore();

    ctx.save();
    drawRoundedRect(ctx, 64, 66, width - 128, height - 136, 56);
    ctx.clip();
    drawCardPattern(ctx, theme, width, height);
    ctx.restore();

    drawRoundedRect(ctx, 64, 66, width - 128, height - 136, 56);
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#4A2F27';
    ctx.stroke();

    // Inner dashed pastry-ticket border
    ctx.save();
    drawRoundedRect(ctx, 90, 92, width - 180, height - 188, 40);
    ctx.setLineDash([12, 10]);
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = theme.frameDash;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Cute dessert-themed corner motifs inside postcard (symmetrical inside dashed frame)
    drawCornerMotif(ctx, theme.cornerMotif, 134, 138, 14, theme.cornerLeftColor);
    drawCornerMotif(ctx, theme.cornerMotif, width - 134, 138, 14, theme.cornerRightColor);
    drawCornerMotif(ctx, theme.cornerMotif, 134, height - 142, 12, theme.cornerRightColor);
    drawCornerMotif(ctx, theme.cornerMotif, width - 134, height - 142, 12, theme.cornerLeftColor);

    // Subtle quiz subtitle
    ctx.textAlign = 'center';
    ctx.fillStyle = '#6C4B40';
    ctx.font = '700 24px Nunito, system-ui, sans-serif';
    ctx.fillText(
      mode === 'chaotic'
        ? 'Which Dessert Are You?  ·  Chaotic mode'
        : 'Which Dessert Are You?',
      width / 2,
      134
    );

    // Personalized ribbon badge ("Baked for Maya!" / "Fresh from the bakery!")
    const ribbonText = cleanName
      ? mode === 'chaotic'
        ? `Chaotic order for ${cleanName}!`
        : `Baked for ${cleanName}!`
      : mode === 'chaotic'
        ? 'Fresh chaotic order!'
        : 'Fresh from the bakery!';

    ctx.font = '700 32px Fredoka, system-ui, sans-serif';
    const ribbonTextW = ctx.measureText(ribbonText).width;
    const ribbonW = Math.min(width - 260, Math.max(360, ribbonTextW + 92));
    const ribbonH = 56;
    const ribbonX = (width - ribbonW) / 2;
    const ribbonY = 154;

    // Ribbon notch tails
    ctx.fillStyle = theme.ribbonTail;
    ctx.strokeStyle = '#4A2F27';
    ctx.lineWidth = 4;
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
    ctx.fillStyle = theme.ribbonBg;
    ctx.fill();
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = '#4A2F27';
    ctx.stroke();

    ctx.fillStyle = '#4A2F27';
    ctx.textAlign = 'center';
    ctx.font = '700 30px Fredoka, system-ui, sans-serif';
    ctx.fillText(ribbonText, width / 2, ribbonY + 38, ribbonW - 44);

    // Scalloped cream doily medallion behind dessert
    const doilyY = 390;
    drawScallopedDoily(ctx, width / 2, doilyY, 138, theme.accentStroke, 20);

    // Draw hero dessert SVG
    if (dessertSvgEl) {
      try {
        const img = await loadSvgElementToImage(dessertSvgEl, 420);
        ctx.drawImage(img, width / 2 - 140, doilyY - 140, 280, 280);
      } catch {
        // Keep warm scalloped doily if SVG export fails
      }
    }

    // Little decorative sparkle dots around doily
    ctx.fillStyle = theme.sparkleA;
    ctx.beginPath();
    ctx.arc(width / 2 - 182, doilyY - 62, 7, 0, Math.PI * 2);
    ctx.arc(width / 2 + 186, doilyY + 42, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = theme.sparkleB;
    ctx.beginPath();
    ctx.arc(width / 2 + 180, doilyY - 58, 9, 0, Math.PI * 2);
    ctx.arc(width / 2 - 178, doilyY + 52, 7, 0, Math.PI * 2);
    ctx.fill();

    // Dessert name
    ctx.fillStyle = '#4A2F27';
    ctx.textAlign = 'center';
    ctx.font = '700 66px Fredoka, system-ui, sans-serif';
    ctx.fillText(dessert.name, width / 2, 598);

    // Cute cream title pill underneath dessert name
    ctx.font = '600 32px Fredoka, system-ui, sans-serif';
    const titleW = Math.min(width - 240, ctx.measureText(dessert.title).width + 64);
    drawRoundedRect(ctx, (width - titleW) / 2, 616, titleW, 52, 26);
    ctx.fillStyle = '#FFFBF2';
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(74, 47, 39, 0.28)';
    ctx.stroke();

    ctx.fillStyle = theme.titleColor;
    ctx.fillText(dessert.title, width / 2, 653, titleW - 30);

    // Short cozy summary
    ctx.fillStyle = '#4A2F27';
    ctx.font = '600 25px Nunito, system-ui, sans-serif';
    const descLines = wrapText(ctx, dessert.summary, 760);
    descLines.slice(0, 1).forEach((ln) => ctx.fillText(ln, width / 2, 704));

    // Three cute mini Baking Report cards
    const cardGap = 18;
    const trioX = 122;
    const trioW = (width - 244 - cardGap * 2) / 3;
    const trioY = 730;
    const trioH = 122;

    const reportItems = [
      { label: 'Fluffiness', value: `${dessert.fluffiness}%`, bar: true },
      { label: 'Chaos level', value: dessert.chaosLabel, bar: false },
      { label: 'Best time', value: dessert.bestTimeToEat, bar: false },
    ];
    reportItems.forEach((item, idx) => {
      const cx = trioX + idx * (trioW + cardGap);
      drawRoundedRect(ctx, cx, trioY, trioW, trioH, 24);
      ctx.fillStyle = '#FFFBF2';
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = 'rgba(74, 47, 39, 0.22)';
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#6C4B40';
      ctx.font = '700 20px Nunito, system-ui, sans-serif';
      ctx.fillText(item.label, cx + trioW / 2, trioY + 34);

      if (item.bar) {
        ctx.fillStyle = '#4A2F27';
        ctx.font = '700 32px Fredoka, system-ui, sans-serif';
        ctx.fillText(item.value, cx + trioW / 2, trioY + 74);

        const barW = trioW - 54;
        const barX = cx + 27;
        const barY = trioY + 90;
        drawRoundedRect(ctx, barX, barY, barW, 14, 7);
        ctx.fillStyle = theme.cardBg;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = 'rgba(74, 47, 39, 0.25)';
        ctx.stroke();

        const fillW = Math.max(16, (barW * dessert.fluffiness) / 100);
        drawRoundedRect(ctx, barX, barY, fillW, 14, 7);
        ctx.fillStyle = theme.barFill;
        ctx.fill();
      } else {
        ctx.fillStyle = '#4A2F27';
        ctx.font = '700 21px Fredoka, system-ui, sans-serif';
        const lines = wrapText(ctx, item.value, trioW - 30).slice(0, 2);
        const startY = lines.length === 1 ? trioY + 78 : trioY + 67;
        lines.forEach((ln, lIdx) => ctx.fillText(ln, cx + trioW / 2, startY + lIdx * 26));
      }
    });

    // Side-by-side Superpower & Weakness cards
    const halfGap = 18;
    const halfW = (width - 244 - halfGap) / 2;
    const swY = 874;
    const swH = 148;

    drawRoundedRect(ctx, 122, swY, halfW, swH, 26);
    ctx.fillStyle = theme.superpowerBg;
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(74, 47, 39, 0.22)';
    ctx.stroke();
    drawHeart(ctx, 122 + halfW - 30, swY + 30, 8, '#FFFBF2', 'rgba(74, 47, 39, 0.45)', 2);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#4A2F27';
    ctx.font = '700 24px Fredoka, system-ui, sans-serif';
    ctx.fillText('Superpower', 148, swY + 40);
    ctx.font = '600 21px Nunito, system-ui, sans-serif';
    wrapText(ctx, dessert.superpower, halfW - 52)
      .slice(0, 3)
      .forEach((ln, i) => ctx.fillText(ln, 148, swY + 74 + i * 27));

    const weakX = 122 + halfW + halfGap;
    drawRoundedRect(ctx, weakX, swY, halfW, swH, 26);
    ctx.fillStyle = theme.weaknessBg;
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(74, 47, 39, 0.22)';
    ctx.stroke();
    drawHeart(ctx, weakX + halfW - 30, swY + 30, 8, '#FFFBF2', 'rgba(74, 47, 39, 0.45)', 2);

    ctx.fillStyle = '#4A2F27';
    ctx.font = '700 24px Fredoka, system-ui, sans-serif';
    ctx.fillText('Weakness', weakX + 26, swY + 40);
    ctx.font = '600 21px Nunito, system-ui, sans-serif';
    wrapText(ctx, dessert.weakness, halfW - 52)
      .slice(0, 3)
      .forEach((ln, i) => ctx.fillText(ln, weakX + 26, swY + 74 + i * 27));

    // Cute Best Friend & Bakery Rival mini-cards with actual mini dessert art!
    const frY = 1042;
    const frH = 112;

    drawRoundedRect(ctx, 122, frY, halfW, frH, 26);
    ctx.fillStyle = '#FFFBF2';
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(74, 47, 39, 0.22)';
    ctx.stroke();

    if (friendSvgEl) {
      try {
        const fImg = await loadSvgElementToImage(friendSvgEl, 140);
        ctx.drawImage(fImg, 136, frY + 14, 84, 84);
      } catch {
        // Text remains cleanly visible
      }
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = '#6C4B40';
    ctx.font = '700 19px Nunito, system-ui, sans-serif';
    ctx.fillText('Best friend', friendSvgEl ? 230 : 148, frY + 46);
    ctx.fillStyle = '#4A2F27';
    ctx.font = '700 25px Fredoka, system-ui, sans-serif';
    ctx.fillText(friend.name, friendSvgEl ? 230 : 148, frY + 78, halfW - (friendSvgEl ? 124 : 46));

    drawRoundedRect(ctx, weakX, frY, halfW, frH, 26);
    ctx.fillStyle = '#FFFBF2';
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(74, 47, 39, 0.22)';
    ctx.stroke();

    if (rivalSvgEl) {
      try {
        const rImg = await loadSvgElementToImage(rivalSvgEl, 140);
        ctx.drawImage(rImg, weakX + 14, frY + 14, 84, 84);
      } catch {
        // Text remains cleanly visible
      }
    }
    ctx.fillStyle = '#6C4B40';
    ctx.font = '700 19px Nunito, system-ui, sans-serif';
    ctx.fillText('Bakery rival', rivalSvgEl ? weakX + 108 : weakX + 26, frY + 46);
    ctx.fillStyle = '#4A2F27';
    ctx.font = '700 25px Fredoka, system-ui, sans-serif';
    ctx.fillText(rival.name, rivalSvgEl ? weakX + 108 : weakX + 26, frY + 78, halfW - (rivalSvgEl ? 124 : 46));

    // Soft dashed ticket divider above Suntoup seal
    ctx.save();
    ctx.beginPath();
    ctx.setLineDash([8, 8]);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(74, 47, 39, 0.22)';
    ctx.moveTo(156, 1178);
    ctx.lineTo(width - 156, 1178);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    const isChaotic = mode === 'chaotic';
    if (isChaotic) {
      drawChaosCertifiedStamp(ctx, width - 196, 214, 62);
    }

    const stampText = isChaotic
      ? '© 2026 M&M · Toasted with Suntoup'
      : '© 2026 M&M · Baked with Suntoup';
    ctx.font = '700 22px Fredoka, system-ui, sans-serif';
    const stampTextW = ctx.measureText(stampText).width;

    if (includeQr) {
      // Split footer: Suntoup seal + site URL on left, dessert-themed scannable QR stamp on right
      const iconSize = 50;
      const iconGap = 12;
      const leftX = 184;
      const stampIconY = 1212;

      await drawSvgMarkup(
        ctx,
        isChaotic ? SUNTOUP_CHAOTIC_SEAL_SVG : SUNTOUP_SEAL_SVG,
        leftX,
        stampIconY,
        iconSize,
        iconSize
      );

      ctx.textAlign = 'left';
      ctx.fillStyle = '#4A2F27';
      ctx.font = '700 22px Fredoka, system-ui, sans-serif';
      ctx.fillText(stampText, leftX + iconSize + iconGap, stampIconY + 32, 460);

      if (SHARE_SITE_URL) {
        ctx.fillStyle = theme.titleColor;
        ctx.font = '700 19px Nunito, system-ui, sans-serif';
        ctx.fillText(SHARE_SITE_URL, leftX + iconSize + iconGap, stampIconY + 64, 460);
      }

      // Vertical soft dashed postage divider
      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([6, 7]);
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = theme.accentStroke;
      ctx.moveTo(732, 1202);
      ctx.lineTo(732, 1310);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Dessert-themed rounded QR badge on the right (high-contrast theme ink on cream)
      const qrBoxSize = 98;
      const qrBoxX = 782;
      const qrBoxY = 1196;
      const qrSize = 84;
      const qrX = qrBoxX + (qrBoxSize - qrSize) / 2;
      const qrY = qrBoxY + (qrBoxSize - qrSize) / 2;

      try {
        const qrDataUrl = await QRCode.toDataURL(SHARE_SITE_LINK, {
          width: 240,
          margin: 1,
          color: {
            dark: theme.titleColor,
            light: '#FFFBF2',
          },
          errorCorrectionLevel: 'M',
        });

        drawRoundedRect(ctx, qrBoxX - 4, qrBoxY - 4, qrBoxSize + 8, qrBoxSize + 8, 20);
        ctx.fillStyle = theme.ribbonBg;
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = theme.titleColor;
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
        ctx.fillStyle = theme.titleColor;
        ctx.font = '700 16px Fredoka, system-ui, sans-serif';
        ctx.fillText('Scan to play', qrBoxX + qrBoxSize / 2, qrBoxY + qrBoxSize + 24);
      } catch {
        // Keep clean postcard footer if QR generation fails
      }
    } else {
      const iconSize = 48;
      const iconGap = 12;
      const stampStartX = (width - (iconSize + iconGap + stampTextW)) / 2;
      const stampIconY = SHARE_SITE_URL ? 1192 : 1206;

      await drawSvgMarkup(
        ctx,
        isChaotic ? SUNTOUP_CHAOTIC_SEAL_SVG : SUNTOUP_SEAL_SVG,
        stampStartX,
        stampIconY,
        iconSize,
        iconSize
      );

      ctx.textAlign = 'left';
      ctx.fillStyle = '#4A2F27';
      ctx.font = '700 22px Fredoka, system-ui, sans-serif';
      ctx.fillText(stampText, stampStartX + iconSize + iconGap, stampIconY + 31);

      if (SHARE_SITE_URL) {
        ctx.textAlign = 'center';
        ctx.fillStyle = '#6C4B40';
        ctx.font = '700 19px Nunito, system-ui, sans-serif';
        ctx.fillText(SHARE_SITE_URL, width / 2, stampIconY + 70);
      }
    }

    ctx.restore();

    const dessertSlug = dessert.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const nameSlug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const fileName = nameSlug
      ? `which-dessert-${nameSlug}-${dessertSlug}.png`
      : `which-dessert-${dessertSlug}.png`;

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
  playerName?: string;
  bites?: number;
  dessertSvgEl: SVGSVGElement | null;
}

/**
 * Builds the crinkled zigzag-edged Bakery Receipt PNG as a Blob for sharing or download.
 */
export async function buildReceiptCardPngBlob({
  dessert,
  mode,
  playerName = '',
  bites = 0,
  dessertSvgEl,
}: ExportReceiptOptions): Promise<GeneratedCardPng | null> {
  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const cleanName = playerName.trim().slice(0, 24);
    const friend = DESSERTS[dessert.bestFriendId];
    const rival = DESSERTS[dessert.rivalId];
    const extra = RECEIPT_EXTRAS[dessert.id];
    const orderNumber = String(100 + dessert.id * 37 + (mode === 'chaotic' ? 99 : 0)).padStart(4, '0');

    // Pre-compute vertical layout so every combination (name on/off, bites 0..3)
    // has exact balanced margins above the bottom zigzag edge.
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

    // Fill entire canvas solidly so Instagram Stories never paints zigzag cutouts black
    ctx.fillStyle = mode === 'chaotic' ? '#F4DDD0' : '#F5E6D3';
    ctx.fillRect(0, 0, canvasW, canvasH);

    // Draw zigzag thermal-paper receipt silhouette with a gentle warm drop shadow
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
    ctx.shadowColor = 'rgba(74, 47, 39, 0.16)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = '#FFFBF2';
    ctx.fill();
    ctx.restore();
    ctx.lineWidth = 6;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#4A2F27';
    ctx.stroke();

    const drawDashLine = (y: number, alpha = 0.34) => {
      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([10, 9]);
      ctx.lineWidth = 3;
      ctx.strokeStyle = `rgba(74, 47, 39, ${alpha})`;
      ctx.moveTo(padX + 44, y);
      ctx.lineTo(padX + paperW - 44, y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    };

    // Header
    ctx.textAlign = 'center';
    ctx.fillStyle = '#4A2F27';
    ctx.font = '700 42px Fredoka, system-ui, sans-serif';
    ctx.fillText('SUNTOUP’S BAKERY', canvasW / 2, 124);

    ctx.fillStyle = '#6C4B40';
    ctx.font = '700 22px Nunito, system-ui, sans-serif';
    ctx.fillText(
      `${mode === 'chaotic' ? 'CHAOTIC COUNTER' : 'COZY COUNTER'} · ORDER #${orderNumber}`,
      canvasW / 2,
      162
    );

    if (cleanName) {
      ctx.fillStyle = '#9B5E2A';
      ctx.font = '700 26px Fredoka, system-ui, sans-serif';
      ctx.fillText(`FOR: ${cleanName.toUpperCase()}`, canvasW / 2, 202);
    }

    drawDashLine(cursorY);

    // Mini hero dessert SVG
    if (dessertSvgEl) {
      try {
        const img = await loadSvgElementToImage(dessertSvgEl, 320);
        ctx.drawImage(img, canvasW / 2 - 108, cursorY + 18, 216, 216);
      } catch {
        // Keep clean receipt typography if SVG fails
      }
    }

    ctx.fillStyle = '#4A2F27';
    ctx.font = '700 50px Fredoka, system-ui, sans-serif';
    ctx.fillText(dessert.name, canvasW / 2, cursorY + 278);

    ctx.fillStyle = '#9B5E2A';
    ctx.font = '600 26px Fredoka, system-ui, sans-serif';
    ctx.fillText(dessert.title, canvasW / 2, cursorY + 318);

    drawDashLine(itemsStartY);

    const rows: Array<[string, string, string?]> = [
      ['1x Fluffiness', `${dessert.fluffiness}%`],
      ['1x Chaos vibe', dessert.chaosLabel],
      ['1x Best time', dessert.bestTimeToEat],
      [`1x ${extra.lineItem}`, 'FREE'],
    ];
    if (bites > 0) {
      rows.push([`${bites}x Sneaky nibble${bites > 1 ? 's' : ''}`, 'CAUGHT', '#9B5E2A']);
    }

    let rowY = itemsStartY + 46;
    rows.forEach(([left, right, color]) => {
      ctx.textAlign = 'left';
      ctx.fillStyle = color ?? '#6C4B40';
      ctx.font = '700 22px Nunito, system-ui, sans-serif';
      ctx.fillText(left, padX + 48, rowY, 370);

      ctx.textAlign = 'right';
      ctx.fillStyle = color ?? '#4A2F27';
      ctx.font = '700 22px Nunito, system-ui, sans-serif';
      ctx.fillText(right, padX + paperW - 48, rowY, 270);
      rowY += 44;
    });

    drawDashLine(rowY - 6);

    ctx.textAlign = 'left';
    ctx.font = '700 22px Nunito, system-ui, sans-serif';
    ctx.fillStyle = '#4A2F27';
    ctx.fillText(`Best friend: ${friend.name}`, padX + 48, metaY);
    ctx.fillText(`Bakery rival: ${rival.name}`, padX + 48, metaY + 38);
    ctx.fillStyle = '#6C4B40';
    ctx.font = 'italic 600 21px Nunito, system-ui, sans-serif';
    ctx.fillText(`Note: ${extra.orderNote}`, padX + 48, metaY + 76, paperW - 96);

    drawDashLine(metaY + 106);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#6C4B40';
    ctx.font = '700 21px Nunito, system-ui, sans-serif';
    ctx.fillText('TOTAL DUE', canvasW / 2, metaY + 146);

    ctx.fillStyle = '#4A2F27';
    ctx.font = '700 32px Fredoka, system-ui, sans-serif';
    ctx.fillText(extra.totalLine, canvasW / 2, metaY + 188, paperW - 90);

    // Real scannable cocoa-brown QR code pointing to Suntoup's Bakery
    try {
      const qrDataUrl = await QRCode.toDataURL(SHARE_SITE_LINK, {
        width: 272,
        margin: 1,
        color: {
          dark: '#4A2F27',
          light: '#FFFBF2',
        },
        errorCorrectionLevel: 'M',
      });
      await new Promise<void>((resolve) => {
        const qrImg = new Image();
        qrImg.onload = () => {
          const qx = (canvasW - qrSize) / 2;
          drawRoundedRect(ctx, qx - 10, qrY - 10, qrSize + 20, qrSize + 20, 18);
          ctx.fillStyle = '#FFFBF2';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = 'rgba(74, 47, 39, 0.25)';
          ctx.stroke();
          ctx.drawImage(qrImg, qx, qrY, qrSize, qrSize);
          resolve();
        };
        qrImg.onerror = () => resolve();
        qrImg.src = qrDataUrl;
      });
    } catch {
      // Leave clean space if QR generation fails
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#6C4B40';
    ctx.font = '700 19px Nunito, system-ui, sans-serif';
    ctx.fillText('Scan to bake your twin!', canvasW / 2, scanLabelY);

    drawDashLine(stampDividerY, 0.2);

    const isChaoticReceipt = mode === 'chaotic';
    if (isChaoticReceipt) {
      drawChaosCertifiedStamp(ctx, canvasW - 142, 232, 54);
    }

    const stampText = '© 2026 M&M · Suntoup';
    ctx.font = '700 22px Fredoka, system-ui, sans-serif';
    const stampTextW = ctx.measureText(stampText).width;
    const iconSize = 46;
    const iconGap = 10;
    const stampStartX = (canvasW - (iconSize + iconGap + stampTextW)) / 2;

    await drawSvgMarkup(
      ctx,
      isChaoticReceipt ? SUNTOUP_CHAOTIC_SEAL_SVG : SUNTOUP_SEAL_SVG,
      stampStartX,
      stampY,
      iconSize,
      iconSize
    );
    ctx.textAlign = 'left';
    ctx.fillStyle = '#4A2F27';
    ctx.font = '700 22px Fredoka, system-ui, sans-serif';
    ctx.fillText(stampText, stampStartX + iconSize + iconGap, stampY + 29);

    if (SHARE_SITE_URL) {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#6C4B40';
      ctx.font = '700 18px Nunito, system-ui, sans-serif';
      ctx.fillText(SHARE_SITE_URL, canvasW / 2, siteUrlY);
    }

    const dessertSlug = dessert.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const nameSlug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const fileName = nameSlug
      ? `bakery-receipt-${nameSlug}-${dessertSlug}.png`
      : `bakery-receipt-${dessertSlug}.png`;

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
