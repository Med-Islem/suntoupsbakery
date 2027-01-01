import type { DessertId } from './quizData';

export interface SecondaryTraitProfile {
  badgeEn: string;
  noteEn: string;
  badgeAr: string;
  noteAr: string;
}

/**
 * Coherent runner-up blend profiles for all 16 regular desserts.
 * When a user's second-highest scoring dessert has at least 1 point,
 * this adds a subtle, believable nuance without contradicting their primary dessert.
 */
export const SECONDARY_TRAITS: Record<Exclude<DessertId, 17>, SecondaryTraitProfile> = {
  1: {
    badgeEn: 'with a dash of confetti',
    noteEn: 'Your second instinct adds celebratory spark—you quietly hype up small wins before anyone else notices.',
    badgeAr: 'مع رشة احتفال',
    noteAr: 'جانب آخر فيك يلتقط الفرح السريع ويحوّل التفاصيل الصغيرة إلى لحظة تستحق البهجة.',
  },
  2: {
    badgeEn: 'with a shot of espresso',
    noteEn: 'A subtle late-night edge sharpens your taste—you know when to dim the lights and savor the moment.',
    badgeAr: 'مع رشفة إسبريسو',
    noteAr: 'لمسة مسائية أنيقة تمنحك ذوقاً أهدأ وتقديراً عالياً للحظات العميقة.',
  },
  3: {
    badgeEn: 'with a warm-hug finish',
    noteEn: 'Beneath your main vibe runs a gentle caretaker streak—you always double-check that everyone made it home okay.',
    badgeAr: 'مع لمسة حضن دافئ',
    noteAr: 'خلف طابعك الأساسي يختبئ حنان صادق يطمئن على أحبائه دون ضجيج.',
  },
  4: {
    badgeEn: 'with a curated eye',
    noteEn: 'Your runner-up adds crisp detail awareness—you notice crooked frames, color palettes, and tiny finishing touches.',
    badgeAr: 'مع ذوق منسّق',
    noteAr: 'جانبك الثاني ينتبه للتفاصيل الدقيقة وتناسق الألوان واللمسات الأخيرة.',
  },
  5: {
    badgeEn: 'with trusty-buddy roots',
    noteEn: 'You balance everything with rock-solid loyalty—no matter how wild the plot twist, you still show up on time.',
    badgeAr: 'مع وفاء أصيل',
    noteAr: 'يوازن شخصيتك ولاء ثابت يجعل الناس يطمئنون لوجودك في كل ظرف.',
  },
  6: {
    badgeEn: 'with a secret-softie crust',
    noteEn: 'You keep a cool, composed front until the exact right song plays—then your heartfelt side quietly takes over.',
    badgeAr: 'مع قلب رقيق متخفٍّ',
    noteAr: 'تحافظ على هدوئك بالخارج بينما تتأثر بعمق باللحظات الصادقة والأغاني الدافئة.',
  },
  7: {
    badgeEn: 'with a wild-card swirl',
    noteEn: 'Even your neatest plans carry a happy detour—you say yes to the funny side option more often than people expect.',
    badgeAr: 'مع لمسة عفوية مرحة',
    noteAr: 'حتى خططك المرتبة تحمل مساحة لمفاجأة حلوة وانعطافة عفوية مضحكة.',
  },
  8: {
    badgeEn: 'with old-soul layers',
    noteEn: 'Your runner-up adds generous wisdom—friends come to you for grounded perspective and a second helping of comfort.',
    badgeAr: 'مع طبقات حكيمة',
    noteAr: 'تضيف لمستك الثانية حكمة هادئة وكرماً يجعل حديثك ملاذاً مريحاً.',
  },
  9: {
    badgeEn: 'with a daydream cloud',
    noteEn: 'A soft, sleepy streak reminds you to slow the tempo, drift gently, and guard your quiet recharge hours.',
    badgeAr: 'مع غيمة حلم',
    noteAr: 'جانب هادئ يذكّرك بتخفيف الإيقاع وحماية وقت راحتك وأحلام اليقظة.',
  },
  10: {
    badgeEn: 'with calm-boss poise',
    noteEn: 'When things wobble, a steady backup planner kicks in—you handle surprises smoothly with minimal panic.',
    badgeAr: 'مع ثبات القائد الهادئ',
    noteAr: 'عندما تربكك الفوضى، يتدخل جانبك المنظّم ليرتب المشهد بهدوء وثقة.',
  },
  11: {
    badgeEn: 'with a cozy-rebel spark',
    noteEn: 'A blunt, honest undercurrent keeps your sweetness genuine—zero fake vibes, fiercely loyal to your real circle.',
    badgeAr: 'مع شرارة تمرد لطيفة',
    noteAr: 'صراحتك الصادقة تحفظ دفئك حقيقياً، بعيداً عن المجاملة الزائدة.',
  },
  12: {
    badgeEn: 'with morning-sunshine lift',
    noteEn: 'Your secondary streak loves rallying the group—turning vague "we should hang out" texts into real plans.',
    badgeAr: 'مع إشراقة الصباح',
    noteAr: 'يحفزك جانبك الثاني على جمع الأصحاب وتحويل الأفكار السريعة إلى لقاءات جميلة.',
  },
  13: {
    badgeEn: 'with quiet-zen focus',
    noteEn: 'A serene, observant edge helps you stay composed on the outside while quietly playing to win inside.',
    badgeAr: 'مع هدوء وتركيز',
    noteAr: 'يمنحك هذا المزيج سكينة ظاهرية مع تركيز عميق يعرف متى ينطلق.',
  },
  14: {
    badgeEn: 'with sentimental glaze',
    noteEn: 'You hold onto little keepsakes and golden-hour memories longer than anyone else in the group.',
    badgeAr: 'مع لمسة حنين رقيقة',
    noteAr: 'تحتفظ بالذكريات الجميلة واللحظات الدافئة لفترة أطول من غيرك.',
  },
  15: {
    badgeEn: 'with dramatic-layer flair',
    noteEn: 'Every reset feels a little cinematic—you love a theatrical sigh right before fixing your whole week.',
    badgeAr: 'مع لمسة درامية أنيقة',
    noteAr: 'تحب البدايات المنظمة مع تنهيدة سينمائية لطيفة قبل ترتيب أسبوعك.',
  },
  16: {
    badgeEn: 'with side-quest momentum',
    noteEn: 'A cinnamon-sugar impulse nudges you to take the scenic route—ordinary errands rarely stay ordinary with you.',
    badgeAr: 'مع روح المغامرة السريعة',
    noteAr: 'يدفعك جانبك الثاني لاختيار الطريق الأمتع وتحويل المشاوير العادية إلى مغامرة.',
  },
};

export function getSecondaryTrait(
  secondaryId: DessertId | null,
  lang: 'en' | 'ar'
): { badge: string; note: string } | null {
  if (!secondaryId || secondaryId === 17) return null;
  const profile = SECONDARY_TRAITS[secondaryId];
  return {
    badge: lang === 'ar' ? profile.badgeAr : profile.badgeEn,
    note: lang === 'ar' ? profile.noteAr : profile.noteEn,
  };
}
