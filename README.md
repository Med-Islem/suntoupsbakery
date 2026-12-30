# Which Dessert Are You?

A silly, cute, and fluffy 15-question personality quiz that matches you with one of 12 hand-crafted SVG desserts.

## What's Inside

- **Welcome screen** with a bouncing, blinking dessert mascot, falling sprinkles, Cozy vs. Chaotic mode switcher, and returning-visitor Sticker book shortcut.
- **15 shuffled questions** in both **Cozy** and **Chaotic** modes, with a baking-tray cookie progress bar (cookies are squishy!), peeking reacting mascot, occasional Suntoup guest cameos, Back button, heart bursts, and keyboard shortcuts (`1`–`4` to pick, `Backspace` to go back).
- **Baking screen** featuring a wobbling retro oven, steam puffs, rotating messages, and a cheerful *"Ding!"*.
- **12 dessert-themed results** with bespoke colors, patterns, and corner motifs, plus:
  - **Postcard & Bakery receipt** switchable views with transparent-margin PNG downloads and optional name banner.
  - **Toss sprinkles**, realistic **Take a bite** cross-sections with crumbs and reacting faces, and **Mood boost** pep talks.
  - **Compare with a friend** compatibility verdicts for any pair of desserts.
  - **Display case & collectible Sticker book** saved in your browser (`localStorage`), with Suntoup's Golden Whisk Award at 12/12.
- **Optional cozy audio**: gentle built-in café music (Cozy and Chaotic loops) and tiny sound effects via the Web Audio API—starts muted by default with zero external audio files.
- **Comfort & accessibility**: warm cream/vanilla/caramel/cocoa palette (no pure white or pure black), Fredoka + Nunito fonts, text at least 16 px, responsive from 360 px to desktop, visible focus rings, and full `prefers-reduced-motion` support.

## Customizing

- **Questions, results & scoring:** `src/data/quizData.ts`
- **Dessert card themes:** `src/data/dessertThemes.ts`
- **Pep talks, receipt lines & friend verdicts:** `src/data/bakeryExtras.ts`
- **Share card URL:** Set `SHARE_SITE_URL` in `src/utils/exportResultCard.ts` (for example, `'whichdessert.com'`) to stamp your live link neatly on downloaded Postcard and Bakery Receipt PNGs.

## Privacy

Everything runs right in your browser—no accounts, no backend, no database, and no personal data collected. Unlocked Sticker book stamps are stored locally in `localStorage`.

---
© 2026 M&M · Baked with Suntoup
