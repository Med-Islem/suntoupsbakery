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

/**
 * Calm, ambient falling bakery sprinkles for the welcome screen.
 */
export function SprinklesBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {SPRINKLES.map((s, idx) => (
        <span
          key={idx}
          className="animate-sprinkle-fall absolute top-0 block border border-[#4A2F27]/15"
          style={{
            left: s.left,
            width: `${s.width}px`,
            height: `${s.height}px`,
            backgroundColor: s.color,
            borderRadius: s.round ? '9999px' : '9999px',
            ['--fall-delay' as string]: s.delay,
            ['--fall-duration' as string]: s.duration,
            ['--drift-x' as string]: s.drift,
            ['--spin' as string]: s.spin,
          }}
        />
      ))}
    </div>
  );
}
