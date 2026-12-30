import { useId, type RefObject } from 'react';
import { DESSERTS, type DessertId } from '../data/quizData';

interface DessertArtProps {
  id: DessertId;
  size?: number;
  className?: string;
  blink?: boolean;
  label?: string;
  bites?: number;
  svgRef?: RefObject<SVGSVGElement | null>;
}

const STROKE = '#4A2F27';
const BLUSH = '#F2B8A8';
const CREAM_HI = '#FFFBF2';

/**
 * Reusable sweet, minimal face with rosy cheeks and optional gentle blink.
 */
function CuteFace({
  cx,
  cy,
  eyeGap = 20,
  eyeRadius = 5.2,
  cheekGap = 9,
  cheekRx = 8.5,
  cheekRy = 5,
  cheekOpacity = 0.85,
  blink = false,
  mood = 'happy',
}: {
  cx: number;
  cy: number;
  eyeGap?: number;
  eyeRadius?: number;
  cheekGap?: number;
  cheekRx?: number;
  cheekRy?: number;
  cheekOpacity?: number;
  blink?: boolean;
  mood?: 'happy' | 'sleepy' | 'cheeky' | 'calm' | 'goofy';
}) {
  const leftX = cx - eyeGap;
  const rightX = cx + eyeGap;
  const eyeClass = blink ? 'mascot-eye' : undefined;

  return (
    <g>
      {/* Rosy cheeks */}
      <ellipse
        cx={leftX - cheekGap}
        cy={cy + 7.5}
        rx={cheekRx}
        ry={cheekRy}
        fill={BLUSH}
        opacity={cheekOpacity}
      />
      <ellipse
        cx={rightX + cheekGap}
        cy={cy + 7.5}
        rx={cheekRx}
        ry={cheekRy}
        fill={BLUSH}
        opacity={cheekOpacity}
      />

      {/* Eyes */}
      {mood === 'sleepy' ? (
        <g stroke={STROKE} strokeWidth="3.4" strokeLinecap="round" fill="none">
          <path d={`M${leftX - 6} ${cy} Q${leftX} ${cy + 5.5} ${leftX + 6} ${cy}`} />
          <path d={`M${rightX - 6} ${cy} Q${rightX} ${cy + 5.5} ${rightX + 6} ${cy}`} />
        </g>
      ) : (
        <g>
          <g className={eyeClass}>
            <circle cx={leftX} cy={cy} r={eyeRadius} fill={STROKE} />
            <circle cx={leftX - eyeRadius * 0.34} cy={cy - eyeRadius * 0.34} r={eyeRadius * 0.38} fill={CREAM_HI} />
          </g>
          <g className={eyeClass}>
            <circle cx={rightX} cy={cy} r={eyeRadius} fill={STROKE} />
            <circle cx={rightX - eyeRadius * 0.34} cy={cy - eyeRadius * 0.34} r={eyeRadius * 0.38} fill={CREAM_HI} />
          </g>
        </g>
      )}

      {/* Mouth */}
      {mood === 'goofy' ? (
        <path
          d={`M${cx - 7.5} ${cy + 6.5} Q${cx} ${cy + 18.5} ${cx + 7.5} ${cy + 6.5} Z`}
          fill="#E59888"
          stroke={STROKE}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      ) : mood === 'cheeky' ? (
        <path
          d={`M${cx - 6.5} ${cy + 8.5} Q${cx + 1.5} ${cy + 13.5} ${cx + 7.5} ${cy + 5.5}`}
          fill="none"
          stroke={STROKE}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      ) : mood === 'calm' ? (
        <path
          d={`M${cx - 6} ${cy + 7.5} Q${cx} ${cy + 12.5} ${cx + 6} ${cy + 7.5}`}
          fill="none"
          stroke={STROKE}
          strokeWidth="3"
          strokeLinecap="round"
        />
      ) : (
        <path
          d={`M${cx - 7} ${cy + 6.5} Q${cx} ${cy + 15.5} ${cx + 7} ${cy + 6.5}`}
          fill="none"
          stroke={STROKE}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

/**
 * Hand-crafted, clean, rosy-cheeked SVG illustrations for all 12 desserts.
 * Uses unique React useId() mask/clip IDs so multiple instances never collide.
 */
export function DessertArt({
  id,
  size = 200,
  className = '',
  blink = false,
  label,
  bites = 0,
  svgRef,
}: DessertArtProps) {
  const reactId = useId().replace(/:/g, '');
  const dessert = DESSERTS[id];
  const ariaLabel = label ?? dessert.altText;
  const maskId = `dessert-mask-${reactId}-${id}`;
  const clipId = `dessert-clip-${reactId}-${id}`;
  const needsMask = bites > 0 || id === 7;

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      role="img"
      aria-label={ariaLabel}
      className={className}
    >
      <defs>
        {needsMask && (
          <mask id={maskId}>
            <rect x="0" y="0" width="200" height="200" fill="white" />
            {/* True transparent donut hole (matches any background or PNG card!) */}
            {id === 7 && <circle cx="100" cy="96" r="20" fill="black" />}
            {/* Optional progressive cartoon bite marks */}
            {bites >= 1 && (
              <>
                <circle cx="144" cy="60" r="21" fill="black" />
                <circle cx="162" cy="78" r="17" fill="black" />
              </>
            )}
            {bites >= 2 && (
              <>
                <circle cx="52" cy="70" r="20" fill="black" />
                <circle cx="38" cy="90" r="15" fill="black" />
              </>
            )}
            {bites >= 3 && (
              <>
                <circle cx="148" cy="134" r="19" fill="black" />
                <circle cx="134" cy="152" r="15" fill="black" />
              </>
            )}
          </mask>
        )}

        {id === 2 && (
          <clipPath id={clipId}>
            <rect x="40" y="76" width="120" height="84" rx="16" />
          </clipPath>
        )}
        {id === 10 && (
          <clipPath id={clipId}>
            <rect x="42" y="96" width="116" height="66" rx="12" />
          </clipPath>
        )}
        {id === 11 && (
          <clipPath id={clipId}>
            <rect x="38" y="88" width="124" height="74" rx="14" />
          </clipPath>
        )}
      </defs>

      {/* Soft grounded oval shadow */}
      <ellipse
        cx="100"
        cy="174"
        rx={id === 1 || id === 9 ? 50 : 62}
        ry="9"
        fill={STROKE}
        opacity="0.11"
      />

      <g mask={needsMask ? `url(#${maskId})` : undefined}>
        {id === 1 && (
          /* 1. Cupcake — The Party Sprinkle */
          <g>
            {/* Pleated wrapper cup */}
            <path
              d="M56 112 L68 162 Q100 171 132 162 L144 112 Z"
              fill="#E7BE8A"
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            <path d="M76 118 L81 162" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" opacity="0.22" />
            <path d="M124 118 L119 162" stroke={STROKE} strokeWidth="2.4" strokeLinecap="round" opacity="0.22" />
            {/* Tiny warm rim strip */}
            <path
              d="M55 112 Q100 120 145 112"
              fill="none"
              stroke="#D2A26C"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.65"
            />

            {/* Lower plush frosting cloud */}
            <path
              d="M46 110 C42 92 56 80 74 80 H126 C144 80 158 92 154 110 C142 120 128 118 118 111 C108 121 92 121 82 111 C72 118 58 120 46 110 Z"
              fill="#F5CEC3"
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Upper frosting swirl tier */}
            <path
              d="M62 84 C60 64 78 52 100 52 C122 52 140 64 138 84 C126 92 74 92 62 84 Z"
              fill="#F2B8A8"
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Frosting gloss highlights */}
            <path d="M62 98 C66 90 74 86 82 86" stroke={CREAM_HI} strokeWidth="4.5" strokeLinecap="round" opacity="0.78" />
            <path d="M77 72 C82 64 90 60 97 60" stroke={CREAM_HI} strokeWidth="4" strokeLinecap="round" opacity="0.75" />

            {/* Sprinkles (balanced & tidy) */}
            <rect x="74" y="96" width="11" height="4.8" rx="2.4" fill="#C7D6B0" transform="rotate(-18 79 98)" stroke={STROKE} strokeWidth="1.6" />
            <rect x="114" y="94" width="11" height="4.8" rx="2.4" fill="#D99A5B" transform="rotate(20 119 96)" stroke={STROKE} strokeWidth="1.6" />
            <rect x="112" y="68" width="10" height="4.5" rx="2.2" fill="#FFFBF2" transform="rotate(-22 117 70)" stroke={STROKE} strokeWidth="1.6" />
            <circle cx="62" cy="102" r="2.6" fill="#F8E7C4" stroke={STROKE} strokeWidth="1.4" />

            {/* Cherry tucked cleanly on top */}
            <path d="M100 32 C102 20 112 16 119 19" stroke="#6E8550" strokeWidth="3.4" strokeLinecap="round" fill="none" />
            <circle cx="100" cy="43" r="11.5" fill="#E68A7B" stroke={STROKE} strokeWidth="3.8" />
            <circle cx="96" cy="39" r="3" fill={CREAM_HI} opacity="0.85" />

            <CuteFace cx={100} cy={137} eyeGap={17} eyeRadius={4.9} cheekGap={7.5} cheekRx={7.5} cheekRy={4.5} blink={blink} mood="happy" />
          </g>
        )}

        {id === 2 && (
          /* 2. Tiramisu — The Sleepy Sophisticate */
          <g>
            {/* Cozy ceramic plate */}
            <ellipse cx="100" cy="162" rx="72" ry="12" fill={CREAM_HI} stroke={STROKE} strokeWidth="3.8" />

            {/* Clipped rounded cake block & layers (zero corner overflow!) */}
            <g clipPath={`url(#${clipId})`}>
              <rect x="40" y="76" width="120" height="84" fill="#F8E7C4" />
              {/* Ladyfinger base layer */}
              <rect x="40" y="138" width="120" height="22" fill="#C4936B" />
              {/* Espresso seam line */}
              <rect x="40" y="96" width="120" height="12" fill="#B6835C" />
              {/* Top cocoa dusting */}
              <rect x="40" y="76" width="120" height="20" fill="#8A5C48" />
              {/* Soft mascarpone center band for high-contrast face */}
              <rect x="40" y="108" width="120" height="30" fill="#FFFBF2" opacity="0.88" />
            </g>

            {/* Clean outer cake border */}
            <rect x="40" y="76" width="120" height="84" rx="16" fill="none" stroke={STROKE} strokeWidth="4.2" />

            {/* Crisp horizontal divider strokes */}
            <line x1="42" y1="96" x2="158" y2="96" stroke={STROKE} strokeWidth="2.8" opacity="0.45" />
            <line x1="42" y1="138" x2="158" y2="138" stroke={STROKE} strokeWidth="2.6" opacity="0.35" />

            {/* Whipped cream dollops nestled on the cocoa top */}
            <circle cx="64" cy="74" r="11" fill={CREAM_HI} stroke={STROKE} strokeWidth="3.6" />
            <circle cx="100" cy="69" r="14" fill={CREAM_HI} stroke={STROKE} strokeWidth="3.6" />
            <circle cx="136" cy="74" r="11" fill={CREAM_HI} stroke={STROKE} strokeWidth="3.6" />

            {/* Tiny coffee bean perched cleanly */}
            <g transform="translate(100 54) rotate(-18)">
              <ellipse cx="0" cy="0" rx="8.5" ry="6" fill={STROKE} />
              <path d="M-5 -1 Q0 2.5 5 1" stroke="#C89B73" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            </g>

            {/* Subtle cocoa speckles */}
            <circle cx="72" cy="87" r="2" fill="#4A2F27" opacity="0.5" />
            <circle cx="126" cy="86" r="2" fill="#4A2F27" opacity="0.5" />
            <circle cx="108" cy="89" r="1.6" fill="#4A2F27" opacity="0.4" />

            {/* Gentle sleepy steam curl */}
            <path d="M161 60 C156 52 165 46 160 39" stroke="#B68B6D" strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.65" />

            {/* Sweet sleepy face centered cleanly in bright mascarpone band */}
            <CuteFace cx={100} cy={121} eyeGap={21} blink={blink} mood="sleepy" />
          </g>
        )}

        {id === 3 && (
          /* 3. Cinnamon Roll — The Human Hug */
          <g>
            {/* Warm cozy plate */}
            <ellipse cx="100" cy="162" rx="70" ry="11" fill={CREAM_HI} stroke={STROKE} strokeWidth="3.6" opacity="0.9" />

            {/* Plump bun body */}
            <ellipse cx="100" cy="112" rx="62" ry="50" fill="#E8B87E" stroke={STROKE} strokeWidth="4.2" />

            {/* Soft baked inner swirl visible cleanly on top crown */}
            <path
              d="M62 100 C60 78 82 67 104 69 C126 71 140 86 135 102 C131 114 114 118 102 112"
              fill="none"
              stroke="#A3683E"
              strokeWidth="6.5"
              strokeLinecap="round"
              opacity="0.72"
            />
            <path
              d="M78 96 C78 84 92 78 106 81 C116 83 120 92 115 99"
              fill="none"
              stroke="#A3683E"
              strokeWidth="5.5"
              strokeLinecap="round"
              opacity="0.65"
            />

            {/* Cozy icing cap hugging just the upper crown with soft rounded drips */}
            <path
              d="M44 98 C50 66 76 54 100 54 C124 54 150 66 156 98 C148 104 140 94 134 103 C128 112 120 98 112 100 C104 102 98 92 90 100 C82 108 74 94 66 102 C58 110 50 102 44 98 Z"
              fill={CREAM_HI}
              stroke={STROKE}
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            <path d="M68 70 C80 62 94 60 108 61" stroke="#F8E7C4" strokeWidth="4.8" strokeLinecap="round" opacity="0.88" />

            {/* Unobstructed rosy face resting on warm golden bun */}
            <CuteFace cx={100} cy={130} eyeGap={20} cheekGap={9} blink={blink} mood="happy" />
          </g>
        )}

        {id === 4 && (
          /* 4. Macaron — The Delicate Perfectionist */
          <g>
            {/* Bottom rounded shell */}
            <path
              d="M40 124 H160 C160 152 138 160 100 160 C62 160 40 152 40 124 Z"
              fill="#C7D6B0"
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Lower ruffled macaron foot */}
            <rect x="40" y="114" width="120" height="12" rx="6" fill="#B6C89C" stroke={STROKE} strokeWidth="3.2" />

            {/* Soft vanilla cream filling */}
            <rect x="43" y="96" width="114" height="20" rx="10" fill={CREAM_HI} stroke={STROKE} strokeWidth="3.6" />

            {/* Upper ruffled macaron foot */}
            <rect x="40" y="88" width="120" height="12" rx="6" fill="#B6C89C" stroke={STROKE} strokeWidth="3.2" />

            {/* Top pillowy shell */}
            <path
              d="M40 90 C40 54 64 42 100 42 C136 42 160 54 160 90 Z"
              fill="#C7D6B0"
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />

            {/* Soft glossy shell highlight */}
            <path d="M58 72 C64 59 78 52 94 51" stroke={CREAM_HI} strokeWidth="5" strokeLinecap="round" opacity="0.82" />

            {/* Tiny neat blush bow tucked cleanly on upper right curve */}
            <g transform="translate(136 53) rotate(22)">
              <path d="M0 0 L-11 -6 L-10 6 Z" fill={BLUSH} stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" />
              <path d="M0 0 L11 -6 L10 6 Z" fill={BLUSH} stroke={STROKE} strokeWidth="2.6" strokeLinejoin="round" />
              <circle cx="0" cy="0" r="4.2" fill={BLUSH} stroke={STROKE} strokeWidth="2.6" />
            </g>

            {/* Centered calm face on upper dome */}
            <CuteFace cx={100} cy={70} eyeGap={21} cheekGap={9} blink={blink} mood="calm" />
          </g>
        )}

        {id === 5 && (
          /* 5. Chocolate Chip Cookie — The Trusty Buddy */
          <g>
            {/* Plump slightly-organic round cookie */}
            <path
              d="M100 38 C134 38 162 63 162 102 C162 140 135 166 100 166 C65 166 38 140 38 102 C38 63 66 38 100 38 Z"
              fill="#E3B178"
              stroke={STROKE}
              strokeWidth="4.2"
            />
            {/* Soft toasted inner rim highlight */}
            <path d="M56 78 C62 58 80 48 100 48" stroke="#F8E7C4" strokeWidth="5.5" strokeLinecap="round" opacity="0.72" />

            {/* Evenly balanced, matching outlined chocolate chips */}
            <path d="M64 65 Q72 55 80 66 Q73 76 64 65 Z" fill="#6D4336" stroke={STROKE} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M119 63 Q127 54 134 66 Q126 75 119 63 Z" fill="#6D4336" stroke={STROKE} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M132 126 Q141 119 146 131 Q138 139 132 126 Z" fill="#6D4336" stroke={STROKE} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M54 128 Q63 120 69 133 Q59 140 54 128 Z" fill="#6D4336" stroke={STROKE} strokeWidth="2.4" strokeLinejoin="round" />
            <circle cx="99" cy="57" r="4.8" fill="#6D4336" stroke={STROKE} strokeWidth="2.2" />
            <circle cx="99" cy="147" r="6" fill="#6D4336" stroke={STROKE} strokeWidth="2.4" />

            {/* Sweet trusty face with generous breathing room */}
            <CuteFace cx={100} cy={104} eyeGap={21} cheekGap={9} blink={blink} mood="happy" />
          </g>
        )}

        {id === 6 && (
          /* 6. Crème Brûlée — The Secret Softie */
          <g>
            {/* Fluted ceramic ramekin bowl */}
            <path
              d="M36 92 L46 150 C48 164 152 164 154 150 L164 92 Z"
              fill={CREAM_HI}
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Gentle vertical ceramic flutes framing the face cleanly */}
            <path d="M55 112 L60 151" stroke="#E4D2B7" strokeWidth="4" strokeLinecap="round" />
            <path d="M145 112 L140 151" stroke="#E4D2B7" strokeWidth="4" strokeLinecap="round" />

            {/* Ramekin rim oval */}
            <ellipse cx="100" cy="89" rx="64" ry="22" fill="#F8E7C4" stroke={STROKE} strokeWidth="4.2" />

            {/* Glossy caramelized sugar top */}
            <ellipse cx="100" cy="88" rx="54" ry="16" fill="#D99A5B" stroke={STROKE} strokeWidth="3.2" />
            {/* Gloss sheen + subtle crack line */}
            <path d="M114 82 Q128 83 137 88" stroke={CREAM_HI} strokeWidth="3.8" strokeLinecap="round" opacity="0.78" />
            <path d="M68 85 L81 91 L76 96" stroke="#FFFBF2" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />

            {/* Little plump raspberry nested right on the custard */}
            <g transform="translate(100 72)">
              <path d="M-8 -8 C-11 -16 -3 -17 0 -10" fill="#9EB37E" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M8 -8 C11 -16 3 -17 0 -10" fill="#9EB37E" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
              <circle cx="0" cy="0" r="10.5" fill="#E68A7B" stroke={STROKE} strokeWidth="3.4" />
              <circle cx="-3.5" cy="-3.5" r="2.6" fill={CREAM_HI} opacity="0.82" />
            </g>

            {/* Shy cheeky face peacefully centered on the ceramic bowl */}
            <CuteFace cx={100} cy={131} eyeGap={21} blink={blink} mood="cheeky" />
          </g>
        )}

        {id === 7 && (
          /* 7. Donut — The Happy Chaos */
          <g>
            {/* Golden dough ring (hole punched cleanly via SVG mask!) */}
            <circle cx="100" cy="100" r="64" fill="#E5B278" stroke={STROKE} strokeWidth="4.2" />

            {/* Strawberry frosting glaze wrapping naturally above the face */}
            <path
              d="M39 94 C41 56 67 38 100 38 C133 38 159 56 161 94 C156 106 146 94 140 104 C133 114 126 98 118 104 C112 108 108 94 100 94 C92 94 88 108 82 104 C74 98 67 114 60 104 C54 94 44 106 39 94 Z"
              fill={BLUSH}
              stroke={STROKE}
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            {/* Inner hole outline ring (extra width compensates for mask clipping half the stroke) */}
            <circle cx="100" cy="96" r="21.2" fill="none" stroke={STROKE} strokeWidth="6.2" />

            {/* Frosting sheen */}
            <path d="M57 74 C63 60 76 52 88 51" stroke={CREAM_HI} strokeWidth="5" strokeLinecap="round" opacity="0.8" />

            {/* Playful tidy sprinkles */}
            <rect x="65" y="64" width="12" height="5" rx="2.5" fill="#C7D6B0" transform="rotate(-32 71 66)" stroke={STROKE} strokeWidth="1.6" />
            <rect x="115" y="55" width="12" height="5" rx="2.5" fill="#F8E7C4" transform="rotate(24 121 57)" stroke={STROKE} strokeWidth="1.6" />
            <rect x="134" y="79" width="11" height="5" rx="2.5" fill="#D99A5B" transform="rotate(-18 139 81)" stroke={STROKE} strokeWidth="1.6" />
            <rect x="52" y="88" width="10" height="4.5" rx="2.2" fill="#FFFBF2" transform="rotate(34 57 90)" stroke={STROKE} strokeWidth="1.6" />

            {/* Happy goofy face resting cleanly inside the plush lower dough ring */}
            <CuteFace
              cx={100}
              cy={138}
              eyeGap={19}
              eyeRadius={4.8}
              cheekGap={8}
              cheekRx={7.5}
              cheekRy={4.5}
              blink={blink}
              mood="goofy"
            />
          </g>
        )}

        {id === 8 && (
          /* 8. Baklava — The Wise Honey */
          <g>
            {/* Warm cream plate */}
            <ellipse cx="100" cy="162" rx="70" ry="12" fill="#F8E7C4" stroke={STROKE} strokeWidth="3.8" />

            {/* Plump front-facing layered phyllo block */}
            <rect x="42" y="96" width="116" height="62" rx="12" fill="#E3B372" stroke={STROKE} strokeWidth="4.2" />
            {/* Subtle crisp phyllo edge stripes (keeping center calm for face!) */}
            <line x1="48" y1="112" x2="64" y2="112" stroke="#B67E3F" strokeWidth="3" strokeLinecap="round" />
            <line x1="136" y1="112" x2="152" y2="112" stroke="#B67E3F" strokeWidth="3" strokeLinecap="round" />
            <line x1="48" y1="146" x2="152" y2="146" stroke="#B67E3F" strokeWidth="3" strokeLinecap="round" opacity="0.65" />

            {/* Top golden diamond lid sitting cleanly flush */}
            <path
              d="M100 48 L158 96 L100 112 L42 96 Z"
              fill="#EFC985"
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Crushed pistachio crown */}
            <path
              d="M100 62 L126 83 L100 94 L74 83 Z"
              fill="#C7D6B0"
              stroke={STROKE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <circle cx="92" cy="80" r="2.8" fill="#9EB37E" />
            <circle cx="108" cy="82" r="2.8" fill="#9EB37E" />
            <circle cx="100" cy="72" r="2.4" fill="#9EB37E" />
            <circle cx="100" cy="86" r="2.4" fill="#9EB37E" />

            {/* One cute golden honey drip on top left edge */}
            <path
              d="M66 102 V112 C66 116 71 116 71 112 V103"
              fill="#D99A5B"
              stroke={STROKE}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Serene wise face with zero overlapping lines */}
            <CuteFace cx={100} cy={128} eyeGap={19} cheekGap={8} blink={blink} mood="calm" />
          </g>
        )}

        {id === 9 && (
          /* 9. Marshmallow — The Floating Daydreamer */
          <g>
            {/* Tiny gentle twinkle sparkle */}
            <path
              d="M36 74 L39 65 L42 74 L51 77 L42 80 L39 89 L36 80 L27 77 Z"
              fill="#F8E7C4"
              stroke={STROKE}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <circle cx="160" cy="68" r="4.5" fill={BLUSH} stroke={STROKE} strokeWidth="2.2" />

            {/* Squishy pillowy marshmallow body (seamless single outline, no double rim!) */}
            <path
              d="M48 80 C48 48 152 48 152 80 L154 138 C154 168 46 168 46 138 Z"
              fill={CREAM_HI}
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Soft warm top shading */}
            <path
              d="M64 68 C78 60 122 60 136 68"
              fill="none"
              stroke="#F8E7C4"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* Cozy blush base tint */}
            <path
              d="M58 144 C74 156 126 156 142 144"
              fill="none"
              stroke={BLUSH}
              strokeWidth="7"
              strokeLinecap="round"
              opacity="0.32"
            />

            {/* Sweet sleepy face */}
            <CuteFace cx={100} cy={112} eyeGap={21} cheekGap={9} blink={blink} mood="sleepy" />
          </g>
        )}

        {id === 10 && (
          /* 10. Cheesecake — The Calm Boss */
          <g>
            {/* Warm cream plate */}
            <ellipse cx="100" cy="162" rx="70" ry="12" fill="#F8E7C4" stroke={STROKE} strokeWidth="3.8" />

            {/* Front cream cake block + flush graham cracker crust clipped cleanly */}
            <g clipPath={`url(#${clipId})`}>
              <rect x="42" y="96" width="116" height="66" fill={CREAM_HI} />
              <rect x="42" y="142" width="116" height="20" fill="#CE9861" />
              {/* Gentle strawberry sauce drip peeking off top-left corner */}
              <path
                d="M42 96 H108 C104 106 96 102 92 108 C88 114 82 102 74 110 C68 116 62 100 54 108 C48 114 44 106 42 104 Z"
                fill={BLUSH}
              />
            </g>

            {/* Clean cake front border */}
            <rect x="42" y="96" width="116" height="66" rx="12" fill="none" stroke={STROKE} strokeWidth="4.2" />
            <line x1="44" y1="142" x2="156" y2="142" stroke={STROKE} strokeWidth="2.8" opacity="0.5" />

            {/* Classic angled cheesecake top wedge */}
            <path
              d="M42 98 L128 58 L158 98 Z"
              fill="#F8E7C4"
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Soft glaze highlight along wedge */}
            <path d="M58 91 L120 64" stroke={CREAM_HI} strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />

            {/* Cute crown strawberry seated cleanly on the wedge */}
            <g transform="translate(114 64) rotate(-8)">
              <path d="M-7 -12 L0 -18 L7 -12" fill="#9EB37E" stroke={STROKE} strokeWidth="2.8" strokeLinejoin="round" />
              <path
                d="M0 -13 C11 -13 15 -2 10 9 C6 16 -6 16 -10 9 C-15 -2 -11 -13 0 -13 Z"
                fill="#E68A7B"
                stroke={STROKE}
                strokeWidth="3.6"
              />
              <circle cx="-3" cy="-2" r="1.4" fill="#F8E7C4" />
              <circle cx="4" cy="2" r="1.4" fill="#F8E7C4" />
            </g>

            {/* Serene calm face on crisp cream body */}
            <CuteFace cx={100} cy={121} eyeGap={21} cheekGap={9} blink={blink} mood="calm" />
          </g>
        )}

        {id === 11 && (
          /* 11. Brownie — The Cozy Rebel */
          <g>
            {/* Front rich milk-fudge square (warm enough for crisp cocoa eyes!) */}
            <g clipPath={`url(#${clipId})`}>
              <rect x="38" y="88" width="124" height="74" fill="#8D5F4F" />
              {/* Subtle baked bottom shade */}
              <rect x="38" y="148" width="124" height="16" fill="#774C3D" opacity="0.55" />
            </g>
            <rect x="38" y="88" width="124" height="74" rx="14" fill="none" stroke={STROKE} strokeWidth="4.2" />

            {/* Glossy crinkly top trapezoid */}
            <path
              d="M39 90 L60 56 H140 L161 90 Z"
              fill="#A67462"
              stroke={STROKE}
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
            {/* Delicate crinkle lines */}
            <path
              d="M68 74 L86 67 L106 75 L126 67"
              fill="none"
              stroke="#C99C8B"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.78"
            />
            <path d="M56 82 L68 64" stroke={CREAM_HI} strokeWidth="3.5" strokeLinecap="round" opacity="0.32" />

            {/* Tiny sweet blush heart centered neatly on top */}
            <path
              d="M100 84 C100 84 91 77 91 72 C91 68 96 67 100 71 C104 67 109 68 109 72 C109 77 100 84 100 84 Z"
              fill={BLUSH}
              stroke={STROKE}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />

            {/* Tidy dark fudge chunks tucked low in the corners */}
            <rect x="49" y="140" width="11" height="9" rx="3" fill={STROKE} opacity="0.42" />
            <rect x="140" y="139" width="11" height="9" rx="3" fill={STROKE} opacity="0.42" />

            {/* Cheeky sweet face popping clearly against warm milk-fudge */}
            <CuteFace
              cx={100}
              cy={120}
              eyeGap={21}
              cheekOpacity={0.95}
              blink={blink}
              mood="cheeky"
            />
          </g>
        )}

        {id === 12 && (
          /* 12. Pancake Stack — The Sunshine Builder */
          <g>
            {/* Cream plate */}
            <ellipse cx="100" cy="162" rx="72" ry="12" fill={CREAM_HI} stroke={STROKE} strokeWidth="3.8" />

            {/* Bottom fluffy pancake */}
            <rect x="42" y="130" width="116" height="30" rx="15" fill="#DDA05C" stroke={STROKE} strokeWidth="4" />
            {/* Middle fluffy pancake */}
            <rect x="44" y="106" width="112" height="30" rx="15" fill="#E8B270" stroke={STROKE} strokeWidth="4" />
            {/* Top fluffy pancake */}
            <rect x="46" y="76" width="108" height="34" rx="17" fill="#F2C88B" stroke={STROKE} strokeWidth="4.2" />

            {/* Glossy maple syrup cap framing the face cleanly (NO drips over the eyes!) */}
            <path
              d="M52 84 C60 72 140 72 148 84 C146 96 138 112 132 112 C126 112 128 96 120 96 C110 96 106 102 100 102 C94 102 90 96 80 96 C72 96 72 116 66 116 C60 116 54 96 52 84 Z"
              fill="#C77938"
              stroke={STROKE}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Syrup sheen */}
            <path d="M68 84 C76 80 86 79 94 79" stroke="#F8E7C4" strokeWidth="3.4" strokeLinecap="round" opacity="0.55" />

            {/* Cozy melting butter pat seated neatly on center top */}
            <rect
              x="82"
              y="62"
              width="36"
              height="18"
              rx="6"
              fill="#FFFBF2"
              stroke={STROKE}
              strokeWidth="3.8"
            />
            <path d="M90 68 L108 68" stroke="#F8E7C4" strokeWidth="3.2" strokeLinecap="round" />

            {/* Joyful sunshine face sitting cleanly on the unobstructed middle pancake */}
            <CuteFace
              cx={100}
              cy={124}
              eyeGap={19}
              eyeRadius={4.9}
              cheekGap={8}
              blink={blink}
              mood="happy"
            />
          </g>
        )}
      </g>
    </svg>
  );
}
