import { useEffect, useState } from 'react';
import { Award, Lock, Sparkles, X } from 'lucide-react';
import { REGULAR_DESSERT_IDS, SECRET_DESSERT_ID, type DessertId } from '../data/quizData';
import { useAppPreferences } from '../i18n/AppPreferencesContext';
import { bakeryAudio } from '../utils/bakeryAudio';
import {
  countRegularUnlocked,
  isHatUnlocked,
  isNightcapUnlocked,
  loadSelectedHat,
  saveSelectedHat,
  type HatId,
} from '../utils/stickerBook';
import { ChefKittyArt } from './ChefKittyStamp';
import { DessertArt } from './DessertArt';

interface DisplayCaseModalProps {
  currentDessertId: DessertId;
  unlockedIds: DessertId[];
  initialTab?: 'display' | 'stickers';
  selectedHat?: HatId;
  onHatChange?: (hat: HatId) => void;
  onClose: () => void;
}

export function DisplayCaseModal({
  currentDessertId,
  unlockedIds,
  initialTab = 'display',
  selectedHat,
  onHatChange,
  onClose,
}: DisplayCaseModalProps) {
  const { t, getDessert, getHatOptions } = useAppPreferences();
  const [tab, setTab] = useState<'display' | 'stickers'>(initialTab);
  const [selectedId, setSelectedId] = useState<DessertId>(currentDessertId);
  const [localHat, setLocalHat] = useState<HatId>(() => selectedHat ?? loadSelectedHat(unlockedIds));

  const activeHat = selectedHat ?? localHat;
  const selected = getDessert(selectedId);
  const friend = getDessert(selected.bestFriendId);
  const rival = getDessert(selected.rivalId);
  const secretDessert = getDessert(SECRET_DESSERT_ID);
  const hatOptions = getHatOptions();

  const regularCount = countRegularUnlocked(unlockedIds);
  const nightcapUnlocked = isNightcapUnlocked();
  const hasSecret = unlockedIds.includes(SECRET_DESSERT_ID);
  const hasAllRegular = regularCount >= 16;

  const displayIds: DessertId[] = hasSecret
    ? [...REGULAR_DESSERT_IDS, SECRET_DESSERT_ID]
    : REGULAR_DESSERT_IDS;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const handleSelectHat = (hat: HatId) => {
    setLocalHat(hat);
    saveSelectedHat(hat);
    onHatChange?.(hat);
    bakeryAudio.playSprinkle();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A2F27]/50 dark:bg-[#050811]/80 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="display-case-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="animate-card-pop relative flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-[2rem] border-[3.5px] border-[#4A2F27] bg-[#FFF6E9] shadow-bakery dark:border-[#364461] dark:bg-[#0E1320]">
        {/* Header */}
        <header className="flex flex-col gap-3 border-b-[2.5px] border-[#4A2F27]/15 bg-[#F8E7C4] px-5 py-4 sm:px-7 dark:border-[#242E42] dark:bg-[#131926]">
          <div className="flex items-start justify-between gap-4">
            <div className="text-start">
              <h2
                id="display-case-title"
                className="font-display text-2xl font-bold text-[#4A2F27] dark:text-[#D8DCE6]"
              >
                {tab === 'stickers' ? t.stickersTitle : t.displayTitle}
              </h2>
              <p className="text-base font-semibold text-[#6C4B40] dark:text-[#94A0B8]">
                {tab === 'stickers'
                  ? t.stickersSub(regularCount, hasSecret)
                  : t.displaySub}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.close}
              className="jelly-btn flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-[2.5px] border-[#4A2F27] bg-[#FFFBF2] text-[#4A2F27] hover:bg-[#F2B8A8] dark:border-[#364461] dark:bg-[#1A2233] dark:text-[#D8DCE6] dark:hover:bg-[#222C42]"
            >
              <X className="h-5 w-5 stroke-[2.8]" aria-hidden="true" />
            </button>
          </div>

          {/* Cute tab switch */}
          <div
            className="inline-flex w-fit items-center gap-1 rounded-full border-[2.5px] border-[#4A2F27] bg-[#FFF6E9] p-1 dark:border-[#2E3A54] dark:bg-[#0E1320]"
            role="tablist"
            aria-label={t.displayTitle}
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'display'}
              onClick={() => {
                setTab('display');
                bakeryAudio.playPop();
              }}
              className={`cursor-pointer rounded-full px-4 py-1.5 font-display text-base font-semibold transition-colors whitespace-nowrap ${
                tab === 'display'
                  ? 'bg-[#D99A5B] text-[#4A2F27] dark:bg-[#3A4D6F] dark:text-[#E8ECF5]'
                  : 'text-[#6C4B40] hover:text-[#4A2F27] dark:text-[#94A0B8] dark:hover:text-[#D8DCE6]'
              }`}
            >
              {t.tabDisplay}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'stickers'}
              onClick={() => {
                setTab('stickers');
                bakeryAudio.playPop();
              }}
              className={`cursor-pointer rounded-full px-4 py-1.5 font-display text-base font-semibold transition-colors whitespace-nowrap tabular-nums ${
                tab === 'stickers'
                  ? 'bg-[#C7D6B0] text-[#4A2F27] dark:bg-[#2F433D] dark:text-[#D1E3DC]'
                  : 'text-[#6C4B40] hover:text-[#4A2F27] dark:text-[#94A0B8] dark:hover:text-[#D8DCE6]'
              }`}
            >
              {t.tabStickers(regularCount, hasSecret)}
            </button>
          </div>
        </header>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          {tab === 'stickers' ? (
            <div>
              {/* Stamp card progress strip */}
              <div className="mb-5 rounded-2xl border-2 border-[#4A2F27]/20 bg-[#FFFBF2] p-4 shadow-bakery-sm dark:border-[#2E3A54] dark:bg-[#131926]">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-lg font-bold text-[#4A2F27] dark:text-[#D8DCE6]">
                    {t.stampProgress}
                  </span>
                  <span className="font-display text-lg font-bold text-[#9B5E2A] dark:text-[#B8A88D] tabular-nums">
                    {regularCount} / 16
                  </span>
                </div>
                <div className="mt-2 h-3 w-full overflow-hidden rounded-full border-2 border-[#4A2F27]/30 bg-[#F8E7C4] dark:border-[#2E3A54] dark:bg-[#0B0F1A]">
                  <div
                    className="h-full rounded-full bg-[#C7D6B0] dark:bg-[#496F66] transition-all duration-300"
                    style={{ width: `${(regularCount / 16) * 100}%` }}
                  />
                </div>
              </div>

              {/* Suntoup's Hat Shop powered by sticker & Night mode unlocks! */}
              <div className="mb-5 rounded-3xl border-[2.5px] border-[#4A2F27]/30 bg-[#F8E7C4]/80 p-4 shadow-bakery-sm dark:border-[#2E3A54] dark:bg-[#131926]">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="text-start">
                    <h3 className="font-display text-lg font-bold text-[#4A2F27] dark:text-[#D8DCE6]">
                      {t.hatShopTitle}
                    </h3>
                    <p className="text-sm font-semibold text-[#6C4B40] dark:text-[#94A0B8]">
                      {t.hatShopSub}
                    </p>
                  </div>
                  <ChefKittyArt size={52} blink hat={activeHat} className="shrink-0" />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {hatOptions.map((option) => {
                    const unlocked = isHatUnlocked(option, regularCount, nightcapUnlocked);
                    const active = activeHat === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        disabled={!unlocked}
                        onClick={() => unlocked && handleSelectHat(option.id)}
                        aria-pressed={active}
                        className={`relative flex flex-col items-center rounded-2xl border-2 px-2 py-2.5 text-center transition-all ${
                          active
                            ? 'cursor-pointer border-[#4A2F27] bg-[#FFFBF2] shadow-bakery-sm scale-[1.02] dark:border-[#8FA2C4] dark:bg-[#2B3854]'
                            : unlocked
                              ? 'cursor-pointer border-[#4A2F27]/30 bg-[#FFFBF2]/75 hover:border-[#4A2F27] hover:bg-[#FFFBF2] dark:border-[#2E3A54] dark:bg-[#1A2233] dark:hover:border-[#556788] dark:hover:bg-[#222C42]'
                              : 'cursor-default border-dashed border-[#4A2F27]/25 bg-[#F8E7C4]/50 opacity-75 dark:border-[#242E42] dark:bg-[#0B0F1A]/80'
                        }`}
                      >
                        <div className="relative">
                          <ChefKittyArt
                            size={44}
                            blink={false}
                            hat={option.id}
                            className={unlocked ? '' : 'opacity-30 grayscale'}
                          />
                          {!unlocked && (
                            <span className="absolute inset-0 flex items-center justify-center">
                              <Lock className="h-4 w-4 text-[#4A2F27] dark:text-[#D8DCE6]" aria-hidden="true" />
                            </span>
                          )}
                        </div>
                        <span className="mt-1 font-display text-xs sm:text-sm font-bold leading-tight text-[#4A2F27] dark:text-[#D8DCE6]">
                          {option.label}
                        </span>
                        <span className="text-[11px] font-bold text-[#6C4B40] dark:text-[#94A0B8]">
                          {unlocked
                            ? active
                              ? t.wearing
                              : t.wear
                            : option.nightUnlock
                              ? t.nightUnlockReq
                              : t.stampsCount(option.requiredRegular)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Secret reward when all 16 regular desserts are collected! */}
              {hasAllRegular && (
                <div className="mb-5 flex flex-col sm:flex-row items-center gap-4 rounded-3xl border-[3px] border-[#4A2F27] bg-[#F8E7C4] p-5 text-center sm:text-start shadow-bakery-sm dark:border-[#556788] dark:bg-[#1A2233]">
                  <ChefKittyArt size={68} blink hat="golden" className="shrink-0" />
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#4A2F27] bg-[#E5B26B] px-3 py-0.5 font-display text-sm font-bold text-[#4A2F27] dark:border-[#0B0F1A] dark:bg-[#3A4D6F] dark:text-[#E8ECF5]">
                      <Award className="h-4 w-4" aria-hidden="true" />
                      <span>{t.secretRewardBadge}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#4A2F27] dark:text-[#D8DCE6]">
                      {t.secretRewardTitle}
                    </h3>
                    <p className="mt-0.5 text-base font-semibold text-[#6C4B40] dark:text-[#94A0B8]">
                      {t.secretRewardDesc}
                    </p>
                  </div>
                </div>
              )}

              {/* Collectible regular stamp grid (16) */}
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {REGULAR_DESSERT_IDS.map((id) => {
                  const item = getDessert(id);
                  const isUnlocked = unlockedIds.includes(id);
                  const isMine = id === currentDessertId;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        if (isUnlocked) {
                          setSelectedId(id);
                          setTab('display');
                          bakeryAudio.playPop();
                        }
                      }}
                      disabled={!isUnlocked}
                      className={`relative flex flex-col items-center rounded-2xl border-[2.5px] p-3 text-center transition-all ${
                        isUnlocked
                          ? 'cursor-pointer border-[#4A2F27] bg-[#FFFBF2] shadow-bakery-sm hover:-translate-y-0.5 hover:bg-[#F8E7C4] dark:border-[#364461] dark:bg-[#131926] dark:hover:bg-[#1A2233] dark:hover:border-[#556788]'
                          : 'cursor-default border-dashed border-[#4A2F27]/30 bg-[#F8E7C4]/50 dark:border-[#242E42] dark:bg-[#0B0F1A]'
                      }`}
                    >
                      {isUnlocked && isMine && (
                        <span className="absolute -top-2 end-1.5 rounded-full border-2 border-[#4A2F27] bg-[#C7D6B0] px-2 py-0.5 font-display text-xs font-bold leading-none text-[#4A2F27] dark:border-[#0B0F1A] dark:bg-[#2F433D] dark:text-[#D1E3DC]">
                          {t.newBadge}
                        </span>
                      )}
                      {isUnlocked ? (
                        <>
                          <div className="rounded-full dark:bg-[#232B3D] dark:p-1 dark:ring-1 dark:ring-[#556788]/45">
                            <DessertArt id={id} size={74} className="h-14 w-14 sm:h-16 sm:w-16 dark:drop-shadow-[0_0_2px_rgba(216,220,230,0.38)]" />
                          </div>
                          <span className="mt-1.5 font-display text-sm sm:text-base font-bold leading-tight text-[#4A2F27] dark:text-[#D8DCE6]">
                            {item.name}
                          </span>
                          <span className="mt-0.5 text-xs font-bold text-[#9B5E2A] dark:text-[#B8A88D]">
                            {t.bakedBadge}
                          </span>
                        </>
                      ) : (
                        <>
                          <div className="relative flex h-16 w-16 sm:h-18 sm:w-18 items-center justify-center">
                            <DessertArt
                              id={id}
                              size={74}
                              className="h-16 w-16 sm:h-18 sm:w-18 opacity-20 grayscale"
                            />
                            <span className="absolute flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#4A2F27]/35 bg-[#FFF6E9] text-[#6C4B40] dark:border-[#364461] dark:bg-[#131926] dark:text-[#94A0B8]">
                              <Lock className="h-4 w-4" aria-hidden="true" />
                            </span>
                          </div>
                          <span className="mt-1 font-display text-sm sm:text-base font-bold leading-tight text-[#6C4B40]/75 dark:text-[#94A0B8]/70">
                            ???
                          </span>
                          <span className="mt-0.5 text-xs font-semibold text-[#6C4B40]/65 dark:text-[#94A0B8]/60">
                            {t.bakeToUnlock}
                          </span>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Secret Menu #17 bonus slot */}
              <div className="mt-4">
                <button
                  type="button"
                  disabled={!hasSecret}
                  onClick={() => {
                    if (hasSecret) {
                      setSelectedId(SECRET_DESSERT_ID);
                      setTab('display');
                      bakeryAudio.playSprinkle();
                    }
                  }}
                  className={`flex w-full flex-col sm:flex-row items-center gap-4 rounded-3xl border-[3px] p-4 text-center sm:text-start transition-all ${
                    hasSecret
                      ? 'cursor-pointer border-[#4A2F27] bg-[#E6DFEE] shadow-bakery-sm hover:-translate-y-0.5 dark:border-[#6A5E8A] dark:bg-[#1E1A2E]'
                      : 'cursor-default border-dashed border-[#8B79A8]/65 bg-[#EDE7F4] dark:border-[#494162] dark:bg-[#151324]'
                  }`}
                >
                  <div className="relative shrink-0 rounded-full dark:bg-[#232B3D] dark:p-1.5 dark:ring-1 dark:ring-[#6A5E8A]/45">
                    <DessertArt
                      id={SECRET_DESSERT_ID}
                      size={78}
                      className={hasSecret ? 'h-16 w-16 dark:drop-shadow-[0_0_2px_rgba(216,220,230,0.38)]' : 'h-16 w-16 opacity-20 grayscale'}
                    />
                    {!hasSecret && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#8B79A8] bg-[#FFFBF2] text-[#564270] dark:border-[#6A5E8A] dark:bg-[#151324] dark:text-[#B9B0D4]">
                          <Lock className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#564270]/45 bg-[#FFFBF2] px-3 py-0.5 font-display text-xs font-bold text-[#564270] dark:border-[#534970] dark:bg-[#131926] dark:text-[#B9B0D4]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.secretMenuTag}</span>
                    </div>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#4A2F27] dark:text-[#D8DCE6]">
                      {hasSecret ? secretDessert.name : t.secretLockedTitle}
                    </h3>
                    <p className="text-sm font-semibold text-[#564270] dark:text-[#A49CC0]">
                      {hasSecret ? secretDessert.title : t.secretLockedHint}
                    </p>
                  </div>
                </button>
              </div>
            </div>
          ) : (
            <div>
              {/* Dessert grid shelves */}
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {displayIds.map((id) => {
                  const item = getDessert(id);
                  const isSelected = id === selectedId;
                  const isMine = id === currentDessertId;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setSelectedId(id);
                        bakeryAudio.playPop();
                      }}
                      aria-pressed={isSelected}
                      className={`relative flex cursor-pointer flex-col items-center rounded-2xl border-[2.5px] p-2.5 text-center transition-all duration-150 ${
                        isSelected
                          ? 'border-[#4A2F27] bg-[#F8E7C4] shadow-bakery-sm scale-[1.02] dark:border-[#8FA2C4] dark:bg-[#2B3854]'
                          : 'border-[#4A2F27]/20 bg-[#FFFBF2] hover:border-[#4A2F27]/60 hover:bg-[#FBF0D9] dark:border-[#2E3A54] dark:bg-[#131926] dark:hover:border-[#556788] dark:hover:bg-[#1A2233]'
                      }`}
                    >
                      {isMine && (
                        <span className="absolute -top-2 end-1.5 rounded-full border-2 border-[#4A2F27] bg-[#C7D6B0] px-2 py-0.5 font-display text-xs font-bold leading-none text-[#4A2F27] dark:border-[#0B0F1A] dark:bg-[#2F433D] dark:text-[#D1E3DC]">
                          {t.youBadge}
                        </span>
                      )}
                      {item.isSecret && (
                        <span className="absolute -top-2 start-1.5 rounded-full border-2 border-[#564270] bg-[#C8B9DC] px-1.5 py-0.5 font-display text-[10px] font-bold leading-none text-[#4A2F27]">
                          ★
                        </span>
                      )}
                      <div className="rounded-full dark:bg-[#232B3D] dark:p-1 dark:ring-1 dark:ring-[#556788]/45">
                        <DessertArt id={id} size={76} className="h-14 w-14 sm:h-16 sm:w-16 dark:drop-shadow-[0_0_2px_rgba(216,220,230,0.38)]" />
                      </div>
                      <span className="mt-1.5 font-display text-sm sm:text-base font-bold leading-tight text-[#4A2F27] dark:text-[#D8DCE6]">
                        {item.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected dessert preview card */}
              <div className="mt-5 rounded-3xl border-[3px] border-[#4A2F27] bg-[#F8E7C4] p-5 sm:p-6 dark:border-[#364461] dark:bg-[#131926]">
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 text-center sm:text-start">
                  <div className="shrink-0 rounded-full dark:bg-[#232B3D] dark:p-2 dark:ring-1 dark:ring-[#556788]/60">
                    <DessertArt
                      key={selected.id}
                      id={selected.id}
                      size={120}
                      blink
                      className="animate-chosen-bounce h-24 w-24 sm:h-26 sm:w-26 dark:drop-shadow-[0_0_2px_rgba(216,220,230,0.38)]"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#4A2F27] dark:text-[#D8DCE6]">
                        {selected.name}
                      </h3>
                      {selected.id === currentDessertId && (
                        <span className="text-base font-bold text-[#9B5E2A] dark:text-[#B8A88D]">
                          {t.yourMatch}
                        </span>
                      )}
                    </div>
                    <p className="font-display text-lg font-semibold text-[#9B5E2A] dark:text-[#B8A88D]">
                      {selected.title}
                    </p>
                    <p className="mt-2 text-base font-semibold leading-relaxed text-[#4A2F27] dark:text-[#C5D0E4]">
                      {selected.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-start">
                  <div className="rounded-2xl border-2 border-[#4A2F27]/15 bg-[#DCE7CB] p-3.5 dark:border-[#3F625B]/55 dark:bg-[#172524]">
                    <p className="font-display text-base font-bold text-[#4A2F27] dark:text-[#B8D6CE]">
                      {t.superpower}
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-[#4A2F27] dark:text-[#D8DCE6]">
                      {selected.superpower}
                    </p>
                  </div>
                  <div className="rounded-2xl border-2 border-[#4A2F27]/15 bg-[#F8D3C8] p-3.5 dark:border-[#634864]/55 dark:bg-[#251C2A]">
                    <p className="font-display text-base font-bold text-[#4A2F27] dark:text-[#D7BED3]">
                      {t.weakness}
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-[#4A2F27] dark:text-[#D8DCE6]">
                      {selected.weakness}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-base font-semibold text-[#6C4B40] dark:text-[#94A0B8]">
                  <span>
                    {t.fluffiness}:{' '}
                    <strong className="text-[#4A2F27] dark:text-[#D8DCE6] tabular-nums">
                      {selected.fluffiness}%
                    </strong>
                  </span>
                  <span>
                    {t.bestFriend}:{' '}
                    <strong className="text-[#4A2F27] dark:text-[#D8DCE6]">{friend.name}</strong>
                  </span>
                  <span>
                    {t.bakeryRival}:{' '}
                    <strong className="text-[#4A2F27] dark:text-[#D8DCE6]">{rival.name}</strong>
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
