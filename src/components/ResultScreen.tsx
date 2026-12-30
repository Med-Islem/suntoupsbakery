import { useRef, useState } from 'react';
import { Check, Copy, Download, LayoutGrid, RotateCcw } from 'lucide-react';
import { DESSERTS, type Dessert, type QuizMode } from '../data/quizData';
import { downloadResultCardPng } from '../utils/exportResultCard';
import { ChefKittyStamp } from './ChefKittyStamp';
import { ConfettiBurst } from './ConfettiBurst';
import { DessertArt } from './DessertArt';
import { DisplayCaseModal } from './DisplayCaseModal';

interface ResultScreenProps {
  dessert: Dessert;
  mode: QuizMode;
  onRestart: () => void;
  onHome: () => void;
}

interface TossedSprinkle {
  id: number;
  x: number;
  y: number;
  rotate: number;
  color: string;
}

const SPRINKLE_COLORS = ['#F2B8A8', '#C7D6B0', '#D99A5B', '#F8E7C4', '#E68A7B'];

const CRUMB_VECTORS = [
  { x: '-16px', s: 7 },
  { x: '18px', s: 6 },
  { x: '6px', s: 8 },
  { x: '-6px', s: 5 },
];

export function ResultScreen({ dessert, mode, onRestart, onHome }: ResultScreenProps) {
  const [copied, setCopied] = useState(false);
  const [savedCard, setSavedCard] = useState(false);
  const [savingCard, setSavingCard] = useState(false);
  const [hopKey, setHopKey] = useState(0);
  const [bites, setBites] = useState(0);
  const [crumbBurstKey, setCrumbBurstKey] = useState(0);
  const [tossedSprinkles, setTossedSprinkles] = useState<TossedSprinkle[]>([]);
  const [showDisplayCase, setShowDisplayCase] = useState(false);
  const dessertSvgRef = useRef<SVGSVGElement | null>(null);
  const sprinkleCounterRef = useRef(0);

  const bestFriend = DESSERTS[dessert.bestFriendId];
  const rival = DESSERTS[dessert.rivalId];

  const handleTossSprinkles = () => {
    const batch: TossedSprinkle[] = Array.from({ length: 6 }).map((_, i) => {
      sprinkleCounterRef.current += 1;
      return {
        id: sprinkleCounterRef.current,
        x: 20 + Math.random() * 60,
        y: 16 + Math.random() * 58,
        rotate: Math.round(-75 + Math.random() * 150),
        color: SPRINKLE_COLORS[(sprinkleCounterRef.current + i) % SPRINKLE_COLORS.length],
      };
    });
    setTossedSprinkles((prev) => [...prev.slice(-24), ...batch]);
    setHopKey((k) => k + 1);
  };

  const handleBiteToggle = () => {
    if (bites >= 3) {
      setBites(0);
      setTossedSprinkles([]);
      setHopKey((k) => k + 1);
    } else {
      setBites((b) => b + 1);
      setCrumbBurstKey((k) => k + 1);
      setHopKey((k) => k + 1);
    }
  };

  const handleSaveCard = async () => {
    if (savingCard) return;
    setSavingCard(true);
    const ok = await downloadResultCardPng(dessert, mode, dessertSvgRef.current);
    setSavingCard(false);
    if (ok) {
      setSavedCard(true);
      window.setTimeout(() => setSavedCard(false), 2400);
    }
  };

  const handleCopy = async () => {
    const shareText = [
      `I got ${dessert.name} — ${dessert.title}!${mode === 'chaotic' ? ' (Chaotic mode)' : ''}`,
      dessert.summary,
      `Fluffiness: ${dessert.fluffiness}% · Chaos level: ${dessert.chaosLabel}`,
      `Best time to eat me: ${dessert.bestTimeToEat}`,
      `Superpower: ${dessert.superpower}`,
      `Weakness: ${dessert.weakness}`,
      `Best dessert friend: ${bestFriend.name}`,
      `Bakery rival: ${rival.name}`,
      'Take the "Which Dessert Are You?" quiz!',
    ].join('\n');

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

  return (
    <div className="flex min-h-dvh w-full flex-col items-center px-4 py-8 sm:px-6 sm:py-12">
      <main className="w-full max-w-2xl">
        {/* Main result card */}
        <section className="relative overflow-hidden rounded-[2rem] border-[3.5px] border-[#4A2F27] bg-[#F8E7C4] px-6 py-8 sm:px-10 sm:py-10 shadow-bakery text-center">
          {/* Header kicker */}
          <p className="text-base font-bold text-[#6C4B40]">
            {mode === 'chaotic'
              ? 'Baked in Chaotic mode · you are...'
              : 'Fresh from the bakery, you are...'}
          </p>

          {/* Hero dessert illustration with glow, confetti, tossed sprinkles & bites */}
          <div className="relative mx-auto my-4 flex h-52 w-52 sm:h-60 sm:w-60 items-center justify-center">
            <div
              className="animate-soft-glow absolute h-48 w-48 sm:h-56 sm:w-56 rounded-full"
              style={{ backgroundColor: dessert.glowColor, filter: 'blur(22px)' }}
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
                    className="animate-crumb-fall absolute block rounded-full border border-[#4A2F27]/35 bg-[#D99A5B]"
                    style={{
                      width: `${c.s}px`,
                      height: `${c.s}px`,
                      ['--cbx' as string]: c.x,
                      animationDelay: `${idx * 30}ms`,
                    }}
                  />
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => setHopKey((k) => k + 1)}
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
                  svgRef={dessertSvgRef}
                  className="h-48 w-48 sm:h-56 sm:w-56 drop-shadow-[0_12px_16px_rgba(74,47,39,0.18)]"
                />
              </div>
            </button>

            {/* Tossed sprinkles stuck across the dessert stage */}
            <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
              {tossedSprinkles.map((s) => (
                <span
                  key={s.id}
                  className="animate-sprinkle-toss absolute h-2 w-4 rounded-full border border-[#4A2F27]/35"
                  style={{
                    left: `${s.x}%`,
                    top: `${s.y}%`,
                    backgroundColor: s.color,
                    ['--sr' as string]: `${s.rotate}deg`,
                  }}
                />
              ))}
            </div>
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
          </div>

          {/* Dessert name & funny title */}
          <h1 className="font-display text-[clamp(2.2rem,6vw,3.25rem)] font-bold leading-tight text-[#4A2F27]">
            {dessert.name}
          </h1>
          <p className="mt-1 font-display text-xl sm:text-2xl font-semibold text-[#9B5E2A]">
            {dessert.title}
          </p>

          {/* Friendly description */}
          <p className="mx-auto mt-4 max-w-lg text-[17px] font-semibold leading-relaxed text-[#4A2F27]">
            {dessert.description}
          </p>

          {/* Silly Baking Report stats */}
          <div className="mt-6 rounded-2xl border-[2.5px] border-[#4A2F27]/20 bg-[#FFFBF2] p-5 text-left">
            <h2 className="font-display text-lg font-bold text-[#4A2F27] text-center sm:text-left">
              Official baking report
            </h2>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <p className="text-base font-semibold text-[#6C4B40]">Fluffiness</p>
                <p className="font-display text-2xl font-bold text-[#4A2F27] tabular-nums">
                  {dessert.fluffiness}%
                </p>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full border border-[#4A2F27]/25 bg-[#F8E7C4]">
                  <div
                    className="h-full rounded-full bg-[#D99A5B]"
                    style={{ width: `${dessert.fluffiness}%` }}
                  />
                </div>
              </div>

              <div>
                <p className="text-base font-semibold text-[#6C4B40]">Chaos level</p>
                <p className="mt-0.5 font-display text-lg font-bold leading-snug text-[#4A2F27]">
                  {dessert.chaosLabel}
                </p>
              </div>

              <div>
                <p className="text-base font-semibold text-[#6C4B40]">Best time to eat you</p>
                <p className="mt-0.5 font-display text-lg font-bold leading-snug text-[#4A2F27]">
                  {dessert.bestTimeToEat}
                </p>
              </div>
            </div>
          </div>

          {/* Subtle divider */}
          <div className="my-6 h-[2px] w-full bg-[#4A2F27]/12" aria-hidden="true" />

          {/* Superpower & Weakness */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            <div className="rounded-2xl border-[2.5px] border-[#4A2F27]/20 bg-[#DCE7CB] p-5">
              <h2 className="font-display text-lg font-bold text-[#4A2F27]">
                Superpower
              </h2>
              <p className="mt-1.5 text-base font-semibold leading-relaxed text-[#4A2F27]">
                {dessert.superpower}
              </p>
            </div>

            <div className="rounded-2xl border-[2.5px] border-[#4A2F27]/20 bg-[#F8D3C8] p-5">
              <h2 className="font-display text-lg font-bold text-[#4A2F27]">
                Weakness
              </h2>
              <p className="mt-1.5 text-base font-semibold leading-relaxed text-[#4A2F27]">
                {dessert.weakness}
              </p>
            </div>
          </div>

          {/* Best dessert friend & Bakery rival */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            <div className="flex flex-col items-center sm:items-start gap-2 rounded-2xl border-[2.5px] border-[#4A2F27]/20 bg-[#FFFBF2] p-5 text-center sm:text-left">
              <div className="flex items-center gap-3">
                <DessertArt id={bestFriend.id} size={68} className="h-16 w-16 shrink-0" />
                <div>
                  <p className="text-base font-bold text-[#6C4B40]">Best dessert friend</p>
                  <h2 className="font-display text-xl font-bold text-[#4A2F27]">{bestFriend.name}</h2>
                </div>
              </div>
              <p className="text-base font-semibold text-[#6C4B40]">
                {bestFriend.title} — {bestFriend.summary.toLowerCase()}.
              </p>
            </div>

            <div className="flex flex-col items-center sm:items-start gap-2 rounded-2xl border-[2.5px] border-[#4A2F27]/20 bg-[#FFFBF2] p-5 text-center sm:text-left">
              <div className="flex items-center gap-3">
                <DessertArt id={rival.id} size={68} className="h-16 w-16 shrink-0" />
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
        </section>

        {/* Action buttons */}
        <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={handleSaveCard}
            disabled={savingCard}
            className="jelly-btn shadow-bakery-press inline-flex min-h-[54px] w-full sm:w-auto cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#D99A5B] border-[3px] border-[#4A2F27] px-6 py-3 font-display text-xl font-semibold text-[#4A2F27] hover:bg-[#E0A467] whitespace-nowrap disabled:opacity-70"
          >
            {savedCard ? (
              <>
                <Check className="h-5 w-5 stroke-[2.8]" aria-hidden="true" />
                <span>Card saved!</span>
              </>
            ) : (
              <>
                <Download className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
                <span>{savingCard ? 'Baking PNG...' : 'Save card'}</span>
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

        {/* Display case & home links */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setShowDisplayCase(true)}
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

        <ChefKittyStamp />
      </main>

      {showDisplayCase && (
        <DisplayCaseModal
          currentDessertId={dessert.id}
          onClose={() => setShowDisplayCase(false)}
        />
      )}
    </div>
  );
}
