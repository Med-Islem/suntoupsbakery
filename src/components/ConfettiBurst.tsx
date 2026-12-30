const CONFETTI_PIECES = [
  { x: '-110px', y: '-74px', r: '-210deg', color: '#F2B8A8', w: 14, h: 7, delay: '60ms' },
  { x: '-84px', y: '-116px', r: '180deg', color: '#C7D6B0', w: 12, h: 7, delay: '90ms' },
  { x: '-42px', y: '-128px', r: '-140deg', color: '#D99A5B', w: 10, h: 10, delay: '40ms', round: true },
  { x: '18px', y: '-134px', r: '230deg', color: '#F2B8A8', w: 14, h: 7, delay: '70ms' },
  { x: '76px', y: '-112px', r: '-190deg', color: '#C7D6B0', w: 12, h: 7, delay: '110ms' },
  { x: '112px', y: '-72px', r: '240deg', color: '#D99A5B', w: 14, h: 7, delay: '50ms' },
  { x: '124px', y: '-22px', r: '-160deg', color: '#F8E7C4', w: 10, h: 10, delay: '120ms', round: true },
  { x: '-126px', y: '-26px', r: '150deg', color: '#F8E7C4', w: 11, h: 11, delay: '130ms', round: true },
  { x: '-96px', y: '22px', r: '-120deg', color: '#C7D6B0', w: 13, h: 6, delay: '140ms' },
  { x: '98px', y: '24px', r: '170deg', color: '#F2B8A8', w: 13, h: 6, delay: '100ms' },
  { x: '-58px', y: '-88px', r: '260deg', color: '#D99A5B', w: 13, h: 6, delay: '80ms' },
  { x: '56px', y: '-86px', r: '-250deg', color: '#F2B8A8', w: 10, h: 10, delay: '30ms', round: true },
];

/**
 * Playful sprinkle confetti burst triggered when the result dessert pops out.
 */
export function ConfettiBurst() {
  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
      aria-hidden="true"
    >
      {CONFETTI_PIECES.map((piece, idx) => (
        <span
          key={idx}
          className="animate-confetti-burst absolute rounded-full border border-[#4A2F27]/20"
          style={{
            width: `${piece.w}px`,
            height: `${piece.h}px`,
            backgroundColor: piece.color,
            ['--cx' as string]: piece.x,
            ['--cy' as string]: piece.y,
            ['--cr' as string]: piece.r,
            ['--cdelay' as string]: piece.delay,
            ['--cdur' as string]: '920ms',
          }}
        />
      ))}
    </div>
  );
}
