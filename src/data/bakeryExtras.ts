import { DESSERTS, type DessertId } from './quizData';

/**
 * 3 silly, cozy pep talks for every dessert (36 total!)
 */
export const PEP_TALKS: Record<DessertId, [string, string, string]> = {
  1: [
    'Even tiny cupcakes steal the whole birthday table!',
    'You are legally allowed to celebrate finishing one email.',
    'Go sparkle aggressively at the nearest mirror.',
  ],
  2: [
    'Rest is productive—even espresso needs a moment to brew.',
    'You look mysterious and brilliant even in fuzzy socks.',
    'Sip something warm. The drama can wait 10 minutes.',
  ],
  3: [
    'Reminder: you are the cozy blanket in someone’s week.',
    'You deserve the softest pillow and zero unanswered texts.',
    'It is okay to say no and stay warm inside your swirl.',
  ],
  4: [
    'Done and cute beats stressed and perfect every single time.',
    'Your attention to detail makes the world noticeably prettier.',
    'Even a tiny crack just shows how delicate your craft is.',
  ],
  5: [
    'You are the reliable friend everyone secretly brags about.',
    'Never doubt the power of showing up warm and golden.',
    'Take a break—you already helped everyone else first.',
  ],
  6: [
    'Being soft on the inside is actually your coolest feature.',
    'You do not have to act unbothered to stay iconic.',
    'Crack the tough shell gently—good things are underneath.',
  ],
  7: [
    'Forgetting the plan just leaves room for a funnier story!',
    'Your laugh literally fixes the mood of any room.',
    'Keys are temporary. Immaculate vibes are forever.',
  ],
  8: [
    'Every layer you survived made you twice as wise.',
    'You hold people together like warm honey holds phyllo.',
    'Pour yourself some tea—you have earned a quiet hour.',
  ],
  9: [
    'Daydreaming counts as creative research. Keep floating.',
    'Slow, squishy progress is still lovely progress.',
    'Drink some water and claim the sunniest blanket spot.',
  ],
  10: [
    'You are holding way more together than people realize.',
    'Delegate one tiny thing today and relax like a boss.',
    'Your calm brain is honestly a whole superpower.',
  ],
  11: [
    'You do not have to pretend to be vanilla for anybody.',
    'The corner piece is the best piece—and that is you.',
    'Put your headphones on. You are doing way better than you think.',
  ],
  12: [
    'Your optimism is contagious in the very best way.',
    'Stack one small win today—syrup comes right after.',
    'Thank you for being everybody’s favourite morning hype person.',
  ],
  13: [
    'Keep sipping your tea calmly while quietly winning at life.',
    'Peaceful energy and competitive spirit make a lethal combo.',
    'Even a rainy afternoon looks like studio art with you in it.',
  ],
  14: [
    'Romanticize the tiny stuff—it is honestly your best magic.',
    'Soft hearts survive the loudest days and still smell like berries.',
    'Save room in your camera roll for another pretty sky today.',
  ],
  15: [
    'A dramatic sigh resets the soul. Take one, then shine.',
    'You are flaky only in the delicious layered French way.',
    'Sunday-reset energy works on Tuesdays too, promise.',
  ],
  16: [
    'Every boring errand deserves a cinnamon-sugar detour.',
    'Your chaotic warmth turns strangers into instant friends.',
    'Follow the good vibes—and maybe grab extra dipping cocoa.',
  ],
  17: [
    'Secret Menu status: rare, starry, and totally impossible to copy.',
    'Your midnight ideas are somehow always your best ideas.',
    'Keep glowing like a warm waffle light at 2 AM.',
  ],
};

/**
 * Cozy daily bakery fortunes for the crack-a-cookie modal on WelcomeScreen.
 */
export const FORTUNE_COOKIES: string[] = [
  'A tiny snack break today will fix 73% of your mood.',
  'Someone secretly thinks your laugh is the best sound in the room.',
  'An unexpected detour this week leads straight to something sweet.',
  'You are allowed to take the warm corner piece for yourself today.',
  'A cozy song you forgot about is about to find you again.',
  'Drink some water and pretend you live above a sunny French bakery.',
  'Your patience is quietly paying off—golden layers take time.',
  'Text that one friend a silly meme. They really need it today.',
  'Good lighting and crisp socks are already on your side tomorrow.',
  'Stop worrying about the mess—even flour clouds look pretty in sunbeams.',
  'A random compliment you gave someone is still living rent-free in their smile.',
  'Trust the recipe, even if the batter looks weird right now.',
  'Tonight is officially rated 10/10 for pajamas and zero emails.',
  'You are about to remember something small that makes you grin out loud.',
  'Two good things are warming up in the oven just for you.',
  'Take the scenic route home—something cute is waiting on the corner.',
  'Your instincts are sharp today. Pick the bold sprinkle.',
  'Rest is an ingredient, not a shortcut. Let yourself rise.',
];

/**
 * Playful whispers when Suntoup sneaks into the quiz.
 */
export const SUNTOUP_QUIZ_LINES: string[] = [
  'psst... pick the snack one',
  'don’t tell the oven i’m here',
  'batting at a stray sprinkle!',
  'holding the secret whisk',
  'meow! great taste so far',
];

/**
 * Slightly panicking, unhinged Suntoup whispers during Chaotic mode.
 */
export const SUNTOUP_CHAOTIC_LINES: string[] = [
  'WHO SET THE OVEN TO 900°?!',
  'i dropped the whisk in the flour',
  'no thoughts. only sprinkles.',
  'the toaster started singing!!',
  'my hat is crooked & i refuse to fix it',
  'ALERT: raccoon spotted in the pantry',
  'psst... pick the most unhinged one',
];

/**
 * Energetic idle whispers for the peeking dessert in Chaotic mode.
 */
export const CHAOTIC_IDLE_WHISPERS: string[] = [
  'pick fast before the duck wakes up!',
  'zero rules in this kitchen!!',
  'ooooh, spicy choice incoming...',
  'wait did you hear a spatula fly?',
  'trust your chaotic gut!',
  'i bet the frosting is watching us.',
];

/**
 * Playful receipt lines unique to each dessert.
 */
export const RECEIPT_EXTRAS: Record<
  DessertId,
  { lineItem: string; totalLine: string; orderNote: string }
> = {
  1: {
    lineItem: 'Emergency confetti refill',
    totalLine: '1 celebration & 42 sparkles',
    orderNote: 'Handle gently—too cheerful.',
  },
  2: {
    lineItem: 'Double espresso & velvet sigh',
    totalLine: '1 nap & 2 poetic thoughts',
    orderNote: 'Best served with rainy windows.',
  },
  3: {
    lineItem: 'Warm blanket hug (extra swirl)',
    totalLine: '1 big hug & zero regrets',
    orderNote: 'May cause instant comfort.',
  },
  4: {
    lineItem: 'Colour-coded tiny fork',
    totalLine: '100% polish & 1 tiny gasp',
    orderNote: 'Do not smudge the frosting.',
  },
  5: {
    lineItem: 'Emergency friend check-in',
    totalLine: '1 warm cookie & pure loyalty',
    orderNote: 'Fresh off the trusty rack.',
  },
  6: {
    lineItem: 'Dramatic caramel spoon tap',
    totalLine: '1 cool mask & 1 soft heart',
    orderNote: 'Secretly cries at cartoons.',
  },
  7: {
    lineItem: 'Side-quest snack detour',
    totalLine: '12% chill & 100% story time',
    orderNote: 'Check under the couch for keys.',
  },
  8: {
    lineItem: 'Forty layers of wise advice',
    totalLine: '1 teacup & 3 extra takeout boxes',
    orderNote: 'Feed the whole neighbourhood.',
  },
  9: {
    lineItem: 'Sunbeam nap reservation',
    totalLine: '1 pink cloud & 0 deadlines',
    orderNote: 'Please whisper gently.',
  },
  10: {
    lineItem: 'Laminated crisis plan',
    totalLine: '1 steady vibe & 0 panic',
    orderNote: 'Everything is backed up twice.',
  },
  11: {
    lineItem: 'Oversized hoodie & bassline',
    totalLine: '1 honest opinion & 1 big heart',
    orderNote: 'Premium corner piece energy.',
  },
  12: {
    lineItem: 'Sunrise pep talk (double syrup)',
    totalLine: '1 brunch & 3 cheering fans',
    orderNote: 'Golden stack energy included.',
  },
  13: {
    lineItem: 'Quiet tea & Mario Kart crown',
    totalLine: '1 calm sip & 1 secret victory',
    orderNote: 'Serene until the blue shell.',
  },
  14: {
    lineItem: 'Saved ticket stub & pink ribbon',
    totalLine: '1 golden memory & extra cream',
    orderNote: 'Cue soft sunset soundtrack.',
  },
  15: {
    lineItem: '27 crisp butter layers',
    totalLine: '1 dramatic sigh & fresh plan',
    orderNote: 'Do not rush Sunday morning.',
  },
  16: {
    lineItem: 'Spontaneous cinnamon side-quest',
    totalLine: '1 shortcut & 2 wild stories',
    orderNote: 'Still warm. Grab extra napkins.',
  },
  17: {
    lineItem: 'Secret menu midnight starlight',
    totalLine: '1 rare waffle & pure chaos',
    orderNote: 'Authorized by Suntoup at 12 AM.',
  },
};

export interface FriendVerdict {
  badge: string;
  score: number;
  line: string;
}

const SOFTIES: DessertId[] = [3, 9, 5, 6, 14];
const CHAOS_CREW: DessertId[] = [1, 7, 12, 16, 17];
const PLANNERS: DessertId[] = [4, 10, 8, 15, 13];
const COZY_MOODY: DessertId[] = [2, 11, 6, 13, 17];

/**
 * Generates a witty, warm friendship verdict for any pair of desserts.
 */
export function getFriendVerdict(myId: DessertId, friendId: DessertId): FriendVerdict {
  const me = DESSERTS[myId];
  const them = DESSERTS[friendId];

  if (myId === friendId) {
    return {
      badge: 'Double-baked twins',
      score: 99,
      line: `Two ${me.name.toLowerCase()}s in one kitchen? Dangerous levels of shared brain cells and instant inside jokes.`,
    };
  }

  if (me.bestFriendId === friendId) {
    return {
      badge: 'Official bakery soulmates',
      score: 100,
      line: `${me.name} + ${them.name} belong on the same ceramic plate. Effortless laughs, elite snack sharing, zero awkward silence.`,
    };
  }

  if (me.rivalId === friendId) {
    return {
      badge: 'Chaotic frenemies',
      score: 68,
      line: `${me.name} + ${them.name}: 12% chill, 100% drama, somehow inseparable. You roast each other out of pure affection.`,
    };
  }

  const pairKey = [myId, friendId].sort((a, b) => a - b).join('-');
  const hash = (myId * 17 + friendId * 31) % 21; // deterministic 0..20

  const bothChaos = CHAOS_CREW.includes(myId) && CHAOS_CREW.includes(friendId);
  const bothSoft = SOFTIES.includes(myId) && SOFTIES.includes(friendId);
  const bothPlan = PLANNERS.includes(myId) && PLANNERS.includes(friendId);
  const bothMoody = COZY_MOODY.includes(myId) && COZY_MOODY.includes(friendId);

  if (bothChaos) {
    return {
      badge: 'Sprinkle tornado squad',
      score: 86 + (hash % 11),
      line: `One quick coffee run turns into a three-hour adventure with ${them.name}. Neither of you remembers who started the giggling.`,
    };
  }

  if (bothSoft) {
    return {
      badge: 'Blanket-fort besties',
      score: 88 + (hash % 10),
      line: `Hanging out with ${them.name} feels like fuzzy socks and quiet understanding. Ten out of ten comfort duo.`,
    };
  }

  if (bothPlan) {
    return {
      badge: 'Elite brunch committee',
      score: 84 + (hash % 12),
      line: `You and ${them.name} already agree on the playlist, the time, and the backup café. Smooth, iconic, unstoppable.`,
    };
  }

  if (bothMoody) {
    return {
      badge: 'Late-night playlist club',
      score: 85 + (hash % 12),
      line: `You and ${them.name} skip the small talk and go straight to deep thoughts, cozy hoodies, and top-tier snacks.`,
    };
  }

  const chaosMeetsPlanner =
    (CHAOS_CREW.includes(myId) && PLANNERS.includes(friendId)) ||
    (PLANNERS.includes(myId) && CHAOS_CREW.includes(friendId));

  if (chaosMeetsPlanner) {
    return {
      badge: 'Plot twist partnership',
      score: 79 + (hash % 14),
      line: `One of you brings the laminated itinerary, the other brings confetti and a detour. Somehow the trip works out great.`,
    };
  }

  const fallbackLines: Record<number, string> = {
    0: `Sweet contrast! ${me.name} brings the sparkle while ${them.name} keeps the vibe grounded and delicious.`,
    1: `Unexpectedly great balance—you two would dominate trivia night and split the last dessert fairly.`,
    2: `You and ${them.name} swap roles every week: one plans the chaos, the other calmly brings the snacks.`,
  };

  return {
    badge: 'Golden bakery combo',
    score: 80 + ((pairKey.charCodeAt(0) + hash) % 15),
    line: fallbackLines[(myId + friendId) % 3],
  };
}

/**
 * Playful, screenshot-ready "Most likely to..." ribbon superlative for each dessert.
 */
export const MOST_LIKELY_TO: Record<DessertId, string> = {
  1: 'text “I’m 5 mins away” while still in bed',
  2: 'say “early night tonight” then scroll until 3 AM',
  3: 'apologize to a chair after bumping into it',
  4: 'rewrite a 3-word text four times before sending',
  5: 'pack extra snacks “just in case” for everyone',
  6: 'act chill while secretly rewatching comfort cartoons',
  7: 'walk into a room, forget why, and dance anyway',
  8: 'give life-changing advice over one cup of tea',
  9: 'fall asleep during movie night & swear they watched it',
  10: 'make a backup plan for the backup plan',
  11: 'leave the party early with a cool mysterious nod',
  12: 'be way too cheerful before everyone else’s coffee',
  13: 'stay totally calm while winning Mario Kart aggressively',
  14: 'save old movie tickets as priceless treasure',
  15: 'plan a full Sunday reset and spend half daydreaming',
  16: 'turn a 5-min errand into a 2-hour treat detour',
  17: 'start a genius secret project at 2 AM sharp',
};
