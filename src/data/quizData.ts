export type DessertId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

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
};

export const IDLE_MASCOT_WHISPERS: string[] = [
  'take your time!',
  'no wrong crumbs',
  'hmm interesting...',
  'smells good in here',
];

/**
 * All 12 dessert results.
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
  },
};

/**
 * All 15 quiz questions.
 * Each dessert (1–12) appears in exactly 5 answers for equal probability.
 * (Q10 D adjusted from 4 to 5 to keep the exact 5-per-dessert balance noted in the spec.)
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
      { id: '4a', text: 'Fairy lights everywhere', dessertId: 1 },
      { id: '4b', text: 'Books and one fancy mug', dessertId: 2 },
      { id: '4c', text: 'Colour-coded everything', dessertId: 4 },
      { id: '4d', text: '14 plushies', dessertId: 9 },
    ],
  },
  {
    id: 5,
    prompt: 'In a group project you are...',
    options: [
      { id: '5a', text: 'The secretly caring critic', dessertId: 6 },
      { id: '5b', text: 'The leader', dessertId: 10 },
      { id: '5c', text: 'The peacemaker', dessertId: 3 },
      { id: '5d', text: 'The one who forgot, but has vibes', dessertId: 7 },
    ],
  },
  {
    id: 6,
    prompt: 'Pick a superpower',
    options: [
      { id: '6a', text: 'Turning invisible in black', dessertId: 11 },
      { id: '6b', text: 'Making things perfect', dessertId: 4 },
      { id: '6c', text: 'Knowing every old secret', dessertId: 8 },
      { id: '6d', text: 'Endless energy', dessertId: 12 },
    ],
  },
  {
    id: 7,
    prompt: 'Your phone wallpaper',
    options: [
      { id: '7a', text: 'Confetti selfie', dessertId: 1 },
      { id: '7b', text: 'Moody movie scene', dessertId: 11 },
      { id: '7c', text: 'Minimal and pastel', dessertId: 4 },
      { id: '7d', text: 'A mysterious locked door', dessertId: 6 },
    ],
  },
  {
    id: 8,
    prompt: 'At a party you...',
    options: [
      { id: '8a', text: 'Sip something elegant', dessertId: 2 },
      { id: '8b', text: 'Try every game at once', dessertId: 7 },
      { id: '8c', text: "Refill everyone's plate", dessertId: 12 },
      { id: '8d', text: 'Stick with your best people', dessertId: 5 },
    ],
  },
  {
    id: 9,
    prompt: 'A cat ignores you. You...',
    options: [
      { id: '9a', text: 'Float away, unbothered', dessertId: 9 },
      { id: '9b', text: 'Offer it a blanket', dessertId: 3 },
      { id: '9c', text: 'Bring it a small feast', dessertId: 8 },
      { id: '9d', text: 'Ignore it better', dessertId: 10 },
    ],
  },
  {
    id: 10,
    prompt: 'Favourite smell',
    options: [
      { id: '10a', text: 'Birthday candles', dessertId: 1 },
      { id: '10b', text: 'Rain on the street', dessertId: 9 },
      { id: '10c', text: 'Fresh donuts', dessertId: 7 },
      { id: '10d', text: 'Freshly baked bread', dessertId: 5 },
    ],
  },
  {
    id: 11,
    prompt: 'Your text style',
    options: [
      { id: '11a', text: '"k." (but with love)', dessertId: 11 },
      { id: '11b', text: 'Long, poetic, at midnight', dessertId: 2 },
      { id: '11c', text: 'Voice notes full of advice', dessertId: 8 },
      { id: '11d', text: '"omw!" (and you are)', dessertId: 5 },
    ],
  },
  {
    id: 12,
    prompt: 'A surprise test tomorrow!',
    options: [
      { id: '12a', text: 'Make a cozy study nest', dessertId: 3 },
      { id: '12b', text: 'Pretend you are fine', dessertId: 6 },
      { id: '12c', text: 'Make a timetable', dessertId: 10 },
      { id: '12d', text: '"We got this!"', dessertId: 12 },
    ],
  },
  {
    id: 13,
    prompt: 'Choose a pet',
    options: [
      { id: '13a', text: 'A puppy in a bow tie', dessertId: 1 },
      { id: '13b', text: 'A wise old tortoise', dessertId: 8 },
      { id: '13c', text: 'A very serious cat', dessertId: 10 },
      { id: '13d', text: 'A swan', dessertId: 4 },
    ],
  },
  {
    id: 14,
    prompt: 'Travel style',
    options: [
      { id: '14a', text: 'Cafés and museums', dessertId: 2 },
      { id: '14b', text: 'Grumpy at first, then loving it', dessertId: 6 },
      { id: '14c', text: 'Sleeping on the train', dessertId: 9 },
      { id: '14d', text: 'Night walk with headphones', dessertId: 11 },
    ],
  },
  {
    id: 15,
    prompt: 'Grab a dessert, quick!',
    options: [
      { id: '15a', text: 'Something soft and warm', dessertId: 3 },
      { id: '15b', text: 'A classic cookie', dessertId: 5 },
      { id: '15c', text: 'Anything with a hole', dessertId: 7 },
      { id: '15d', text: 'A tall syrupy stack', dessertId: 12 },
    ],
  },
];

/**
 * Chaotic mode: 15 extra-silly bonus questions.
 * Uses the exact same 5-per-dessert ID balance as QUIZ_QUESTIONS.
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
      { id: 'c4a', text: 'Emergency birthday candles', dessertId: 1 },
      { id: 'c4b', text: 'A book you keep rereading', dessertId: 2 },
      { id: 'c4c', text: 'Three identical pastel pens', dessertId: 4 },
      { id: 'c4d', text: 'One very squishable frog plush', dessertId: 9 },
    ],
  },
  {
    id: 105,
    prompt: 'The Wi-Fi dies for 10 minutes. You...',
    options: [
      { id: 'c5a', text: 'Stare dramatically out the window', dessertId: 6 },
      { id: 'c5b', text: 'Restart the router efficiently', dessertId: 10 },
      { id: 'c5c', text: 'Calm everyone with cocoa', dessertId: 3 },
      { id: 'c5d', text: 'Accidentally start a carpet fort', dessertId: 7 },
    ],
  },
  {
    id: 106,
    prompt: 'A wizard hands you one tiny potion',
    options: [
      { id: 'c6a', text: 'Instant cool-lighting aura', dessertId: 11 },
      { id: 'c6b', text: 'Zero crooked picture frames ever', dessertId: 4 },
      { id: 'c6c', text: 'Every grandma trusts you', dessertId: 8 },
      { id: 'c6d', text: 'Never yawn before midnight', dessertId: 12 },
    ],
  },
  {
    id: 107,
    prompt: 'Your villain origin story involves...',
    options: [
      { id: 'c7a', text: 'Banned glitter at a party', dessertId: 1 },
      { id: 'c7b', text: 'Someone touching your hoodie', dessertId: 11 },
      { id: 'c7c', text: 'Misaligned PowerPoint text', dessertId: 4 },
      { id: 'c7d', text: 'A mild compliment you denied', dessertId: 6 },
    ],
  },
  {
    id: 108,
    prompt: 'At a museum of cheese you...',
    options: [
      { id: 'c8a', text: 'Critique the lighting gently', dessertId: 2 },
      { id: 'c8b', text: 'Lose your group in 12 seconds', dessertId: 7 },
      { id: 'c8c', text: 'Bring toothpicks for everyone', dessertId: 12 },
      { id: 'c8d', text: 'Find the coziest bench together', dessertId: 5 },
    ],
  },
  {
    id: 109,
    prompt: 'A raccoon judges your outfit. You...',
    options: [
      { id: 'c9a', text: 'Drift away like a polite ghost', dessertId: 9 },
      { id: 'c9b', text: 'Ask if it feels chilly outside', dessertId: 3 },
      { id: 'c9c', text: 'Feed it half a sandwich', dessertId: 8 },
      { id: 'c9d', text: 'Judge its tail posture back', dessertId: 10 },
    ],
  },
  {
    id: 110,
    prompt: 'Best unexpected smell in a hallway',
    options: [
      { id: 'c10a', text: 'Sparklers and strawberry cake', dessertId: 1 },
      { id: 'c10b', text: 'Fresh laundry on a sunny day', dessertId: 9 },
      { id: 'c10c', text: 'Mystery fairground sugar clouds', dessertId: 7 },
      { id: 'c10d', text: 'Toasted cinnamon butter', dessertId: 5 },
    ],
  },
  {
    id: 111,
    prompt: 'Pick a ringtone for your grandma',
    options: [
      { id: 'c11a', text: 'One muffled bass chord', dessertId: 11 },
      { id: 'c11b', text: 'Dramatic French accordion', dessertId: 2 },
      { id: 'c11c', text: 'A soothing kettle whistle', dessertId: 8 },
      { id: 'c11d', text: 'Cheerful classic ding-dong', dessertId: 5 },
    ],
  },
  {
    id: 112,
    prompt: 'Your umbrella flips inside out!',
    options: [
      { id: 'c12a', text: 'Laugh and share a friend’s', dessertId: 3 },
      { id: 'c12b', text: 'Pretend this was your plan', dessertId: 6 },
      { id: 'c12c', text: 'Own a backup mini umbrella', dessertId: 10 },
      { id: 'c12d', text: 'Sprint singing through puddles', dessertId: 12 },
    ],
  },
  {
    id: 113,
    prompt: 'A tiny frog applies to be your roommate',
    options: [
      { id: 'c13a', text: 'Throw a welcome banner party', dessertId: 1 },
      { id: 'c13b', text: 'Ask for its best proverb', dessertId: 8 },
      { id: 'c13c', text: 'Sign a crisp chore chart', dessertId: 10 },
      { id: 'c13d', text: 'Paint its pond pastel green', dessertId: 4 },
    ],
  },
  {
    id: 114,
    prompt: 'Ideal secret hideout',
    options: [
      { id: 'c14a', text: 'Velvet booth above a café', dessertId: 2 },
      { id: 'c14b', text: 'Tiny attic with fairy lights', dessertId: 6 },
      { id: 'c14c', text: 'Giant hammock in the sky', dessertId: 9 },
      { id: 'c14d', text: 'Rooftop with rainy headphones', dessertId: 11 },
    ],
  },
  {
    id: 115,
    prompt: 'Final boss: midnight fridge light!',
    options: [
      { id: 'c15a', text: 'Reheat something comforting', dessertId: 3 },
      { id: 'c15b', text: 'Grab milk and one cookie', dessertId: 5 },
      { id: 'c15c', text: 'Balance snacks like Jenga', dessertId: 7 },
      { id: 'c15d', text: 'Accidentally cook a feast', dessertId: 12 },
    ],
  },
];

/**
 * Adds points across all 15 answers.
 * Tie-breaker: the tied dessert chosen most recently wins.
 */
export function calculateDessertResult(
  answers: Record<number, DessertId>,
  questions: QuizQuestion[] = QUIZ_QUESTIONS
): Dessert {
  const scores: Record<number, number> = {};
  const lastChosenAt: Record<number, number> = {};

  for (let id = 1; id <= 12; id++) {
    scores[id] = 0;
    lastChosenAt[id] = -1;
  }

  questions.forEach((question, index) => {
    const pickedId = answers[question.id];
    if (pickedId) {
      scores[pickedId] += 1;
      lastChosenAt[pickedId] = index;
    }
  });

  let winningId: DessertId = 1;
  for (let id = 2; id <= 12; id++) {
    const candidate = id as DessertId;
    if (
      scores[candidate] > scores[winningId] ||
      (scores[candidate] === scores[winningId] &&
        lastChosenAt[candidate] > lastChosenAt[winningId])
    ) {
      winningId = candidate;
    }
  }

  return DESSERTS[winningId];
}

export function shuffleOptions(options: QuizOption[]): QuizOption[] {
  const copy = [...options];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
