import { useEffect, useState, type RefObject } from 'react';
import QRCode from 'qrcode';
import { RECEIPT_EXTRAS } from '../data/bakeryExtras';
import { DESSERTS, type Dessert, type QuizMode } from '../data/quizData';
import { SHARE_SITE_LINK, SHARE_SITE_URL } from '../utils/exportResultCard';
import type { HatId } from '../utils/stickerBook';
import { ChefKittyArt } from './ChefKittyStamp';
import { DessertArt, type TossedSprinkle } from './DessertArt';

interface ReceiptCardViewProps {
  dessert: Dessert;
  mode: QuizMode;
  playerName: string;
  bites: number;
  hat?: HatId;
  tossedSprinkles: TossedSprinkle[];
  svgRef?: RefObject<SVGSVGElement | null>;
  onBounce: () => void;
}

/**
 * Cute crinkled café-receipt presentation of the quiz result.
 */
export function ReceiptCardView({
  dessert,
  mode,
  playerName,
  bites,
  hat = 'classic',
  tossedSprinkles,
  svgRef,
  onBounce,
}: ReceiptCardViewProps) {
  const bestFriend = DESSERTS[dessert.bestFriendId];
  const rival = DESSERTS[dessert.rivalId];
  const extra = RECEIPT_EXTRAS[dessert.id];
  const orderNumber = String(100 + dessert.id * 37 + (mode === 'chaotic' ? 99 : 0)).padStart(4, '0');
  const isChaotic = mode === 'chaotic';
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(SHARE_SITE_LINK, {
      width: 220,
      margin: 1,
      color: { dark: '#4A2F27', light: '#FFFBF2' },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      aria-label={`${dessert.name} bakery receipt`}
      className="relative mx-auto w-full max-w-md drop-shadow-[0_12px_20px_rgba(74,47,39,0.16)]"
    >
      {/* Zigzag top edge */}
      <svg viewBox="0 0 360 16" className="block w-full" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 16 L15 2 L30 16 L45 2 L60 16 L75 2 L90 16 L105 2 L120 16 L135 2 L150 16 L165 2 L180 16 L195 2 L210 16 L225 2 L240 16 L255 2 L270 16 L285 2 L300 16 L315 2 L330 16 L345 2 L360 16 Z"
          fill="#FFFBF2"
        />
      </svg>

      {/* Main cream thermal-paper receipt body */}
      <div
        className={`relative bg-[#FFFBF2] px-6 py-6 sm:px-8 text-left text-[#4A2F27] border-x-[2.5px] border-[#4A2F27]/20 ${
          isChaotic ? 'rotate-[0.6deg]' : ''
        }`}
      >
        {/* Tilted CHAOS CERTIFIED stamp in Chaotic mode */}
        {isChaotic && (
          <div
            className="animate-chaos-stamp pointer-events-none absolute right-4 top-18 z-10 flex h-18 w-18 flex-col items-center justify-center rounded-full border-[3px] border-[#B85A43] bg-[#FFFBF2]/90 p-1 text-center shadow-bakery-sm"
            aria-label="Chaos certified"
          >
            <div className="flex h-full w-full flex-col items-center justify-center rounded-full border-[1.5px] border-dashed border-[#B85A43]">
              <span className="font-display text-[10px] font-bold leading-none tracking-wider text-[#B85A43]">
                CHAOS
              </span>
              <span className="mt-0.5 font-display text-[8px] font-bold leading-none tracking-wider text-[#B85A43]">
                CERTIFIED
              </span>
              <span className="mt-0.5 text-[8px] leading-none text-[#B85A43]" aria-hidden="true">
                ★ ★ ★
              </span>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="text-center">
          <p className="font-display text-2xl font-bold tracking-wide text-[#4A2F27]">
            SUNTOUP’S BAKERY
          </p>
          <p className="text-base font-semibold text-[#6C4B40]">
            {isChaotic ? 'CHAOTIC COUNTER · ORDER #' : 'COZY COUNTER · ORDER #'}{orderNumber}
          </p>
          {isChaotic && (
            <div className="mt-1.5 inline-block -rotate-1 chaos-tape rounded-full px-3 py-0.5">
              <span className="font-display text-xs font-bold tracking-wide text-[#4A2F27]">
                ★ EXTRA UNHINGED ORDER ★
              </span>
            </div>
          )}
          {playerName && (
            <p className="mt-1.5 font-display text-lg font-bold text-[#9B5E2A]">
              FOR: {playerName.toUpperCase()}
            </p>
          )}
        </div>

        <hr className="my-4 border-t-2 border-dashed border-[#4A2F27]/30" />

        {/* Mini dessert illustration */}
        <div className="flex flex-col items-center text-center">
          <button
            type="button"
            onClick={onBounce}
            className="cursor-pointer rounded-full focus-visible:outline-offset-4"
            aria-label={`Give your ${dessert.name} a happy bounce`}
          >
            <DessertArt
              id={dessert.id}
              size={140}
              blink
              bites={bites}
              tossedSprinkles={tossedSprinkles}
              svgRef={svgRef}
              className="h-32 w-32"
            />
          </button>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#4A2F27]">
            {dessert.name}
          </h1>
          <p className="font-display text-lg font-semibold text-[#9B5E2A]">
            {dessert.title}
          </p>
        </div>

        <hr className="my-4 border-t-2 border-dashed border-[#4A2F27]/30" />

        {/* Itemized personality breakdown */}
        <div className="space-y-2.5 font-body text-base font-semibold">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[#6C4B40]">1x Fluffiness</span>
            <span className="font-bold tabular-nums">{dessert.fluffiness}%</span>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[#6C4B40]">1x Chaos vibe</span>
            <span className="text-right font-bold">{dessert.chaosLabel}</span>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[#6C4B40]">1x Best time</span>
            <span className="text-right font-bold">{dessert.bestTimeToEat}</span>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[#6C4B40]">1x {extra.lineItem}</span>
            <span className="font-bold">FREE</span>
          </div>
          {bites > 0 && (
            <div className="flex items-baseline justify-between gap-3 text-[#9B5E2A]">
              <span>{bites}x Sneaky nibble{bites > 1 ? 's' : ''}</span>
              <span className="font-bold">CAUGHT</span>
            </div>
          )}
        </div>

        <hr className="my-4 border-t-2 border-dashed border-[#4A2F27]/30" />

        <div className="space-y-2 text-base font-semibold">
          <div>
            <span className="font-bold text-[#4A2F27]">Best friend: </span>
            <span>{bestFriend.name}</span>
          </div>
          <div>
            <span className="font-bold text-[#4A2F27]">Bakery rival: </span>
            <span>{rival.name}</span>
          </div>
          <div>
            <span className="font-bold text-[#4A2F27]">Note: </span>
            <span className="italic text-[#6C4B40]">{extra.orderNote}</span>
          </div>
        </div>

        <hr className="my-4 border-t-2 border-dashed border-[#4A2F27]/30" />

        {/* Funny order total */}
        <div className="text-center">
          <p className="text-base font-bold uppercase tracking-wider text-[#6C4B40]">
            TOTAL DUE
          </p>
          <p className="mt-0.5 font-display text-xl font-bold text-[#4A2F27]">
            {extra.totalLine}
          </p>
        </div>

        {/* Real scannable cocoa-brown QR code */}
        <div className="mt-5 flex flex-col items-center gap-2 text-center">
          {qrDataUrl && (
            <div className="rounded-xl border-2 border-[#4A2F27]/25 bg-[#FFFBF2] p-2">
              <img
                src={qrDataUrl}
                alt={`QR code linking to ${SHARE_SITE_URL}`}
                width={96}
                height={96}
                className="h-24 w-24"
              />
            </div>
          )}
          <span className="text-sm font-bold text-[#6C4B40]">
            Scan to bake your twin!
          </span>
        </div>

        <hr className="mt-4 mb-3.5 border-t-2 border-dashed border-[#4A2F27]/20" />

        {/* Tiny Suntoup stamp + site URL at bottom */}
        <div className="flex flex-col items-center justify-center gap-1.5 text-center">
          <div className="flex items-center justify-center gap-2">
            <ChefKittyArt size={38} blink chaotic={isChaotic} hat={hat} />
            <span className="font-display text-base font-bold text-[#4A2F27]">
              © 2026 M&amp;M · Suntoup
            </span>
          </div>
          <a
            href={SHARE_SITE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-[#6C4B40] underline decoration-[#6C4B40]/35 underline-offset-4 hover:text-[#4A2F27] hover:decoration-[#4A2F27]"
          >
            {SHARE_SITE_URL}
          </a>
        </div>
      </div>

      {/* Zigzag bottom edge */}
      <svg viewBox="0 0 360 16" className="block w-full" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 0 L15 14 L30 0 L45 14 L60 0 L75 14 L90 0 L105 14 L120 0 L135 14 L150 0 L165 14 L180 0 L195 14 L210 0 L225 14 L240 0 L255 14 L270 0 L285 14 L300 0 L315 14 L330 0 L345 14 L360 0 Z"
          fill="#FFFBF2"
        />
      </svg>
    </section>
  );
}
