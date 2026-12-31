import { useEffect, useState, type RefObject } from 'react';
import QRCode from 'qrcode';
import { type Dessert, type QuizMode } from '../data/quizData';
import { useAppPreferences } from '../i18n/AppPreferencesContext';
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
  const { t, isRtl, isDark, getDessert, getReceiptExtras } = useAppPreferences();
  const localized = getDessert(dessert.id);
  const bestFriend = getDessert(dessert.bestFriendId);
  const rival = getDessert(dessert.rivalId);
  const extra = getReceiptExtras(dessert.id);
  const orderNumber = String(100 + dessert.id * 37 + (mode === 'chaotic' ? 99 : 0)).padStart(4, '0');
  const isChaotic = mode === 'chaotic';
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(SHARE_SITE_LINK, {
      width: 220,
      margin: 1,
      color: {
        dark: isDark ? '#2A1C16' : '#4A2F27',
        light: isDark ? '#E8D8C2' : '#FFFBF2',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isDark]);

  const zigzagFill = isDark ? '#221A29' : '#FFFBF2';
  const zigzagStroke = isDark ? 'rgba(213, 175, 120, 0.55)' : 'rgba(74, 47, 39, 0.2)';

  return (
    <section
      aria-label={`${localized.name} ${t.receipt}`}
      className="relative mx-auto w-full max-w-md drop-shadow-[0_12px_20px_rgba(74,47,39,0.16)] dark:drop-shadow-[0_18px_32px_rgba(4,2,8,0.68)]"
    >
      {/* Zigzag top edge */}
      <svg viewBox="0 0 360 16" className="block w-full" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 16 L15 2 L30 16 L45 2 L60 16 L75 2 L90 16 L105 2 L120 16 L135 2 L150 16 L165 2 L180 16 L195 2 L210 16 L225 2 L240 16 L255 2 L270 16 L285 2 L300 16 L315 2 L330 16 L345 2 L360 16 Z"
          fill={zigzagFill}
        />
        <path
          d="M0 16 L15 2 L30 16 L45 2 L60 16 L75 2 L90 16 L105 2 L120 16 L135 2 L150 16 L165 2 L180 16 L195 2 L210 16 L225 2 L240 16 L255 2 L270 16 L285 2 L300 16 L315 2 L330 16 L345 2 L360 16"
          fill="none"
          stroke={zigzagStroke}
          strokeWidth="1.5"
        />
      </svg>

      {/* Main cream (or Midnight Bakery velvet) thermal-paper receipt body */}
      <div
        className={`relative bg-[#FFFBF2] dark:bg-[#221A29] px-6 py-6 sm:px-8 text-start text-[#4A2F27] dark:text-[#EAE0D5] border-x-[2.5px] border-[#4A2F27]/20 dark:border-[#D5AF78]/45 transition-colors duration-300 ${
          isChaotic ? 'rotate-[0.6deg]' : ''
        }`}
      >
        {/* Subtle antique-gold corner stars at night */}
        {isDark && (
          <>
            <span className="pointer-events-none absolute start-4 top-4 text-xs text-[#DCBA87]/70" aria-hidden="true">✦</span>
            <span className="pointer-events-none absolute end-4 top-4 text-xs text-[#DCBA87]/70" aria-hidden="true">✦</span>
            <span className="pointer-events-none absolute start-4 bottom-4 text-[10px] text-[#C4AECE]/55" aria-hidden="true">✦</span>
            <span className="pointer-events-none absolute end-4 bottom-4 text-[10px] text-[#C4AECE]/55" aria-hidden="true">✦</span>
          </>
        )}

        {/* Tilted CHAOS CERTIFIED stamp in Chaotic mode */}
        {isChaotic && (
          <div
            className="animate-chaos-stamp pointer-events-none absolute end-4 top-18 z-10 flex h-18 w-18 flex-col items-center justify-center rounded-full border-[3px] border-[#B85A43] dark:border-[#E2907E] bg-[#FFFBF2]/90 dark:bg-[#2B1B24]/92 p-1 text-center shadow-bakery-sm"
            aria-label="Chaos certified"
          >
            <div className="flex h-full w-full flex-col items-center justify-center rounded-full border-[1.5px] border-dashed border-[#B85A43] dark:border-[#E2907E]">
              <span className="font-display text-[10px] font-bold leading-none tracking-wider text-[#B85A43] dark:text-[#E2907E]">
                {t.chaosStampTop}
              </span>
              <span className="mt-0.5 font-display text-[8px] font-bold leading-none tracking-wider text-[#B85A43] dark:text-[#E2907E]">
                {t.chaosStampBottom}
              </span>
              <span className="mt-0.5 text-[8px] leading-none text-[#B85A43] dark:text-[#E2907E]" aria-hidden="true">
                ★ ★ ★
              </span>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="text-center">
          <p className="font-display text-2xl font-bold tracking-wide text-[#4A2F27] dark:text-[#EAE0D5]">
            {isRtl ? 'مخبز سانتوب' : 'SUNTOUP’S BAKERY'}
          </p>
          <p className="text-base font-semibold text-[#6C4B40] dark:text-[#B8A49B]">
            {isChaotic ? t.receiptCounterChaotic : t.receiptCounterCozy}
            {orderNumber}
          </p>
          {isChaotic && (
            <div className="mt-1.5 inline-block -rotate-1 chaos-tape rounded-full px-3 py-0.5">
              <span className="font-display text-xs font-bold tracking-wide text-[#4A2F27] dark:text-[#EAE0D5]">
                {t.receiptUnhinged}
              </span>
            </div>
          )}
          {playerName && (
            <p className="mt-1.5 font-display text-lg font-bold text-[#9B5E2A] dark:text-[#DCBA87]">
              {t.receiptFor(playerName)}
            </p>
          )}
        </div>

        <hr className="my-4 border-t-2 border-dashed border-[#4A2F27]/30 dark:border-[#D5AF78]/32" />

        {/* Mini dessert illustration (warm candlelit oat doily in dark mode so outlines stay crisp!) */}
        <div className="flex flex-col items-center text-center">
          <button
            type="button"
            onClick={onBounce}
            className="relative flex cursor-pointer items-center justify-center rounded-full p-2 focus-visible:outline-offset-4"
            aria-label={localized.name}
          >
            {isDark && (
              <span
                className="pointer-events-none absolute h-30 w-30 rounded-full border-2 border-dashed border-[#C89D6C] bg-[#E4D3BE] shadow-[0_0_24px_rgba(220,186,135,0.2)]"
                aria-hidden="true"
              />
            )}
            <DessertArt
              id={dessert.id}
              size={140}
              blink
              bites={bites}
              tossedSprinkles={tossedSprinkles}
              svgRef={svgRef}
              className="relative z-10 h-32 w-32"
            />
          </button>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#4A2F27] dark:text-[#EAE0D5]">
            {localized.name}
          </h1>
          <p className="font-display text-lg font-semibold text-[#9B5E2A] dark:text-[#DCBA87]">
            {localized.title}
          </p>
        </div>

        <hr className="my-4 border-t-2 border-dashed border-[#4A2F27]/30 dark:border-[#D5AF78]/32" />

        {/* Itemized personality breakdown */}
        <div className="space-y-2.5 font-body text-base font-semibold">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[#6C4B40] dark:text-[#B8A49B]">1× {t.fluffiness}</span>
            <span className="font-bold tabular-nums">{localized.fluffiness}%</span>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[#6C4B40] dark:text-[#B8A49B]">1× {t.chaosLevel}</span>
            <span className="text-end font-bold">{localized.chaosLabel}</span>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[#6C4B40] dark:text-[#B8A49B]">1× {t.bestTimeToEat}</span>
            <span className="text-end font-bold">{localized.bestTimeToEat}</span>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[#6C4B40] dark:text-[#B8A49B]">1× {extra.lineItem}</span>
            <span className="font-bold">{t.receiptFree}</span>
          </div>
          {bites > 0 && (
            <div className="flex items-baseline justify-between gap-3 text-[#9B5E2A] dark:text-[#DCBA87]">
              <span>{t.receiptNibbles(bites)}</span>
              <span className="font-bold">{t.receiptCaught}</span>
            </div>
          )}
        </div>

        <hr className="my-4 border-t-2 border-dashed border-[#4A2F27]/30 dark:border-[#D5AF78]/32" />

        <div className="space-y-2 text-base font-semibold">
          <div>
            <span className="font-bold text-[#4A2F27] dark:text-[#EAE0D5]">{t.receiptBestFriend} </span>
            <span className="dark:text-[#D9CCBF]">{bestFriend.name}</span>
          </div>
          <div>
            <span className="font-bold text-[#4A2F27] dark:text-[#EAE0D5]">{t.receiptRival} </span>
            <span className="dark:text-[#D9CCBF]">{rival.name}</span>
          </div>
          <div>
            <span className="font-bold text-[#4A2F27] dark:text-[#EAE0D5]">{t.receiptNote} </span>
            <span className="italic text-[#6C4B40] dark:text-[#B8A49B]">{extra.orderNote}</span>
          </div>
        </div>

        <hr className="my-4 border-t-2 border-dashed border-[#4A2F27]/30 dark:border-[#D5AF78]/32" />

        {/* Funny order total */}
        <div className="text-center">
          <p className="text-base font-bold uppercase tracking-wider text-[#6C4B40] dark:text-[#B8A49B]">
            {t.receiptTotalDue}
          </p>
          <p className="mt-0.5 font-display text-xl font-bold text-[#4A2F27] dark:text-[#DCBA87]">
            {extra.totalLine}
          </p>
        </div>

        {/* Real scannable QR code */}
        <div className="mt-5 flex flex-col items-center gap-2 text-center">
          {qrDataUrl && (
            <div className="rounded-xl border-2 border-[#4A2F27]/25 bg-[#FFFBF2] p-2 dark:border-[#D5AF78]/70 dark:bg-[#E8D8C2]">
              <img
                src={qrDataUrl}
                alt={`QR code linking to ${SHARE_SITE_URL}`}
                width={96}
                height={96}
                className="h-24 w-24"
              />
            </div>
          )}
          <span className="text-sm font-bold text-[#6C4B40] dark:text-[#B8A49B]">
            {t.receiptScan}
          </span>
        </div>

        <hr className="mt-4 mb-3.5 border-t-2 border-dashed border-[#4A2F27]/20 dark:border-[#D5AF78]/26" />

        {/* Tiny Suntoup stamp + site URL at bottom */}
        <div className="flex flex-col items-center justify-center gap-1.5 text-center">
          <div className="flex items-center justify-center gap-2">
            <ChefKittyArt size={38} blink chaotic={isChaotic} sleepy={isDark && !isChaotic} hat={hat} />
            <span className="font-display text-base font-bold text-[#4A2F27] dark:text-[#EAE0D5]" dir="ltr">
              © 2026 M&amp;M · Suntoup
            </span>
          </div>
          <a
            href={SHARE_SITE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="text-sm font-bold text-[#6C4B40] underline decoration-[#6C4B40]/35 underline-offset-4 hover:text-[#4A2F27] hover:decoration-[#4A2F27] dark:text-[#B8A49B] dark:decoration-[#B8A49B]/35 dark:hover:text-[#DCBA87] dark:hover:decoration-[#DCBA87]"
          >
            {SHARE_SITE_URL}
          </a>
        </div>
      </div>

      {/* Zigzag bottom edge */}
      <svg viewBox="0 0 360 16" className="block w-full" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 0 L15 14 L30 0 L45 14 L60 0 L75 14 L90 0 L105 14 L120 0 L135 14 L150 0 L165 14 L180 0 L195 14 L210 0 L225 14 L240 0 L255 14 L270 0 L285 14 L300 0 L315 14 L330 0 L345 14 L360 0 Z"
          fill={zigzagFill}
        />
        <path
          d="M0 0 L15 14 L30 0 L45 14 L60 0 L75 14 L90 0 L105 14 L120 0 L135 14 L150 0 L165 14 L180 0 L195 14 L210 0 L225 14 L240 0 L255 14 L270 0 L285 14 L300 0 L315 14 L330 0 L345 14 L360 0"
          fill="none"
          stroke={zigzagStroke}
          strokeWidth="1.5"
        />
      </svg>
    </section>
  );
}
