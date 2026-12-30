import { useEffect, useState } from 'react';
import { Award, Lock, X } from 'lucide-react';
import { DESSERTS, type DessertId } from '../data/quizData';
import { bakeryAudio } from '../utils/bakeryAudio';
import { ChefKittyArt } from './ChefKittyStamp';
import { DessertArt } from './DessertArt';

interface DisplayCaseModalProps {
  currentDessertId: DessertId;
  unlockedIds: DessertId[];
  initialTab?: 'display' | 'stickers';
  onClose: () => void;
}

const ALL_IDS: DessertId[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export function DisplayCaseModal({
  currentDessertId,
  unlockedIds,
  initialTab = 'display',
  onClose,
}: DisplayCaseModalProps) {
  const [tab, setTab] = useState<'display' | 'stickers'>(initialTab);
  const [selectedId, setSelectedId] = useState<DessertId>(currentDessertId);
  const selected = DESSERTS[selectedId];
  const friend = DESSERTS[selected.bestFriendId];
  const rival = DESSERTS[selected.rivalId];
  const hasAll = unlockedIds.length >= 12;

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A2F27]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="display-case-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="animate-card-pop relative flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-[2rem] border-[3.5px] border-[#4A2F27] bg-[#FFF6E9] shadow-bakery">
        {/* Header */}
        <header className="flex flex-col gap-3 border-b-[2.5px] border-[#4A2F27]/15 bg-[#F8E7C4] px-5 py-4 sm:px-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="display-case-title" className="font-display text-2xl font-bold text-[#4A2F27]">
                {tab === 'stickers' ? 'Your Sticker Book' : 'Bakery Display Case'}
              </h2>
              <p className="text-base font-semibold text-[#6C4B40]">
                {tab === 'stickers'
                  ? `Collected ${unlockedIds.length} of 12 sweet stamps in this browser.`
                  : 'Tap any sweet treat to peek at its profile.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close bakery display case"
              className="jelly-btn flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-[2.5px] border-[#4A2F27] bg-[#FFFBF2] text-[#4A2F27] hover:bg-[#F2B8A8]"
            >
              <X className="h-5 w-5 stroke-[2.8]" aria-hidden="true" />
            </button>
          </div>

          {/* Cute tab switch */}
          <div
            className="inline-flex w-fit items-center gap-1 rounded-full border-[2.5px] border-[#4A2F27] bg-[#FFF6E9] p-1"
            role="tablist"
            aria-label="Bakery collection views"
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
                  ? 'bg-[#D99A5B] text-[#4A2F27]'
                  : 'text-[#6C4B40] hover:text-[#4A2F27]'
              }`}
            >
              Display case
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
                  ? 'bg-[#C7D6B0] text-[#4A2F27]'
                  : 'text-[#6C4B40] hover:text-[#4A2F27]'
              }`}
            >
              Sticker book ({unlockedIds.length}/12)
            </button>
          </div>
        </header>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          {tab === 'stickers' ? (
            <div>
              {/* Stamp card progress strip */}
              <div className="mb-5 rounded-2xl border-2 border-[#4A2F27]/20 bg-[#FFFBF2] p-4 shadow-bakery-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-lg font-bold text-[#4A2F27]">
                    Stamp card progress
                  </span>
                  <span className="font-display text-lg font-bold text-[#9B5E2A] tabular-nums">
                    {unlockedIds.length} / 12
                  </span>
                </div>
                <div className="mt-2 h-3 w-full overflow-hidden rounded-full border-2 border-[#4A2F27]/30 bg-[#F8E7C4]">
                  <div
                    className="h-full rounded-full bg-[#C7D6B0] transition-all duration-300"
                    style={{ width: `${(unlockedIds.length / 12) * 100}%` }}
                  />
                </div>
              </div>

              {/* Secret reward when all 12 desserts are collected! */}
              {hasAll && (
                <div className="mb-5 flex flex-col sm:flex-row items-center gap-4 rounded-3xl border-[3px] border-[#4A2F27] bg-[#F8E7C4] p-5 text-center sm:text-left shadow-bakery-sm">
                  <ChefKittyArt size={68} blink className="shrink-0" />
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#4A2F27] bg-[#E5B26B] px-3 py-0.5 font-display text-sm font-bold text-[#4A2F27]">
                      <Award className="h-4 w-4" aria-hidden="true" />
                      <span>Baker’s Secret Unlocked!</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#4A2F27]">
                      Suntoup’s Golden Whisk Award
                    </h3>
                    <p className="mt-0.5 text-base font-semibold text-[#6C4B40]">
                      You baked every single dessert in the entire bakery. Official legend status—here is a lifetime supply of warm hugs and virtual sprinkles.
                    </p>
                  </div>
                </div>
              )}

              {/* Collectible stamp grid */}
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {ALL_IDS.map((id) => {
                  const item = DESSERTS[id];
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
                          ? 'cursor-pointer border-[#4A2F27] bg-[#FFFBF2] shadow-bakery-sm hover:-translate-y-0.5 hover:bg-[#F8E7C4]'
                          : 'cursor-default border-dashed border-[#4A2F27]/30 bg-[#F8E7C4]/50'
                      }`}
                    >
                      {isUnlocked && isMine && (
                        <span className="absolute -top-2 right-1.5 rounded-full border-2 border-[#4A2F27] bg-[#C7D6B0] px-2 py-0.5 font-display text-xs font-bold leading-none text-[#4A2F27]">
                          New!
                        </span>
                      )}
                      {isUnlocked ? (
                        <>
                          <DessertArt id={id} size={74} className="h-16 w-16 sm:h-18 sm:w-18" />
                          <span className="mt-1 font-display text-sm sm:text-base font-bold leading-tight text-[#4A2F27]">
                            {item.name}
                          </span>
                          <span className="mt-0.5 text-xs font-bold text-[#9B5E2A]">
                            Baked!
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
                            <span className="absolute flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#4A2F27]/35 bg-[#FFF6E9] text-[#6C4B40]">
                              <Lock className="h-4 w-4" aria-hidden="true" />
                            </span>
                          </div>
                          <span className="mt-1 font-display text-sm sm:text-base font-bold leading-tight text-[#6C4B40]/75">
                            ???
                          </span>
                          <span className="mt-0.5 text-xs font-semibold text-[#6C4B40]/65">
                            Bake to unlock
                          </span>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>

              {!hasAll && (
                <p className="mt-5 text-center text-base font-semibold text-[#6C4B40]">
                  Collect all 12 desserts to unlock Suntoup’s secret award!
                </p>
              )}
            </div>
          ) : (
            <div>
              {/* 12 dessert grid shelves */}
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {ALL_IDS.map((id) => {
                  const item = DESSERTS[id];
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
                          ? 'border-[#4A2F27] bg-[#F8E7C4] shadow-bakery-sm scale-[1.02]'
                          : 'border-[#4A2F27]/20 bg-[#FFFBF2] hover:border-[#4A2F27]/60 hover:bg-[#FBF0D9]'
                      }`}
                    >
                      {isMine && (
                        <span className="absolute -top-2 right-1.5 rounded-full border-2 border-[#4A2F27] bg-[#C7D6B0] px-2 py-0.5 font-display text-xs font-bold leading-none text-[#4A2F27]">
                          You!
                        </span>
                      )}
                      <DessertArt id={id} size={76} className="h-16 w-16 sm:h-18 sm:w-18" />
                      <span className="mt-1 font-display text-sm sm:text-base font-bold leading-tight text-[#4A2F27]">
                        {item.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected dessert preview card */}
              <div className="mt-5 rounded-3xl border-[3px] border-[#4A2F27] bg-[#F8E7C4] p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 text-center sm:text-left">
                  <div className="shrink-0">
                    <DessertArt
                      key={selected.id}
                      id={selected.id}
                      size={120}
                      blink
                      className="animate-chosen-bounce h-28 w-28"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#4A2F27]">
                        {selected.name}
                      </h3>
                      {selected.id === currentDessertId && (
                        <span className="text-base font-bold text-[#9B5E2A]">· Your match</span>
                      )}
                    </div>
                    <p className="font-display text-lg font-semibold text-[#9B5E2A]">
                      {selected.title}
                    </p>
                    <p className="mt-2 text-base font-semibold leading-relaxed text-[#4A2F27]">
                      {selected.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                  <div className="rounded-2xl border-2 border-[#4A2F27]/15 bg-[#DCE7CB] p-3.5">
                    <p className="font-display text-base font-bold text-[#4A2F27]">Superpower</p>
                    <p className="mt-0.5 text-base font-semibold text-[#4A2F27]">{selected.superpower}</p>
                  </div>
                  <div className="rounded-2xl border-2 border-[#4A2F27]/15 bg-[#F8D3C8] p-3.5">
                    <p className="font-display text-base font-bold text-[#4A2F27]">Weakness</p>
                    <p className="mt-0.5 text-base font-semibold text-[#4A2F27]">{selected.weakness}</p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-base font-semibold text-[#6C4B40]">
                  <span>Fluffiness: <strong className="text-[#4A2F27] tabular-nums">{selected.fluffiness}%</strong></span>
                  <span>Best friend: <strong className="text-[#4A2F27]">{friend.name}</strong></span>
                  <span>Bakery rival: <strong className="text-[#4A2F27]">{rival.name}</strong></span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
