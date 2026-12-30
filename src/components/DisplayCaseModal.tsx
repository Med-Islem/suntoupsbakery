import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { DESSERTS, type DessertId } from '../data/quizData';
import { DessertArt } from './DessertArt';

interface DisplayCaseModalProps {
  currentDessertId: DessertId;
  onClose: () => void;
}

const ALL_IDS: DessertId[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export function DisplayCaseModal({ currentDessertId, onClose }: DisplayCaseModalProps) {
  const [selectedId, setSelectedId] = useState<DessertId>(currentDessertId);
  const selected = DESSERTS[selectedId];
  const friend = DESSERTS[selected.bestFriendId];
  const rival = DESSERTS[selected.rivalId];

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
        <header className="flex items-center justify-between gap-4 border-b-[2.5px] border-[#4A2F27]/15 bg-[#F8E7C4] px-5 py-4 sm:px-7">
          <div>
            <h2 id="display-case-title" className="font-display text-2xl font-bold text-[#4A2F27]">
              Bakery Display Case
            </h2>
            <p className="text-base font-semibold text-[#6C4B40]">
              Tap any sweet treat to peek at its profile.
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
        </header>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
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
                  onClick={() => setSelectedId(id)}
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
      </div>
    </div>
  );
}
