import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  CHAOTIC_IDLE_WHISPERS,
  FORTUNE_COOKIES,
  MOST_LIKELY_TO,
  PEP_TALKS,
  RECEIPT_EXTRAS,
  SUNTOUP_CHAOTIC_LINES,
  SUNTOUP_QUIZ_LINES,
  getFriendVerdict as getEnFriendVerdict,
  type FriendVerdict,
} from '../data/bakeryExtras';
import {
  BAKING_MESSAGES,
  CHAOTIC_BAKING_MESSAGES,
  CHAOTIC_QUESTIONS,
  DESSERTS,
  IDLE_MASCOT_WHISPERS,
  MASCOT_REACTIONS,
  QUIZ_QUESTIONS,
  type Dessert,
  type DessertId,
  type QuizMode,
  type QuizQuestion,
} from '../data/quizData';
import {
  DRINK_OPTIONS,
  TOPPING_OPTIONS,
  type DrinkOption,
  type ToppingOption,
} from '../components/PairingArt';
import { HAT_OPTIONS, type HatOption } from '../utils/stickerBook';
import {
  AR_BAKING_MESSAGES,
  AR_CHAOTIC_BAKING_MESSAGES,
  AR_CHAOTIC_IDLE_WHISPERS,
  AR_CHAOTIC_PURR_LINES,
  AR_CHAOTIC_QUESTIONS,
  AR_COZY_QUESTIONS,
  AR_DESSERTS,
  AR_DRINK_LABELS,
  AR_FORTUNE_COOKIES,
  AR_HAT_LABELS,
  AR_IDLE_WHISPERS,
  AR_MASCOT_REACTIONS,
  AR_MOST_LIKELY_TO,
  AR_OPTION_LETTERS,
  AR_PEP_TALKS,
  AR_PURR_LINES,
  AR_RECEIPT_EXTRAS,
  AR_SLEEPY_PURR_LINES,
  AR_SUNTOUP_CHAOTIC_LINES,
  AR_SUNTOUP_QUIZ_LINES,
  AR_TOPPING_LABELS,
} from './ar';

export type ThemeMode = 'light' | 'dark';
export type Language = 'en' | 'ar';

const THEME_STORAGE_KEY = 'suntoup-theme-v1';
const LANG_STORAGE_KEY = 'suntoup-lang-v1';

const SOFTIES: DessertId[] = [3, 9, 5, 6, 14];
const CHAOS_CREW: DessertId[] = [1, 7, 12, 16, 17];
const PLANNERS: DessertId[] = [4, 10, 8, 15, 13];
const COZY_MOODY: DessertId[] = [2, 11, 6, 13, 17];

export const EN_UI = {
  pageTitle: 'Suntoup’s Bakery · Dessert Quiz',
  musicOnCozy: 'Cozy music on',
  musicOnLullaby: 'Lullaby on',
  musicOnChaos: 'Chaos music on',
  musicOff: 'Music off',
  musicAriaOn: 'Turn bakery music and sounds off',
  musicAriaOff: 'Turn bakery music and sounds on',
  themeToDark: 'Night mode',
  themeToLight: 'Day mode',
  themeAriaToDark: 'Switch to cozy night dark mode',
  themeAriaToLight: 'Switch to warm day light mode',
  langToggleLabel: 'عربي',
  langToggleAria: 'Switch language to Arabic',
  heroTitle: 'Which Dessert Are You?',
  heroIntroCozy:
    'Sixteen bite-sized questions, zero wrong crumbs — meet the sweet treat that secretly shares your whole personality.',
  heroIntroChaotic:
    'Sixteen delightfully unhinged questions involving ducks, raccoons, and singing toasters. Enter the oven at your own risk.',
  heroIntroSleepy:
    'Warm oven light, quiet stars, and 16 cozy questions to meet your late-night dessert twin.',
  metaQuestions: '16 quick questions',
  metaDesserts: '16 desserts + 1 secret',
  metaDuration: 'About 3 minutes',
  cozyMode: 'Cozy mode',
  chaoticMode: 'Chaotic mode',
  chaoticBanner: '★ CHAOTIC KITCHEN ACTIVE ★',
  challengerLine: (name: string) =>
    `A ${name} challenged you — find out which dessert you are!`,
  ctaCozy: 'Bake my personality!',
  ctaChaotic: 'Unleash the oven!',
  dodgeHint: 'oops, missed me! okay click now',
  crackCookie: 'Crack a cookie',
  stickerBook: (count: number) => `Sticker book (${count}/16)`,
  mascotHintCozy: (name: string) =>
    `Psst: tap the ${name.toLowerCase()} to meet more friends.`,
  mascotHintSleepy: (name: string) =>
    `Shh... the ${name.toLowerCase()} is sleepy. Tap to wake another friend.`,
  mascotHintChaotic: (name: string) =>
    `Hover the ${name.toLowerCase()} to flip it upside down.`,
  footerCozy: 'Baked with Suntoup',
  footerSleepy: 'Sweet dreams with Suntoup',
  footerChaotic: 'Slightly toasted with Suntoup',
  back: 'Back',
  chaoticOrder: '★ CHAOTIC ORDER ★',
  bakingTray: 'Baking tray',
  chaoticBakingTray: 'Chaotic baking tray!',
  ofTotal: (filled: number, total: number) => `${filled} of ${total}`,
  questionCounter: (n: number, total: number) => `Question ${n} of ${total}`,
  trayHint: 'Tap any cookie on the tray for a squish.',
  trayKeyHint: 'Keys 1–4 pick an answer.',
  bakingMaxChaos: '★ MAXIMUM OVEN CHAOS ★',
  bakingTitleCozy: 'Baking your dessert...',
  bakingTitleChaotic: 'Hold on, the oven is panicking...',
  bakingDoneCozy: 'Fresh out of the oven!',
  bakingDoneChaotic: 'It somehow survived!!',
  bakingDoneSub: 'Time to meet your sweet twin.',
  dingCozy: 'Ding!',
  dingChaotic: 'DING!!',
  namePrompt: 'Put your name on the card:',
  namePlaceholder: 'e.g. Maya',
  clearName: 'Clear name',
  postcard: 'Postcard',
  receipt: 'Bakery receipt',
  ribbonDefaultCozy: 'Fresh from the bakery!',
  ribbonDefaultChaotic: 'Fresh chaotic order!',
  ribbonNamedCozy: (name: string) => `Baked for ${name}!`,
  ribbonNamedChaotic: (name: string) => `Chaotic order for ${name}!`,
  cardKickerCozy: 'Which Dessert Are You?',
  cardKickerChaotic: 'Which Dessert Are You? · Chaotic mode',
  chaosStampTop: 'CHAOS',
  chaosStampBottom: 'CERTIFIED',
  tossSprinkles: 'Toss sprinkles',
  takeBite: 'Take a bite',
  takeAnotherBite: (left: number) => `Take another bite (${left} left)`,
  bakeWholeAgain: 'Bake whole again',
  moodBoost: 'Mood boost',
  pairHeading: 'Pair a drink & extra toppings',
  fluffiness: 'Warmth',
  chaosLevel: 'Chaos level',
  bestTimeToEat: 'Best time to eat',
  statSweetness: 'Sweetness',
  statSpice: 'Spice',
  statFluff: 'Fluff',
  statChaos: 'Chaos',
  superpower: 'Superpower',
  weakness: 'Weakness',
  officialOrder: 'Official Bakery Order',
  orderDrink: 'Café Drink',
  orderSong: 'Comfort Song Vibe',
  orderWeather: 'Ideal Weather',
  orderRedFlag: 'Red Flag',
  bestFriend: 'Best dessert friend',
  bakeryRival: 'Bakery rival',
  share: 'Share',
  shared: 'Shared!',
  linkCopied: 'Link copied!',
  preparing: 'Preparing...',
  saveCard: 'Save card',
  saveReceipt: 'Save receipt',
  cardSaved: 'Card saved!',
  receiptSaved: 'Receipt saved!',
  bakingPng: 'Baking PNG...',
  copyResult: 'Copy my result',
  copiedResult: 'Copied result!',
  bakeAgain: 'Bake again',
  seeAllDesserts: 'See all 16 desserts',
  backToWelcome: 'Back to welcome screen',
  receiptCounterCozy: 'COZY COUNTER · ORDER #',
  receiptCounterChaotic: 'CHAOTIC COUNTER · ORDER #',
  receiptUnhinged: '★ EXTRA UNHINGED ORDER ★',
  receiptFor: (name: string) => `FOR: ${name.toUpperCase()}`,
  receiptFree: 'FREE',
  receiptCaught: 'CAUGHT',
  receiptNibbles: (b: number) => `${b}x Sneaky nibble${b > 1 ? 's' : ''}`,
  receiptBestFriend: 'Best friend:',
  receiptRival: 'Bakery rival:',
  receiptNote: 'Note:',
  receiptTotalDue: 'TOTAL DUE',
  receiptScan: 'Scan to bake your twin!',
  compareHeading: 'Compare with a friend',
  compareSub: 'Pick your friend’s dessert!',
  vibeMatch: 'vibe match',
  shareMatch: 'Share match',
  saveMatchPng: 'Save match PNG',
  saved: 'Saved!',
  baking: 'Baking...',
  challengeLink: 'Challenge link',
  displayTitle: 'Bakery Display Case',
  stickersTitle: 'Your Sticker Book',
  displaySub: 'Tap any sweet treat to peek at its profile.',
  stickersSub: (count: number, hasSecret: boolean) =>
    `Collected ${count} of 16 desserts${hasSecret ? ' + the secret waffle!' : ' (+1 secret menu item).'}`,
  tabDisplay: 'Display case',
  tabStickers: (count: number, hasSecret: boolean) =>
    `Sticker book (${count}/16${hasSecret ? ' ★' : ''})`,
  stampProgress: 'Stamp card progress',
  hatShopTitle: 'Suntoup’s Hat Shop',
  hatShopSub: 'Unlock cute chef accessories by collecting desserts!',
  wearing: 'Wearing',
  wear: 'Wear',
  stampsCount: (n: number) => `${n} stamps`,
  nightUnlockReq: 'Night mode finish',
  nightcapBannerTitle: 'Secret Hat Unlocked: Sleepy Nightcap!',
  nightcapBannerSub: 'You finished the quiz in Night mode — Suntoup got a cozy starry cap.',
  nightcapWearNow: 'Put it on!',
  secretRewardBadge: 'Baker’s Secret Unlocked!',
  secretRewardTitle: 'Suntoup’s Golden Whisk Award',
  secretRewardDesc:
    'You baked all 16 regular desserts in the bakery! Official legend status—lifetime warm hugs and virtual sprinkles unlocked.',
  newBadge: 'New!',
  youBadge: 'You!',
  bakedBadge: 'Baked!',
  bakeToUnlock: 'Bake to unlock',
  secretMenuTag: 'SECRET MENU #17',
  secretLockedTitle: '??? Hidden Late-Night Treat',
  secretLockedHint: 'Hint: Finish Chaotic mode with a top-score tie to summon it!',
  yourMatch: '· Your match',
  close: 'Close',
  fortuneBonus: 'Bonus Bakery Treat',
  fortuneDaily: 'Daily Bakery Treat',
  fortuneTitle: 'Fortune Cookie',
  fortuneCrack: 'Crack it open!',
  fortuneLucky: 'Lucky crumbs:',
  fortuneExtra: 'Extra cookie',
  fortuneDone: 'Sweet, thanks!',
  mostLikelyLabel: 'MOST LIKELY TO',
  bakeTreatBtn: 'Bake a treat',
  miniBadge: '10-SECOND BONUS GAME',
  miniTitle: 'Bake a Treat',
  miniIntro:
    'Stir the batter, drop sprinkles, and pull your cookie out of the oven right inside the golden sweet spot!',
  miniRewardPreview: 'Win bonus toppings',
  miniStartBtn: 'Start baking!',
  miniStepLabel: (step: number): string =>
    step === 1 ? 'Step 1 · Stir batter' : step === 2 ? 'Step 2 · Drop sprinkles' : 'Step 3 · Pull at sweet spot',
  miniStirPrompt: 'Tap the bowl to stir!',
  miniStirBtn: 'Stir!',
  miniSprinklePrompt: 'Tap the dough for sprinkles!',
  miniSprinkleBtn: 'Drop sprinkles',
  miniOvenPrompt: 'Pull when the marker hits gold!',
  miniSweetSpot: 'Sweet spot!',
  miniEarly: 'Gooey',
  miniLate: 'Toasty',
  miniPullBtn: 'Pull it out!',
  miniResultGoldenTitle: 'Golden Perfect!',
  miniResultGoldenSub: 'Crisp edges, warm heart — Suntoup gave you a master baker stamp!',
  miniResultEarlyTitle: 'Soft & Gooey!',
  miniResultEarlySub: 'Pulled a hair early, still melt-in-your-mouth adorable. Try again for gold!',
  miniResultLateTitle: 'Extra Toasty!',
  miniResultLateSub: 'A little extra crunch around the edges — still deliciously cozy!',
  miniUnlockedTopping: 'Unlocked:',
  miniGoldenCount: (n: number) => `Golden cookies baked: ${n}`,
  miniPlayAgain: 'Bake another',
  miniDoneBtn: 'Sweet!',
  bonusToppingLockedHint: 'Play Bake a Treat',
  inAppTitle: 'Open in your browser',
  inAppBodyAndroid:
    'Opening your default browser so your card downloads smoothly! If nothing happened, tap the button below.',
  inAppBodyIos:
    'Messenger’s built-in browser blocks card downloads. Open this exact card in Safari to save it with everything intact!',
  inAppBodyGeneric:
    'This in-app browser can block card downloads. Open your exact card in your main browser to save it!',
  inAppTipIos: 'Tip: tap ••• in the corner → Open in external browser / Safari.',
  inAppTipGeneric: 'Tip: tap ••• in the corner → Open in browser.',
  inAppOpenBtn: 'Open in browser',
  inAppCopyBtn: 'Copy my card link',
  inAppCopied: 'Card link copied!',
  inAppTryAnyway: 'Try downloading here anyway',
  readyToDownloadTitle: 'Your card is ready to save!',
  readyToDownloadBtn: 'Download card',
  customizePairingBtn: 'Drink & toppings',
  hintBadgePrefix: 'Blend:',
};

export const AR_UI: typeof EN_UI = {
  pageTitle: 'مخبز سانتوب · أي حلوى أنت؟',
  musicOnCozy: 'الموسيقى شغالة',
  musicOnLullaby: 'التهويدة شغالة',
  musicOnChaos: 'موسيقى الفوضى',
  musicOff: 'الموسيقى مطفأة',
  musicAriaOn: 'إيقاف موسيقى وأصوات المخبز',
  musicAriaOff: 'تشغيل موسيقى وأصوات المخبز',
  themeToDark: 'وضع الليل',
  themeToLight: 'وضع النهار',
  themeAriaToDark: 'التبديل إلى الوضع الليلي اللطيف',
  themeAriaToLight: 'التبديل إلى الوضع النهاري الدافئ',
  langToggleLabel: 'EN',
  langToggleAria: 'Switch language to English',
  heroTitle: 'أي حلوى تشبه شخصيتك؟',
  heroIntroCozy:
    'ستة عشر سؤالاً خفيفاً بلا إجابات خاطئة — اكتشف أي حلوى دافئة تشبه شخصيتك سراً.',
  heroIntroChaotic:
    'ستة عشر سؤالاً مضحكاً ومجنوناً قليلاً عن البطّ والراكون والمحامص المغنية. ادخل الفرن على مسؤوليتك!',
  heroIntroSleepy:
    'ضوء فرن دافئ ونجوم هادئة — 16 سؤالاً لطيفاً لتلتقي بتوأمك الحلو آخر الليل.',
  metaQuestions: '16 سؤالاً سريعاً',
  metaDesserts: '16 حلوى + 1 سرية',
  metaDuration: 'حوالي 3 دقائق',
  cozyMode: 'الوضع الدافئ',
  chaoticMode: 'الوضع الفوضوي',
  chaoticBanner: '★ المطبخ الفوضوي نشط ★',
  challengerLine: (name: string) =>
    `تحدّاك ${name} — اكتشف أي حلوى تشبه شخصيتك!`,
  ctaCozy: 'اخبز شخصيتي!',
  ctaChaotic: 'أطلق الفرن!',
  dodgeHint: 'أوبس، أفلتّ منك! اضغط الآن',
  crackCookie: 'افتح بسكويتة الحظ',
  stickerBook: (count: number) => `دفتر الملصقات (${count}/16)`,
  mascotHintCozy: (name: string) => `همسة: اضغط على ${name} لتتعرف على أصدقاء جدد.`,
  mascotHintSleepy: (name: string) => `هشش... ${name} نعسان. اضغط لإيقاظ صديق آخر.`,
  mascotHintChaotic: (name: string) => `مرّر فوق ${name} لقلبه رأساً على عقب.`,
  footerCozy: 'مخبوز بحب مع سانتوب',
  footerSleepy: 'أحلام سعيدة مع سانتوب',
  footerChaotic: 'محمّص قليلاً مع سانتوب',
  back: 'رجوع',
  chaoticOrder: '★ طلب فوضوي ★',
  bakingTray: 'صينية الخبز',
  chaoticBakingTray: 'صينية الفوضى!',
  ofTotal: (filled: number, total: number) => `${filled} من ${total}`,
  questionCounter: (n: number, total: number) => `السؤال ${n} من ${total}`,
  trayHint: 'اضغط على أي كوكيز في الصينية لتعجنها.',
  trayKeyHint: 'الأزرار 1–4 للاختيار.',
  bakingMaxChaos: '★ أقصى فوضى في الفرن ★',
  bakingTitleCozy: 'نخبز حلوتك الآن...',
  bakingTitleChaotic: 'انتظر... الفرن في حالة ذعر!',
  bakingDoneCozy: 'طازجة من الفرن!',
  bakingDoneChaotic: 'نجت بأعجوبة!!',
  bakingDoneSub: 'حان وقت لقاء توأمك الحلو.',
  dingCozy: 'تِنّ!',
  dingChaotic: 'تِنّ!!',
  namePrompt: 'اكتب اسمك على البطاقة:',
  namePlaceholder: 'مثال: سارة',
  clearName: 'مسح الاسم',
  postcard: 'البطاقة البريدية',
  receipt: 'فاتورة المخبز',
  ribbonDefaultCozy: 'طازجة من المخبز!',
  ribbonDefaultChaotic: 'طلب فوضوي طازج!',
  ribbonNamedCozy: (name: string) => `مخبوزة خصيصاً لـ ${name}!`,
  ribbonNamedChaotic: (name: string) => `طلب فوضوي لـ ${name}!`,
  cardKickerCozy: 'أي حلوى أنت؟',
  cardKickerChaotic: 'أي حلوى أنت؟ · الوضع الفوضوي',
  chaosStampTop: 'فوضى',
  chaosStampBottom: 'معتمدة',
  tossSprinkles: 'ارمِ رشات ملونة',
  takeBite: 'خذ قضمة',
  takeAnotherBite: (left: number) => `خذ قضمة أخرى (تبقّى ${left})`,
  bakeWholeAgain: 'أعد خبزها كاملة',
  moodBoost: 'دفعة لطافة',
  pairHeading: 'أضف مشروباً وإضافات لطيفة',
  fluffiness: 'الدفء',
  chaosLevel: 'مستوى الفوضى',
  bestTimeToEat: 'أفضل وقت للأكل',
  statSweetness: 'الحلاوة',
  statSpice: 'البهار',
  statFluff: 'النعومة',
  statChaos: 'الفوضى',
  superpower: 'القوة الخارقة',
  weakness: 'نقطة الضعف',
  officialOrder: 'طلب المخبز الرسمي',
  orderDrink: 'مشروب المقهى',
  orderSong: 'جو الأغنية المفضلة',
  orderWeather: 'الطقس المثالي',
  orderRedFlag: 'العلامة الحمراء',
  bestFriend: 'أقرب صديق حلو',
  bakeryRival: 'منافس المخبز',
  share: 'مشاركة',
  shared: 'تمت المشاركة!',
  linkCopied: 'تم نسخ الرابط!',
  preparing: 'جارٍ التجهيز...',
  saveCard: 'حفظ البطاقة',
  saveReceipt: 'حفظ الفاتورة',
  cardSaved: 'حُفظت البطاقة!',
  receiptSaved: 'حُفظت الفاتورة!',
  bakingPng: 'جارٍ التجهيز...',
  copyResult: 'نسخ النتيجة',
  copiedResult: 'تم النسخ!',
  bakeAgain: 'أعد الاختبار',
  seeAllDesserts: 'شاهد جميع الـ16 حلوى',
  backToWelcome: 'العودة للصفحة الرئيسية',
  receiptCounterCozy: 'الركن الدافئ · طلب رقم #',
  receiptCounterChaotic: 'الركن الفوضوي · طلب رقم #',
  receiptUnhinged: '★ طلب مجنون إضافي ★',
  receiptFor: (name: string) => `باسم: ${name}`,
  receiptFree: 'مجاناً',
  receiptCaught: 'انكشفت',
  receiptNibbles: (b: number) => `${b}× قضمة سرية`,
  receiptBestFriend: 'أفضل صديق:',
  receiptRival: 'منافس المخبز:',
  receiptNote: 'ملاحظة:',
  receiptTotalDue: 'الإجمالي المطلوب',
  receiptScan: 'امسح الكود لتخبز توأمك!',
  compareHeading: 'قارن مع صديق',
  compareSub: 'اختر حلوى صديقك!',
  vibeMatch: 'توافق الطاقة',
  shareMatch: 'مشاركة التوافق',
  saveMatchPng: 'حفظ صورة التوافق',
  saved: 'تم الحفظ!',
  baking: 'جارٍ الخبز...',
  challengeLink: 'رابط التحدي',
  displayTitle: 'واجهة المخبز',
  stickersTitle: 'دفتر الملصقات',
  displaySub: 'اضغط على أي حلوى لتقرأ بطاقتها.',
  stickersSub: (count: number, hasSecret: boolean) =>
    `جمعت ${count} من 16 حلوى${hasSecret ? ' + الوافل السري!' : ' (+1 حلوى سرية).'}`,
  tabDisplay: 'واجهة العرض',
  tabStickers: (count: number, hasSecret: boolean) =>
    `الملصقات (${count}/16${hasSecret ? ' ★' : ''})`,
  stampProgress: 'تقدّم بطاقة الأختام',
  hatShopTitle: 'متجر قبعات سانتوب',
  hatShopSub: 'افتح إكسسوارات الشيف اللطيفة بجمع الحلويات!',
  wearing: 'مُرتداة',
  wear: 'ارتداء',
  stampsCount: (n: number) => `${n} أختام`,
  nightUnlockReq: 'أنهِ الاختبار ليلاً',
  nightcapBannerTitle: 'انفتحت قبعة سرية: طاقية النوم!',
  nightcapBannerSub: 'أنهيت الاختبار في الوضع الليلي — حصل سانتوب على طاقية نجوم دافئة.',
  nightcapWearNow: 'ألبسها الآن!',
  secretRewardBadge: 'انفتحت جائزة الخباز!',
  secretRewardTitle: 'جائزة الخفّاقة الذهبية من سانتوب',
  secretRewardDesc:
    'خبزت جميع الحلويات الـ16 في المخبز! أصبحت أسطورة رسمية مع رصيد لا نهائي من الرشات الملونة والأحضان الدافئة.',
  newBadge: 'جديد!',
  youBadge: 'أنت!',
  bakedBadge: 'مخبوزة!',
  bakeToUnlock: 'اخبز لتفتحها',
  secretMenuTag: 'القائمة السرية #17',
  secretLockedTitle: '؟؟؟ حلوى منتصف الليل المخفية',
  secretLockedHint: 'تلميح: أنهِ الوضع الفوضوي بتعادل في أعلى نتيجة لتظهر لك!',
  yourMatch: '· نتيجتك',
  close: 'إغلاق',
  fortuneBonus: 'مفاجأة إضافية من المخبز',
  fortuneDaily: 'رسالة المخبز اليومية',
  fortuneTitle: 'بسكويتة الحظ',
  fortuneCrack: 'افتحها الآن!',
  fortuneLucky: 'أرقام الفتات المحظوظة:',
  fortuneExtra: 'بسكويتة أخرى',
  fortuneDone: 'يا حلوها، شكراً!',
  mostLikelyLabel: 'الأكثر احتمالاً أن',
  bakeTreatBtn: 'اخبز كوكيز',
  miniBadge: 'لعبة إضافية · 10 ثوانٍ',
  miniTitle: 'اخبز حلوى!',
  miniIntro:
    'قلّب العجين، انثر الرشات الملونة، واسحب الكوكيز من الفرن تماماً عند المنطقة الذهبية!',
  miniRewardPreview: 'اربح إضافات مميزة',
  miniStartBtn: 'ابدأ الخبز!',
  miniStepLabel: (step: number) =>
    step === 1 ? 'الخطوة 1 · قلّب العجين' : step === 2 ? 'الخطوة 2 · انثر الرشات' : 'الخطوة 3 · المنطقة الذهبية',
  miniStirPrompt: 'اضغط على الوعاء للتقليب!',
  miniStirBtn: 'قلّب!',
  miniSprinklePrompt: 'اضغط على العجين للرشات!',
  miniSprinkleBtn: 'انثر رشات',
  miniOvenPrompt: 'اسحبها عند اللون الذهبي!',
  miniSweetSpot: 'اللحظة الذهبية!',
  miniEarly: 'طرية',
  miniLate: 'محمّصة',
  miniPullBtn: 'اسحبها الآن!',
  miniResultGoldenTitle: 'ذهبية مثالية!',
  miniResultGoldenSub: 'أطراف مقرمشة وقلب دافئ — سانتوب منحك ختم الخباز الذهبي!',
  miniResultEarlyTitle: 'طرية ولذيذة!',
  miniResultEarlySub: 'سحبتها أبكر قليلاً لكنها تذوب بالفم. جرّب مرة ثانية للذهبية!',
  miniResultLateTitle: 'محمّصة زيادة!',
  miniResultLateSub: 'قرمشة إضافية لطيفة — وما زالت دافئة وشهيّة!',
  miniUnlockedTopping: 'انفتحت إضافة:',
  miniGoldenCount: (n: number) => `الكوكيز الذهبية المخبوزة: ${n}`,
  miniPlayAgain: 'اخبز واحدة أخرى',
  miniDoneBtn: 'يا سلام!',
  bonusToppingLockedHint: 'العب اخبز كوكيز',
  inAppTitle: 'افتحها في المتصفح',
  inAppBodyAndroid:
    'جاري فتح متصفحك الافتراضي لتحميل البطاقة بسهولة! إذا لم يُفتح تلقائياً، اضغط الزر بالأسفل.',
  inAppBodyIos:
    'متصفح ماسنجر يمنع تحميل الصور. افتح هذه البطاقة نفسها في Safari لحفظها كما هي!',
  inAppBodyGeneric:
    'هذا المتصفح الداخلي قد يمنع التحميل. افتح بطاقتك في متصفحك الأساسي لحفظها!',
  inAppTipIos: 'تلميح: اضغط ••• في الزاوية ← فتح في المتصفح الخارجي / Safari.',
  inAppTipGeneric: 'تلميح: اضغط ••• في الزاوية ← فتح في المتصفح.',
  inAppOpenBtn: 'فتح في المتصفح',
  inAppCopyBtn: 'نسخ رابط بطاقتي',
  inAppCopied: 'تم نسخ رابط البطاقة!',
  inAppTryAnyway: 'جرّب التحميل هنا على أي حال',
  readyToDownloadTitle: 'بطاقتك جاهزة للحفظ!',
  readyToDownloadBtn: 'تحميل البطاقة',
  customizePairingBtn: 'مشروب وإضافات',
  hintBadgePrefix: 'لمسة:',
};

function getArFriendVerdict(myId: DessertId, friendId: DessertId): FriendVerdict {
  const me = { ...DESSERTS[myId], ...AR_DESSERTS[myId] };
  const them = { ...DESSERTS[friendId], ...AR_DESSERTS[friendId] };

  if (myId === friendId) {
    return {
      badge: 'توأم مخبوز مرتين',
      score: 99,
      line: `اثنان من ${me.name} في مطبخ واحد؟ مستوى خطير من الأفكار المشتركة والنكات التي يفهمها الطرفان فوراً.`,
    };
  }
  if (DESSERTS[myId].bestFriendId === friendId) {
    return {
      badge: 'توأم روح رسمي بالمخبز',
      score: 100,
      line: `${me.name} + ${them.name} ينتميان لنفس الطبق! ضحك تلقائي، تقاسم مثالي للسناك، وصفر صمت محرج.`,
    };
  }
  if (DESSERTS[myId].rivalId === friendId) {
    return {
      badge: 'خصوم فوضويون أحباب',
      score: 68,
      line: `${me.name} + ${them.name}: 12% هدوء، 100% دراما، ومع ذلك لا يفترقان. تمزحان مع بعضكما من شدة المحبة.`,
    };
  }
  const pairKey = [myId, friendId].sort((a, b) => a - b).join('-');
  const hash = (myId * 17 + friendId * 31) % 21;
  if (CHAOS_CREW.includes(myId) && CHAOS_CREW.includes(friendId)) {
    return {
      badge: 'فريق إعصار الرشات',
      score: 86 + (hash % 11),
      line: `طلعة قهوة سريعة مع ${them.name} تتحول لمغامرة ثلاث ساعات. لا أحد يتذكر من بدأ الضحك أولاً.`,
    };
  }
  if (SOFTIES.includes(myId) && SOFTIES.includes(friendId)) {
    return {
      badge: 'أصدقاء قلعة البطانيات',
      score: 88 + (hash % 10),
      line: `الجلوس مع ${them.name} يشبه الجوارب الدافئة والتفاهم الهادئ. ثنائي راحة 10 من 10.`,
    };
  }
  if (PLANNERS.includes(myId) && PLANNERS.includes(friendId)) {
    return {
      badge: 'لجنة الفطور النخبوية',
      score: 84 + (hash % 12),
      line: `أنت و${them.name} متفقان أصلاً على القائمة والوقت والمقهى الاحتياطي. ثنائي سلس ولا يُوقف.`,
    };
  }
  if (COZY_MOODY.includes(myId) && COZY_MOODY.includes(friendId)) {
    return {
      badge: 'نادي سهرات الموسيقى',
      score: 85 + (hash % 12),
      line: `أنت و${them.name} تتخطيان المجاملات وتدخلان فوراً في السوالف العميقة والهودي المريح وأطيب سناك.`,
    };
  }
  const chaosMeetsPlanner =
    (CHAOS_CREW.includes(myId) && PLANNERS.includes(friendId)) ||
    (PLANNERS.includes(myId) && CHAOS_CREW.includes(friendId));
  if (chaosMeetsPlanner) {
    return {
      badge: 'شراكة منعطفات مثيرة',
      score: 79 + (hash % 14),
      line: `أحدكما يحضر الجدول المغلّف والآخر يحضر الزينة والطرق المختصرة. وتنجح الرحلة بشكل عجيب!`,
    };
  }
  const fallback = [
    `تباين حلو! ${me.name} يجلب البريق بينما يحافظ ${them.name} على التوازن واللذاذة.`,
    'توازن مدهش — معاً تفوزان في ليلة الأسئلة وتتقاسمان آخر قطعة حلوى بعدل.',
    `تتبادلان الأدوار كل أسبوع مع ${them.name}: واحد يخطط للفوضى والآخر يجلب السناك بهدوء.`,
  ];
  return {
    badge: 'ثنائي مخبز ذهبي',
    score: 80 + ((pairKey.charCodeAt(0) + hash) % 15),
    line: fallback[(myId + friendId) % 3],
  };
}

interface AppPreferencesValue {
  theme: ThemeMode;
  isDark: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  lang: Language;
  isRtl: boolean;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: typeof EN_UI;
  optionLetters: string[];
  getDessert: (id: DessertId) => Dessert;
  getQuestions: (mode: QuizMode) => QuizQuestion[];
  getMascotReaction: (id: DessertId) => string;
  getIdleWhispers: (chaotic: boolean) => string[];
  getSuntoupLines: (chaotic: boolean) => string[];
  getPurrLines: (chaotic: boolean, sleepy?: boolean) => string[];
  getBakingMessages: (chaotic: boolean) => string[];
  getPepTalks: (id: DessertId) => [string, string, string];
  getMostLikelyTo: (id: DessertId) => string;
  getReceiptExtras: (id: DessertId) => { lineItem: string; totalLine: string; orderNote: string };
  getFortuneCookies: () => string[];
  getFriendVerdict: (myId: DessertId, friendId: DessertId) => FriendVerdict;
  getDrinkOptions: () => DrinkOption[];
  getToppingOptions: () => ToppingOption[];
  getHatOptions: () => HatOption[];
}

const AppPreferencesContext = createContext<AppPreferencesValue | null>(null);

function loadInitialTheme(): ThemeMode {
  try {
    const param = new URLSearchParams(window.location.search).get('theme');
    if (param === 'dark' || param === 'light') return param;
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function loadInitialLang(): Language {
  try {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'ar' || param === 'en') return param;
    return window.localStorage.getItem(LANG_STORAGE_KEY) === 'ar' ? 'ar' : 'en';
  } catch {
    return 'en';
  }
}

export function AppPreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(loadInitialTheme);
  const [lang, setLangState] = useState<Language>(loadInitialLang);

  const isDark = theme === 'dark';
  const isRtl = lang === 'ar';

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors cleanly
    }
  }, [theme, isDark]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = isRtl ? 'rtl' : 'ltr';
    document.title = lang === 'ar' ? AR_UI.pageTitle : EN_UI.pageTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors cleanly
    }
  }, [lang, isRtl]);

  const setTheme = useCallback((next: ThemeMode) => setThemeState(next), []);
  const toggleTheme = useCallback(
    () => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark')),
    []
  );
  const setLang = useCallback((next: Language) => setLangState(next), []);
  const toggleLang = useCallback(
    () => setLangState((prev) => (prev === 'ar' ? 'en' : 'ar')),
    []
  );

  const value = useMemo<AppPreferencesValue>(() => {
    const t = isRtl ? AR_UI : EN_UI;
    return {
      theme,
      isDark,
      setTheme,
      toggleTheme,
      lang,
      isRtl,
      setLang,
      toggleLang,
      t,
      optionLetters: isRtl ? AR_OPTION_LETTERS : ['A', 'B', 'C', 'D'],
      getDessert: (id: DessertId) => {
        const base = DESSERTS[id];
        if (!isRtl) return base;
        return { ...base, ...AR_DESSERTS[id] };
      },
      getQuestions: (mode: QuizMode) => {
        if (isRtl) return mode === 'chaotic' ? AR_CHAOTIC_QUESTIONS : AR_COZY_QUESTIONS;
        return mode === 'chaotic' ? CHAOTIC_QUESTIONS : QUIZ_QUESTIONS;
      },
      getMascotReaction: (id: DessertId) =>
        isRtl ? AR_MASCOT_REACTIONS[id] : MASCOT_REACTIONS[id],
      getIdleWhispers: (chaotic: boolean) => {
        if (isRtl) return chaotic ? AR_CHAOTIC_IDLE_WHISPERS : AR_IDLE_WHISPERS;
        return chaotic ? CHAOTIC_IDLE_WHISPERS : IDLE_MASCOT_WHISPERS;
      },
      getSuntoupLines: (chaotic: boolean) => {
        if (isRtl) return chaotic ? AR_SUNTOUP_CHAOTIC_LINES : AR_SUNTOUP_QUIZ_LINES;
        return chaotic ? SUNTOUP_CHAOTIC_LINES : SUNTOUP_QUIZ_LINES;
      },
      getPurrLines: (chaotic: boolean, sleepy = false) => {
        if (chaotic) {
          return isRtl
            ? AR_CHAOTIC_PURR_LINES
            : ['AHAHA HELP!!', 'meow!! (screaming)', 'FLOUR EVERYWHERE', '900° IS TOTALLY FINE'];
        }
        if (sleepy) {
          return isRtl
            ? AR_SLEEPY_PURR_LINES
            : ['zzz... warm oven...', 'five more mins... — Suntoup', 'sweet dreams!', 'meow (yawn)...'];
        }
        return isRtl
          ? AR_PURR_LINES
          : ['purr!', 'meow! — Suntoup', 'kneading dough...', 'warm & cozy!'];
      },
      getBakingMessages: (chaotic: boolean) => {
        if (isRtl) return chaotic ? AR_CHAOTIC_BAKING_MESSAGES : AR_BAKING_MESSAGES;
        return chaotic ? CHAOTIC_BAKING_MESSAGES : BAKING_MESSAGES;
      },
      getPepTalks: (id: DessertId) => (isRtl ? AR_PEP_TALKS[id] : PEP_TALKS[id]),
      getMostLikelyTo: (id: DessertId) => (isRtl ? AR_MOST_LIKELY_TO[id] : MOST_LIKELY_TO[id]),
      getReceiptExtras: (id: DessertId) => (isRtl ? AR_RECEIPT_EXTRAS[id] : RECEIPT_EXTRAS[id]),
      getFortuneCookies: () => (isRtl ? AR_FORTUNE_COOKIES : FORTUNE_COOKIES),
      getFriendVerdict: (myId: DessertId, friendId: DessertId) =>
        isRtl ? getArFriendVerdict(myId, friendId) : getEnFriendVerdict(myId, friendId),
      getDrinkOptions: () =>
        isRtl
          ? DRINK_OPTIONS.map((opt) => ({ ...opt, ...AR_DRINK_LABELS[opt.id] }))
          : DRINK_OPTIONS,
      getToppingOptions: () =>
        isRtl
          ? TOPPING_OPTIONS.map((opt) => ({ ...opt, ...AR_TOPPING_LABELS[opt.id] }))
          : TOPPING_OPTIONS,
      getHatOptions: () =>
        isRtl
          ? HAT_OPTIONS.map((opt) => ({ ...opt, ...AR_HAT_LABELS[opt.id] }))
          : HAT_OPTIONS,
    };
  }, [theme, isDark, setTheme, toggleTheme, lang, isRtl, setLang, toggleLang]);

  return (
    <AppPreferencesContext.Provider value={value}>
      {children}
    </AppPreferencesContext.Provider>
  );
}

export function useAppPreferences(): AppPreferencesValue {
  const ctx = useContext(AppPreferencesContext);
  if (!ctx) {
    throw new Error('useAppPreferences must be used within AppPreferencesProvider');
  }
  return ctx;
}
