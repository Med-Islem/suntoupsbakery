import { useId } from 'react';
import type { CornerMotifKind, DessertCardTheme } from '../data/dessertThemes';

/**
 * Subtle repeating SVG background pattern matching each dessert's postcard theme.
 */
export function CardPatternLayer({
  theme,
  dark = false,
}: {
  theme: DessertCardTheme;
  dark?: boolean;
}) {
  const reactId = useId().replace(/:/g, '');
  const patId = `card-pat-${reactId}`;

  if (dark) {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern id={patId} width="84" height="84" patternUnits="userSpaceOnUse">
            <path
              d="M18 11 L19.6 15.4 L24 17 L19.6 18.6 L18 23 L16.4 18.6 L12 17 L16.4 15.4 Z"
              fill="#8FA2C4"
              opacity="0.2"
            />
            <circle cx="56" cy="24" r="1.8" fill="#D8DCE6" opacity="0.14" />
            <path
              d="M62 54 L63.2 57.2 L66.5 58.4 L63.2 59.6 L62 62.8 L60.8 59.6 L57.5 58.4 L60.8 57.2 Z"
              fill="#B8A88D"
              opacity="0.16"
            />
            <circle cx="24" cy="64" r="1.5" fill="#8FA2C4" opacity="0.18" />
            <circle cx="42" cy="44" r="1.1" fill="#7C7496" opacity="0.22" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patId})`} />
      </svg>
    );
  }

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        {theme.pattern === 'confetti' && (
          <pattern id={patId} width="64" height="64" patternUnits="userSpaceOnUse">
            <rect x="10" y="12" width="11" height="4.5" rx="2.2" fill={theme.patternColor} transform="rotate(-24 15 14)" />
            <circle cx="44" cy="18" r="3.4" fill="#FFFBF2" opacity="0.55" />
            <rect x="36" y="42" width="10" height="4.2" rx="2.1" fill={theme.patternColor} transform="rotate(28 41 44)" />
            <circle cx="16" cy="48" r="2.8" fill={theme.sparkleB} opacity="0.32" />
          </pattern>
        )}

        {theme.pattern === 'beans' && (
          <pattern id={patId} width="58" height="58" patternUnits="userSpaceOnUse">
            <g transform="translate(16 18) rotate(-28)" fill={theme.patternColor}>
              <ellipse cx="0" cy="0" rx="6.5" ry="4.5" />
              <path d="M-4 0 Q0 2 4 0" stroke="#EFE2D3" strokeWidth="1.2" fill="none" />
            </g>
            <g transform="translate(46 44) rotate(22)" fill={theme.patternColor}>
              <ellipse cx="0" cy="0" rx="6" ry="4.2" />
              <path d="M-3.5 0 Q0 1.8 3.5 0" stroke="#EFE2D3" strokeWidth="1.1" fill="none" />
            </g>
          </pattern>
        )}

        {theme.pattern === 'gingham' && (
          <pattern id={patId} width="44" height="44" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="22" height="44" fill={theme.patternColor} />
            <rect x="0" y="0" width="44" height="22" fill={theme.patternColor} />
          </pattern>
        )}

        {theme.pattern === 'diamonds' && (
          <pattern id={patId} width="44" height="44" patternUnits="userSpaceOnUse">
            <path
              d="M22 2 L42 22 L22 42 L2 22 Z"
              fill="none"
              stroke={theme.patternColor}
              strokeWidth="2"
            />
            <circle cx="22" cy="22" r="2.2" fill={theme.patternColor} />
          </pattern>
        )}

        {theme.pattern === 'chips' && (
          <pattern id={patId} width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M12 16 Q16 10 20 17 Q15 21 12 16 Z" fill={theme.patternColor} />
            <path d="M40 42 Q44 36 48 43 Q43 47 40 42 Z" fill={theme.patternColor} />
            <circle cx="46" cy="14" r="2.8" fill={theme.patternColor} />
            <circle cx="14" cy="46" r="2.4" fill="#FFFBF2" opacity="0.45" />
          </pattern>
        )}

        {theme.pattern === 'stripes' && (
          <pattern id={patId} width="32" height="32" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)">
            <rect x="0" y="0" width="12" height="32" fill={theme.patternColor} />
          </pattern>
        )}

        {theme.pattern === 'sparkles' && (
          <pattern id={patId} width="64" height="64" patternUnits="userSpaceOnUse">
            <path
              d="M16 10 L18 15 L23 17 L18 19 L16 24 L14 19 L9 17 L14 15 Z"
              fill={theme.patternColor}
            />
            <circle cx="46" cy="20" r="3" fill="#FFFBF2" opacity="0.65" />
            <path
              d="M44 40 L45.6 44 L50 45.6 L45.6 47.2 L44 51.2 L42.4 47.2 L38 45.6 L42.4 44 Z"
              fill="#FFFBF2"
              opacity="0.7"
            />
            <circle cx="18" cy="48" r="2.5" fill={theme.patternColor} />
          </pattern>
        )}

        {theme.pattern === 'hearts' && (
          <pattern id={patId} width="58" height="58" patternUnits="userSpaceOnUse">
            <path
              d="M16 21 C16 21 9 16 9 12 C9 9.5 12.5 8.5 16 11.5 C19.5 8.5 23 9.5 23 12 C23 16 16 21 16 21 Z"
              fill={theme.patternColor}
            />
            <path
              d="M44 47 C44 47 38 42.5 38 39 C38 36.8 41 36 44 38.5 C47 36 50 36.8 50 39 C50 42.5 44 47 44 47 Z"
              fill={theme.patternColor}
            />
          </pattern>
        )}

        {theme.pattern === 'waves' && (
          <pattern id={patId} width="56" height="36" patternUnits="userSpaceOnUse">
            <path
              d="M0 18 Q14 8 28 18 T56 18"
              fill="none"
              stroke={theme.patternColor}
              strokeWidth="4"
              strokeLinecap="round"
            />
          </pattern>
        )}
      </defs>

      <rect width="100%" height="100%" fill={`url(#${patId})`} />
    </svg>
  );
}

/**
 * Tiny hand-drawn corner motif echoing each dessert's personality.
 */
export function CornerMotif({
  kind,
  color,
  className = '',
}: {
  kind: CornerMotifKind;
  color: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {kind === 'heart' && (
        <path
          d="M12 20 C12 20 3.5 14.5 3.5 9 C3.5 6.2 6 4.2 8.7 4.2 C10.3 4.2 11.4 5 12 6.2 C12.6 5 13.7 4.2 15.3 4.2 C18 4.2 20.5 6.2 20.5 9 C20.5 14.5 12 20 12 20 Z"
          fill={color}
          stroke="#4A2F27"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      )}
      {kind === 'star' && (
        <path
          d="M12 3 L14.5 9.2 L21 9.8 L16 14 L17.5 20.5 L12 17 L6.5 20.5 L8 14 L3 9.8 L9.5 9.2 Z"
          fill={color}
          stroke="#4A2F27"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      )}
      {kind === 'leaf' && (
        <g>
          <path
            d="M5 19 C5 9 11 4 19 4 C19 12 14 19 5 19 Z"
            fill={color}
            stroke="#4A2F27"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M6 18 C10 13 13 10 16 7" stroke="#4A2F27" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
        </g>
      )}
      {kind === 'bean' && (
        <g transform="translate(12 12) rotate(-25)">
          <ellipse cx="0" cy="0" rx="8.5" ry="6" fill={color} stroke="#4A2F27" strokeWidth="1.8" />
          <path d="M-5.5 -0.8 Q0 2.5 5.5 0.8" stroke="#FFFBF2" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
        </g>
      )}
      {kind === 'sparkle' && (
        <path
          d="M12 2.5 L14.6 9.4 L21.5 12 L14.6 14.6 L12 21.5 L9.4 14.6 L2.5 12 L9.4 9.4 Z"
          fill={color}
          stroke="#4A2F27"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      )}
      {kind === 'berry' && (
        <g>
          <path d="M8.5 7.5 L12 3.5 L15.5 7.5" fill="#9EB37E" stroke="#4A2F27" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="12" cy="13.5" r="7" fill={color} stroke="#4A2F27" strokeWidth="1.8" />
          <circle cx="9.8" cy="11.4" r="1.7" fill="#FFFBF2" opacity="0.75" />
        </g>
      )}
    </svg>
  );
}
