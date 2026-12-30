import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Copy,
  Download,
  Heart,
  LayoutGrid,
  Receipt,
  RotateCcw,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import { PEP_TALKS } from '../data/bakeryExtras';
import { DESSERT_CARD_THEMES } from '../data/dessertThemes';
import { DESSERTS, type Dessert, type DessertId, type QuizMode } from '../data/quizData';
import { bakeryAudio } from '../utils/bakeryAudio';
import {
  SHARE_SITE_LINK,
  buildReceiptCardPngBlob,
  buildResultCardPngBlob,
  downloadReceiptCardPng,
  downloadResultCardPng,
} from '../utils/exportResultCard';
import { unlockSticker } from '../utils/stickerBook';
import { CardPatternLayer, CornerMotif } from './CardThemeDecor';
import { ChefKittyStamp } from './ChefKittyStamp';
import { ConfettiBurst } from './ConfettiBurst';
import { DESSERT_CRUMB_COLORS, DessertArt, type TossedSprinkle } from './DessertArt';
import { DisplayCaseModal } from './DisplayCaseModal';
import { FriendCompareCard } from './FriendCompareCard';
import { ReceiptCardView } from './ReceiptCardView';

interface ResultScreenProps {
  dessert: Dessert;
  mode: QuizMode;
  onRestart: () => void;
  onHome: () => void;
}

const SPRINKLE_COLORS = ['#F2B8A8', '#C7D6B0', '#D99A5B', '#F8E7C4', '#E68A7B'];

const CRUMB_VECTORS = [
  { x: '-16px', s: 7 },
  { x: '18px', s: 6 },
  { x: '6px', s: 8 },
  { x: '-6px', s: 5 },
];

export function ResultScreen({ dessert, mode, onRestart, onHome }: ResultScreenProps) {
  const [playerName, setPlayerName] = useState('');
  const [copied, setCopied] = useState(false);
  const [savedCard, setSavedCard] = useState(false);
  const [savingCard, setSavingCard] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [sharedStatus, setSharedStatus] = useState<'none' | 'shared' | 'copied'>('none');
  const [hopKey, setHopKey] = useState(0);
  const [bites, setBites] = useState(0);
  const [crumbBurstKey, setCrumbBurstKey] = useState(0);
  const [tossedSprinkles, setTossedSprinkles] = useState<TossedSprinkle[]>([]);
  const [modalTab, setModalTab] = useState<'display' | 'stickers' | null>(null);
  const [cardStyle, setCardStyle] = useState<'postcard' | 'receipt'>('postcard');
  const [unlockedIds, setUnlockedIds] = useState<DessertId[]>([]);
  const [pepIndex, setPepIndex] = useState<number | null>(null);
  const [pepKey, setPepKey] = useState(0);

  const dessertSvgRef = useRef<SVGSVGElement | null>(null);
  const friendSvgRef = useRef<SVGSVGElement | null>(null);
  const rivalSvgRef = useRef<SVGSVGElement | null>(null);
  const sprinkleCounterRef = useRef(0);

  useEffect(() => {
    setUnlockedIds(unlockSticker(dessert.id));
  }, [dessert.id]);

  useEffect(() => {
    if (pepIndex === null) return;
    const timer = window.setTimeout(() => setPepIndex(null), 4200);
    return () => window.clearTimeout(timer);
  }, [pepIndex, pepKey]);

  const cleanName = playerName.trim();
  const bestFriend = DESSERTS[dessert.bestFriendId];
  const rival = DESSERTS[dessert.rivalId];
  const crumbPalette = DESSERT_CRUMB_COLORS[dessert.id];
  const theme = DESSERT_CARD_THEMES[dessert.id];

  const ribbonLabel = cleanName
    ? mode === 'chaotic'
      ? `Chaotic order for ${cleanName}!`
      : `Baked for ${cleanName}!`
    : mode === 'chaotic'
      ? 'Fresh chaotic order!'
      : 'Fresh from the bakery!';

  const handleTossSprinkles = () => {
    const batch: TossedSprinkle[] = Array.from({ length: 6 }).map((_, i) => {
      sprinkleCounterRef.current += 1;
      return {
        id: sprinkleCounterRef.current,
        u: 0.08 + Math.random() * 0.84,
        v: 0.1 + Math.random() * 0.8,
        rotate: Math.round(-75 + Math.random() * 150),
        color: SPRINKLE_COLORS[(sprinkleCounterRef.current + i) % SPRINKLE_COLORS.length],
      };
    });
    setTossedSprinkles((prev) => [...prev.slice(-24), ...batch]);
    setHopKey((k) => k + 1);
    bakeryAudio.playSprinkle();
  };

  const handleBiteToggle = () => {
    if (bites >= 3) {
      setBites(0);
      setTossedSprinkles([]);
      setHopKey((k) => k + 1);
      bakeryAudio.playPop();
    } else {
      setBites((b) => b + 1);
      setCrumbBurstKey((k) => k + 1);
      setHopKey((k) => k + 1);
      bakeryAudio.playCrunch();
    }
  };

  const handleMoodBoost = () => {
    const nextIdx = pepIndex === null ? 0 : (pepIndex + 1) % PEP_TALKS[dessert.id].length;
    setPepIndex(nextIdx);
    setPepKey((k) => k + 1);
    setHopKey((k) => k + 1);
    bakeryAudio.playSprinkle();
  };

  const handleSaveCard = async () => {
    if (savingCard) return;
    setSavingCard(true);
    const ok =
      cardStyle === 'receipt'
        ? await downloadReceiptCardPng({
            dessert,
            mode,
            playerName: cleanName,
            bites,
            dessertSvgEl: dessertSvgRef.current,
          })
        : await downloadResultCardPng({
            dessert,
            mode,
            playerName: cleanName,
            dessertSvgEl: dessertSvgRef.current,
            friendSvgEl: friendSvgRef.current,
            rivalSvgEl: rivalSvgRef.current,
          });
    setSavingCard(false);
    if (ok) {
      setSavedCard(true);
      window.setTimeout(() => setSavedCard(false), 2400);
    }
  };

  const buildShareText = () => {
    const lead = cleanName
      ? `${cleanName} got ${dessert.name} — ${dessert.title}!`
      : `I got ${dessert.name} — ${dessert.title}!`;

    return [
      `${lead}${mode === 'chaotic' ? ' (Chaotic mode)' : ''}`,
      dessert.summary,
      `Fluffiness: ${dessert.fluffiness}% · Chaos level: ${dessert.chaosLabel}`,
      `Best time to eat me: ${dessert.bestTimeToEat}`,
      `Superpower: ${dessert.superpower}`,
      `Weakness: ${dessert.weakness}`,
      `Best dessert friend: ${bestFriend.name}`,
      `Bakery rival: ${rival.name}`,
      `Take the quiz at Suntoup’s Bakery: ${SHARE_SITE_LINK}`,
    ].join('\n');
  };

  const handleShare = async () => {
    if (sharing) return;
    setSharing(true);
    const shortLead = cleanName
      ? `${cleanName} got ${dessert.name} — ${dessert.title} at Suntoup’s Bakery!`
      : `I got ${dessert.name} — ${dessert.title} at Suntoup’s Bakery! What dessert are you?`;

    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        const generated =
          cardStyle === 'receipt'
            ? await buildReceiptCardPngBlob({
                dessert,
                mode,
                playerName: cleanName,
                bites,
                dessertSvgEl: dessertSvgRef.current,
              })
            : await buildResultCardPngBlob({
                dessert,
                mode,
                playerName: cleanName,
                dessertSvgEl: dessertSvgRef.current,
                friendSvgEl: friendSvgRef.current,
                rivalSvgEl: rivalSvgRef.current,
                includeQr: true,
              });

        const file = generated
          ? new File([generated.blob], generated.fileName, { type: 'image/png' })
          : null;

        const canShareFiles =
          file !== null &&
          typeof navigator.canShare === 'function' &&
          navigator.canShare({ files: [file] });

        if (canShareFiles && file) {
          await navigator.share({
            title: 'Suntoup’s Bakery · Which Dessert Are You?',
            text: shortLead,
            url: SHARE_SITE_LINK,
            files: [file],
          });
        } else {
          await navigator.share({
            title: 'Suntoup’s Bakery · Which Dessert Are You?',
            text: shortLead,
            url: SHARE_SITE_LINK,
          });
        }
        setSharedStatus('shared');
        window.setTimeout(() => setSharedStatus('none'), 2400);
      } else {
        await handleCopy();
        setSharedStatus('copied');
        window.setTimeout(() => setSharedStatus('none'), 2400);
      }
    } catch (err) {
      // User closing the native share sheet is normal — do nothing
      const isAbort = err instanceof Error && err.name === 'AbortError';
      if (!isAbort) {
        await handleCopy();
        setSharedStatus('copied');
        window.setTimeout(() => setSharedStatus('none'), 2400);
      }
    } finally {
      setSharing(false);
    }
  };

  const handleCopy = async () => {
    const shareText = buildShareText();

    let didCopy = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareText);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = shareText;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        didCopy = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const isChaotic = mode === 'chaotic';

  return (
    <div className="relative z-10 flex min-h-dvh w-full flex-col items-center px-4 pt-18 pb-10 sm:px-6 sm:pt-16 lg:pt-10">
      <main className="w-full max-w-2xl">
        {/* Cute optional name tag bar */}
        <div className="mb-5 flex flex-col sm:flex-row items-center justify-center gap-3 rounded-3xl border-[2.5px] border-[#4A2F27]/25 bg-[#FFFBF2] px-5 py-3.5 shadow-bakery-sm">
          <label
            htmlFor="result-name-input"
            className="font-display text-base sm:text-lg font-semibold text-[#4A2F27] whitespace-nowrap"
          >
            Put your name on the card:
          </label>
          <div className="relative flex w-full sm:w-56 items-center">
            <input
              id="result-name-input"
              type="text"
              value={playerName}
              onChange={(event) => setPlayerName(event.target.value)}
              maxLength={24}
              placeholder="e.g. Maya"
              autoComplete="given-name"
              className="w-full rounded-full border-[2.5px] border-[#4A2F27] bg-[#FFF6E9] px-4 py-1.5 pr-9 text-base font-bold text-[#4A2F27] placeholder:text-[#6C4B40]/55 focus:outline-none focus:ring-[3px] focus:ring-[#D99A5B]/60"
            />
            {playerName && (
              <button
                type="button"
                onClick={() => setPlayerName('')}
                aria-label="Clear name"
                className="absolute right-2 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#6C4B40] hover:bg-[#F2B8A8] hover:text-[#4A2F27]"
              >
                <X className="h-4 w-4 stroke-[2.8]" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Card style switcher: Postcard vs Bakery Receipt */}
        <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
          <div
            className="inline-flex items-center gap-1 rounded-full border-[2.5px] border-[#4A2F27] bg-[#F8E7C4] p-1 shadow-bakery-sm"
            role="group"
            aria-label="Result card style"
          >
            <button
              type="button"
              onClick={() => {
                setCardStyle('postcard');
                bakeryAudio.playPop();
              }}
              aria-pressed={cardStyle === 'postcard'}
              className={`cursor-pointer rounded-full px-4 py-1.5 font-display text-base font-semibold transition-colors whitespace-nowrap ${
                cardStyle === 'postcard'
                  ? 'bg-[#FFFBF2] text-[#4A2F27] shadow-bakery-sm'
                  : 'text-[#6C4B40] hover:text-[#4A2F27]'
              }`}
            >
              Postcard
            </button>
            <button
              type="button"
              onClick={() => {
                setCardStyle('receipt');
                bakeryAudio.playPop();
              }}
              aria-pressed={cardStyle === 'receipt'}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 font-display text-base font-semibold transition-colors whitespace-nowrap ${
                cardStyle === 'receipt'
                  ? 'bg-[#FFFBF2] text-[#4A2F27] shadow-bakery-sm'
                  : 'text-[#6C4B40] hover:text-[#4A2F27]'
              }`}
            >
              <Receipt className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              <span>Bakery receipt</span>
            </button>
          </div>
        </div>

        {/* Floating Mood boost speech bubble */}
        {pepIndex !== null && (
          <div
            key={pepKey}
            role="status"
            aria-live="polite"
            className="animate-speech-pop mx-auto mb-4 flex w-fit max-w-md items-center gap-2 rounded-2xl border-[2.5px] border-[#4A2F27] bg-[#FFFBF2] px-5 py-2.5 text-center font-display text-base sm:text-lg font-semibold text-[#4A2F27] shadow-bakery-sm"
          >
            <Sparkles className="h-5 w-5 shrink-0 text-[#D99A5B]" aria-hidden="true" />
            <span>{PEP_TALKS[dessert.id][pepIndex]}</span>
          </div>
        )}

        {/* Alternate Bakery Receipt view */}
        {cardStyle === 'receipt' ? (
          <div className="space-y-4">
            <ReceiptCardView
              dessert={dessert}
              mode={mode}
              playerName={cleanName}
              bites={bites}
              tossedSprinkles={tossedSprinkles}
              svgRef={dessertSvgRef}
              onBounce={() => {
                setHopKey((k) => k + 1);
                bakeryAudio.playBounce();
              }}
            />

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleTossSprinkles}
                className="jelly-btn cursor-pointer rounded-full border-2 border-[#4A2F27] bg-[#FFFBF2] px-4 py-1.5 text-base font-bold text-[#4A2F27] hover:bg-[#F2B8A8] shadow-bakery-sm"
              >
                Toss sprinkles
              </button>
              <button
                type="button"
                onClick={handleBiteToggle}
                className="jelly-btn cursor-pointer rounded-full border-2 border-[#4A2F27] bg-[#FFFBF2] px-4 py-1.5 text-base font-bold text-[#4A2F27] hover:bg-[#FBF0D9] shadow-bakery-sm"
              >
                {bites >= 3
                  ? 'Bake whole again'
                  : bites === 0
                    ? 'Take a bite'
                    : `Take another bite (${3 - bites} left)`}
              </button>
              <button
                type="button"
                onClick={handleMoodBoost}
                className="jelly-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#4A2F27] bg-[#C7D6B0] px-4 py-1.5 text-base font-bold text-[#4A2F27] hover:bg-[#D5E1C2] shadow-bakery-sm"
              >
                <Sparkles className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                <span>Mood boost</span>
              </button>
            </div>
          </div>
        ) : (
        /* Main dessert-themed postcard result card */
        <section
          className={`relative overflow-hidden rounded-[2.25rem] border-[3.5px] border-[#4A2F27] p-3 sm:p-4 shadow-bakery text-center transition-colors duration-300 ${
            isChaotic ? '-rotate-[0.6deg]' : ''
          }`}
          style={{ backgroundColor: theme.cardBg }}
        >
          {/* Subtle repeating motif pattern unique to this dessert */}
          <CardPatternLayer theme={theme} />

          {/* Tilted rubber-stamp seal in Chaotic mode */}
          {isChaotic && (
            <div
              className="animate-chaos-stamp pointer-events-none absolute right-5 top-5 sm:right-7 sm:top-7 z-20 flex h-20 w-20 sm:h-24 sm:w-24 flex-col items-center justify-center rounded-full border-[3.5px] border-[#B85A43] bg-[#FFFBF2]/88 p-1 text-center shadow-bakery-sm"
              aria-label="Chaos certified"
            >
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full border-2 border-dashed border-[#B85A43]">
                <span className="font-display text-[11px] sm:text-xs font-bold leading-none tracking-wider text-[#B85A43]">
                  CHAOS
                </span>
                <span className="mt-0.5 font-display text-[9px] sm:text-[10px] font-bold leading-none tracking-wider text-[#B85A43]">
                  CERTIFIED
                </span>
                <span className="mt-0.5 text-[10px] leading-none text-[#B85A43]" aria-hidden="true">
                  ★ ★ ★
                </span>
              </div>
            </div>
          )}

          {/* Dashed inner pastry-ticket frame */}
          <div
            className="relative rounded-[1.6rem] border-2 border-dashed px-4 py-7 sm:px-8 sm:py-9"
            style={{ borderColor: theme.frameDash }}
          >
            {/* Tiny corner motifs matching this dessert */}
            <CornerMotif
              kind={theme.cornerMotif}
              color={theme.cornerLeftColor}
              className="pointer-events-none absolute left-4 top-4 h-5 w-5"
            />
            <CornerMotif
              kind={theme.cornerMotif}
              color={theme.cornerRightColor}
              className="pointer-events-none absolute right-4 top-4 h-5 w-5"
            />
            <CornerMotif
              kind={theme.cornerMotif}
              color={theme.cornerRightColor}
              className="pointer-events-none absolute left-4 bottom-4 h-4 w-4 opacity-85"
            />
            <CornerMotif
              kind={theme.cornerMotif}
              color={theme.cornerLeftColor}
              className="pointer-events-none absolute right-4 bottom-4 h-4 w-4 opacity-85"
            />

            {/* Personalized ribbon banner */}
            <p className="text-base font-semibold text-[#6C4B40]">
              {isChaotic ? 'Which Dessert Are You? · Chaotic mode' : 'Which Dessert Are You?'}
            </p>
            <div
              className={`mt-2.5 inline-flex max-w-full items-center justify-center rounded-full px-5 py-1.5 shadow-bakery-sm ${
                isChaotic
                  ? 'chaos-tape -rotate-1'
                  : 'border-[2.5px] border-[#4A2F27]'
              }`}
              style={isChaotic ? undefined : { backgroundColor: theme.ribbonBg }}
            >
              <span className="font-display text-lg sm:text-xl font-bold text-[#4A2F27] truncate">
                {isChaotic ? `★ ${ribbonLabel} ★` : ribbonLabel}
              </span>
            </div>

            {/* Hero dessert framed inside a cozy lace doily medallion */}
            <div className="relative mx-auto my-5 flex h-56 w-56 sm:h-64 sm:w-64 items-center justify-center">
              <div
                className="animate-soft-glow absolute h-52 w-52 sm:h-60 sm:w-60 rounded-full"
                style={{ backgroundColor: dessert.glowColor, filter: 'blur(24px)' }}
                aria-hidden="true"
              />
              {/* Doily circle */}
              <div
                className="pointer-events-none absolute h-48 w-48 sm:h-56 sm:w-56 rounded-full border-[3px] border-dashed bg-[#FFFBF2]/92 shadow-bakery-sm"
                style={{ borderColor: theme.accentStroke }}
                aria-hidden="true"
              />

              <ConfettiBurst />

              {/* Falling crumbs when bitten */}
              {crumbBurstKey > 0 && (
                <div
                  key={crumbBurstKey}
                  className="pointer-events-none absolute right-6 top-10 z-30"
                  aria-hidden="true"
                >
                  {CRUMB_VECTORS.map((c, idx) => (
                    <span
                      key={idx}
                      className="animate-crumb-fall absolute block rounded-full border border-[#4A2F27]/45"
                      style={{
                        width: `${c.s}px`,
                        height: `${c.s}px`,
                        backgroundColor: idx % 2 === 0 ? crumbPalette.fill : crumbPalette.speck,
                        ['--cbx' as string]: c.x,
                        animationDelay: `${idx * 30}ms`,
                      }}
                    />
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setHopKey((k) => k + 1);
                  bakeryAudio.playBounce();
                }}
                className="relative z-10 cursor-pointer rounded-full focus-visible:outline-offset-4"
                aria-label={`Give your ${dessert.name} a happy squish`}
                title="Tap for a happy bounce!"
              >
                <div key={hopKey} className={hopKey === 0 ? 'animate-dessert-jump' : 'animate-chosen-bounce'}>
                  <DessertArt
                    id={dessert.id}
                    size={220}
                    blink
                    bites={bites}
                    tossedSprinkles={tossedSprinkles}
                    svgRef={dessertSvgRef}
                    className="h-46 w-46 sm:h-54 sm:w-54 drop-shadow-[0_12px_16px_rgba(74,47,39,0.16)]"
                  />
                </div>
              </button>
            </div>

            {/* Playful Sprinkle & Bite easter egg buttons */}
            <div className="mb-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleTossSprinkles}
                className="jelly-btn cursor-pointer rounded-full border-2 border-[#4A2F27] bg-[#FFFBF2] px-4 py-1.5 text-base font-bold text-[#4A2F27] hover:bg-[#F2B8A8] shadow-bakery-sm"
              >
                Toss sprinkles
              </button>
              <button
                type="button"
                onClick={handleBiteToggle}
                className="jelly-btn cursor-pointer rounded-full border-2 border-[#4A2F27] bg-[#FFFBF2] px-4 py-1.5 text-base font-bold text-[#4A2F27] hover:bg-[#FBF0D9] shadow-bakery-sm"
              >
                {bites >= 3
                  ? 'Bake whole again'
                  : bites === 0
                    ? 'Take a bite'
                    : `Take another bite (${3 - bites} left)`}
              </button>
              <button
                type="button"
                onClick={handleMoodBoost}
                className="jelly-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#4A2F27] bg-[#C7D6B0] px-4 py-1.5 text-base font-bold text-[#4A2F27] hover:bg-[#D5E1C2] shadow-bakery-sm"
              >
                <Sparkles className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                <span>Mood boost</span>
              </button>
            </div>

            {/* Dessert name & cute cream title pill */}
            <h1 className="font-display text-[clamp(2.2rem,6vw,3.25rem)] font-bold leading-tight text-[#4A2F27]">
              {dessert.name}
            </h1>
            <div className="mt-2 inline-block rounded-full border-2 border-[#4A2F27]/20 bg-[#FFFBF2] px-5 py-1 shadow-bakery-sm">
              <p
                className="font-display text-lg sm:text-xl font-semibold"
                style={{ color: theme.titleColor }}
              >
                {dessert.title}
              </p>
            </div>

            {/* Friendly description */}
            <p className="mx-auto mt-4 max-w-lg text-[17px] font-semibold leading-relaxed text-[#4A2F27]">
              {dessert.description}
            </p>

            {/* Three cute Baking Report mini-cards */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl border-2 border-[#4A2F27]/20 bg-[#FFFBF2] p-4 shadow-bakery-sm">
                <p className="text-base font-semibold text-[#6C4B40]">Fluffiness</p>
                <p className="font-display text-2xl font-bold text-[#4A2F27] tabular-nums">
                  {dessert.fluffiness}%
                </p>
                <div
                  className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full border border-[#4A2F27]/25"
                  style={{ backgroundColor: theme.cardBg }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${dessert.fluffiness}%`, backgroundColor: theme.barFill }}
                  />
                </div>
              </div>

              <div className="rounded-2xl border-2 border-[#4A2F27]/20 bg-[#FFFBF2] p-4 shadow-bakery-sm">
                <p className="text-base font-semibold text-[#6C4B40]">Chaos level</p>
                <p className="mt-1 font-display text-lg font-bold leading-snug text-[#4A2F27]">
                  {dessert.chaosLabel}
                </p>
              </div>

              <div className="rounded-2xl border-2 border-[#4A2F27]/20 bg-[#FFFBF2] p-4 shadow-bakery-sm">
                <p className="text-base font-semibold text-[#6C4B40]">Best time to eat</p>
                <p className="mt-1 font-display text-lg font-bold leading-snug text-[#4A2F27]">
                  {dessert.bestTimeToEat}
                </p>
              </div>
            </div>

            {/* Superpower & Weakness */}
            <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-left">
              <div
                className="relative rounded-2xl border-2 border-[#4A2F27]/20 p-5"
                style={{ backgroundColor: theme.superpowerBg }}
              >
                <Heart
                  className="pointer-events-none absolute right-4 top-4 h-4 w-4 fill-[#FFFBF2] text-[#4A2F27]/40"
                  aria-hidden="true"
                />
                <h2 className="font-display text-lg font-bold text-[#4A2F27]">
                  Superpower
                </h2>
                <p className="mt-1.5 text-base font-semibold leading-relaxed text-[#4A2F27]">
                  {dessert.superpower}
                </p>
              </div>

              <div
                className="relative rounded-2xl border-2 border-[#4A2F27]/20 p-5"
                style={{ backgroundColor: theme.weaknessBg }}
              >
                <Heart
                  className="pointer-events-none absolute right-4 top-4 h-4 w-4 fill-[#FFFBF2] text-[#4A2F27]/40"
                  aria-hidden="true"
                />
                <h2 className="font-display text-lg font-bold text-[#4A2F27]">
                  Weakness
                </h2>
                <p className="mt-1.5 text-base font-semibold leading-relaxed text-[#4A2F27]">
                  {dessert.weakness}
                </p>
              </div>
            </div>

            {/* Best dessert friend & Bakery rival (refs also exported onto PNG card!) */}
            <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-left">
              <div className="flex flex-col items-center sm:items-start gap-2 rounded-2xl border-2 border-[#4A2F27]/20 bg-[#FFFBF2] p-5 text-center sm:text-left">
                <div className="flex items-center gap-3">
                  <DessertArt
                    id={bestFriend.id}
                    size={68}
                    svgRef={friendSvgRef}
                    className="h-16 w-16 shrink-0"
                  />
                  <div>
                    <p className="text-base font-bold text-[#6C4B40]">Best dessert friend</p>
                    <h2 className="font-display text-xl font-bold text-[#4A2F27]">{bestFriend.name}</h2>
                  </div>
                </div>
                <p className="text-base font-semibold text-[#6C4B40]">
                  {bestFriend.title} — {bestFriend.summary.toLowerCase()}.
                </p>
              </div>

              <div className="flex flex-col items-center sm:items-start gap-2 rounded-2xl border-2 border-[#4A2F27]/20 bg-[#FFFBF2] p-5 text-center sm:text-left">
                <div className="flex items-center gap-3">
                  <DessertArt
                    id={rival.id}
                    size={68}
                    svgRef={rivalSvgRef}
                    className="h-16 w-16 shrink-0"
                  />
                  <div>
                    <p className="text-base font-bold text-[#6C4B40]">Bakery rival</p>
                    <h2 className="font-display text-xl font-bold text-[#4A2F27]">{rival.name}</h2>
                  </div>
                </div>
                <p className="text-base font-semibold text-[#6C4B40]">
                  {dessert.rivalReason}
                </p>
              </div>
            </div>
          </div>
        </section>
        )}

        {/* Action buttons */}
        <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={handleShare}
            disabled={sharing}
            className="jelly-btn shadow-bakery-press inline-flex min-h-[54px] w-full sm:w-auto cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#F2B8A8] border-[3px] border-[#4A2F27] px-6 py-3 font-display text-xl font-semibold text-[#4A2F27] hover:bg-[#F5C5B7] whitespace-nowrap disabled:opacity-70"
          >
            {sharedStatus !== 'none' ? (
              <>
                <Check className="h-5 w-5 stroke-[2.8]" aria-hidden="true" />
                <span>{sharedStatus === 'shared' ? 'Shared!' : 'Link copied!'}</span>
              </>
            ) : (
              <>
                <Share2 className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
                <span>{sharing ? 'Preparing...' : 'Share'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleSaveCard}
            disabled={savingCard}
            className="jelly-btn shadow-bakery-press inline-flex min-h-[54px] w-full sm:w-auto cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#D99A5B] border-[3px] border-[#4A2F27] px-6 py-3 font-display text-xl font-semibold text-[#4A2F27] hover:bg-[#E0A467] whitespace-nowrap disabled:opacity-70"
          >
            {savedCard ? (
              <>
                <Check className="h-5 w-5 stroke-[2.8]" aria-hidden="true" />
                <span>{cardStyle === 'receipt' ? 'Receipt saved!' : 'Card saved!'}</span>
              </>
            ) : (
              <>
                <Download className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
                <span>
                  {savingCard
                    ? 'Baking PNG...'
                    : cardStyle === 'receipt'
                      ? 'Save receipt'
                      : 'Save card'}
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="jelly-btn shadow-vanilla-btn inline-flex min-h-[54px] w-full sm:w-auto cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#F8E7C4] border-[3px] border-[#4A2F27] px-6 py-3 font-display text-xl font-semibold text-[#4A2F27] hover:bg-[#FBF0D9] whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="h-5 w-5 stroke-[2.8]" aria-hidden="true" />
                <span>Copied result!</span>
              </>
            ) : (
              <>
                <Copy className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
                <span>Copy my result</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="jelly-btn shadow-vanilla-btn inline-flex min-h-[54px] w-full sm:w-auto cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#FFFBF2] border-[3px] border-[#4A2F27] px-6 py-3 font-display text-xl font-semibold text-[#4A2F27] hover:bg-[#F8E7C4] whitespace-nowrap"
          >
            <RotateCcw className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
            <span>Bake again</span>
          </button>
        </div>

        {/* Compare with a friend panel */}
        <FriendCompareCard myDessertId={dessert.id} />

        {/* Display case, Sticker book & home links */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => {
              setModalTab('stickers');
              bakeryAudio.playPop();
            }}
            className="jelly-btn inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#4A2F27] bg-[#C7D6B0] px-4 py-2 text-base font-bold text-[#4A2F27] hover:bg-[#D5E1C2] shadow-bakery-sm tabular-nums"
          >
            <BookOpen className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            <span>Sticker book ({unlockedIds.length}/12)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setModalTab('display');
              bakeryAudio.playPop();
            }}
            className="jelly-btn inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#4A2F27]/40 bg-[#FFFBF2] px-4 py-2 text-base font-bold text-[#4A2F27] hover:border-[#4A2F27] hover:bg-[#F8E7C4]"
          >
            <LayoutGrid className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            <span>See all 12 desserts</span>
          </button>

          <button
            type="button"
            onClick={onHome}
            className="cursor-pointer rounded-md px-3 py-1.5 text-base font-semibold text-[#6C4B40] underline decoration-[#6C4B40]/45 underline-offset-4 hover:text-[#4A2F27] hover:decoration-[#4A2F27]"
          >
            Back to welcome screen
          </button>
        </div>

        <ChefKittyStamp chaotic={isChaotic} />
      </main>

      {modalTab !== null && (
        <DisplayCaseModal
          currentDessertId={dessert.id}
          unlockedIds={unlockedIds}
          initialTab={modalTab}
          onClose={() => setModalTab(null)}
        />
      )}
    </div>
  );
}
