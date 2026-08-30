export interface AvatarOption {
  icon: string;
  label: string;
  category: 'animals' | 'nature' | 'sweets' | 'vibes';
}

export interface PastelBgOption {
  id: string;
  name: string;
  classes: string; // Tailwind bg gradient or solid + text color
  colorHex: string;
  borderClass: string;
}

export const AVATAR_ICONS: AvatarOption[] = [
  { icon: '🐰', label: 'Bunny', category: 'animals' },
  { icon: '🧸', label: 'Teddy Bear', category: 'animals' },
  { icon: '🐱', label: 'Kitty', category: 'animals' },
  { icon: '🐶', label: 'Puppy', category: 'animals' },
  { icon: '🐸', label: 'Froggy', category: 'animals' },
  { icon: '🐥', label: 'Chick', category: 'animals' },
  { icon: '🐼', label: 'Panda', category: 'animals' },
  { icon: '🦊', label: 'Fox', category: 'animals' },
  { icon: '🌸', label: 'Sakura', category: 'nature' },
  { icon: '🌷', label: 'Tulip', category: 'nature' },
  { icon: '🍄', label: 'Mushroom', category: 'nature' },
  { icon: '🌿', label: 'Sprout', category: 'nature' },
  { icon: '🍓', label: 'Strawberry', category: 'sweets' },
  { icon: '🍰', label: 'Cake', category: 'sweets' },
  { icon: '🧋', label: 'Boba Tea', category: 'sweets' },
  { icon: '🍵', label: 'Matcha', category: 'sweets' },
  { icon: '🧁', label: 'Cupcake', category: 'sweets' },
  { icon: '🌙', label: 'Moonlight', category: 'vibes' },
  { icon: '☁️', label: 'Soft Cloud', category: 'vibes' },
  { icon: '✨', label: 'Sparkles', category: 'vibes' },
  { icon: '🎀', label: 'Ribbon', category: 'vibes' },
  { icon: '🎨', label: 'Artist', category: 'vibes' },
  { icon: '🫧', label: 'Bubbles', category: 'vibes' },
  { icon: '💖', label: 'Heart', category: 'vibes' },
];

export const PASTEL_BG_OPTIONS: PastelBgOption[] = [
  {
    id: 'strawberry-milk',
    name: 'Strawberry Milk',
    classes: 'bg-gradient-to-tr from-pink-100 via-rose-100 to-pink-200 text-rose-800',
    colorHex: '#fecdd3',
    borderClass: 'border-pink-300',
  },
  {
    id: 'lilac-dream',
    name: 'Lilac Dream',
    classes: 'bg-gradient-to-tr from-purple-100 via-violet-100 to-fuchsia-100 text-purple-900',
    colorHex: '#e9d5ff',
    borderClass: 'border-purple-300',
  },
  {
    id: 'peach-sorbet',
    name: 'Peach Sorbet',
    classes: 'bg-gradient-to-tr from-orange-100 via-amber-100 to-rose-100 text-amber-900',
    colorHex: '#fed7aa',
    borderClass: 'border-amber-300',
  },
  {
    id: 'matcha-mint',
    name: 'Matcha Mint',
    classes: 'bg-gradient-to-tr from-emerald-100 via-green-100 to-teal-100 text-emerald-900',
    colorHex: '#bbf7d0',
    borderClass: 'border-emerald-300',
  },
  {
    id: 'buttercup-honey',
    name: 'Buttercup Honey',
    classes: 'bg-gradient-to-tr from-yellow-100 via-amber-50 to-orange-100 text-yellow-900',
    colorHex: '#fef08a',
    borderClass: 'border-yellow-300',
  },
  {
    id: 'sky-breeze',
    name: 'Sky Breeze',
    classes: 'bg-gradient-to-tr from-sky-100 via-blue-100 to-cyan-100 text-sky-900',
    colorHex: '#bae6fd',
    borderClass: 'border-sky-300',
  },
  {
    id: 'fairy-lavender',
    name: 'Fairy Lavender',
    classes: 'bg-gradient-to-tr from-fuchsia-100 via-pink-100 to-indigo-100 text-fuchsia-900',
    colorHex: '#f5d0fe',
    borderClass: 'border-fuchsia-300',
  },
  {
    id: 'cozy-latte',
    name: 'Cozy Latte',
    classes: 'bg-gradient-to-tr from-stone-100 via-amber-100 to-orange-100 text-stone-800',
    colorHex: '#e7e5e4',
    borderClass: 'border-stone-300',
  },
];

export const STATUS_PRESETS = [
  { emoji: '🌸', text: 'sipping strawberry milk' },
  { emoji: '✨', text: 'in my cozy zone' },
  { emoji: '🧋', text: 'enjoying taro boba' },
  { emoji: '🎧', text: 'lofi study beats' },
  { emoji: '🎨', text: 'doodling cute things' },
  { emoji: '🌙', text: 'late night dreaming' },
  { emoji: '🍵', text: 'peace & matcha tea' },
  { emoji: '🎀', text: 'making aesthetic memories' },
];

export function generateRandomUserProfile(): {
  id: string;
  name: string;
  handle: string;
  avatarIcon: string;
  avatarBg: string;
  statusEmoji: string;
  statusText: string;
} {
  const cuteNames = [
    'BerryBunny',
    'MatchaCloud',
    'PeachyPie',
    'LofiKitten',
    'HoneyBear',
    'MoonlitSprout',
    'SakuraBreeze',
    'VanillaLatte',
    'DaisyFairy',
    'CozyPanda',
    'StarryMimi',
    'PuffPastry',
  ];
  const randomName = cuteNames[Math.floor(Math.random() * cuteNames.length)];
  const randomIcon = AVATAR_ICONS[Math.floor(Math.random() * AVATAR_ICONS.length)].icon;
  const randomBg = PASTEL_BG_OPTIONS[Math.floor(Math.random() * PASTEL_BG_OPTIONS.length)].classes;
  const randomStatus = STATUS_PRESETS[Math.floor(Math.random() * STATUS_PRESETS.length)];
  const randomId = 'user-' + Math.random().toString(36).substring(2, 9);
  const handle = randomName.toLowerCase() + '_' + Math.floor(10 + Math.random() * 90);

  return {
    id: randomId,
    name: randomName,
    handle,
    avatarIcon: randomIcon,
    avatarBg: randomBg,
    statusEmoji: randomStatus.emoji,
    statusText: randomStatus.text,
  };
}
