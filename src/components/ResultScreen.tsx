import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  Coffee,
  Cookie,
  Copy,
  Download,
  Heart,
  Home,
  LayoutGrid,
  Lock,
  Receipt,
  RotateCcw,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import { DESSERT_CARD_THEMES } from '../data/dessertThemes';
import { type DessertId, type QuizMode } from '../data/quizData';
import { getSecondaryTrait } from '../data/secondaryTraits';
import { useAppPreferences } from '../i18n/AppPreferencesContext';
import { bakeryAudio } from '../utils/bakeryAudio';
import {
  buildChallengeUrl,
  buildReceiptCardPngBlob,
  buildResultCardPngBlob,
  downloadReceiptCardPng,
  downloadResultCardPng,
} from '../utils/exportResultCard';
import {
  countRegularUnlocked,
  loadMiniGameProgress,
  saveSelectedHat,
  unlockNightcap,
  unlockSticker,
  type BonusToppingId,
  type HatId,
  type MiniGameProgress,
} from '../utils/stickerBook';
import { BakeTreatModal } from './BakeTreatModal';
import { CardPatternLayer, CornerMotif } from './CardThemeDecor';
import { ChefKittyArt, ChefKittyStamp } from './ChefKittyStamp';
import { ConfettiBurst } from './ConfettiBurst';
import {
  DESSERT_CRUMB_COLORS,
  DessertArt,
  sampleSprinkleSpot,
  type TossedSprinkle,
} from './DessertArt';
import { getSprinkleColor } from '../utils/sprinkles';
import { DisplayCaseModal } from './DisplayCaseModal';
import { FriendCompareCard } from './FriendCompareCard';
import { OpenInBrowserModal } from './OpenInBrowserModal';
import {
  DrinkArt,
  ToppingArt,
  type DrinkId,
  type ToppingId,
} from './PairingArt';
import { ReceiptCardView } from './ReceiptCardView';
import {
  buildExternalBrowserResultUrl,
  clearAutoDownloadParamFromUrl,
  isInAppBrowser,
  tryRedirectToDefaultBrowser,
  type DownloadTarget,
  type RestoredResultParams,
} from '../utils/inAppBrowser';

interface ResultScreenProps {
  dessertId: DessertId;
  secondaryId?: DessertId | null;
  mode: QuizMode;
  challengerDessertId?: DessertId | null;
  selectedHat: HatId;
  onHatChange: (hat: HatId) => void;
  restoredResult?: RestoredResultParams | null;
  onBeforeExternalRedirect?: () => void;
  onRestart: () => void;
  onHome: () => void;
}

const CRUMB_VECTORS = [
  { x: '-16px', s: 7 },
  { x: '18px', s: 6 },
  { x: '6px', s: 8 },
  { x: '-6px', s: 5 },
];

export function ResultScreen({
  dessertId,
  secondaryId = null,
  mode,
  challengerDessertId = null,
  selectedHat,
  onHatChange,
  restoredResult = null,
  onBeforeExternalRedirect,
  onRestart,
  onHome,
}: ResultScreenProps) {
  const {
    t,
    lang,
    isDark,
    getDessert,
    getPepTalks,
    getMostLikelyTo,
    getReceiptExtras,
    getDrinkOptions,
    getToppingOptions,
  } = useAppPreferences();

  const [playerName, setPlayerName] = useState(() => restoredResult?.playerName ?? '');
  const [copied, setCopied] = useState(false);
  const [savedCard, setSavedCard] = useState(false);
  const [savingCard, setSavingCard] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [sharedStatus, setSharedStatus] = useState<'none' | 'shared' | 'copied'>('none');
  const [hopKey, setHopKey] = useState(0);
  const [bites, setBites] = useState(() => restoredResult?.bites ?? 0);
  const [crumbBurstKey, setCrumbBurstKey] = useState(0);
  const [tossedSprinkles, setTossedSprinkles] = useState<TossedSprinkle[]>([]);
  const [selectedDrink, setSelectedDrink] = useState<DrinkId>(
    () => restoredResult?.drink ?? 'none'
  );
  const [selectedToppings, setSelectedToppings] = useState<ToppingId[]>(
    () => restoredResult?.toppings ?? []
  );
  const [showPairing, setShowPairing] = useState(
    () =>
      Boolean(
        (restoredResult?.drink && restoredResult.drink !== 'none') ||
          (restoredResult?.toppings && restoredResult.toppings.length > 0)
      )
  );
  const [modalTab, setModalTab] = useState<'display' | 'stickers' | null>(null);
  const [showMiniGame, setShowMiniGame] = useState(false);
  const [miniProgress, setMiniProgress] = useState<MiniGameProgress>(() => loadMiniGameProgress());
  const [cardStyle, setCardStyle] = useState<'postcard' | 'receipt'>(() =>
    restoredResult?.autoDownload === 'receipt' ? 'receipt' : 'postcard'
  );
  const [unlockedIds, setUnlockedIds] = useState<DessertId[]>([]);
  const [pepIndex, setPepIndex] = useState<number | null>(null);
  const [pepKey, setPepKey] = useState(0);
  const [justUnlockedNightcap, setJustUnlockedNightcap] = useState(false);
  const [readyDownloadTarget, setReadyDownloadTarget] = useState<DownloadTarget | null>(
    () => (restoredResult?.autoDownload && !isInAppBrowser() ? restoredResult.autoDownload : null)
  );
  const [browserModal, setBrowserModal] = useState<{
    targetUrl: string;
    redirectAttempted: boolean;
    onDownloadHere: () => void;
  } | null>(null);

  const dessertSvgRef = useRef<SVGSVGElement | null>(null);
  const friendSvgRef = useRef<SVGSVGElement | null>(null);
  const rivalSvgRef = useRef<SVGSVGElement | null>(null);
  const sprinkleCounterRef = useRef(0);
  const autoDownloadHandledRef = useRef(false);

  const dessert = getDessert(dessertId);
  const activeSecondaryId = secondaryId ?? restoredResult?.secondaryId ?? null;
  const secondaryTrait = getSecondaryTrait(activeSecondaryId, lang);
  const pepTalks = getPepTalks(dessertId);
  const mostLikelyTo = getMostLikelyTo(dessertId);
  const receiptExtra = getReceiptExtras(dessertId);
  const drinkOptions = getDrinkOptions();
  const toppingOptions = getToppingOptions();

  useEffect(() => {
    setUnlockedIds(unlockSticker(dessertId));
  }, [dessertId]);

  useEffect(() => {
    if (isDark && unlockNightcap()) {
      setJustUnlockedNightcap(true);
      bakeryAudio.playSprinkle();
    }
  }, [dessertId, isDark]);

  useEffect(() => {
    if (pepIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPepIndex(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pepIndex]);

  const cleanName = playerName.trim();
  const bestFriend = getDessert(dessert.bestFriendId);
  const rival = getDessert(dessert.rivalId);
  const crumbPalette = DESSERT_CRUMB_COLORS[dessert.id];
  const theme = DESSERT_CARD_THEMES[dessert.id];
  const regularCount = countRegularUnlocked(unlockedIds);
  const challengeUrl = buildChallengeUrl(dessert);

  const toggleTopping = (id: ToppingId) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    bakeryAudio.playPop();
  };

  const ribbonLabel = cleanName
    ? mode === 'chaotic'
      ? t.ribbonNamedChaotic(cleanName)
      : t.ribbonNamedCozy(cleanName)
    : mode === 'chaotic'
      ? t.ribbonDefaultChaotic
      : t.ribbonDefaultCozy;

  const handleTossSprinkles = () => {
    setTossedSprinkles((prev) => {
      const next = [...prev.slice(-24)];
      for (let i = 0; i < 6; i++) {
        sprinkleCounterRef.current += 1;
        const idNum = sprinkleCounterRef.current;
        const spot = sampleSprinkleSpot(dessert.id, next);
        const colorIndex = (idNum + i) % 6;
        next.push({
          id: idNum,
          u: spot.u,
          v: spot.v,
          rotate: Math.round(-78 + Math.random() * 156),
          color: getSprinkleColor(colorIndex, isDark),
          colorIndex,
          delayMs: i * 52,
          dropY: 64 + Math.random() * 34,
          swayX: (Math.random() - 0.5) * 26,
          spinStart: Math.round((Math.random() > 0.5 ? 1 : -1) * (80 + Math.random() * 90)),
        });
      }
      return next;
    });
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
    const nextIdx = pepIndex === null ? 0 : (pepIndex + 1) % pepTalks.length;
    setPepIndex(nextIdx);
    setPepKey((k) => k + 1);
    setHopKey((k) => k + 1);
    bakeryAudio.playSprinkle();
  };

  const handleWearNightcap = () => {
    saveSelectedHat('nightcap');
    onHatChange('nightcap');
    setJustUnlockedNightcap(false);
    bakeryAudio.playSprinkle();
  };

  const openExternalDownloadFlow = (
    target: DownloadTarget,
    onDownloadHere: () => void,
    friendOverride?: DessertId
  ): boolean => {
    if (!isInAppBrowser()) return false;
    const targetUrl = buildExternalBrowserResultUrl({
      dessertId: dessert.id,
      secondaryId: activeSecondaryId ?? undefined,
      mode,
      target,
      lang,
      dark: isDark,
      playerName: cleanName,
      drink: selectedDrink,
      toppings: selectedToppings,
      bites,
      hat: selectedHat,
      friendId: friendOverride,
    });
    onBeforeExternalRedirect?.();
    const redirectAttempted = tryRedirectToDefaultBrowser(targetUrl);
    setBrowserModal({
      targetUrl,
      redirectAttempted,
      onDownloadHere,
    });
    return true;
  };

  const performSaveCard = async (styleOverride?: 'postcard' | 'receipt') => {
    const activeStyle = styleOverride ?? cardStyle;
    setSavingCard(true);
    const ok =
      activeStyle === 'receipt'
        ? await downloadReceiptCardPng({
            dessert,
            mode,
            lang,
            dark: isDark,
            playerName: cleanName,
            friendName: bestFriend.name,
            rivalName: rival.name,
            receiptExtra,
            bites,
            hat: selectedHat,
            dessertSvgEl: dessertSvgRef.current,
          })
        : await downloadResultCardPng({
            dessert,
            mode,
            lang,
            dark: isDark,
            playerName: cleanName,
            friendName: bestFriend.name,
            rivalName: rival.name,
            mostLikelyTo,
            drink: selectedDrink,
            toppings: selectedToppings,
            hat: selectedHat,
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

  const performSaveCardRef = useRef(performSaveCard);
  performSaveCardRef.current = performSaveCard;

  useEffect(() => {
    const target = restoredResult?.autoDownload;
    if (!target || autoDownloadHandledRef.current) return;
    autoDownloadHandledRef.current = true;
    clearAutoDownloadParamFromUrl();
    if (isInAppBrowser()) return;
    if (target === 'postcard' || target === 'receipt') {
      const timer = window.setTimeout(() => {
        void performSaveCardRef.current(target);
      }, 650);
      return () => window.clearTimeout(timer);
    }
  }, [restoredResult]);

  const handleSaveCard = async () => {
    if (savingCard) return;
    if (
      openExternalDownloadFlow(cardStyle, () => {
        void performSaveCard();
      })
    ) {
      return;
    }
    await performSaveCard();
  };

  const buildShareText = () => {
    const lead = cleanName
      ? `${cleanName} — ${dessert.name} (${dessert.title})!`
      : `${dessert.name} — ${dessert.title}!`;

    const lines = [
      `${lead}${mode === 'chaotic' ? ` · ${t.chaoticMode}` : ''}`,
      ...(secondaryTrait ? [`${t.hintBadgePrefix} ${secondaryTrait.badge}`] : []),
      `${t.mostLikelyLabel}: ${mostLikelyTo}`,
      dessert.summary,
      `${t.statSweetness} ${dessert.stats.sweetness}% · ${t.statSpice} ${dessert.stats.spice}% · ${t.statFluff} ${dessert.stats.fluff}% · ${t.statChaos} ${dessert.stats.chaos}%`,
      `${t.orderDrink}: ${dessert.order.drink} | ${t.orderSong}: ${dessert.order.songVibe} | ${t.orderRedFlag}: ${dessert.order.redFlag}`,
      `${t.superpower}: ${dessert.superpower}`,
      `${t.bestFriend}: ${bestFriend.name} · ${t.bakeryRival}: ${rival.name}`,
      challengeUrl,
    ];

    return lines.join('\n');
  };

  const handleShare = async () => {
    if (sharing) return;
    setSharing(true);
    const shortLead = cleanName
      ? `${cleanName} — ${dessert.name} (${dessert.title}) · ${t.pageTitle}`
      : `${dessert.name} — ${dessert.title} · ${t.pageTitle}`;

    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        const generated =
          cardStyle === 'receipt'
            ? await buildReceiptCardPngBlob({
                dessert,
                mode,
                lang,
                dark: isDark,
                playerName: cleanName,
                friendName: bestFriend.name,
                rivalName: rival.name,
                receiptExtra,
                bites,
                hat: selectedHat,
                dessertSvgEl: dessertSvgRef.current,
              })
            : await buildResultCardPngBlob({
                dessert,
                mode,
                lang,
                dark: isDark,
                playerName: cleanName,
                friendName: bestFriend.name,
                rivalName: rival.name,
                mostLikelyTo,
                drink: selectedDrink,
                toppings: selectedToppings,
                hat: selectedHat,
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
            title: t.pageTitle,
            text: shortLead,
            url: challengeUrl,
            files: [file],
          });
        } else {
          await navigator.share({
            title: t.pageTitle,
            text: shortLead,
            url: challengeUrl,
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
    <div className="relative z-10 flex min-h-dvh w-full flex-col items-center px-3.5 pt-16 pb-10 sm:px-6 sm:pt-16 lg:pt-10">
      <main className="animate-screen-enter w-full max-w-2xl">
        {/* Celebratory Sleepy Nightcap unlock banner when finishing in Night mode! */}
        {justUnlockedNightcap && (
          <div
            role="status"
            aria-live="polite"
            className="animate-speech-pop mb-5 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-3xl border-[2.5px] border-[#556788] bg-[#1A2233] px-5 py-3.5 text-center sm:text-start shadow-bakery-sm"
          >
            <div className="flex items-center gap-3">
              <ChefKittyArt size={56} blink hat="nightcap" className="shrink-0" />
              <div>
                <p className="font-display text-base sm:text-lg font-bold text-[#B8A88D]">
                  {t.nightcapBannerTitle}
                </p>
                <p className="text-sm font-semibold text-[#94A0B8]">
                  {t.nightcapBannerSub}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleWearNightcap}
              className="jelly-btn shrink-0 cursor-pointer rounded-full border-2 border-[#0B0F1A] bg-[#3A4D6F] px-4 py-1.5 font-display text-sm sm:text-base font-bold text-[#E8ECF5] hover:bg-[#465C82] shadow-bakery-sm whitespace-nowrap"
            >
              {t.nightcapWearNow}
            </button>
          </div>
        )}

        {/* Cute optional name tag bar */}
        <div className="mb-5 flex flex-col sm:flex-row items-center justify-center gap-3 rounded-3xl border-[2.5px] border-[#4A2F27]/25 bg-[#FFFBF2] px-5 py-3.5 shadow-bakery-sm dark:border-[#364461] dark:bg-[#131926]">
          <label
            htmlFor="result-name-input"
            className="font-display text-base sm:text-lg font-semibold text-[#4A2F27] dark:text-[#D8DCE6] whitespace-nowrap"
          >
            {t.namePrompt}
          </label>
          <div className="relative flex w-full sm:w-56 items-center">
            <input
              id="result-name-input"
              type="text"
              value={playerName}
              onChange={(event) => setPlayerName(event.target.value)}
              maxLength={24}
              placeholder={t.namePlaceholder}
              autoComplete="given-name"
              className="w-full rounded-full border-[2.5px] border-[#4A2F27] bg-[#FFF6E9] px-4 py-1.5 pe-9 text-base font-bold text-[#4A2F27] placeholder:text-[#6C4B40]/55 focus:outline-none focus:ring-[3px] focus:ring-[#D99A5B]/60 dark:border-[#364461] dark:bg-[#0E1320] dark:text-[#D8DCE6] dark:placeholder:text-[#94A0B8]/55 dark:focus:ring-[#8FA2C4]/45"
            />
            {playerName && (
              <button
                type="button"
                onClick={() => setPlayerName('')}
                aria-label={t.clearName}
                className="absolute end-2 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#6C4B40] hover:bg-[#F2B8A8] hover:text-[#4A2F27] dark:text-[#94A0B8] dark:hover:bg-[#3D273B] dark:hover:text-[#E6D6E3]"
              >
                <X className="h-4 w-4 stroke-[2.8]" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Card style switcher: Postcard vs Bakery Receipt */}
        <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
          <div
            className="inline-flex items-center gap-1 rounded-full border-[2.5px] border-[#4A2F27] bg-[#F8E7C4] p-1 shadow-bakery-sm dark:border-[#364461] dark:bg-[#131926]"
            role="group"
            aria-label={t.postcard}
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
                  ? 'bg-[#FFFBF2] text-[#4A2F27] shadow-bakery-sm dark:bg-[#2B3854] dark:text-[#E8ECF5]'
                  : 'text-[#6C4B40] hover:text-[#4A2F27] dark:text-[#94A0B8] dark:hover:text-[#D8DCE6]'
              }`}
            >
              {t.postcard}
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
                  ? 'bg-[#FFFBF2] text-[#4A2F27] shadow-bakery-sm dark:bg-[#2B3854] dark:text-[#E8ECF5]'
                  : 'text-[#6C4B40] hover:text-[#4A2F27] dark:text-[#94A0B8] dark:hover:text-[#D8DCE6]'
              }`}
            >
              <Receipt className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              <span>{t.receipt}</span>
            </button>
          </div>
        </div>

        {/* One-tap download banner after arriving in default browser from Messenger */}
        {readyDownloadTarget && (readyDownloadTarget === 'postcard' || readyDownloadTarget === 'receipt') && (
          <div className="mb-4 flex flex-wrap items-center justify-center gap-3 rounded-2xl border-[2.5px] border-[#4A2F27] bg-[#F8E7C4] px-4 py-3 text-center shadow-bakery-sm dark:border-[#556788] dark:bg-[#1A2233]">
            <span className="font-display text-sm sm:text-base font-bold text-[#4A2F27] dark:text-[#D8DCE6]">
              {t.readyToDownloadTitle}
            </span>
            <button
              type="button"
              onClick={() => {
                const target = readyDownloadTarget;
                setReadyDownloadTarget(null);
                void performSaveCard(target);
              }}
              className="jelly-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#4A2F27] bg-[#D99A5B] px-4 py-1.5 font-display text-sm font-bold text-[#4A2F27] shadow-bakery-sm hover:bg-[#E0A467] dark:border-[#0B0F1A] dark:bg-[#3A4D6F] dark:text-[#E8ECF5] dark:hover:bg-[#465C82]"
            >
              <Download className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              <span>{t.readyToDownloadBtn}</span>
            </button>
          </div>
        )}

        {/* Alternate Bakery Receipt view */}
        {cardStyle === 'receipt' ? (
          <div className="animate-section-reveal space-y-4">
            <ReceiptCardView
              dessert={dessert}
              mode={mode}
              playerName={cleanName}
              bites={bites}
              hat={selectedHat}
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
                className="jelly-btn cursor-pointer rounded-full border-2 border-[#4A2F27] bg-[#FFFBF2] px-4 py-1.5 text-base font-bold text-[#4A2F27] hover:bg-[#F2B8A8] shadow-bakery-sm dark:border-[#364461] dark:bg-[#1A2233] dark:text-[#D8DCE6] dark:hover:bg-[#222C42]"
              >
                {t.tossSprinkles}
              </button>
              <button
                type="button"
                onClick={handleBiteToggle}
                className="jelly-btn cursor-pointer rounded-full border-2 border-[#4A2F27] bg-[#FFFBF2] px-4 py-1.5 text-base font-bold text-[#4A2F27] hover:bg-[#FBF0D9] shadow-bakery-sm dark:border-[#364461] dark:bg-[#1A2233] dark:text-[#D8DCE6] dark:hover:bg-[#222C42]"
              >
                {bites >= 3
                  ? t.bakeWholeAgain
                  : bites === 0
                    ? t.takeBite
                    : t.takeAnotherBite(3 - bites)}
              </button>
              <button
                type="button"
                onClick={handleMoodBoost}
                className="jelly-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#4A2F27] bg-[#C7D6B0] px-4 py-1.5 text-base font-bold text-[#4A2F27] hover:bg-[#D5E1C2] shadow-bakery-sm dark:border-[#0B0F1A] dark:bg-[#2F433D] dark:text-[#D1E3DC] dark:hover:bg-[#39514A]"
              >
                <Sparkles className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                <span>{t.moodBoost}</span>
              </button>
            </div>
          </div>
        ) : (
        /* Main postcard result card (Moonlit Bakery night edition with soft stars!) */
        <section
          className={`animate-section-reveal relative overflow-hidden rounded-[2.25rem] border-[3.5px] border-[#4A2F27] dark:border-[#556788] p-2 sm:p-4 shadow-bakery text-center text-[#4A2F27] dark:text-[#D8DCE6] transition-colors duration-300 ${
            isChaotic ? '-rotate-[0.6deg]' : ''
          }`}
          style={{
            backgroundColor: isDark ? (isChaotic ? '#181424' : '#131926') : theme.cardBg,
          }}
        >
          {/* Subtle repeating motif pattern (soft moonlit stars in dark mode!) */}
          <CardPatternLayer theme={theme} dark={isDark} />

          {/* Tilted rubber-stamp seal in Chaotic mode */}
          {isChaotic && (
            <div
              className="animate-chaos-stamp pointer-events-none absolute end-5 top-5 sm:end-7 sm:top-7 z-20 flex h-20 w-20 sm:h-24 sm:w-24 flex-col items-center justify-center rounded-full border-[3.5px] border-[#B85A43] dark:border-[#A479A0] bg-[#FFFBF2]/88 dark:bg-[#231926]/92 p-1 text-center shadow-bakery-sm"
              aria-label={`${t.chaosStampTop} ${t.chaosStampBottom}`}
            >
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full border-2 border-dashed border-[#B85A43] dark:border-[#A479A0]">
                <span className="font-display text-[11px] sm:text-xs font-bold leading-none tracking-wider text-[#B85A43] dark:text-[#D7BED3]">
                  {t.chaosStampTop}
                </span>
                <span className="mt-0.5 font-display text-[9px] sm:text-[10px] font-bold leading-none tracking-wider text-[#B85A43] dark:text-[#D7BED3]">
                  {t.chaosStampBottom}
                </span>
                <span className="mt-0.5 text-[10px] leading-none text-[#B85A43] dark:text-[#D7BED3]" aria-hidden="true">
                  ★ ★ ★
                </span>
              </div>
            </div>
          )}

          {/* Dashed inner pastry-ticket frame */}
          <div
            className="relative rounded-[1.6rem] border-2 border-dashed px-3.5 py-5 sm:px-8 sm:py-8"
            style={{
              borderColor: isDark ? 'rgba(143, 162, 196, 0.34)' : theme.frameDash,
            }}
          >
            {/* Tiny corner motifs (soft moonlit stars at night!) */}
            {isDark ? (
              <>
                <span className="pointer-events-none absolute left-4 top-4 text-sm text-[#B8A88D]/75" aria-hidden="true">✦</span>
                <span className="pointer-events-none absolute right-4 top-4 text-sm text-[#B8A88D]/75" aria-hidden="true">✦</span>
                <span className="pointer-events-none absolute left-4 bottom-4 text-xs text-[#94A0B8]/60" aria-hidden="true">✦</span>
                <span className="pointer-events-none absolute right-4 bottom-4 text-xs text-[#94A0B8]/60" aria-hidden="true">✦</span>
              </>
            ) : (
              <>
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
              </>
            )}

            {/* Personalized ribbon banner */}
            <p className="text-base font-semibold text-[#6C4B40] dark:text-[#94A0B8]">
              {isChaotic ? t.cardKickerChaotic : t.cardKickerCozy}
            </p>
            <div
              className={`mt-2.5 inline-flex max-w-full items-center justify-center rounded-full px-5 py-1.5 shadow-bakery-sm ${
                isChaotic
                  ? 'chaos-tape -rotate-1'
                  : 'border-[2.5px] border-[#4A2F27] dark:border-[#556788]'
              }`}
              style={isChaotic ? undefined : { backgroundColor: isDark ? '#1A2233' : theme.ribbonBg }}
            >
              <span className="font-display text-lg sm:text-xl font-bold text-[#4A2F27] dark:text-[#D8DCE6] truncate">
                {isChaotic ? `★ ${ribbonLabel} ★` : ribbonLabel}
              </span>
            </div>

            {/* Hero dessert framed inside a cozy lace doily medallion */}
            <div className="relative mx-auto my-4 sm:my-5 flex h-48 w-48 sm:h-60 sm:w-60 items-center justify-center">
              <div
                className="animate-soft-glow absolute h-44 w-44 sm:h-56 sm:w-56 rounded-full"
                style={{
                  backgroundColor: isDark ? 'rgba(143, 162, 196, 0.16)' : dessert.glowColor,
                  filter: 'blur(24px)',
                }}
                aria-hidden="true"
              />
              {/* Doily circle */}
              <div
                className="pointer-events-none absolute h-42 w-42 sm:h-52 sm:w-52 rounded-full border-[3px] border-dashed bg-[#FFFBF2]/92 dark:bg-[#232B3D] shadow-bakery-sm"
                style={{ borderColor: isDark ? '#556788' : theme.accentStroke }}
                aria-hidden="true"
              />

              <ConfettiBurst />

              {/* Selected Café Drink beside the doily */}
              {selectedDrink !== 'none' && (
                <div className="animate-speech-pop pointer-events-none absolute -right-4 sm:-right-8 bottom-3 z-20 drop-shadow-[0_6px_10px_rgba(74,47,39,0.16)]">
                  <DrinkArt id={selectedDrink} size={64} />
                </div>
              )}

              {/* Selected Extra Toppings tucked around the doily */}
              {selectedToppings.map((tid, idx) => {
                const posClasses = [
                  '-left-4 sm:-left-7 top-4 -rotate-12',
                  '-left-6 sm:-left-9 bottom-8 rotate-6',
                  '-right-2 sm:-right-6 top-4 rotate-12',
                  'left-4 -bottom-2 -rotate-6',
                  'right-6 -top-2 -rotate-6',
                  '-right-5 sm:-right-8 bottom-18 rotate-12',
                ];
                return (
                  <div
                    key={tid}
                    className={`animate-speech-pop pointer-events-none absolute z-20 drop-shadow-[0_4px_8px_rgba(74,47,39,0.14)] ${posClasses[idx % posClasses.length]}`}
                  >
                    <ToppingArt id={tid} size={46} />
                  </div>
                );
              })}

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
                aria-label={dessert.name}
              >
                <div key={hopKey} className={hopKey === 0 ? 'animate-dessert-jump' : 'animate-chosen-bounce'}>
                  <DessertArt
                    id={dessert.id}
                    size={220}
                    blink
                    dark={isDark}
                    bites={bites}
                    tossedSprinkles={tossedSprinkles}
                    svgRef={dessertSvgRef}
                    className="h-40 w-40 sm:h-52 sm:w-52 overflow-visible drop-shadow-[0_12px_16px_rgba(74,47,39,0.16)] dark:drop-shadow-[0_0_2px_rgba(216,220,230,0.38)]"
                  />
                </div>
              </button>
            </div>

            {/* Dessert name, title pill & coherent secondary-trait blend */}
            <h1 className="font-display text-[clamp(2rem,6vw,3.15rem)] font-bold leading-tight text-[#4A2F27] dark:text-[#D8DCE6]">
              {dessert.name}
            </h1>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
              <div className="inline-block rounded-full border-2 border-[#4A2F27]/20 bg-[#FFFBF2] px-4 py-1 shadow-bakery-sm dark:border-[#364461] dark:bg-[#1A2233]">
                <p
                  className="font-display text-base sm:text-xl font-semibold"
                  style={{ color: isDark ? '#B8A88D' : theme.titleColor }}
                >
                  {dessert.title}
                </p>
              </div>
              {secondaryTrait && (
                <span className="inline-flex items-center gap-1 rounded-full border border-dashed border-[#4A2F27]/30 bg-[#FFFBF2]/75 px-3 py-1 font-display text-xs sm:text-sm font-semibold text-[#6C4B40] dark:border-[#556788]/70 dark:bg-[#131926]/85 dark:text-[#94A0B8]">
                  <span>{t.hintBadgePrefix}</span>
                  <span className="text-[#4A2F27] dark:text-[#C5D0E4]">{secondaryTrait.badge}</span>
                </span>
              )}
            </div>

            {/* Friendly description + subtle runner-up nuance */}
            <p className="mx-auto mt-3.5 max-w-lg text-base sm:text-[17px] font-semibold leading-relaxed text-[#4A2F27] dark:text-[#C5D0E4]">
              {dessert.description}
            </p>
            {secondaryTrait && (
              <p className="mx-auto mt-1.5 max-w-md text-sm font-medium leading-relaxed text-[#6C4B40] dark:text-[#94A0B8]">
                {secondaryTrait.note}
              </p>
            )}

            {/* Relatable "Most likely to..." ribbon */}
            <div className="mx-auto mt-4 max-w-md rounded-2xl border-2 border-dashed border-[#4A2F27]/30 bg-[#F8E7C4]/85 px-4 py-2.5 shadow-bakery-sm dark:border-[#556788] dark:bg-[#1E283D]">
              <p className="font-display text-[11px] font-bold uppercase tracking-widest text-[#9B5E2A] dark:text-[#B8A88D]">
                ★ {t.mostLikelyLabel} ★
              </p>
              <p className="mt-0.5 font-display text-base sm:text-[17px] font-semibold leading-snug text-[#4A2F27] dark:text-[#D8DCE6]">
                {mostLikelyTo}
              </p>
            </div>

            {/* Playful interactive controls + collapsible pairing toggle */}
            <div className="mt-4 mb-2 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={handleTossSprinkles}
                className="jelly-btn cursor-pointer rounded-full border-2 border-[#4A2F27] bg-[#FFFBF2] px-3.5 py-1.5 text-sm sm:text-base font-bold text-[#4A2F27] hover:bg-[#F2B8A8] shadow-bakery-sm dark:border-[#364461] dark:bg-[#1A2233] dark:text-[#D8DCE6] dark:hover:bg-[#222C42]"
              >
                {t.tossSprinkles}
              </button>
              <button
                type="button"
                onClick={handleBiteToggle}
                className="jelly-btn cursor-pointer rounded-full border-2 border-[#4A2F27] bg-[#FFFBF2] px-3.5 py-1.5 text-sm sm:text-base font-bold text-[#4A2F27] hover:bg-[#FBF0D9] shadow-bakery-sm dark:border-[#364461] dark:bg-[#1A2233] dark:text-[#D8DCE6] dark:hover:bg-[#222C42]"
              >
                {bites >= 3
                  ? t.bakeWholeAgain
                  : bites === 0
                    ? t.takeBite
                    : t.takeAnotherBite(3 - bites)}
              </button>
              <button
                type="button"
                onClick={handleMoodBoost}
                className="jelly-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#4A2F27] bg-[#C7D6B0] px-3.5 py-1.5 text-sm sm:text-base font-bold text-[#4A2F27] hover:bg-[#D5E1C2] shadow-bakery-sm dark:border-[#0B0F1A] dark:bg-[#2F433D] dark:text-[#D1E3DC] dark:hover:bg-[#39514A]"
              >
                <Sparkles className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                <span>{t.moodBoost}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowMiniGame(true);
                  bakeryAudio.playPop();
                }}
                className="jelly-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#4A2F27] bg-[#E8BA7E]/90 px-3.5 py-1.5 text-sm sm:text-base font-bold text-[#4A2F27] hover:bg-[#E8BA7E] shadow-bakery-sm dark:border-[#556788] dark:bg-[#222C42] dark:text-[#E8ECF5] dark:hover:bg-[#2B3854]"
              >
                <Cookie className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                <span>{t.bakeTreatBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowPairing((prev) => !prev);
                  bakeryAudio.playPop();
                }}
                aria-expanded={showPairing}
                aria-controls="pairing-panel"
                className={`jelly-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-sm sm:text-base font-bold transition-colors ${
                  showPairing || selectedDrink !== 'none' || selectedToppings.length > 0
                    ? 'border-[#4A2F27] bg-[#F8E7C4] text-[#4A2F27] dark:border-[#8FA2C4] dark:bg-[#2B3854] dark:text-[#E8ECF5]'
                    : 'border-[#4A2F27]/35 bg-[#FFFBF2]/85 text-[#6C4B40] hover:border-[#4A2F27] hover:text-[#4A2F27] dark:border-[#364461] dark:bg-[#131926] dark:text-[#94A0B8] dark:hover:border-[#556788] dark:hover:text-[#D8DCE6]'
                }`}
              >
                <Coffee className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                <span>{t.customizePairingBtn}</span>
                <ChevronDown
                  className={`h-4 w-4 stroke-[2.5] transition-transform duration-200 ${showPairing ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Collapsible Drink & Topping Pairing Bar (renders live & onto exported Postcard PNG!) */}
            {showPairing && (
              <div
                id="pairing-panel"
                className="animate-section-reveal mx-auto mt-2.5 mb-3 max-w-lg rounded-2xl border-2 border-[#4A2F27]/18 bg-[#FFFBF2]/92 px-3.5 py-2.5 text-center shadow-bakery-sm dark:border-[#364461] dark:bg-[#1A2233]/92"
              >
                <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#6C4B40] dark:text-[#94A0B8]">
                  {t.pairHeading}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {drinkOptions.map((opt) => {
                    const active = selectedDrink === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setSelectedDrink(opt.id);
                          bakeryAudio.playPop();
                        }}
                        aria-pressed={active}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold transition-colors ${
                          active
                            ? 'border-[#4A2F27] bg-[#F8E7C4] text-[#4A2F27] dark:border-[#8FA2C4] dark:bg-[#2B3854] dark:text-[#E8ECF5]'
                            : 'border-[#4A2F27]/20 bg-[#FFFBF2] text-[#6C4B40] hover:border-[#4A2F27]/60 dark:border-[#2E3A54] dark:bg-[#131926] dark:text-[#94A0B8] dark:hover:border-[#556788]'
                        }`}
                      >
                        {opt.id !== 'none' && <DrinkArt id={opt.id} size={18} />}
                        <span>{opt.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-1.5 flex flex-wrap items-center justify-center gap-1.5">
                  {toppingOptions.map((opt) => {
                    const isLockedBonus =
                      Boolean(opt.bonus) &&
                      !miniProgress.unlockedToppings.includes(opt.id as BonusToppingId);
                    const active = selectedToppings.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        title={isLockedBonus ? t.bonusToppingLockedHint : opt.label}
                        onClick={() => {
                          if (isLockedBonus) {
                            setShowMiniGame(true);
                            bakeryAudio.playPop();
                          } else {
                            toggleTopping(opt.id);
                          }
                        }}
                        aria-pressed={active}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold transition-colors ${
                          active
                            ? 'border-[#4A2F27] bg-[#DCE7CB] text-[#4A2F27] dark:border-[#3F625B] dark:bg-[#172524] dark:text-[#B8D6CE]'
                            : isLockedBonus
                              ? 'border-dashed border-[#9B5E2A]/45 bg-[#F8E7C4]/50 text-[#6C4B40] hover:border-[#4A2F27] dark:border-[#556788] dark:bg-[#131926] dark:text-[#94A0B8] dark:hover:border-[#8FA2C4]'
                              : 'border-[#4A2F27]/20 bg-[#FFFBF2] text-[#6C4B40] hover:border-[#4A2F27]/60 dark:border-[#2E3A54] dark:bg-[#131926] dark:text-[#94A0B8] dark:hover:border-[#556788]'
                        }`}
                      >
                        {isLockedBonus ? (
                          <Lock className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                        ) : (
                          <ToppingArt id={opt.id} size={18} />
                        )}
                        <span>{opt.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Divider separating hero identity from baking report details */}
            <hr className="my-5 border-t-2 border-dashed border-[#4A2F27]/15 dark:border-[#364461]/70" />

            {/* Three cute Baking Report mini-cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 text-center">
              <div className="col-span-2 sm:col-span-1 rounded-2xl border-2 border-[#4A2F27]/18 bg-[#FFFBF2] p-3.5 sm:p-4 shadow-bakery-sm dark:border-[#2E3A54] dark:bg-[#1A2233]">
                <p className="text-sm font-semibold text-[#6C4B40] dark:text-[#94A0B8]">{t.fluffiness}</p>
                <p className="font-display text-2xl font-bold text-[#4A2F27] dark:text-[#D8DCE6] tabular-nums">
                  {dessert.fluffiness}%
                </p>
                <div
                  className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full border border-[#4A2F27]/25 dark:border-[#2E3A54]"
                  style={{ backgroundColor: isDark ? '#0E1320' : theme.cardBg }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${dessert.fluffiness}%`,
                      backgroundColor: isDark ? '#8FA2C4' : theme.barFill,
                    }}
                  />
                </div>
              </div>

              <div className="rounded-2xl border-2 border-[#4A2F27]/18 bg-[#FFFBF2] p-3.5 sm:p-4 shadow-bakery-sm dark:border-[#2E3A54] dark:bg-[#1A2233]">
                <p className="text-sm font-semibold text-[#6C4B40] dark:text-[#94A0B8]">{t.chaosLevel}</p>
                <p className="mt-1 font-display text-base sm:text-lg font-bold leading-snug text-[#4A2F27] dark:text-[#D8DCE6]">
                  {dessert.chaosLabel}
                </p>
              </div>

              <div className="rounded-2xl border-2 border-[#4A2F27]/18 bg-[#FFFBF2] p-3.5 sm:p-4 shadow-bakery-sm dark:border-[#2E3A54] dark:bg-[#1A2233]">
                <p className="text-sm font-semibold text-[#6C4B40] dark:text-[#94A0B8]">{t.bestTimeToEat}</p>
                <p className="mt-1 font-display text-base sm:text-lg font-bold leading-snug text-[#4A2F27] dark:text-[#D8DCE6]">
                  {dessert.bestTimeToEat}
                </p>
              </div>
            </div>

            {/* 4-Stat Personality Mini Meter */}
            <div className="mt-3 grid grid-cols-2 gap-x-4 sm:gap-x-5 gap-y-2.5 sm:gap-y-3 rounded-2xl border-2 border-[#4A2F27]/18 bg-[#FFFBF2] p-3.5 sm:p-4 text-start shadow-bakery-sm dark:border-[#2E3A54] dark:bg-[#1A2233]">
              {[
                { label: t.statSweetness, value: dessert.stats.sweetness, color: isDark ? '#A66D7D' : '#E68A7B' },
                { label: t.statSpice, value: dessert.stats.spice, color: isDark ? '#B8986E' : '#D99A5B' },
                { label: t.statFluff, value: dessert.stats.fluff, color: isDark ? '#6E948A' : '#9EB37E' },
                { label: t.statChaos, value: dessert.stats.chaos, color: isDark ? '#8A7CA8' : '#8B79A8' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
                    <span className="font-display text-[#4A2F27] dark:text-[#D8DCE6]">{stat.label}</span>
                    <span className="text-[#6C4B40] dark:text-[#94A0B8] tabular-nums">{stat.value}%</span>
                  </div>
                  <div
                    className="mt-1 h-2.5 w-full overflow-hidden rounded-full border border-[#4A2F27]/20 dark:border-[#2E3A54]"
                    style={{ backgroundColor: isDark ? '#0E1320' : theme.cardBg }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${stat.value}%`, backgroundColor: stat.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Superpower & Weakness */}
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 text-start">
              <div
                className="relative rounded-2xl border-2 border-[#4A2F27]/18 dark:border-[#3F625B]/55 p-4 sm:p-5"
                style={{ backgroundColor: isDark ? '#172524' : theme.superpowerBg }}
              >
                <Heart
                  className="pointer-events-none absolute end-4 top-4 h-4 w-4 fill-[#FFFBF2] text-[#4A2F27]/40 dark:fill-[#6E948A] dark:text-[#172524]"
                  aria-hidden="true"
                />
                <h2 className="font-display text-base sm:text-lg font-bold text-[#4A2F27] dark:text-[#B8D6CE]">
                  {t.superpower}
                </h2>
                <p className="mt-1 text-sm sm:text-base font-semibold leading-relaxed text-[#4A2F27] dark:text-[#D8DCE6]">
                  {dessert.superpower}
                </p>
              </div>

              <div
                className="relative rounded-2xl border-2 border-[#4A2F27]/18 dark:border-[#634864]/55 p-4 sm:p-5"
                style={{ backgroundColor: isDark ? '#251C2A' : theme.weaknessBg }}
              >
                <Heart
                  className="pointer-events-none absolute end-4 top-4 h-4 w-4 fill-[#FFFBF2] text-[#4A2F27]/40 dark:fill-[#A479A0] dark:text-[#251C2A]"
                  aria-hidden="true"
                />
                <h2 className="font-display text-base sm:text-lg font-bold text-[#4A2F27] dark:text-[#D7BED3]">
                  {t.weakness}
                </h2>
                <p className="mt-1 text-sm sm:text-base font-semibold leading-relaxed text-[#4A2F27] dark:text-[#D8DCE6]">
                  {dessert.weakness}
                </p>
              </div>
            </div>

            {/* Official Bakery Order */}
            <div className="mt-3 rounded-2xl border-2 border-[#4A2F27]/18 bg-[#FFFBF2] p-4 sm:p-5 text-start shadow-bakery-sm dark:border-[#2E3A54] dark:bg-[#1A2233]">
              <h2 className="mb-2 font-display text-sm sm:text-base font-bold uppercase tracking-wider text-[#6C4B40] dark:text-[#94A0B8]">
                {t.officialOrder}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                {[
                  { label: t.orderDrink, value: dessert.order.drink },
                  { label: t.orderSong, value: dessert.order.songVibe },
                  { label: t.orderWeather, value: dessert.order.weather },
                  { label: t.orderRedFlag, value: dessert.order.redFlag },
                ].map((item) => (
                  <div key={item.label}>
                    <p
                      className="font-display text-[11px] sm:text-xs font-bold uppercase tracking-wider"
                      style={{ color: isDark ? '#B8A88D' : theme.titleColor }}
                    >
                      {item.label}
                    </p>
                    <p className="text-sm sm:text-base font-bold text-[#4A2F27] dark:text-[#D8DCE6]">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Best dessert friend & Bakery rival (refs also exported onto PNG card!) */}
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 text-start">
              <div className="flex flex-col items-start gap-2 rounded-2xl border-2 border-[#4A2F27]/18 bg-[#FFFBF2] p-4 sm:p-5 dark:border-[#2E3A54] dark:bg-[#1A2233]">
                <div className="flex items-center gap-3">
                  <div className="shrink-0 rounded-full dark:bg-[#232B3D] dark:p-1 dark:ring-1 dark:ring-[#556788]/60">
                    <DessertArt
                      id={bestFriend.id}
                      size={68}
                      svgRef={friendSvgRef}
                      className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 dark:drop-shadow-[0_0_2px_rgba(216,220,230,0.38)]"
                    />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-[#6C4B40] dark:text-[#94A0B8]">{t.bestFriend}</p>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#4A2F27] dark:text-[#D8DCE6]">{bestFriend.name}</h2>
                  </div>
                </div>
                <p className="text-sm sm:text-base font-semibold leading-relaxed text-[#6C4B40] dark:text-[#C5D0E4]">
                  {bestFriend.title} — {bestFriend.summary}
                </p>
              </div>

              <div className="flex flex-col items-start gap-2 rounded-2xl border-2 border-[#4A2F27]/18 bg-[#FFFBF2] p-4 sm:p-5 dark:border-[#2E3A54] dark:bg-[#1A2233]">
                <div className="flex items-center gap-3">
                  <div className="shrink-0 rounded-full dark:bg-[#232B3D] dark:p-1 dark:ring-1 dark:ring-[#556788]/60">
                    <DessertArt
                      id={rival.id}
                      size={68}
                      svgRef={rivalSvgRef}
                      className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 dark:drop-shadow-[0_0_2px_rgba(216,220,230,0.38)]"
                    />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-[#6C4B40] dark:text-[#94A0B8]">{t.bakeryRival}</p>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#4A2F27] dark:text-[#D8DCE6]">{rival.name}</h2>
                  </div>
                </div>
                <p className="text-sm sm:text-base font-semibold leading-relaxed text-[#6C4B40] dark:text-[#C5D0E4]">
                  {dessert.rivalReason}
                </p>
              </div>
            </div>
          </div>
        </section>
        )}

        {/* Action buttons (compact 2x2 grid on phones, inline row on larger screens) */}
        <div className="mt-6 grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center justify-center gap-2.5 sm:gap-3.5">
          <button
            type="button"
            onClick={handleShare}
            disabled={sharing}
            className="jelly-btn shadow-bakery-press inline-flex min-h-[48px] sm:min-h-[54px] w-full sm:w-auto cursor-pointer items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#F2B8A8] border-[3px] border-[#4A2F27] px-3 sm:px-6 py-2.5 sm:py-3 font-display text-[15px] sm:text-xl font-semibold leading-tight text-center text-[#4A2F27] hover:bg-[#F5C5B7] dark:border-[#0B0F1A] dark:bg-[#4A3248] dark:text-[#E6D6E3] dark:hover:bg-[#573B55] whitespace-normal sm:whitespace-nowrap disabled:opacity-70"
          >
            {sharedStatus !== 'none' ? (
              <>
                <Check className="h-4.5 w-4.5 sm:h-5 sm:w-5 stroke-[2.8] shrink-0" aria-hidden="true" />
                <span>{sharedStatus === 'shared' ? t.shared : t.linkCopied}</span>
              </>
            ) : (
              <>
                <Share2 className="h-4.5 w-4.5 sm:h-5 sm:w-5 stroke-[2.5] shrink-0" aria-hidden="true" />
                <span>{sharing ? t.preparing : t.share}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleSaveCard}
            disabled={savingCard}
            className="jelly-btn shadow-bakery-press inline-flex min-h-[48px] sm:min-h-[54px] w-full sm:w-auto cursor-pointer items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#D99A5B] border-[3px] border-[#4A2F27] px-3 sm:px-6 py-2.5 sm:py-3 font-display text-[15px] sm:text-xl font-semibold leading-tight text-center text-[#4A2F27] hover:bg-[#E0A467] dark:border-[#0B0F1A] dark:bg-[#3A4D6F] dark:text-[#E8ECF5] dark:hover:bg-[#465C82] whitespace-normal sm:whitespace-nowrap disabled:opacity-70"
          >
            {savedCard ? (
              <>
                <Check className="h-4.5 w-4.5 sm:h-5 sm:w-5 stroke-[2.8] shrink-0" aria-hidden="true" />
                <span>{cardStyle === 'receipt' ? t.receiptSaved : t.cardSaved}</span>
              </>
            ) : (
              <>
                <Download className="h-4.5 w-4.5 sm:h-5 sm:w-5 stroke-[2.5] shrink-0" aria-hidden="true" />
                <span>
                  {savingCard
                    ? t.bakingPng
                    : cardStyle === 'receipt'
                      ? t.saveReceipt
                      : t.saveCard}
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="jelly-btn shadow-vanilla-btn inline-flex min-h-[48px] sm:min-h-[54px] w-full sm:w-auto cursor-pointer items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#F8E7C4] border-[3px] border-[#4A2F27] px-3 sm:px-6 py-2.5 sm:py-3 font-display text-[15px] sm:text-xl font-semibold leading-tight text-center text-[#4A2F27] hover:bg-[#FBF0D9] dark:border-[#364461] dark:bg-[#1A2233] dark:text-[#D8DCE6] dark:hover:bg-[#222C42] whitespace-normal sm:whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="h-4.5 w-4.5 sm:h-5 sm:w-5 stroke-[2.8] shrink-0" aria-hidden="true" />
                <span>{t.copiedResult}</span>
              </>
            ) : (
              <>
                <Copy className="h-4.5 w-4.5 sm:h-5 sm:w-5 stroke-[2.5] shrink-0" aria-hidden="true" />
                <span>{t.copyResult}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="jelly-btn shadow-vanilla-btn inline-flex min-h-[48px] sm:min-h-[54px] w-full sm:w-auto cursor-pointer items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#FFFBF2] border-[3px] border-[#4A2F27] px-3 sm:px-6 py-2.5 sm:py-3 font-display text-[15px] sm:text-xl font-semibold leading-tight text-center text-[#4A2F27] hover:bg-[#F8E7C4] dark:border-[#2E3A54] dark:bg-[#131926] dark:text-[#D8DCE6] dark:hover:bg-[#1A2233] whitespace-normal sm:whitespace-nowrap"
          >
            <RotateCcw className="h-4.5 w-4.5 sm:h-5 sm:w-5 stroke-[2.5] shrink-0" aria-hidden="true" />
            <span>{t.bakeAgain}</span>
          </button>
        </div>

        {/* Compare with a friend panel */}
        <FriendCompareCard
          myDessertId={dessert.id}
          unlockedIds={unlockedIds}
          initialFriendId={restoredResult?.friendId ?? challengerDessertId ?? undefined}
          hat={selectedHat}
          initialAutoDownload={restoredResult?.autoDownload === 'match' && !isInAppBrowser()}
          onBeforeInAppDownload={(friendId, forceDirect) =>
            openExternalDownloadFlow('match', forceDirect, friendId)
          }
        />

        {/* Display case, Sticker book & home links */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => {
              setModalTab('stickers');
              bakeryAudio.playPop();
            }}
            className="jelly-btn inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#4A2F27] bg-[#C7D6B0] px-4 py-2 text-base font-bold text-[#4A2F27] hover:bg-[#D5E1C2] dark:border-[#0B0F1A] dark:bg-[#233531] dark:text-[#CFE1DB] dark:hover:bg-[#2D443F] shadow-bakery-sm tabular-nums"
          >
            <BookOpen className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            <span>{t.stickerBook(regularCount)}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setModalTab('display');
              bakeryAudio.playPop();
            }}
            className="jelly-btn inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#4A2F27]/40 bg-[#FFFBF2] px-4 py-2 text-base font-bold text-[#4A2F27] hover:border-[#4A2F27] hover:bg-[#F8E7C4] dark:border-[#364461] dark:bg-[#131926] dark:text-[#D8DCE6] dark:hover:border-[#556788] dark:hover:bg-[#1A2233]"
          >
            <LayoutGrid className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            <span>{t.seeAllDesserts}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              bakeryAudio.playPop();
              onHome();
            }}
            className="jelly-btn inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#4A2F27] bg-[#F8E7C4] px-4 py-2 text-base font-bold text-[#4A2F27] shadow-bakery-sm hover:bg-[#FBF0D9] dark:border-[#364461] dark:bg-[#1A2233] dark:text-[#D8DCE6] dark:hover:border-[#556788] dark:hover:bg-[#222C42]"
          >
            <Home className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            <span>{t.backToWelcome}</span>
          </button>
        </div>

        <ChefKittyStamp chaotic={isChaotic} sleepy={isDark && !isChaotic} hat={selectedHat} />
      </main>

      {modalTab !== null && (
        <DisplayCaseModal
          currentDessertId={dessert.id}
          unlockedIds={unlockedIds}
          initialTab={modalTab}
          selectedHat={selectedHat}
          onHatChange={onHatChange}
          onClose={() => setModalTab(null)}
        />
      )}

      {showMiniGame && (
        <BakeTreatModal
          onClose={() => setShowMiniGame(false)}
          onUnlockChange={(progress, fresh) => {
            setMiniProgress(progress);
            if (fresh.length > 0) {
              setSelectedToppings((prev) => Array.from(new Set([...prev, ...fresh])));
              setShowPairing(true);
            }
          }}
        />
      )}

      {/* Centered Mood Boost pop-up so you never miss your pep talk */}
      {pepIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A2F27]/45 dark:bg-[#050811]/75 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mood-boost-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setPepIndex(null);
          }}
        >
          <div
            key={pepKey}
            className="animate-card-pop relative w-full max-w-sm rounded-[2rem] border-[3.5px] border-[#4A2F27] bg-[#FFF6E9] p-6 text-center shadow-bakery dark:border-[#364461] dark:bg-[#131926]"
          >
            <button
              type="button"
              onClick={() => setPepIndex(null)}
              aria-label={t.close}
              className="jelly-btn absolute end-3.5 top-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-[#4A2F27] bg-[#FFFBF2] text-[#4A2F27] hover:bg-[#E8BA7E] dark:border-[#364461] dark:bg-[#1A2233] dark:text-[#D8DCE6] dark:hover:bg-[#222C42]"
            >
              <X className="h-4 w-4 stroke-[2.8]" aria-hidden="true" />
            </button>

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-[2.5px] border-dashed border-[#D99A5B] bg-[#FFFBF2] shadow-bakery-sm dark:border-[#556788] dark:bg-[#232B3D]">
              <DessertArt id={dessert.id} size={68} blink sleepy={isDark && !isChaotic} className="dark:drop-shadow-[0_0_2px_rgba(216,220,230,0.38)]" />
            </div>

            <p
              id="mood-boost-title"
              className="mt-3 inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#9B5E2A] dark:text-[#B8A88D]"
            >
              <Sparkles className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
              <span>{t.moodBoost}</span>
            </p>

            <p className="mt-2 font-display text-xl sm:text-[22px] font-semibold leading-snug text-[#4A2F27] dark:text-[#D8DCE6]">
              “{pepTalks[pepIndex]}”
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleMoodBoost}
                className="jelly-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-[2.5px] border-[#4A2F27] bg-[#F8E7C4] px-4 py-2 font-display text-base font-bold text-[#4A2F27] hover:bg-[#E8BA7E] shadow-bakery-sm dark:border-[#364461] dark:bg-[#1A2233] dark:text-[#D8DCE6] dark:hover:bg-[#222C42]"
              >
                <Sparkles className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                <span>{t.moodBoost}</span>
              </button>
              <button
                type="button"
                onClick={() => setPepIndex(null)}
                className="jelly-btn cursor-pointer rounded-full border-[2.5px] border-[#4A2F27] bg-[#C7D6B0] px-5 py-2 font-display text-base font-bold text-[#4A2F27] hover:bg-[#D5E1C2] shadow-bakery-sm dark:border-[#0B0F1A] dark:bg-[#2F433D] dark:text-[#D1E3DC] dark:hover:bg-[#39514A]"
              >
                {t.fortuneDone}
              </button>
            </div>
          </div>
        </div>
      )}
      {browserModal && (
        <OpenInBrowserModal
          targetUrl={browserModal.targetUrl}
          redirectAttempted={browserModal.redirectAttempted}
          onBeforeRedirect={() => onBeforeExternalRedirect?.()}
          onDownloadHere={browserModal.onDownloadHere}
          onClose={() => setBrowserModal(null)}
        />
      )}
    </div>
  );
}
