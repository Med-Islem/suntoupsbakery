import { useRef, useState } from 'react';
import { Check, Download, Link2, Share2, Users } from 'lucide-react';
import { getFriendVerdict } from '../data/bakeryExtras';
import {
  DESSERTS,
  REGULAR_DESSERT_IDS,
  SECRET_DESSERT_ID,
  type DessertId,
} from '../data/quizData';
import { bakeryAudio } from '../utils/bakeryAudio';
import {
  buildChallengeUrl,
  buildMatchCardPngBlob,
  downloadMatchCardPng,
} from '../utils/exportResultCard';
import type { HatId } from '../utils/stickerBook';
import { DessertArt } from './DessertArt';

interface FriendCompareCardProps {
  myDessertId: DessertId;
  unlockedIds?: DessertId[];
  initialFriendId?: DessertId;
  hat?: HatId;
}

export function FriendCompareCard({
  myDessertId,
  unlockedIds = [],
  initialFriendId,
  hat = 'classic',
}: FriendCompareCardProps) {
  const me = DESSERTS[myDessertId];
  const [friendId, setFriendId] = useState<DessertId>(initialFriendId ?? me.bestFriendId);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const mySvgRef = useRef<SVGSVGElement | null>(null);
  const friendSvgRef = useRef<SVGSVGElement | null>(null);

  const showSecret =
    unlockedIds.includes(SECRET_DESSERT_ID) ||
    myDessertId === SECRET_DESSERT_ID ||
    initialFriendId === SECRET_DESSERT_ID;

  const pickerIds: DessertId[] = showSecret
    ? [...REGULAR_DESSERT_IDS, SECRET_DESSERT_ID]
    : REGULAR_DESSERT_IDS;

  const friend = DESSERTS[friendId];
  const verdict = getFriendVerdict(myDessertId, friendId);
  const challengeUrl = buildChallengeUrl(me);

  const handleSaveMatch = async () => {
    if (saving) return;
    setSaving(true);
    const ok = await downloadMatchCardPng({
      myDessert: me,
      friendDessert: friend,
      hat,
      mySvgEl: mySvgRef.current,
      friendSvgEl: friendSvgRef.current,
      includeQr: false,
    });
    setSaving(false);
    if (ok) {
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2200);
    }
  };

  const handleShareMatch = async () => {
    if (sharing) return;
    setSharing(true);
    try {
      const generated = await buildMatchCardPngBlob({
        myDessert: me,
        friendDessert: friend,
        hat,
        mySvgEl: mySvgRef.current,
        friendSvgEl: friendSvgRef.current,
        includeQr: true,
      });
      const text = `${me.name} + ${friend.name} = ${verdict.score}% vibe match (${verdict.badge}) at Suntoup’s Bakery!`;
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        const file = generated
          ? new File([generated.blob], generated.fileName, { type: 'image/png' })
          : null;
        if (
          file &&
          typeof navigator.canShare === 'function' &&
          navigator.canShare({ files: [file] })
        ) {
          await navigator.share({
            title: 'Suntoup’s Bakery · Bestie Match',
            text,
            url: challengeUrl,
            files: [file],
          });
        } else {
          await navigator.share({
            title: 'Suntoup’s Bakery · Bestie Match',
            text,
            url: challengeUrl,
          });
        }
      } else {
        await handleCopyChallenge();
      }
    } catch {
      // User dismissed share sheet
    } finally {
      setSharing(false);
    }
  };

  const handleCopyChallenge = async () => {
    try {
      await navigator.clipboard.writeText(challengeUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Ignore clipboard permission errors cleanly
    }
  };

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
        {pickerIds.map((id) => {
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
              className={`jelly-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-sm sm:text-base font-bold transition-colors ${
                active
                  ? 'border-[#4A2F27] bg-[#F2B8A8] text-[#4A2F27] shadow-bakery-sm'
                  : 'border-[#4A2F27]/25 bg-[#FFF6E9] text-[#6C4B40] hover:border-[#4A2F27] hover:text-[#4A2F27]'
              }`}
            >
              <DessertArt id={id} size={24} className="h-6 w-6 shrink-0" />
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
            <DessertArt
              id={myDessertId}
              size={76}
              blink
              svgRef={mySvgRef}
              className="h-18 w-18 sm:h-20 sm:w-20"
            />
            <span className="mt-1 font-display text-base font-bold text-[#4A2F27]">{me.name}</span>
          </div>

          <div className="flex flex-col items-center">
            <span className="font-display text-2xl sm:text-3xl font-bold text-[#9B5E2A] tabular-nums">
              {verdict.score}%
            </span>
            <span className="text-sm font-bold text-[#6C4B40]">vibe match</span>
          </div>

          <div className="flex flex-col items-center">
            <DessertArt
              id={friendId}
              size={76}
              blink
              svgRef={friendSvgRef}
              className="h-18 w-18 sm:h-20 sm:w-20"
            />
            <span className="mt-1 font-display text-base font-bold text-[#4A2F27]">{friend.name}</span>
          </div>
        </div>

        <div className="mt-3 inline-block rounded-full border-2 border-[#4A2F27] bg-[#FFFBF2] px-4 py-1">
          <span className="font-display text-base font-bold text-[#4A2F27]">{verdict.badge}</span>
        </div>

        <p className="mx-auto mt-3 max-w-md text-base font-semibold leading-relaxed text-[#4A2F27]">
          {verdict.line}
        </p>

        {/* Export/Share Match PNG + Challenge link actions */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={handleShareMatch}
            disabled={sharing}
            className="jelly-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#4A2F27] bg-[#F2B8A8] px-4 py-1.5 font-display text-sm sm:text-base font-bold text-[#4A2F27] hover:bg-[#F5C5B7] shadow-bakery-sm disabled:opacity-70"
          >
            <Share2 className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            <span>{sharing ? 'Baking...' : 'Share match'}</span>
          </button>

          <button
            type="button"
            onClick={handleSaveMatch}
            disabled={saving}
            className="jelly-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#4A2F27] bg-[#D99A5B] px-4 py-1.5 font-display text-sm sm:text-base font-bold text-[#4A2F27] hover:bg-[#E0A467] shadow-bakery-sm disabled:opacity-70"
          >
            {saved ? (
              <>
                <Check className="h-4 w-4 stroke-[2.8]" aria-hidden="true" />
                <span>Saved!</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                <span>{saving ? 'Baking...' : 'Save match PNG'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyChallenge}
            className="jelly-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#4A2F27] bg-[#FFFBF2] px-4 py-1.5 font-display text-sm sm:text-base font-bold text-[#4A2F27] hover:bg-[#C7D6B0] shadow-bakery-sm"
          >
            {copiedLink ? (
              <>
                <Check className="h-4 w-4 stroke-[2.8]" aria-hidden="true" />
                <span>Link copied!</span>
              </>
            ) : (
              <>
                <Link2 className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                <span>Challenge link</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
