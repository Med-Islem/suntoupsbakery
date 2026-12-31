import { useAppPreferences } from '../i18n/AppPreferencesContext';

interface BakeryOvenProps {
  isDone: boolean;
  isChaotic?: boolean;
}

const CHAOS_SPARKS = [
  { x: '-58px', y: '-34px', r: '-40deg', color: '#E68A7B', darkColor: '#B88B96', delay: '0s', dur: '0.95s', label: '!' },
  { x: '62px', y: '-42px', r: '36deg', color: '#D99A5B', darkColor: '#B8A88D', delay: '0.28s', dur: '1.05s', label: '✦' },
  { x: '-68px', y: '8px', r: '-65deg', color: '#F2B8A8', darkColor: '#A479A0', delay: '0.52s', dur: '0.9s', label: '✦' },
  { x: '70px', y: '2px', r: '50deg', color: '#B85A43', darkColor: '#8FA2C4', delay: '0.18s', dur: '1.1s', label: '!!' },
];

/**
 * Cute wobbling retro bakery oven shown during the 2–3 second baking screen.
 * Turns delightfully dramatic in Chaotic mode with flour clouds, sparks & 900° dial!
 */
export function BakeryOven({ isDone, isChaotic = false }: BakeryOvenProps) {
  const { t, isDark } = useAppPreferences();

  const ink = isDark ? '#0B0F1A' : '#4A2F27';
  const detailInk = isDark ? '#141A29' : '#4A2F27';
  const bodyFill = isDark
    ? isChaotic && !isDone
      ? '#3B2F4A'
      : '#253048'
    : isChaotic && !isDone
      ? '#ECA591'
      : '#F2B8A8';
  const panelFill = isDark ? '#1A2233' : '#F8E7C4';
  const footFill = isDark ? '#3A4D6F' : '#D99A5B';
  const leftKnobFill = isDark
    ? isChaotic
      ? '#7A4F5D'
      : '#8A7B65'
    : isChaotic
      ? '#E68A7B'
      : '#D99A5B';
  const midKnobFill = isDark ? '#496F66' : '#C7D6B0';
  const rightKnobFill = isDark ? '#8A7B65' : '#D99A5B';
  const knobTick = isDark ? '#D8DCE6' : '#4A2F27';
  const plaqueFill = isDark ? '#0E1320' : '#FFFBF2';
  const plaqueText = isDark ? '#B8A88D' : '#4A2F27';
  const handleFill = isDark ? '#8FA2C4' : '#FFFBF2';
  const windowFrameFill = isDark ? '#0B0F1A' : '#4A2F27';
  const windowFrameStroke = isDark ? '#556788' : '#4A2F27';
  const windowGlassFill = isDark
    ? isDone
      ? '#9A8565'
      : isChaotic
        ? '#7A4F56'
        : '#5E4E42'
    : isDone
      ? '#F8E7C4'
      : isChaotic
        ? '#E98D68'
        : '#E7A766';
  const pastryFill = isDark ? '#C9C0B3' : '#FFFBF2';
  const sheenColor = isDark ? '#C5D0E4' : '#FFFBF2';

  return (
    <div className="relative flex flex-col items-center justify-center pt-12">
      {/* Rising steam or dramatic flour puffs */}
      {!isDone && (
        <div
          className={`pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 flex ${
            isChaotic ? 'gap-5' : 'gap-7'
          }`}
          aria-hidden="true"
        >
          <div
            className={`${
              isChaotic ? 'animate-chaos-flour h-9 w-9' : 'animate-steam-puff h-7 w-7'
            } rounded-full bg-[#F8E7C4] border-2 border-[#4A2F27]/18 dark:bg-[#2C3752] dark:border-[#8FA2C4]/25`}
            style={{ ['--sx' as string]: isChaotic ? '-26px' : '-14px', animationDelay: '0s' }}
          />
          <div
            className={`${
              isChaotic ? 'animate-chaos-flour h-11 w-11' : 'animate-steam-puff h-9 w-9'
            } rounded-full bg-[#FFFBF2] border-2 border-[#4A2F27]/18 dark:bg-[#384564] dark:border-[#8FA2C4]/25`}
            style={{ ['--sx' as string]: isChaotic ? '8px' : '6px', animationDelay: isChaotic ? '0.25s' : '0.45s' }}
          />
          <div
            className={`${
              isChaotic ? 'animate-chaos-flour h-8 w-8' : 'animate-steam-puff h-6 w-6'
            } rounded-full bg-[#F2B8A8]/85 border-2 border-[#4A2F27]/18 dark:bg-[#46354C]/90 dark:border-[#B8A88D]/20`}
            style={{ ['--sx' as string]: isChaotic ? '28px' : '16px', animationDelay: isChaotic ? '0.52s' : '0.9s' }}
          />
          {isChaotic && (
            <div
              className="animate-chaos-flour h-7 w-7 rounded-full bg-[#E68A7B]/65 border-2 border-[#4A2F27]/18 dark:bg-[#5E425D]/75 dark:border-[#B8A88D]/20"
              style={{ ['--sx' as string]: '-10px', animationDelay: '0.78s' }}
            />
          )}
        </div>
      )}

      {/* Flying sparks around the panicking chaotic oven */}
      {isChaotic && !isDone && (
        <div
          className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 z-10"
          aria-hidden="true"
        >
          {CHAOS_SPARKS.map((sp, i) => (
            <span
              key={i}
              className="animate-chaos-spark absolute font-display text-2xl font-bold select-none"
              style={{
                color: isDark ? sp.darkColor : sp.color,
                textShadow: isDark ? '0 2px 0 rgba(5,8,17,0.5)' : '0 2px 0 rgba(74,47,39,0.2)',
                ['--skx' as string]: sp.x,
                ['--sky' as string]: sp.y,
                ['--skr' as string]: sp.r,
                ['--skdelay' as string]: sp.delay,
                ['--skdur' as string]: sp.dur,
              }}
            >
              {sp.label}
            </span>
          ))}
        </div>
      )}

      {/* Tiny crooked warning badge while chaotic oven panics */}
      {isChaotic && !isDone && (
        <div
          className="chaos-tape absolute top-7 -left-2 sm:-left-6 z-10 -rotate-12 rounded-full px-3 py-0.5"
          aria-hidden="true"
        >
          <span className="font-display text-sm font-bold text-[#4A2F27] dark:text-[#E8ECF5] tracking-wide">
            900°!!
          </span>
        </div>
      )}

      {/* Visual "DING!" pop badge */}
      {isDone && (
        <div
          className={`animate-ding-pop absolute -top-1 right-6 sm:right-4 z-10 rounded-full border-[3px] border-[#4A2F27] dark:border-[#0B0F1A] px-4 py-1 shadow-bakery-sm ${
            isChaotic
              ? 'bg-[#F2B8A8] dark:bg-[#4A3248] rotate-6'
              : 'bg-[#C7D6B0] dark:bg-[#2F433D]'
          }`}
          role="status"
        >
          <span className="font-display text-xl font-bold text-[#4A2F27] dark:text-[#E8ECF5] tracking-wide">
            {isChaotic ? t.dingChaotic : t.dingCozy}
          </span>
        </div>
      )}

      <svg
        width="230"
        height="210"
        viewBox="0 0 230 210"
        fill="none"
        role="img"
        aria-label={
          isChaotic
            ? 'A panicking bakery oven wobbling wildly as your chaotic dessert bakes inside'
            : 'A cozy bakery oven wobbling as your dessert bakes inside'
        }
        className={
          isDone
            ? 'animate-oven-ding'
            : isChaotic
              ? 'animate-oven-wobble-fast'
              : 'animate-oven-wobble'
        }
      >
        {/* Oven feet */}
        <rect x="44" y="176" width="22" height="18" rx="7" fill={footFill} stroke={ink} strokeWidth="4" />
        <rect x="164" y="176" width="22" height="18" rx="7" fill={footFill} stroke={ink} strokeWidth="4" />

        {/* Shadow under oven */}
        <ellipse cx="115" cy="196" rx="84" ry="8" fill={isDark ? '#050811' : '#4A2F27'} opacity={isDark ? '0.48' : '0.12'} />

        {/* Main oven body */}
        <rect
          x="26"
          y="34"
          width="178"
          height="148"
          rx="28"
          fill={bodyFill}
          stroke={isDark ? '#556788' : ink}
          strokeWidth="4.5"
        />

        {/* Top control panel strip */}
        <path
          d="M28 64 C28 48 40 36 56 36 H174 C190 36 202 48 202 64 V74 H28 Z"
          fill={panelFill}
          stroke={isDark ? '#364461' : ink}
          strokeWidth="4.5"
        />

        {/* Retro knobs */}
        <circle cx="58" cy="55" r="9" fill={leftKnobFill} stroke={ink} strokeWidth="3.2" />
        <path
          d={isChaotic ? 'M58 55 L65 57' : 'M58 49 L58 55'}
          stroke={knobTick}
          strokeWidth="3"
          strokeLinecap="round"
        />

        <circle cx="88" cy="55" r="9" fill={midKnobFill} stroke={ink} strokeWidth="3.2" />
        <path
          d={isChaotic ? 'M88 55 L95 51' : 'M88 55 L93 52'}
          stroke={knobTick}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* M&M baker plaque */}
        <rect
          x="108"
          y="45"
          width="52"
          height="20"
          rx="10"
          fill={plaqueFill}
          stroke={isDark ? '#364461' : ink}
          strokeWidth="3.2"
        />
        <text
          x="134"
          y="59.5"
          textAnchor="middle"
          fill={plaqueText}
          fontSize="11"
          fontWeight="800"
          fontFamily="Fredoka, system-ui, sans-serif"
          letterSpacing="0.5"
        >
          M&amp;M
        </text>

        <circle cx="176" cy="55" r="9" fill={rightKnobFill} stroke={ink} strokeWidth="3.2" />
        <path
          d={isChaotic ? 'M176 55 L182 59' : 'M176 55 L171 51'}
          stroke={knobTick}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Handle bar */}
        <rect x="64" y="84" width="102" height="10" rx="5" fill={handleFill} stroke={ink} strokeWidth="3.8" />

        {/* Warm oven window */}
        <rect
          x="48"
          y="102"
          width="134"
          height="62"
          rx="16"
          fill={windowFrameFill}
          stroke={windowFrameStroke}
          strokeWidth="4"
        />
        <rect
          x="54"
          y="108"
          width="122"
          height="50"
          rx="12"
          fill={windowGlassFill}
          opacity={isDone ? '0.96' : '0.92'}
          className={isChaotic && !isDone ? 'animate-chaos-oven-glow' : undefined}
        />

        {/* Rack line */}
        <line x1="58" y1="146" x2="172" y2="146" stroke={detailInk} strokeWidth="3.5" strokeLinecap="round" />

        {/* Cute mystery rising pastry silhouette */}
        <path
          d="M84 146 C84 124 98 116 115 116 C132 116 146 124 146 146 Z"
          fill={pastryFill}
          stroke={detailInk}
          strokeWidth="3.2"
        />

        {/* Eyes & expression on the baking pastry (panicked in chaotic mode, sleepy-cozy at night!) */}
        {isChaotic && !isDone ? (
          <>
            <circle cx="105" cy="132" r="4.5" fill={isDark ? '#D8DCE6' : '#FFFBF2'} stroke={detailInk} strokeWidth="2.2" />
            <circle cx="105" cy="132" r="1.9" fill={detailInk} />
            <circle cx="125" cy="132" r="4.5" fill={isDark ? '#D8DCE6' : '#FFFBF2'} stroke={detailInk} strokeWidth="2.2" />
            <circle cx="125" cy="132" r="1.9" fill={detailInk} />
            <ellipse cx="115" cy="140" rx="3.4" ry="3.8" fill={detailInk} />
            {/* Tiny cartoon sweat drop */}
            <path
              d="M137 119 C140 124 140 127 137 127 C134 127 134 124 137 119 Z"
              fill={isDark ? '#6E948A' : '#C7D6B0'}
              stroke={detailInk}
              strokeWidth="1.6"
            />
          </>
        ) : isDark && !isDone ? (
          <>
            {/* Sleepy cozy eyes while baking in Moonlit Bakery mode */}
            <path d="M102 133 Q106 136 110 133" stroke={detailInk} strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <path d="M120 133 Q124 136 128 133" stroke={detailInk} strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <path d="M111 139 Q115 142.5 119 139" stroke={detailInk} strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </>
        ) : (
          <>
            <circle cx="106" cy="133" r="3" fill={detailInk} />
            <circle cx="124" cy="133" r="3" fill={detailInk} />
            <path d="M111 139 Q115 143 119 139" stroke={detailInk} strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </>
        )}

        {/* Window reflection sheen */}
        <path d="M64 116 L76 116" stroke={sheenColor} strokeWidth="4" strokeLinecap="round" opacity={isDark ? '0.32' : '0.7'} />
      </svg>
    </div>
  );
}
