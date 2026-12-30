import { useState } from 'react';
import { Users } from 'lucide-react';
import { getFriendVerdict } from '../data/bakeryExtras';
import { DESSERTS, type DessertId } from '../data/quizData';
import { bakeryAudio } from '../utils/bakeryAudio';
import { DessertArt } from './DessertArt';

const ALL_IDS: DessertId[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export function FriendCompareCard({ myDessertId }: { myDessertId: DessertId }) {
  const me = DESSERTS[myDessertId];
  const [friendId, setFriendId] = useState<DessertId>(me.bestFriendId);
  const friend = DESSERTS[friendId];
  const verdict = getFriendVerdict(myDessertId, friendId);

  return (
    <section
      aria-labelledby="compare-friend-heading"
      className="mt-6 rounded-[2rem] border-[3px] border-[#4A2F27] bg-[#FFFBF2] p-5 sm:p-6 shadow-bakery-sm"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-start gap-2">
          <Users className="h-5 w-5 text-[#9B5E2A] stroke-[2.5]" aria-hidden="true" />
          <h2 id="compare-friend-heading" className="font-display text-xl font-bold text-[#4A2F27]">
            Compare with a friend
          </h2>
        </div>
        <span className="text-base font-semibold text-[#6C4B40]">
          Pick your friend’s dessert!
        </span>
      </div>

      {/* Compact scrollable/grid picker */}
      <div className="mt-4 flex flex-wrap justify-center gap-2" role="group" aria-label="Choose your friend's dessert">
        {ALL_IDS.map((id) => {
          const item = DESSERTS[id];
          const active = id === friendId;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setFriendId(id);
                bakeryAudio.playPop();
              }}
              aria-pressed={active}
              className={`jelly-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-base font-bold transition-colors ${
                active
                  ? 'border-[#4A2F27] bg-[#F2B8A8] text-[#4A2F27] shadow-bakery-sm'
                  : 'border-[#4A2F27]/25 bg-[#FFF6E9] text-[#6C4B40] hover:border-[#4A2F27] hover:text-[#4A2F27]'
              }`}
            >
              <DessertArt id={id} size={26} className="h-6 w-6 shrink-0" />
              <span>{item.name}</span>
            </button>
          );
        })}
      </div>

      {/* Side-by-side chemistry verdict */}
      <div
        key={`${myDessertId}-${friendId}`}
        className="animate-fade-rise mt-5 rounded-3xl border-[2.5px] border-dashed border-[#4A2F27]/30 bg-[#F8E7C4] p-5 text-center"
      >
        <div className="flex items-center justify-center gap-3 sm:gap-5">
          <div className="flex flex-col items-center">
            <DessertArt id={myDessertId} size={76} blink className="h-18 w-18 sm:h-20 sm:w-20" />
            <span className="mt-1 font-display text-base font-bold text-[#4A2F27]">{me.name}</span>
          </div>

          <div className="flex flex-col items-center">
            <span className="font-display text-2xl sm:text-3xl font-bold text-[#9B5E2A] tabular-nums">
              {verdict.score}%
            </span>
            <span className="text-sm font-bold text-[#6C4B40]">vibe match</span>
          </div>

          <div className="flex flex-col items-center">
            <DessertArt id={friendId} size={76} blink className="h-18 w-18 sm:h-20 sm:w-20" />
            <span className="mt-1 font-display text-base font-bold text-[#4A2F27]">{friend.name}</span>
          </div>
        </div>

        <div className="mt-3 inline-block rounded-full border-2 border-[#4A2F27] bg-[#FFFBF2] px-4 py-1">
          <span className="font-display text-base font-bold text-[#4A2F27]">{verdict.badge}</span>
        </div>

        <p className="mx-auto mt-3 max-w-md text-base font-semibold leading-relaxed text-[#4A2F27]">
          {verdict.line}
        </p>
      </div>
    </section>
  );
}
