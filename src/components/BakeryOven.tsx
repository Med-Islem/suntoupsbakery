interface BakeryOvenProps {
  isDone: boolean;
  isChaotic?: boolean;
}

/**
 * Cute wobbling retro bakery oven shown during the 2–3 second baking screen.
 */
export function BakeryOven({ isDone, isChaotic = false }: BakeryOvenProps) {
  return (
    <div className="relative flex flex-col items-center justify-center pt-10">
      {/* Rising steam puffs */}
      {!isDone && (
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 flex gap-7" aria-hidden="true">
          <div
            className="animate-steam-puff h-7 w-7 rounded-full bg-[#F8E7C4] border-2 border-[#4A2F27]/15"
            style={{ ['--sx' as string]: '-14px', animationDelay: '0s' }}
          />
          <div
            className="animate-steam-puff h-9 w-9 rounded-full bg-[#FFFBF2] border-2 border-[#4A2F27]/15"
            style={{ ['--sx' as string]: '6px', animationDelay: '0.45s' }}
          />
          <div
            className="animate-steam-puff h-6 w-6 rounded-full bg-[#F2B8A8]/70 border-2 border-[#4A2F27]/15"
            style={{ ['--sx' as string]: '16px', animationDelay: '0.9s' }}
          />
        </div>
      )}

      {/* Visual "DING!" pop badge (no sound) */}
      {isDone && (
        <div
          className="animate-ding-pop absolute -top-1 right-6 sm:right-4 z-10 rounded-full bg-[#C7D6B0] border-[3px] border-[#4A2F27] px-4 py-1 shadow-bakery-sm"
          role="status"
        >
          <span className="font-display text-xl font-bold text-[#4A2F27] tracking-wide">
            Ding!
          </span>
        </div>
      )}

      <svg
        width="230"
        height="210"
        viewBox="0 0 230 210"
        fill="none"
        role="img"
        aria-label="A cozy bakery oven wobbling as your dessert bakes inside"
        className={
          isDone
            ? 'animate-oven-ding'
            : isChaotic
              ? 'animate-oven-wobble-fast'
              : 'animate-oven-wobble'
        }
      >
        {/* Oven feet */}
        <rect x="44" y="176" width="22" height="18" rx="7" fill="#D99A5B" stroke="#4A2F27" strokeWidth="4" />
        <rect x="164" y="176" width="22" height="18" rx="7" fill="#D99A5B" stroke="#4A2F27" strokeWidth="4" />

        {/* Shadow under oven */}
        <ellipse cx="115" cy="196" rx="84" ry="8" fill="#4A2F27" opacity="0.12" />

        {/* Main oven body */}
        <rect x="26" y="34" width="178" height="148" rx="28" fill="#F2B8A8" stroke="#4A2F27" strokeWidth="4.5" />

        {/* Top control panel strip */}
        <path
          d="M28 64 C28 48 40 36 56 36 H174 C190 36 202 48 202 64 V74 H28 Z"
          fill="#F8E7C4"
          stroke="#4A2F27"
          strokeWidth="4.5"
        />

        {/* Retro knobs */}
        <circle cx="58" cy="55" r="9" fill="#D99A5B" stroke="#4A2F27" strokeWidth="3.2" />
        <path d="M58 49 L58 55" stroke="#4A2F27" strokeWidth="3" strokeLinecap="round" />

        <circle cx="88" cy="55" r="9" fill="#C7D6B0" stroke="#4A2F27" strokeWidth="3.2" />
        <path d="M88 55 L93 52" stroke="#4A2F27" strokeWidth="3" strokeLinecap="round" />

        {/* M&M baker plaque */}
        <rect x="108" y="45" width="52" height="20" rx="10" fill="#FFFBF2" stroke="#4A2F27" strokeWidth="3.2" />
        <text
          x="134"
          y="59.5"
          textAnchor="middle"
          fill="#4A2F27"
          fontSize="11"
          fontWeight="800"
          fontFamily="Fredoka, system-ui, sans-serif"
          letterSpacing="0.5"
        >
          M&amp;M
        </text>

        <circle cx="176" cy="55" r="9" fill="#D99A5B" stroke="#4A2F27" strokeWidth="3.2" />
        <path d="M176 55 L171 51" stroke="#4A2F27" strokeWidth="3" strokeLinecap="round" />

        {/* Handle bar */}
        <rect x="64" y="84" width="102" height="10" rx="5" fill="#FFFBF2" stroke="#4A2F27" strokeWidth="3.8" />

        {/* Warm oven window */}
        <rect x="48" y="102" width="134" height="62" rx="16" fill="#4A2F27" stroke="#4A2F27" strokeWidth="4" />
        <rect
          x="54"
          y="108"
          width="122"
          height="50"
          rx="12"
          fill={isDone ? '#F8E7C4' : '#E7A766'}
          opacity={isDone ? '0.96' : '0.88'}
        />

        {/* Rack line */}
        <line x1="58" y1="146" x2="172" y2="146" stroke="#4A2F27" strokeWidth="3.5" strokeLinecap="round" />

        {/* Cute mystery rising pastry silhouette */}
        <path
          d="M84 146 C84 124 98 116 115 116 C132 116 146 124 146 146 Z"
          fill="#FFFBF2"
          stroke="#4A2F27"
          strokeWidth="3.2"
        />
        {/* Tiny happy eyes on the baking pastry */}
        <circle cx="106" cy="133" r="3" fill="#4A2F27" />
        <circle cx="124" cy="133" r="3" fill="#4A2F27" />
        <path d="M111 139 Q115 143 119 139" stroke="#4A2F27" strokeWidth="2.4" strokeLinecap="round" fill="none" />

        {/* Window reflection sheen */}
        <path d="M64 116 L76 116" stroke="#FFFBF2" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      </svg>
    </div>
  );
}
