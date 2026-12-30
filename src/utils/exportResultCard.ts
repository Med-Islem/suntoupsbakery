import { DESSERTS, type Dessert, type QuizMode } from '../data/quizData';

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

function loadSvgElementToImage(svgEl: SVGSVGElement): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const clone = svgEl.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', '420');
    clone.setAttribute('height', '420');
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

/**
 * Generates a cute 1080×1350 PNG bakery result card for sharing in group chats.
 */
export async function downloadResultCardPng(
  dessert: Dessert,
  mode: QuizMode,
  svgEl: SVGSVGElement | null
): Promise<boolean> {
  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const width = 1080;
    const height = 1350;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    const friend = DESSERTS[dessert.bestFriendId];
    const rival = DESSERTS[dessert.rivalId];

    // Cream background
    ctx.fillStyle = '#FFF6E9';
    ctx.fillRect(0, 0, width, height);

    // Decorative soft corner sprinkles
    const sprinkles = [
      { x: 90, y: 120, r: 0.4, c: '#F2B8A8', w: 28, h: 12 },
      { x: 980, y: 140, r: -0.5, c: '#C7D6B0', w: 28, h: 12 },
      { x: 110, y: 1220, r: -0.35, c: '#D99A5B', w: 28, h: 12 },
      { x: 960, y: 1210, r: 0.6, c: '#F2B8A8', w: 28, h: 12 },
      { x: 190, y: 74, r: 0.9, c: '#C7D6B0', w: 22, h: 10 },
      { x: 890, y: 80, r: -0.8, c: '#D99A5B', w: 22, h: 10 },
      { x: 96, y: 620, r: 0.25, c: '#F2B8A8', w: 24, h: 11 },
      { x: 986, y: 710, r: -0.3, c: '#C7D6B0', w: 24, h: 11 },
    ];
    for (const s of sprinkles) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.r);
      drawRoundedRect(ctx, -s.w / 2, -s.h / 2, s.w, s.h, s.h / 2);
      ctx.fillStyle = s.c;
      ctx.fill();
      ctx.strokeStyle = 'rgba(74, 47, 39, 0.2)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    // Outer bakery card
    drawRoundedRect(ctx, 64, 68, width - 128, height - 136, 56);
    ctx.fillStyle = '#F8E7C4';
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#4A2F27';
    ctx.stroke();

    // Top kicker
    ctx.textAlign = 'center';
    ctx.fillStyle = '#6C4B40';
    ctx.font = '700 28px Nunito, system-ui, sans-serif';
    ctx.fillText(
      mode === 'chaotic'
        ? 'WHICH DESSERT ARE YOU? · CHAOTIC MODE'
        : 'WHICH DESSERT ARE YOU?',
      width / 2,
      146
    );

    // Soft glow circle behind dessert
    ctx.save();
    ctx.beginPath();
    ctx.arc(width / 2, 360, 155, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFBF2';
    ctx.fill();
    ctx.restore();

    // Draw SVG dessert art
    if (svgEl) {
      try {
        const img = await loadSvgElementToImage(svgEl);
        ctx.drawImage(img, width / 2 - 165, 195, 330, 330);
      } catch {
        // Fallback: keep warm cream medallion if SVG serialization is blocked
      }
    }

    // Dessert name & funny title
    ctx.fillStyle = '#4A2F27';
    ctx.font = '700 72px Fredoka, system-ui, sans-serif';
    ctx.fillText(dessert.name, width / 2, 588);

    ctx.fillStyle = '#9B5E2A';
    ctx.font = '600 40px Fredoka, system-ui, sans-serif';
    ctx.fillText(dessert.title, width / 2, 642);

    // Short summary/description
    ctx.fillStyle = '#4A2F27';
    ctx.font = '600 27px Nunito, system-ui, sans-serif';
    const descLines = wrapText(ctx, dessert.summary, 760);
    descLines.slice(0, 2).forEach((ln, idx) => {
      ctx.fillText(ln, width / 2, 702 + idx * 36);
    });

    // Baking report strip
    drawRoundedRect(ctx, 118, 762, width - 236, 118, 28);
    ctx.fillStyle = '#FFFBF2';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(74, 47, 39, 0.25)';
    ctx.stroke();

    const colW = (width - 236) / 3;
    const stats = [
      { label: 'Fluffiness', value: `${dessert.fluffiness}%` },
      { label: 'Chaos level', value: dessert.chaosLabel },
      { label: 'Best friend', value: friend.name },
    ];
    stats.forEach((stat, idx) => {
      const cx = 118 + colW * idx + colW / 2;
      ctx.fillStyle = '#6C4B40';
      ctx.font = '700 22px Nunito, system-ui, sans-serif';
      ctx.fillText(stat.label, cx, 804);

      ctx.fillStyle = '#4A2F27';
      ctx.font = '700 24px Fredoka, system-ui, sans-serif';
      const valLines = wrapText(ctx, stat.value, colW - 26);
      ctx.fillText(valLines[0] ?? stat.value, cx, 846);
    });

    // Superpower box
    drawRoundedRect(ctx, 118, 912, width - 236, 126, 28);
    ctx.fillStyle = '#DCE7CB';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(74, 47, 39, 0.2)';
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#4A2F27';
    ctx.font = '700 26px Fredoka, system-ui, sans-serif';
    ctx.fillText('Superpower', 152, 956);
    ctx.font = '600 24px Nunito, system-ui, sans-serif';
    wrapText(ctx, dessert.superpower, width - 304)
      .slice(0, 2)
      .forEach((ln, i) => ctx.fillText(ln, 152, 994 + i * 30));

    // Weakness box
    drawRoundedRect(ctx, 118, 1060, width - 236, 126, 28);
    ctx.fillStyle = '#F8D3C8';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(74, 47, 39, 0.2)';
    ctx.stroke();

    ctx.fillStyle = '#4A2F27';
    ctx.font = '700 26px Fredoka, system-ui, sans-serif';
    ctx.fillText('Weakness', 152, 1104);
    ctx.font = '600 24px Nunito, system-ui, sans-serif';
    wrapText(ctx, dessert.weakness, width - 304)
      .slice(0, 2)
      .forEach((ln, i) => ctx.fillText(ln, 152, 1142 + i * 30));

    // Footer rival & time
    ctx.textAlign = 'center';
    ctx.fillStyle = '#6C4B40';
    ctx.font = '700 22px Nunito, system-ui, sans-serif';
    ctx.fillText(
      `Bakery rival: ${rival.name}  ·  Best time: ${dessert.bestTimeToEat}`,
      width / 2,
      1218
    );

    // Matching mini Suntoup + © 2026 M&M seal
    const kittySvg = `<svg xmlns="http://www.w3.org/2000/svg" width="88" height="88" viewBox="0 0 88 88" fill="none">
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

    const stampText = '© 2026 M&M · Baked with Suntoup';
    ctx.font = '700 22px Fredoka, system-ui, sans-serif';
    const stampTextW = ctx.measureText(stampText).width;
    const iconSize = 50;
    const iconGap = 12;
    const totalStampW = iconSize + iconGap + stampTextW;
    const stampStartX = (width - totalStampW) / 2;

    try {
      const kittyBlob = new Blob([kittySvg], { type: 'image/svg+xml;charset=utf-8' });
      const kittyUrl = URL.createObjectURL(kittyBlob);
      const kittyImg = await new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          URL.revokeObjectURL(kittyUrl);
          resolve(img);
        };
        img.onerror = (err) => {
          URL.revokeObjectURL(kittyUrl);
          reject(err);
        };
        img.src = kittyUrl;
      });
      ctx.drawImage(kittyImg, stampStartX, 1228, iconSize, iconSize);
    } catch {
      // Skip icon gracefully if blocked
    }

    ctx.textAlign = 'left';
    ctx.fillStyle = '#4A2F27';
    ctx.font = '700 22px Fredoka, system-ui, sans-serif';
    ctx.fillText(stampText, stampStartX + iconSize + iconGap, 1261);

    const slug = dessert.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `which-dessert-${slug}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    return false;
  }
}
