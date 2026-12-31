const SPRINKLES = [
  { left: '6%', width: 14, height: 6, color: '#F2B8A8', delay: '0s', duration: '15s', drift: '22px', spin: '240deg' },
  { left: '15%', width: 12, height: 6, color: '#C7D6B0', delay: '3.2s', duration: '17s', drift: '-18px', spin: '-190deg' },
  { left: '26%', width: 10, height: 10, color: '#D99A5B', delay: '1.1s', duration: '14s', drift: '14px', spin: '180deg', round: true },
  { left: '37%', width: 15, height: 6, color: '#F2B8A8', delay: '5.5s', duration: '18s', drift: '-20px', spin: '210deg' },
  { left: '49%', width: 13, height: 6, color: '#C7D6B0', delay: '2.4s', duration: '16s', drift: '24px', spin: '-220deg' },
  { left: '62%', width: 14, height: 6, color: '#D99A5B', delay: '6.8s', duration: '15.5s', drift: '-14px', spin: '260deg' },
  { left: '72%', width: 10, height: 10, color: '#F2B8A8', delay: '0.8s', duration: '19s', drift: '18px', spin: '150deg', round: true },
  { left: '83%', width: 15, height: 6, color: '#C7D6B0', delay: '4.1s', duration: '14.5s', drift: '-26px', spin: '230deg' },
  { left: '92%', width: 13, height: 6, color: '#D99A5B', delay: '7.4s', duration: '16.5s', drift: '-16px', spin: '-200deg' },
  { left: '21%', width: 11, height: 5, color: '#D99A5B', delay: '9.2s', duration: '17.5s', drift: '20px', spin: '195deg' },
  { left: '56%', width: 12, height: 5, color: '#F2B8A8', delay: '8.1s', duration: '16s', drift: '-22px', spin: '-240deg' },
  { left: '78%', width: 11, height: 11, color: '#F8E7C4', delay: '10.2s', duration: '18.5s', drift: '12px', spin: '160deg', round: true },
];

const CHAOTIC_EXTRA_CONFETTI = [
  { left: '4%', width: 16, height: 7, color: '#E68A7B', delay: '0.6s', duration: '7.5s', drift: '38px', spin: '540deg', shape: 'diamond' },
  { left: '11%', width: 12, height: 12, color: '#D99A5B', delay: '2.1s', duration: '6.8s', drift: '-42px', spin: '-480deg', shape: 'square' },
  { left: '19%', width: 18, height: 6, color: '#C7D6B0', delay: '4.0s', duration: '7.2s', drift: '44px', spin: '620deg', shape: 'pill' },
  { left: '31%', width: 13, height: 13, color: '#E68A7B', delay: '1.4s', duration: '6.4s', drift: '-34px', spin: '-510deg', shape: 'diamond' },
  { left: '43%', width: 15, height: 6, color: '#F2B8A8', delay: '3.3s', duration: '7.8s', drift: '36px', spin: '490deg', shape: 'pill' },
  { left: '53%', width: 11, height: 11, color: '#D99A5B', delay: '0.2s', duration: '6.6s', drift: '-46px', spin: '-600deg', shape: 'square' },
  { left: '66%', width: 17, height: 7, color: '#E68A7B', delay: '2.8s', duration: '7.0s', drift: '32px', spin: '560deg', shape: 'pill' },
  { left: '75%', width: 13, height: 13, color: '#C7D6B0', delay: '4.6s', duration: '6.9s', drift: '-38px', spin: '-520deg', shape: 'diamond' },
  { left: '87%', width: 12, height: 12, color: '#D99A5B', delay: '1.7s', duration: '7.4s', drift: '40px', spin: '460deg', shape: 'square' },
  { left: '95%', width: 16, height: 6, color: '#E68A7B', delay: '3.8s', duration: '6.5s', drift: '-34px', spin: '-590deg', shape: 'pill' },
];

interface SprinklesBackgroundProps {
  chaotic?: boolean;
  dark?: boolean;
}

const NIGHT_STARS = [
  { left: '8%', top: '12%', size: 13, color: '#C5D0E4', dur: '3.6s', delay: '0s' },
  { left: '19%', top: '28%', size: 8, color: '#887EA3', dur: '4.4s', delay: '0.8s' },
  { left: '29%', top: '10%', size: 10, color: '#94A0B8', dur: '3.9s', delay: '1.4s' },
  { left: '72%', top: '14%', size: 12, color: '#B8A88D', dur: '3.3s', delay: '0.4s' },
  { left: '84%', top: '26%', size: 9, color: '#887EA3', dur: '4.1s', delay: '1.1s' },
  { left: '91%', top: '9%', size: 14, color: '#C5D0E4', dur: '4.8s', delay: '0.2s' },
  { left: '11%', top: '72%', size: 11, color: '#94A0B8', dur: '4.0s', delay: '1.6s' },
  { left: '22%', top: '86%', size: 8, color: '#B8A88D', dur: '3.5s', delay: '0.6s' },
  { left: '79%', top: '76%', size: 12, color: '#C5D0E4', dur: '4.3s', delay: '1.2s' },
  { left: '89%', top: '88%', size: 9, color: '#887EA3', dur: '3.8s', delay: '0.9s' },
  { left: '6%', top: '46%', size: 7, color: '#94A0B8', dur: '3.7s', delay: '1.8s' },
  { left: '93%', top: '54%', size: 8, color: '#B8A88D', dur: '4.2s', delay: '0.3s' },
];

/**
 * Ambient falling bakery sprinkles; switches into twinkling stars & crescent moons
 * in dark mode, and faster confetti + floating kitchen doodles in Chaotic mode.
 */
export function SprinklesBackground({ chaotic = false, dark = false }: SprinklesBackgroundProps) {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {dark && (
        <>
          {/* Soft sleepy crescent moon glowing gently in top corner */}
          <svg
            viewBox="0 0 80 80"
            className="animate-star-twinkle absolute left-[5%] top-[6%] sm:left-[9%] sm:top-[8%] h-13 w-13 sm:h-16 sm:w-16 opacity-65"
            style={{ ['--tdur' as string]: '6.5s', ['--tdelay' as string]: '0s' }}
            fill="none"
          >
            <path
              d="M52 14 A28 28 0 1 0 66 56 A22 22 0 1 1 52 14 Z"
              fill="#C7D0E0"
              stroke="#8A97B0"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </svg>

          {NIGHT_STARS.map((st, idx) => (
            <svg
              key={`star-${idx}`}
              viewBox="0 0 24 24"
              className="animate-star-twinkle absolute"
              style={{
                left: st.left,
                top: st.top,
                width: `${st.size}px`,
                height: `${st.size}px`,
                ['--tdur' as string]: st.dur,
                ['--tdelay' as string]: st.delay,
              }}
              fill="none"
            >
              <path
                d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z"
                fill={st.color}
              />
            </svg>
          ))}
        </>
      )}

      {SPRINKLES.map((s, idx) => {
        const darkColor =
          idx % 4 === 0
            ? '#8FA2C4'
            : idx % 4 === 1
              ? '#B8A88D'
              : idx % 4 === 2
                ? '#A479A0'
                : '#6E948A';
        const isStar = dark && idx % 3 === 0;
        const isPearl = dark && idx % 3 === 1;
        const sharedStyle = {
          left: s.left,
          ['--fall-delay' as string]: chaotic ? `${(idx * 0.55) % 5}s` : s.delay,
          ['--fall-duration' as string]: chaotic ? `${6 + (idx % 4) * 0.9}s` : s.duration,
          ['--drift-x' as string]: chaotic ? `${idx % 2 === 0 ? 44 : -44}px` : s.drift,
          ['--spin' as string]: chaotic ? `${idx % 2 === 0 ? 540 : -540}deg` : s.spin,
        };

        if (isStar) {
          return (
            <svg
              key={`base-${idx}`}
              viewBox="0 0 18 18"
              className="animate-sprinkle-fall absolute top-0 block opacity-45"
              style={{ ...sharedStyle, width: '13px', height: '13px' }}
              fill="none"
            >
              <path
                d="M9 1 L11.2 6.8 L17 9 L11.2 11.2 L9 17 L6.8 11.2 L1 9 L6.8 6.8 Z"
                fill={darkColor}
              />
            </svg>
          );
        }

        if (isPearl) {
          return (
            <span
              key={`base-${idx}`}
              className="animate-sprinkle-fall absolute top-0 block rounded-full border border-[#141A29]/60 opacity-45"
              style={{
                ...sharedStyle,
                width: '9px',
                height: '9px',
                background: `radial-gradient(circle at 32% 32%, #E8ECF5 0%, ${darkColor} 48%, ${darkColor} 100%)`,
              }}
            />
          );
        }

        return (
          <span
            key={`base-${idx}`}
            className={`animate-sprinkle-fall absolute top-0 block ${
              dark
                ? 'border border-[#141A29]/60 opacity-42 shadow-[inset_0_1px_0_rgba(232,236,245,0.35)]'
                : 'border border-[#4A2F27]/15 shadow-[inset_0_1px_0_rgba(255,251,242,0.45)]'
            }`}
            style={{
              ...sharedStyle,
              width: `${s.width}px`,
              height: `${s.height}px`,
              backgroundColor: dark ? darkColor : s.color,
              borderRadius: '9999px',
            }}
          />
        );
      })}

      {chaotic && (
        <>
          {CHAOTIC_EXTRA_CONFETTI.map((c, idx) => {
            const darkChaosColor =
              idx % 4 === 0
                ? '#A479A0'
                : idx % 4 === 1
                  ? '#8FA2C4'
                  : idx % 4 === 2
                    ? '#6E948A'
                    : '#B8A88D';
            return (
              <span
                key={`chaos-${idx}`}
                className={`animate-sprinkle-fall absolute top-0 block ${
                  dark
                    ? 'border border-[#141A29]/60 opacity-40 shadow-[inset_0_1px_0_rgba(232,236,245,0.28)]'
                    : 'border border-[#4A2F27]/20'
                }`}
                style={{
                  left: c.left,
                  width: `${c.width}px`,
                  height: `${c.height}px`,
                  backgroundColor: dark ? darkChaosColor : c.color,
                  borderRadius: c.shape === 'pill' ? '9999px' : c.shape === 'square' ? '3px' : '2px',
                  clipPath:
                    c.shape === 'diamond'
                      ? 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
                      : undefined,
                  ['--fall-delay' as string]: c.delay,
                  ['--fall-duration' as string]: c.duration,
                  ['--drift-x' as string]: c.drift,
                  ['--spin' as string]: c.spin,
                }}
              />
            );
          })}

          {/* Floating whisk doodle — top left */}
          <svg
            viewBox="0 0 64 64"
            className="animate-chaos-doodle absolute left-[3%] top-[14%] h-14 w-14 opacity-28 hidden sm:block"
            style={{ ['--dr' as string]: '-22deg', ['--ddur' as string]: '4.2s' }}
            fill="none"
          >
            <rect x="28" y="34" width="8" height="24" rx="4" fill="#D99A5B" stroke="#4A2F27" strokeWidth="3" />
            <ellipse cx="32" cy="20" rx="11" ry="15" stroke="#4A2F27" strokeWidth="3" fill="#FFFBF2" />
            <ellipse cx="32" cy="20" rx="5.5" ry="15" stroke="#4A2F27" strokeWidth="2.4" />
            <line x1="32" y1="5" x2="32" y2="35" stroke="#4A2F27" strokeWidth="2.2" />
          </svg>

          {/* Stray frosting blob — bottom left */}
          <svg
            viewBox="0 0 64 64"
            className="animate-chaos-doodle absolute left-[4%] bottom-[16%] h-14 w-14 opacity-30 hidden sm:block"
            style={{ ['--dr' as string]: '14deg', ['--ddur' as string]: '5.1s', ['--ddelay' as string]: '0.6s' }}
            fill="none"
          >
            <path
              d="M14 42 C10 34 18 24 26 24 C27 14 38 10 42 18 C52 18 56 30 50 38 C52 46 42 52 32 50 C22 52 14 48 14 42 Z"
              fill="#F2B8A8"
              stroke="#4A2F27"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <circle cx="28" cy="28" r="2.2" fill="#FFFBF2" />
            <circle cx="38" cy="36" r="2.6" fill="#C7D6B0" />
            <circle cx="24" cy="40" r="2" fill="#F8E7C4" />
          </svg>

          {/* Little !! panic spark — top right */}
          <svg
            viewBox="0 0 56 56"
            className="animate-chaos-doodle absolute right-[4%] top-[22%] h-12 w-12 opacity-32 hidden sm:block"
            style={{ ['--dr' as string]: '18deg', ['--ddur' as string]: '3.6s', ['--ddelay' as string]: '0.3s' }}
            fill="none"
          >
            <path d="M18 10 L14 34" stroke="#B85A43" strokeWidth="6" strokeLinecap="round" />
            <circle cx="13" cy="45" r="3.5" fill="#B85A43" />
            <path d="M36 12 L32 36" stroke="#D99A5B" strokeWidth="6" strokeLinecap="round" />
            <circle cx="31" cy="47" r="3.5" fill="#D99A5B" />
          </svg>

          {/* Crooked star burst — bottom right */}
          <svg
            viewBox="0 0 56 56"
            className="animate-chaos-doodle absolute right-[5%] bottom-[18%] h-13 w-13 opacity-30 hidden sm:block"
            style={{ ['--dr' as string]: '-15deg', ['--ddur' as string]: '4.7s', ['--ddelay' as string]: '0.9s' }}
            fill="none"
          >
            <path
              d="M28 6 L33 21 L49 19 L36 30 L42 46 L28 36 L14 46 L20 30 L7 19 L23 21 Z"
              fill="#F8E7C4"
              stroke="#4A2F27"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </svg>

          {/* Tiny extra flour puff near left-mid on wide screens */}
          <svg
            viewBox="0 0 60 44"
            className="animate-chaos-doodle absolute left-[9%] top-[48%] h-10 w-12 opacity-25 hidden lg:block"
            style={{ ['--dr' as string]: '-8deg', ['--ddur' as string]: '5.4s', ['--ddelay' as string]: '1.2s' }}
            fill="none"
          >
            <path
              d="M12 34 C5 34 4 22 12 20 C14 10 28 8 33 16 C42 12 52 20 49 30 C54 34 49 38 43 38 L14 38 Z"
              fill="#FFFBF2"
              stroke="#4A2F27"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
          </svg>

          {/* Mini flying spoon on right-mid on wide screens */}
          <svg
            viewBox="0 0 60 60"
            className="animate-chaos-doodle absolute right-[8%] top-[52%] h-12 w-12 opacity-26 hidden lg:block"
            style={{ ['--dr' as string]: '28deg', ['--ddur' as string]: '4.8s', ['--ddelay' as string]: '0.5s' }}
            fill="none"
          >
            <ellipse cx="30" cy="18" rx="10" ry="13" fill="#F8E7C4" stroke="#4A2F27" strokeWidth="3" />
            <rect x="27" y="30" width="6" height="24" rx="3" fill="#D99A5B" stroke="#4A2F27" strokeWidth="3" />
          </svg>
        </>
      )}
    </div>
  );
}
