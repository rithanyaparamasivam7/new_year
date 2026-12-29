export const PHOTOS = {
  flowersSmiling: '/photos/01-flowers-smiling.jpg',
  flowersWide: '/photos/02-flowers-wide.jpg',
  heartHands: '/photos/03-heart-hands.jpg',
  palmPath: '/photos/04-palm-path.jpg',
  sanjuHorse: '/photos/05-sanju-horse.jpg',
  temple: '/photos/06-temple.jpg',
  palmPathClose: '/photos/07-palm-path-close.jpg',
  standingTogether: '/photos/08-standing-together.jpg',
} as const;

export const ALL_PHOTOS_ORDERED = [
  { src: PHOTOS.flowersSmiling, alt: 'Sanju and Rithu smiling beneath bougainvillea flowers' },
  { src: PHOTOS.flowersWide, alt: 'Sanju and Rithu framed by pink bougainvillea and palms' },
  { src: PHOTOS.heartHands, alt: 'Sanju and Rithu forming a heart with their hands' },
  { src: PHOTOS.palmPath, alt: 'Walking together beneath coconut palms' },
  { src: PHOTOS.sanjuHorse, alt: 'Sanju standing beside a white horse' },
  { src: PHOTOS.temple, alt: 'Sanju and Rithu at the temple pillars' },
  { src: PHOTOS.palmPathClose, alt: 'Standing side by side along the palm grove path' },
  { src: PHOTOS.standingTogether, alt: 'Sanju and Rithu standing together in the grove' },
];

export const PART_A_TITLE = 'Random Beautiful Thoughts: Sanju ❤️';

export const PART_A_BEFORE_QUOTE = [
  'Sanju, you are a beautiful person who unexpectedly walked into my life. Your entry was never planned, yet somehow, you became someone I would remember in the most beautiful ways. Even today, I can vividly recall the very first moment I saw you.',
  "We had all gone to Thindal Temple in our cars. I was the first one to step out of my car, eagerly waiting to catch a glimpse of you. Your car was parked immediately behind ours. Everyone started getting out, while you were still sitting in the seat behind the driver's seat. You slowly placed one leg outside the car, rested it on the ground, and then stepped out completely.",
  "I didn't get to see your face properly because, the very moment you stepped out, I happened to turn aside. A few minutes later, I casually looked at you, and suddenly, my heart started racing. It felt as though my blood was boiling with excitement, and I could feel those little butterflies dancing in my stomach.",
  'When everyone arrived, we headed to the Vinayagar Temple to begin the day with His blessings. You walked a few steps ahead of me. Suddenly, you stopped and stepped aside to adjust your pants. We all halted in front of the pillar to pray, but my eyes kept wandering, searching for you again and again.',
  'After that, we went upstairs, and both of us got an opportunity to speak privately. I had so many questions and insecurities that I wanted to ask you about. There were also so many things I wanted to confess to you. But you answered as though you had already read my heart.',
  'I still remember those words you said:',
];

export const PART_A_QUOTE = '"You do whatever you like or want. I don\'t have any objection."';

export const PART_A_AFTER_QUOTE = [
  "I don't know whether you said those words casually or without giving them much thought, but for me, they meant something far beyond what you might have imagined. The moment I heard them, I felt like crying. Maybe, to you, those words were just an ordinary response, but to me, they were everything. They weren't just the bare minimum; they were my dream words. ❤️",
];

export const PART_B_TITLE = "A Monday I Couldn't Wait For ❤️";

export const PART_B_FIRST_HALF = [
  'Monday... Although the first day of the week usually feels so heavy to me, for the very first time in my entire life, I found myself eagerly waiting for a Monday.',
  'Why?',
  'Because it meant I was going to meet you again.',
  'I wanted to make that day special for you, so I bought you a beautiful bouquet of flowers. I was walking inside the room, holding the bouquet in my hands. Your mother came and handed me the flowers you all had bought. Meanwhile, you had also entered the hall from the other side.',
  'The very moment you entered the hall, my eyes found you. And, to my happiness, you saw me too.',
  'We exchanged an eye contact that became one of the loveliest moments for me. It was such a beautiful little moment, one that I wish I could relive over and over again.',
  'Then, I handed the bouquet to you.',
  'But what happened next made the moment even more special.',
  'After receiving the bouquet, you bent down and offered the same flowers back to me. It was as though you wanted to give those beautiful flowers to me instead.',
];

export const PART_B_SECOND_HALF = [
  'For a moment, it felt like a dream come true. Something I had only imagined was suddenly happening right in front of my eyes.',
  "Since I was surrounded by so many people, it wasn't possible to admire you continuously. But whenever I got the slightest opportunity, my eyes would automatically search for you. And whenever possible, I kept stealing little glances at you.",
  'I still remember the way you smiled at me. I remember how you teased me by asking for a golden teacup when I served you tea. Even the tiniest details of that day have found a permanent place in my heart.',
  'The ring, the bracelet, the watch, the shoes, the dress... Everything is still so vividly alive in my eyes.',
  "Sanju, I don't think you realise how beautifully these little moments have settled in my heart. I remember the way you looked, the way you smiled, the way you teased me, and even those little gestures that you might have forgotten by now.",
  'Perhaps, for everyone else, it was just another ordinary day. But for me, every little moment was precious.',
  'I was surrounded by so many people, yet my attention kept finding its way back to you.',
  "Sanju, I don't want to let go of these beautiful memories. I wish to keep collecting a thousand more moments with you.",
  "I don't want to lose the little things that make you special to me. I want to remember your smile, your words, your presence, and every tiny detail that makes my heart smile.",
  'Love you, Sanju. ❤️',
];

export interface MemoryHotspot {
  id: 'smile' | 'watch';
  label: string;
  x: number; // percentage on 02-flowers-wide.jpg (3:4 portrait)
  y: number;
  memory: string;
}

export const MEMORY_HOTSPOTS: MemoryHotspot[] = [
  {
    id: 'smile',
    label: 'Smile',
    x: 65.5,
    y: 50.0,
    memory: 'I still remember the way you smiled at me.',
  },
  {
    id: 'watch',
    label: 'Watch',
    x: 72.0,
    y: 82.2,
    memory: 'Even your watch is still so vividly alive in my eyes.',
  },
];

// Coordinates (% inside square/wide heart stage) arranged along a heart curve for all 8 photos
export const HEART_COLLAGE_SLOTS = [
  { x: 50, y: 27, rot: -2, startX: 0, startY: -220 },
  { x: 32, y: 17, rot: -6, startX: -260, startY: -180 },
  { x: 68, y: 17, rot: 5, startX: 260, startY: -180 },
  { x: 18, y: 36, rot: -8, startX: -320, startY: -40 },
  { x: 82, y: 36, rot: 7, startX: 320, startY: -40 },
  { x: 28, y: 59, rot: -5, startX: -240, startY: 160 },
  { x: 72, y: 59, rot: 5, startX: 240, startY: 160 },
  { x: 50, y: 78, rot: 1, startX: 0, startY: 260 },
];
