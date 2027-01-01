export type DessertId =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15
  | 16
  | 17;

export interface DessertStats {
  sweetness: number;
  spice: number;
  fluff: number;
  chaos: number;
}

export interface BakeryOrder {
  drink: string;
  songVibe: string;
  weather: string;
  redFlag: string;
}

export interface Dessert {
  id: DessertId;
  name: string;
  title: string;
  summary: string;
  description: string;
  superpower: string;
  weakness: string;
  bestFriendId: DessertId;
  rivalId: DessertId;
  rivalReason: string;
  fluffiness: number;
  chaosLabel: string;
  bestTimeToEat: string;
  accentColor: string;
  glowColor: string;
  altText: string;
  isSecret?: boolean;
  stats: DessertStats;
  order: BakeryOrder;
}

export interface QuizOption {
  id: string;
  text: string;
  dessertId: DessertId;
}

export interface QuizQuestion {
  id: number;
  prompt: string;
  options: QuizOption[];
}

export type QuizMode = 'cozy' | 'chaotic';

export const REGULAR_DESSERT_IDS: DessertId[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16,
];

export const ALL_DESSERT_IDS: DessertId[] = [...REGULAR_DESSERT_IDS, 17];

export const SECRET_DESSERT_ID: DessertId = 17;

export const BAKING_MESSAGES: string[] = [
  'Sprinkling your secrets...',
  'Oops, dropped a marshmallow...',
  'Arguing with the timer...',
  'Negotiating with the whisk...',
  'Asking the butter nicely...',
];

export const CHAOTIC_BAKING_MESSAGES: string[] = [
  'HELP the croissant escaped...',
  'Putting sunglasses on the oven...',
  'Bribing the toaster...',
  'Measuring vibes with a spoon...',
  'Adding three suspicious sprinkles...',
];

export const MASCOT_REACTIONS: Record<DessertId, string> = {
  1: 'confetti energy!!',
  2: 'same, honestly',
  3: 'warm hug vibes',
  4: 'ooo so fancy',
  5: 'respectable pick',
  6: 'mysterious...',
  7: 'bold choice!!',
  8: 'wise beyond crumbs',
  9: 'sleepy icon',
  10: 'very organized',
  11: 'suspiciously cute',
  12: "chef's kiss!",
  13: 'serene & lethal',
  14: 'soft main character',
  15: 'flaky perfection',
  16: 'side-quest alert!',
  17: 'SECRET MENU!!',
};

export const IDLE_MASCOT_WHISPERS: string[] = [
  'take your time!',
  'no wrong crumbs',
  'hmm interesting...',
  'smells good in here',
];

/**
 * All 16 regular desserts + secret 17th dessert (Midnight Waffle).
 * Edit text or colors here anytime without touching any UI components.
 */
export const DESSERTS: Record<DessertId, Dessert> = {
  1: {
    id: 1,
    name: 'Cupcake',
    title: 'The Party Sprinkle',
    summary: 'Cheerful, loves attention and tiny celebrations',
    description:
      'You treat Tuesday afternoons like a grand opening. Wherever you go, the room instantly feels brighter, louder, and slightly covered in confetti. People secretly rely on you to turn boring plans into stories they will tell all year.',
    superpower: 'Turning a plain moment into a celebration in under ten seconds.',
    weakness: 'Trying to act chill when someone says "Wait, I have good news!"',
    bestFriendId: 7,
    rivalId: 2,
    rivalReason: 'You bring glitter at 9 AM while they glare quietly into an espresso.',
    fluffiness: 96,
    chaosLabel: 'Certified confetti hazard',
    bestTimeToEat: '3:14 PM during dramatic gossip',
    accentColor: '#F2B8A8',
    glowColor: 'rgba(242, 184, 168, 0.55)',
    altText: 'A cheerful smiling cupcake with swirling strawberry frosting, colorful sprinkles, and rosy cheeks',
    stats: { sweetness: 96, spice: 35, fluff: 94, chaos: 78 },
    order: {
      drink: 'Iced Strawberry Milk',
      songVibe: 'Pop anthem you yell in the car',
      weather: 'Sunny with surprise confetti',
      redFlag: 'Buys candles for non-birthdays',
    },
  },
  2: {
    id: 2,
    name: 'Tiramisu',
    title: 'The Sleepy Sophisticate',
    summary: 'Elegant, powered by coffee',
    description:
      'You have main-character taste and the energy budget of a Victorian poet. You appreciate good lighting, dramatic playlists, and a warm mug that solves at least forty percent of your problems. Somehow you still look effortlessly put together while half asleep.',
    superpower: 'Giving world-class advice while running purely on espresso fumes.',
    weakness: 'Functioning properly before your first warm drink of the day.',
    bestFriendId: 6,
    rivalId: 1,
    rivalReason: 'Their cheerfulness feels wildly suspicious before your second coffee.',
    fluffiness: 84,
    chaosLabel: 'Mildly caffeinated velvet',
    bestTimeToEat: '11:48 PM while staring at rain',
    accentColor: '#D99A5B',
    glowColor: 'rgba(217, 154, 91, 0.45)',
    altText: 'A cozy layered tiramisu dusted with cocoa, a tiny espresso bean on top, and sleepy smiling eyes',
    stats: { sweetness: 68, spice: 72, fluff: 82, chaos: 42 },
    order: {
      drink: 'Double Oat Espresso',
      songVibe: 'Moody café jazz at midnight',
      weather: 'Soft rain on tall windows',
      redFlag: 'Answers texts three hours later via sigh',
    },
  },
  3: {
    id: 3,
    name: 'Cinnamon Roll',
    title: 'The Human Hug',
    summary: 'Warm, kind, a bit too soft',
    description:
      'Talking to you feels like pulling a blanket straight out of the dryer. You remember small things people said months ago, cheer the loudest for your friends, and always notice when someone needs a snack and a break. You are pure comfort in human form.',
    superpower: 'Making literally anyone feel instantly safe, heard, and cozy.',
    weakness: 'Saying "no" without immediately feeling guilty for three business days.',
    bestFriendId: 9,
    rivalId: 10,
    rivalReason: 'They brought a laminated schedule to your spontaneous blanket fort.',
    fluffiness: 99,
    chaosLabel: 'Dangerously soft',
    bestTimeToEat: 'Sunday morning in fuzzy socks',
    accentColor: '#D99A5B',
    glowColor: 'rgba(248, 231, 196, 0.85)',
    altText: 'A plump swirling cinnamon roll drizzled with soft icing, blushing cheeks, and a warm smile',
    stats: { sweetness: 92, spice: 64, fluff: 99, chaos: 28 },
    order: {
      drink: 'Warm Hot Cocoa',
      songVibe: 'Acoustic blanket-fort indie',
      weather: 'Crisp autumn scarf weather',
      redFlag: 'Apologizes to chairs when bumping them',
    },
  },
  4: {
    id: 4,
    name: 'Macaron',
    title: 'The Delicate Perfectionist',
    summary: 'Stylish, detail lover, cracks under pressure',
    description:
      'Your aesthetic is crisp, intentional, and mildly intimidating to people who throw cables in a drawer. You notice fonts, colour palettes, and crooked picture frames from across the street. Beneath the glossy shell, you care deeply and just want everything to feel lovely.',
    superpower: 'Making even a messy grocery list look like it belongs in a magazine.',
    weakness: 'One tiny unexpected change ruining the entire mental blueprint.',
    bestFriendId: 10,
    rivalId: 7,
    rivalReason: 'They accidentally stepped on your colour-coded itinerary with frosting.',
    fluffiness: 78,
    chaosLabel: 'Crunchy until provoked',
    bestTimeToEat: '4:00 PM with an absurdly tiny fork',
    accentColor: '#C7D6B0',
    glowColor: 'rgba(199, 214, 176, 0.58)',
    altText: 'A pastel pistachio macaron sandwich with vanilla cream filling, rosy cheeks, and a proud smile',
    stats: { sweetness: 79, spice: 30, fluff: 74, chaos: 24 },
    order: {
      drink: 'Iced Pistachio Matcha',
      songVibe: 'Chic Parisian café playlist',
      weather: 'Bright pastel spring breeze',
      redFlag: 'Re-sorts the group chat photos by hue',
    },
  },
  5: {
    id: 5,
    name: 'Chocolate Chip Cookie',
    title: 'The Trusty Buddy',
    summary: 'Loyal, simple, always there',
    description:
      'No gimmicks, no drama, just timeless warmth and unwavering loyalty. You are the first person friends text when life gets weird and the last one still standing in the kitchen helping clean up. Honestly, everyone wishes they had a cookie like you in their corner.',
    superpower: 'Showing up exactly when you are needed, every single time.',
    weakness: 'Downplaying how awesome you are because you hate making a fuss.',
    bestFriendId: 11,
    rivalId: 6,
    rivalReason: 'They keep whispering "it is complicated" while you just offer snacks.',
    fluffiness: 86,
    chaosLabel: 'Golden-brown dependable',
    bestTimeToEat: '11:42 PM straight off the cooling rack',
    accentColor: '#D99A5B',
    glowColor: 'rgba(217, 154, 91, 0.48)',
    altText: 'A golden round chocolate chip cookie with melty cocoa chips, rosy cheeks, and a trusty smile',
    stats: { sweetness: 86, spice: 38, fluff: 72, chaos: 35 },
    order: {
      drink: 'Cold Whole Milk',
      songVibe: 'Nostalgic road-trip singalong',
      weather: 'Golden-hour hoodie evening',
      redFlag: 'Carries backup chargers for everyone',
    },
  },
  6: {
    id: 6,
    name: 'Crème Brûlée',
    title: 'The Secret Softie',
    summary: 'Tough outside, melty inside',
    description:
      'You act cool, composed, and mildly unimpressed until someone hands you a cute puppy or plays a nostalgic song. People who first meet you think you are mysterious, and your close friends know you will happily cry at an animated movie finale.',
    superpower: 'Delivering deadpan jokes while secretly having the biggest heart in the room.',
    weakness: 'Pretending you do not care right before caring the absolute most.',
    bestFriendId: 2,
    rivalId: 12,
    rivalReason: 'Their relentless sunshine energy threatens your brooding mystique.',
    fluffiness: 82,
    chaosLabel: 'Slightly crispy shell',
    bestTimeToEat: '9:17 PM after cracking it with drama',
    accentColor: '#F8E7C4',
    glowColor: 'rgba(217, 154, 91, 0.42)',
    altText: 'A cute crème brûlée in a cream ramekin with caramelized sugar top, rosy cheeks, and a shy grin',
    stats: { sweetness: 75, spice: 58, fluff: 80, chaos: 48 },
    order: {
      drink: 'Vanilla Cortado',
      songVibe: 'Dramatic movie score on repeat',
      weather: 'Candlelit drizzle after dusk',
      redFlag: 'Says "I’m fine" with misty eyes',
    },
  },
  7: {
    id: 7,
    name: 'Donut',
    title: 'The Happy Chaos',
    summary: 'Spontaneous, forgets the plan',
    description:
      'You walked out the door with one errand and somehow returned with two stories, a sticker, and a new acquaintance. Plans are merely polite suggestions to you. Even when you forget half the schedule, your joyful energy keeps the whole squad grinning.',
    superpower: 'Improvising a legendary memory out of complete and total chaos.',
    weakness: 'Remembering where you set your keys down four seconds ago.',
    bestFriendId: 1,
    rivalId: 4,
    rivalReason: 'You tried to fold their perfectly planned day into a paper airplane.',
    fluffiness: 94,
    chaosLabel: 'Maximum sprinkle tornado',
    bestTimeToEat: 'Literally whenever you find a box',
    accentColor: '#F2B8A8',
    glowColor: 'rgba(242, 184, 168, 0.56)',
    altText: 'A bubbly ring donut dipped in strawberry glaze with sprinkles, rosy cheeks, and a goofy grin',
    stats: { sweetness: 94, spice: 44, fluff: 92, chaos: 95 },
    order: {
      drink: 'Sprinkle-Topped Milkshake',
      songVibe: 'Chaotic throwback banger',
      weather: 'Windy enough to lose a hat',
      redFlag: 'Leaves on a 5-min errand for 2 hours',
    },
  },
  8: {
    id: 8,
    name: 'Baklava',
    title: 'The Wise Honey',
    summary: 'Many layers, generous, family first',
    description:
      'There is so much more to you than meets the eye. You carry warm wisdom, unforgettable stories, and enough hospitality to feed an entire neighbourhood. You take fierce care of your people and believe most big feelings soften over tea and something sweet.',
    superpower: 'Giving advice so accurate it feels like you read the future.',
    weakness: 'Trying to pack an extra container of food for everyone who visits.',
    bestFriendId: 12,
    rivalId: 9,
    rivalReason: 'You have 40 crisp layers of lore; they are just a floating cloud.',
    fluffiness: 74,
    chaosLabel: 'Golden & deeply layered',
    bestTimeToEat: 'Right after a long tea-spill session',
    accentColor: '#C7D6B0',
    glowColor: 'rgba(199, 214, 176, 0.55)',
    altText: 'A golden diamond piece of layered baklava topped with crushed pistachio, honey shine, and a kind smile',
    stats: { sweetness: 84, spice: 76, fluff: 62, chaos: 34 },
    order: {
      drink: 'Cardamom Mint Tea',
      songVibe: 'Warm sunset acoustic guitar',
      weather: 'Balmy porch-lantern evening',
      redFlag: 'Packs 4 Tupperwares after a 10-min visit',
    },
  },
  9: {
    id: 9,
    name: 'Marshmallow',
    title: 'The Floating Daydreamer',
    summary: 'Gentle, dreamy, loves naps',
    description:
      'Half of your brain is right here and the other half is drifting past a pink cloud shaped like a croissant. You move at a peaceful, squishy pace that makes stressed people exhale just by sitting near you. Cozy socks and long naps are practically your birthright.',
    superpower: 'Finding peace and imagination in the quietest corners of the day.',
    weakness: 'Accidentally zoning out mid-sentence to stare at a nice sunbeam.',
    bestFriendId: 3,
    rivalId: 11,
    rivalReason: 'They blasted loud rock music right in the middle of your cloud nap.',
    fluffiness: 100,
    chaosLabel: 'Zero gravity squish',
    bestTimeToEat: '2:22 PM wrapped in two blankets',
    accentColor: '#F2B8A8',
    glowColor: 'rgba(242, 184, 168, 0.45)',
    altText: 'A fluffy cream marshmallow puff with soft rosy cheeks, sleepy happy eyes, and tiny cloud sparkles',
    stats: { sweetness: 90, spice: 14, fluff: 100, chaos: 22 },
    order: {
      drink: 'Toasted Vanilla Steamer',
      songVibe: 'Soft dreamy lo-fi synth clouds',
      weather: 'Gentle sunbeam through curtains',
      redFlag: 'Calls a 4-hour nap "resting my eyes"',
    },
  },
  10: {
    id: 10,
    name: 'Cheesecake',
    title: 'The Calm Boss',
    summary: 'Organised, confident, unbothered',
    description:
      'When everybody else starts spinning in circles, you calmly pull out a neat plan and fix the situation with zero panic. You have high standards, velvet-smooth patience, and the quiet confidence of someone who always backs up their files.',
    superpower: 'Keeping a room totally steady while juggling five things at once.',
    weakness: 'Watching someone do a task slowly when you could finish it in two minutes.',
    bestFriendId: 4,
    rivalId: 3,
    rivalReason: 'They asked if the meeting could just be "a big group hug instead."',
    fluffiness: 88,
    chaosLabel: 'Suspiciously well-behaved',
    bestTimeToEat: '6:00 PM sharp, as scheduled',
    accentColor: '#F8E7C4',
    glowColor: 'rgba(217, 154, 91, 0.45)',
    altText: 'A creamy slice of cheesecake on a cookie crust with a tiny strawberry crown and serene smile',
    stats: { sweetness: 72, spice: 40, fluff: 84, chaos: 18 },
    order: {
      drink: 'Iced Americano',
      songVibe: 'Crisp productive R&B focus mix',
      weather: 'Clear skies, zero humidity',
      redFlag: 'Has a backup spreadsheet for vacations',
    },
  },
  11: {
    id: 11,
    name: 'Brownie',
    title: 'The Cozy Rebel',
    summary: 'Intense, honest, secretly sweet',
    description:
      'You prefer oversized hoodies, late-night playlists, and real conversations over small talk. You might sound blunt at first, yet your loyalty runs fudge-thick and fiercely protective. Once someone earns your trust, they get the warmest corner piece of your heart.',
    superpower: 'Spotting fake vibes from a mile away while staying fiercely genuine.',
    weakness: 'Looking mildly grumpy even when you are having the best time ever.',
    bestFriendId: 5,
    rivalId: 9,
    rivalReason: 'They gently poked your hoodie and asked if you wanted a sparkle sticker.',
    fluffiness: 79,
    chaosLabel: 'Fudge-thick rebel',
    bestTimeToEat: '1:05 AM while headphones are on',
    accentColor: '#D99A5B',
    glowColor: 'rgba(138, 92, 74, 0.32)',
    altText: 'A rich square chocolate brownie with glossy crinkly top, rosy cheeks, and a cheeky sweet smile',
    stats: { sweetness: 64, spice: 82, fluff: 72, chaos: 66 },
    order: {
      drink: 'Dark Mocha Cold Brew',
      songVibe: 'Bass-heavy indie rock at 1 AM',
      weather: 'Moody thunder with warm indoor light',
      redFlag: 'Never takes off their favorite hoodie',
    },
  },
  12: {
    id: 12,
    name: 'Pancake Stack',
    title: 'The Sunshine Builder',
    summary: 'Optimistic, helpful, plans big breakfasts',
    description:
      'You bring golden morning energy to any group! You love gathering friends around one table, hyping everyone up before big days, and turning vague dreams into cheerful little action plans. With you around, even Mondays feel drizzled in maple syrup.',
    superpower: 'Lifting the morale of an entire crew with one encouraging pep talk.',
    weakness: 'Volunteering to organize brunch for twelve people on three hours of sleep.',
    bestFriendId: 8,
    rivalId: 6,
    rivalReason: 'You offered syrup and pep talks; they answered with one arched eyebrow.',
    fluffiness: 97,
    chaosLabel: 'Golden bouncy stack',
    bestTimeToEat: '8:30 AM (or 10 PM breakfast-for-dinner)',
    accentColor: '#D99A5B',
    glowColor: 'rgba(248, 231, 196, 0.85)',
    altText: 'A tall smiling stack of fluffy golden pancakes with a butter pat, maple syrup drip, and rosy cheeks',
    stats: { sweetness: 88, spice: 32, fluff: 96, chaos: 54 },
    order: {
      drink: 'Fresh Orange Juice',
      songVibe: 'Sunny morning kitchen dance mix',
      weather: 'Golden Saturday sunrise',
      redFlag: 'Starts a pep talk before 8 AM',
    },
  },
  13: {
    id: 13,
    name: 'Matcha Roll Cake',
    title: 'The Quiet Aesthetic Icon',
    summary: 'Serene, artsy, secretly competitive at Mario Kart',
    description:
      'You radiate calm ceramic-mug energy on the outside—soft playlists, tidy corners, and great lighting wherever you stand. Then someone hands you a game controller or starts trivia night and suddenly your sweet sage aura locks in to win.',
    superpower: 'Looking totally peaceful while quietly outscoring everyone in the room.',
    weakness: 'Holding a mild grudge over a single red shell thrown in 2023.',
    bestFriendId: 14,
    rivalId: 16,
    rivalReason: 'They turned your silent tea hour into a spontaneous street-food sprint.',
    fluffiness: 91,
    chaosLabel: 'Polite stealth menace',
    bestTimeToEat: '3:33 PM beside a sunny windowsill',
    accentColor: '#9EB37E',
    glowColor: 'rgba(158, 179, 126, 0.52)',
    altText: 'A soft sage-green matcha swiss roll cake slice with whipped cream swirl, rosy cheeks, and a serene smile',
    stats: { sweetness: 62, spice: 48, fluff: 90, chaos: 38 },
    order: {
      drink: 'Iced Oat Matcha',
      songVibe: 'Rainy-day Kyoto studio lo-fi',
      weather: 'Misty green garden morning',
      redFlag: 'Plays Mario Kart with zero mercy',
    },
  },
  14: {
    id: 14,
    name: 'Strawberry Shortcake',
    title: 'The Soft Main Character',
    summary: 'Sentimental, romantic, saves concert tickets',
    description:
      'You live inside a warm movie montage where every song hits slightly harder and every friendship feels golden. You keep old notes in shoeboxes, photograph pretty clouds, and somehow make ordinary errands feel sweet and unforgettable.',
    superpower: 'Remembering the exact song that was playing during your favorite memories.',
    weakness: 'Getting emotional over a cute dog wearing tiny rain boots.',
    bestFriendId: 13,
    rivalId: 15,
    rivalReason: 'They keep telling you to organize your nostalgia box into folders.',
    fluffiness: 95,
    chaosLabel: 'Gentle sparkle tears',
    bestTimeToEat: '5:15 PM during golden-hour daydreaming',
    accentColor: '#E68A7B',
    glowColor: 'rgba(242, 184, 168, 0.6)',
    altText: 'A dainty cream strawberry shortcake slice topped with a glossy strawberry, rosy cheeks, and a dreamy smile',
    stats: { sweetness: 93, spice: 22, fluff: 95, chaos: 40 },
    order: {
      drink: 'Strawberry Cloud Latte',
      songVibe: 'Dreamy bedroom-pop sunset ballad',
      weather: 'Warm pink-sky evening',
      redFlag: 'Still keeps concert wristbands from 2019',
    },
  },
  15: {
    id: 15,
    name: 'Croissant',
    title: 'The Flaky Perfectionist',
    summary: 'Golden layers, dramatic sigh, Sunday life resets',
    description:
      'You alternate effortlessly between graceful café icon and dramatic pillow sigher. You believe deeply in good butter, crisp outfits, and completely reorganizing your entire life every Sunday evening with a fresh checklist and ambitious playlist.',
    superpower: 'Turning total weekday burnout into a cinema-worthy Sunday reset.',
    weakness: 'Crumbling slightly when asked "Wait, what are your weekend plans?"',
    bestFriendId: 4,
    rivalId: 7,
    rivalReason: 'They ate the crisp center bite right off your plate without asking.',
    fluffiness: 85,
    chaosLabel: 'Artisan crumb drama',
    bestTimeToEat: '8:05 AM warm from a paper bag',
    accentColor: '#D99A5B',
    glowColor: 'rgba(227, 177, 120, 0.56)',
    altText: 'A golden curved butter croissant with layered ridges, rosy cheeks, and a slightly dramatic proud smile',
    stats: { sweetness: 56, spice: 52, fluff: 83, chaos: 46 },
    order: {
      drink: 'Espresso & Sparkling Water',
      songVibe: 'Effortless French morning vinyl',
      weather: 'Crisp sunlit sidewalk café day',
      redFlag: 'Deep sigh before starting simple tasks',
    },
  },
  16: {
    id: 16,
    name: 'Churros',
    title: 'The Spontaneous Side-Quest',
    summary: 'Cinnamon-sugar spark, turns errands into adventures',
    description:
      'With you around, nobody ever goes straight home after grabbing groceries. You are pure cinnamon-sugar momentum—warm, funny, a little unhinged, and always down to follow a glowing neon sign or adopt a ridiculous new hobby at 10 PM.',
    superpower: 'Convincing even the homebodies to come out for "just one quick snack."',
    weakness: 'Leaving a faint trail of cinnamon sugar and wild stories everywhere.',
    bestFriendId: 7,
    rivalId: 13,
    rivalReason: 'You tried to turn their peaceful tea ritual into a midnight karaoke tour.',
    fluffiness: 76,
    chaosLabel: 'Spicy sugar sparkler',
    bestTimeToEat: '10:30 PM on a random walk',
    accentColor: '#C87846',
    glowColor: 'rgba(217, 154, 91, 0.55)',
    altText: 'Two crispy golden cinnamon-sugar churros leaning happily together with a tiny cocoa dip and cheeky smile',
    stats: { sweetness: 82, spice: 94, fluff: 66, chaos: 92 },
    order: {
      drink: 'Spiced Hot Chocolate',
      songVibe: 'High-energy road-trip anthem',
      weather: 'Warm night market breeze',
      redFlag: 'Says "trust me I know a shortcut"',
    },
  },
  17: {
    id: 17,
    name: 'Midnight Waffle',
    title: 'The Secret Menu Legend',
    summary: 'Rare starry wildcard unlocked by pure chaotic balance',
    description:
      'Whoa—you broke the bakery scale! By achieving a perfect tie in Chaotic Mode, you summoned Suntoup’s hidden Midnight Waffle. Equal parts cozy stargazer and unhinged late-night chef, you are rare, unforgettable, and thrive long after the oven light blinks out.',
    superpower: 'Finding magic, snacks, and plot twists in the exact moment everyone else goes to sleep.',
    weakness: 'Casually inventing three-ingredient masterpieces at 2:47 AM.',
    bestFriendId: 11,
    rivalId: 10,
    rivalReason: 'You showed up at midnight with maple syrup and zero schedule.',
    fluffiness: 98,
    chaosLabel: 'SECRET MENU TIER',
    bestTimeToEat: '12:00 AM under twinkling stars',
    accentColor: '#8B79A8',
    glowColor: 'rgba(139, 121, 168, 0.55)',
    altText: 'A rare dark-cocoa midnight waffle dusted with golden stars, a whipped cream crescent moon, berry crown, and starry smiling eyes',
    isSecret: true,
    stats: { sweetness: 85, spice: 78, fluff: 94, chaos: 100 },
    order: {
      drink: 'Starlight Cocoa Espresso',
      songVibe: 'Late-night synthwave stargaze',
      weather: 'Clear velvet midnight sky',
      redFlag: 'Bakes pancakes strictly past midnight',
    },
  },
};

/**
 * All 16 quiz questions.
 * Every regular dessert (1–16) appears in EXACTLY 4 answers for equal probability.
 * Secret Menu #17 (Midnight Waffle) unlocks only by finishing Chaotic mode with a top tie.
 */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    prompt: 'Your alarm rings. You...',
    options: [
      { id: '1a', text: 'Put on party socks', dessertId: 1 },
      { id: '1b', text: 'Whisper "coffee"', dessertId: 2 },
      { id: '1c', text: 'Hug the pillow', dessertId: 3 },
      { id: '1d', text: 'Check your outfit plan', dessertId: 4 },
    ],
  },
  {
    id: 2,
    prompt: 'A friend is sad. You...',
    options: [
      { id: '2a', text: 'Just sit with them', dessertId: 5 },
      { id: '2b', text: 'Act cool, then cry too', dessertId: 6 },
      { id: '2c', text: 'Do a silly dance', dessertId: 7 },
      { id: '2d', text: 'Feed the whole family and them', dessertId: 8 },
    ],
  },
  {
    id: 3,
    prompt: 'Dream weekend?',
    options: [
      { id: '3a', text: 'Nap on a cloud', dessertId: 9 },
      { id: '3b', text: 'A perfectly planned day', dessertId: 10 },
      { id: '3c', text: 'Loud music, comfy hoodie', dessertId: 11 },
      { id: '3d', text: 'Brunch for everyone', dessertId: 12 },
    ],
  },
  {
    id: 4,
    prompt: 'Your room has...',
    options: [
      { id: '4a', text: 'Ceramics & leafy plants', dessertId: 13 },
      { id: '4b', text: 'Concert tickets & soft lamps', dessertId: 14 },
      { id: '4c', text: 'Crisp linen & golden light', dessertId: 15 },
      { id: '4d', text: 'Souvenirs from random detours', dessertId: 16 },
    ],
  },
  {
    id: 5,
    prompt: 'In a group project you are...',
    options: [
      { id: '5a', text: 'Hype squad bringing stickers', dessertId: 1 },
      { id: '5b', text: 'The reliable finisher', dessertId: 5 },
      { id: '5c', text: 'The chill daydreamer', dessertId: 9 },
      { id: '5d', text: 'Quiet aesthetic designer', dessertId: 13 },
    ],
  },
  {
    id: 6,
    prompt: 'Pick a superpower',
    options: [
      { id: '6a', text: 'Running purely on coffee', dessertId: 2 },
      { id: '6b', text: 'Dramatic slow-motion glances', dessertId: 6 },
      { id: '6c', text: 'Keeping life organized', dessertId: 10 },
      { id: '6d', text: 'Constant golden-hour glow', dessertId: 14 },
    ],
  },
  {
    id: 7,
    prompt: 'Your phone wallpaper',
    options: [
      { id: '7a', text: 'A cozy curled-up pet', dessertId: 3 },
      { id: '7b', text: 'A blurry funny selfie', dessertId: 7 },
      { id: '7c', text: 'Moody movie scene', dessertId: 11 },
      { id: '7d', text: 'Minimal cream architecture', dessertId: 15 },
    ],
  },
  {
    id: 8,
    prompt: 'At a party you...',
    options: [
      { id: '8a', text: 'Admire the colour palette', dessertId: 4 },
      { id: '8b', text: "Refill everyone's plate", dessertId: 8 },
      { id: '8c', text: 'Start a group game', dessertId: 12 },
      { id: '8d', text: 'Lead a late-night snack run', dessertId: 16 },
    ],
  },
  {
    id: 9,
    prompt: 'A cat ignores you. You...',
    options: [
      { id: '9a', text: 'Wave dramatically anyway', dessertId: 1 },
      { id: '9b', text: 'Respect its mysterious vibe', dessertId: 6 },
      { id: '9c', text: 'Sit quietly nearby', dessertId: 11 },
      { id: '9d', text: 'Whisper "respect, tiny legend"', dessertId: 16 },
    ],
  },
  {
    id: 10,
    prompt: 'Favourite smell',
    options: [
      { id: '10a', text: 'Freshly ground espresso', dessertId: 2 },
      { id: '10b', text: 'Fresh donuts', dessertId: 7 },
      { id: '10c', text: 'Warm maple syrup', dessertId: 12 },
      { id: '10d', text: 'Rain & green tea', dessertId: 13 },
    ],
  },
  {
    id: 11,
    prompt: 'Your text style',
    options: [
      { id: '11a', text: '"Did you eat today?"', dessertId: 3 },
      { id: '11b', text: 'Voice notes full of advice', dessertId: 8 },
      { id: '11c', text: 'Soft emojis & drifting off', dessertId: 9 },
      { id: '11d', text: 'Poetic captions & film pics', dessertId: 14 },
    ],
  },
  {
    id: 12,
    prompt: 'A surprise test tomorrow!',
    options: [
      { id: '12a', text: 'Colour-code the flashcards', dessertId: 4 },
      { id: '12b', text: 'Grab snacks and grind', dessertId: 5 },
      { id: '12c', text: 'Make a timetable', dessertId: 10 },
      { id: '12d', text: 'Dramatic sigh, then ace it', dessertId: 15 },
    ],
  },
  {
    id: 13,
    prompt: 'Choose a pet',
    options: [
      { id: '13a', text: 'A puppy in a bow tie', dessertId: 1 },
      { id: '13b', text: 'A goofy golden retriever', dessertId: 7 },
      { id: '13c', text: 'A very serious cat', dessertId: 10 },
      { id: '13d', text: 'A tiny fluffy bunny', dessertId: 14 },
    ],
  },
  {
    id: 14,
    prompt: 'Travel style',
    options: [
      { id: '14a', text: 'Cafés and museums', dessertId: 2 },
      { id: '14b', text: 'Pack snacks for everyone', dessertId: 8 },
      { id: '14c', text: 'Night walk with headphones', dessertId: 11 },
      { id: '14d', text: 'Sunrise bakery crawl', dessertId: 15 },
    ],
  },
  {
    id: 15,
    prompt: 'Grab a dessert, quick!',
    options: [
      { id: '15a', text: 'Something soft and warm', dessertId: 3 },
      { id: '15b', text: 'A classic cookie', dessertId: 5 },
      { id: '15c', text: 'A tall syrupy stack', dessertId: 12 },
      { id: '15d', text: 'Hot cinnamon-sugar crunch', dessertId: 16 },
    ],
  },
  {
    id: 16,
    prompt: 'Ideal Sunday reset?',
    options: [
      { id: '16a', text: 'Tidy desk & matching candles', dessertId: 4 },
      { id: '16b', text: 'One dramatic movie & tea', dessertId: 6 },
      { id: '16c', text: 'Two blankets & zero alarms', dessertId: 9 },
      { id: '16d', text: 'Matcha & quiet Mario Kart', dessertId: 13 },
    ],
  },
];

/**
 * Chaotic mode: 16 extra-silly bonus questions.
 * Uses the exact same 4-per-dessert ID balance (1–16) as QUIZ_QUESTIONS.
 * Finishing with a top-score tie unlocks Secret Menu #17 (Midnight Waffle)!
 */
export const CHAOTIC_QUESTIONS: QuizQuestion[] = [
  {
    id: 101,
    prompt: 'A duck offers you a tiny crown. You...',
    options: [
      { id: 'c1a', text: 'Throw confetti immediately', dessertId: 1 },
      { id: 'c1b', text: 'Ask if the duck has espresso', dessertId: 2 },
      { id: 'c1c', text: 'Knit the duck a sweater', dessertId: 3 },
      { id: 'c1d', text: 'Check if it matches your shoes', dessertId: 4 },
    ],
  },
  {
    id: 102,
    prompt: 'Your toaster starts humming opera. You...',
    options: [
      { id: 'c2a', text: 'Clap politely like a loyal fan', dessertId: 5 },
      { id: 'c2b', text: 'Act unimpressed, secretly moved', dessertId: 6 },
      { id: 'c2c', text: 'Join in on a kazoo', dessertId: 7 },
      { id: 'c2d', text: 'Hand it a plate of snacks', dessertId: 8 },
    ],
  },
  {
    id: 103,
    prompt: 'Pick a totally serious job title',
    options: [
      { id: 'c3a', text: 'Cloud Nap Inspector', dessertId: 9 },
      { id: 'c3b', text: 'Chief Spreadsheet Wizard', dessertId: 10 },
      { id: 'c3c', text: 'Midnight Hoodie Gremlin', dessertId: 11 },
      { id: 'c3d', text: 'Emergency Brunch Captain', dessertId: 12 },
    ],
  },
  {
    id: 104,
    prompt: 'What lives rent-free in your backpack?',
    options: [
      { id: 'c4a', text: 'A lucky mini whisk', dessertId: 13 },
      { id: 'c4b', text: 'Old movie ticket confetti', dessertId: 14 },
      { id: 'c4c', text: 'One immaculate emergency comb', dessertId: 15 },
      { id: 'c4d', text: 'Emergency hot sauce packet', dessertId: 16 },
    ],
  },
  {
    id: 105,
    prompt: 'The Wi-Fi dies for 10 minutes. You...',
    options: [
      { id: 'c5a', text: 'Host an indoor talent show', dessertId: 1 },
      { id: 'c5b', text: 'Offer snacks & steady calm', dessertId: 5 },
      { id: 'c5c', text: 'Stare blissfully at the ceiling', dessertId: 9 },
      { id: 'c5d', text: 'Silently win offline Mario Kart', dessertId: 13 },
    ],
  },
  {
    id: 106,
    prompt: 'A wizard hands you one tiny potion',
    options: [
      { id: 'c6a', text: 'Never run out of coffee', dessertId: 2 },
      { id: 'c6b', text: 'Instant mysterious cape breeze', dessertId: 6 },
      { id: 'c6c', text: 'Zero crooked frames forever', dessertId: 10 },
      { id: 'c6d', text: 'Permanent soft movie soundtrack', dessertId: 14 },
    ],
  },
  {
    id: 107,
    prompt: 'Your villain origin story involves...',
    options: [
      { id: 'c7a', text: 'Someone stealing your blanket', dessertId: 3 },
      { id: 'c7b', text: 'Missing the last sprinkle donut', dessertId: 7 },
      { id: 'c7c', text: 'Someone touching your hoodie', dessertId: 11 },
      { id: 'c7d', text: 'A soggy bakery paper bag', dessertId: 15 },
    ],
  },
  {
    id: 108,
    prompt: 'At a museum of cheese you...',
    options: [
      { id: 'c8a', text: 'Critique the wall font gently', dessertId: 4 },
      { id: 'c8b', text: 'Bring toothpicks & honey', dessertId: 8 },
      { id: 'c8c', text: 'Rally the crew for brunch', dessertId: 12 },
      { id: 'c8d', text: 'Turn the exit into a side-quest', dessertId: 16 },
    ],
  },
  {
    id: 109,
    prompt: 'A raccoon judges your outfit. You...',
    options: [
      { id: 'c9a', text: 'Give it a sparkly sticker', dessertId: 1 },
      { id: 'c9b', text: 'Pretend this look was ironic', dessertId: 6 },
      { id: 'c9c', text: 'Stare back in hoodie silence', dessertId: 11 },
      { id: 'c9d', text: 'Invite it to go skate downtown', dessertId: 16 },
    ],
  },
  {
    id: 110,
    prompt: 'Best unexpected smell in a hallway',
    options: [
      { id: 'c10a', text: 'Velvet latte & dark cocoa', dessertId: 2 },
      { id: 'c10b', text: 'Mystery fairground sugar clouds', dessertId: 7 },
      { id: 'c10c', text: 'Toasted maple butter', dessertId: 12 },
      { id: 'c10d', text: 'Zen garden green tea', dessertId: 13 },
    ],
  },
  {
    id: 111,
    prompt: 'Pick a ringtone for your grandma',
    options: [
      { id: 'c11a', text: 'A cozy purring kettle hum', dessertId: 3 },
      { id: 'c11b', text: 'Classic dinner-is-ready chime', dessertId: 8 },
      { id: 'c11c', text: 'Sleepy music box lullaby', dessertId: 9 },
      { id: 'c11d', text: 'Gentle acoustic harp chord', dessertId: 14 },
    ],
  },
  {
    id: 112,
    prompt: 'Your umbrella flips inside out!',
    options: [
      { id: 'c12a', text: 'Own a colour-matched spare', dessertId: 4 },
      { id: 'c12b', text: 'Hold it steady for your friend', dessertId: 5 },
      { id: 'c12c', text: 'Already checked the radar app', dessertId: 10 },
      { id: 'c12d', text: 'Dramatic gasp, then strut anyway', dessertId: 15 },
    ],
  },
  {
    id: 113,
    prompt: 'A tiny frog applies to be your roommate',
    options: [
      { id: 'c13a', text: 'Throw a welcome banner party', dessertId: 1 },
      { id: 'c13b', text: 'Lose the frog in 12 seconds', dessertId: 7 },
      { id: 'c13c', text: 'Sign a crisp chore chart', dessertId: 10 },
      { id: 'c13d', text: 'Write its backstory in a diary', dessertId: 14 },
    ],
  },
  {
    id: 114,
    prompt: 'Ideal secret hideout',
    options: [
      { id: 'c14a', text: 'Velvet booth above a café', dessertId: 2 },
      { id: 'c14b', text: 'Pantry stacked with honey tins', dessertId: 8 },
      { id: 'c14c', text: 'Rooftop with rainy headphones', dessertId: 11 },
      { id: 'c14d', text: 'Attic smelling of fresh butter', dessertId: 15 },
    ],
  },
  {
    id: 115,
    prompt: 'Final boss: midnight fridge light!',
    options: [
      { id: 'c15a', text: 'Reheat something comforting', dessertId: 3 },
      { id: 'c15b', text: 'Grab milk and one cookie', dessertId: 5 },
      { id: 'c15c', text: 'Accidentally cook a feast', dessertId: 12 },
      { id: 'c15d', text: 'Fry cinnamon snacks at 1 AM', dessertId: 16 },
    ],
  },
  {
    id: 116,
    prompt: 'A penguin hands you the aux cord',
    options: [
      { id: 'c16a', text: 'Curated pastel jazz playlist', dessertId: 4 },
      { id: 'c16b', text: 'Sad banger you deny loving', dessertId: 6 },
      { id: 'c16c', text: 'Pure gentle rain sounds', dessertId: 9 },
      { id: 'c16d', text: 'Coconut Mall at max volume', dessertId: 13 },
    ],
  },
];

export interface DessertOutcome {
  dessert: Dessert;
  secondaryId: DessertId | null;
}

/**
 * Adds points across all 16 regular desserts (1–16) and also identifies
 * the runner-up dessert (score >= 1) for subtle secondary-trait nuance.
 * Secret Menu #17 (Midnight Waffle) unlocks when finishing Chaotic mode with a top-score tie!
 * Otherwise, tie-breaker: the tied dessert chosen most recently wins.
 */
export function calculateDessertOutcome(
  answers: Record<number, DessertId>,
  questions: QuizQuestion[] = QUIZ_QUESTIONS,
  mode: QuizMode = 'cozy'
): DessertOutcome {
  const scores: Record<number, number> = {};
  const lastChosenAt: Record<number, number> = {};

  for (let id = 1; id <= 16; id++) {
    scores[id] = 0;
    lastChosenAt[id] = -1;
  }

  questions.forEach((question, index) => {
    const pickedId = answers[question.id];
    if (pickedId && pickedId >= 1 && pickedId <= 16) {
      scores[pickedId] += 1;
      lastChosenAt[pickedId] = index;
    }
  });

  let maxScore = -1;
  for (let id = 1; id <= 16; id++) {
    if (scores[id] > maxScore) {
      maxScore = scores[id];
    }
  }

  const tiedTopIds: DessertId[] = [];
  for (let id = 1; id <= 16; id++) {
    if (scores[id] === maxScore) {
      tiedTopIds.push(id as DessertId);
    }
  }

  // Secret Menu unlock: Chaotic mode + top-score tie!
  if (mode === 'chaotic' && tiedTopIds.length >= 2) {
    let secretRunnerUp: DessertId = tiedTopIds[0];
    for (const candidate of tiedTopIds) {
      if (lastChosenAt[candidate] > lastChosenAt[secretRunnerUp]) {
        secretRunnerUp = candidate;
      }
    }
    return {
      dessert: DESSERTS[SECRET_DESSERT_ID],
      secondaryId: secretRunnerUp,
    };
  }

  let winningId: DessertId = tiedTopIds[0] ?? 1;
  for (const candidate of tiedTopIds) {
    if (lastChosenAt[candidate] > lastChosenAt[winningId]) {
      winningId = candidate;
    }
  }

  let secondaryId: DessertId | null = null;
  let secondaryScore = 0;
  for (let id = 1; id <= 16; id++) {
    const candidate = id as DessertId;
    if (candidate === winningId) continue;
    const sc = scores[candidate];
    if (sc <= 0) continue;
    if (
      sc > secondaryScore ||
      (sc === secondaryScore &&
        secondaryId !== null &&
        lastChosenAt[candidate] > lastChosenAt[secondaryId])
    ) {
      secondaryScore = sc;
      secondaryId = candidate;
    }
  }

  return {
    dessert: DESSERTS[winningId],
    secondaryId,
  };
}

export function calculateDessertResult(
  answers: Record<number, DessertId>,
  questions: QuizQuestion[] = QUIZ_QUESTIONS,
  mode: QuizMode = 'cozy'
): Dessert {
  return calculateDessertOutcome(answers, questions, mode).dessert;
}

export function getDessertSlug(id: DessertId): string {
  return DESSERTS[id].name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function getDessertBySlug(slug: string | null): Dessert | null {
  if (!slug) return null;
  const clean = slug.trim().toLowerCase();
  if (!clean) return null;
  for (const id of ALL_DESSERT_IDS) {
    if (getDessertSlug(id) === clean) {
      return DESSERTS[id];
    }
  }
  return null;
}

export function shuffleOptions(options: QuizOption[]): QuizOption[] {
  const copy = [...options];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
