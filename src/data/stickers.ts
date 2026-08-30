import { Sticker } from '../types';

export const STICKER_CATEGORIES = [
  { id: 'all', name: 'All Stickers', emoji: '✨' },
  { id: 'critters', name: 'Cozy Critters', emoji: '🧸' },
  { id: 'cafe', name: 'Cafe & Sweets', emoji: '🍓' },
  { id: 'dreamy', name: 'Dreamy & Stars', emoji: '🌙' },
  { id: 'botanical', name: 'Flowers & Nature', emoji: '🌷' },
  { id: 'mood', name: 'Mood Stamps', emoji: '💌' },
];

export const PRESET_STICKERS: Sticker[] = [
  // Cozy Critters
  {
    id: 'critter-bunny-hug',
    name: 'Bunny Heart',
    category: 'critters',
    emoji: '🐰',
    svgOrUrl: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="45" fill="#fce7f3" />
      <ellipse cx="38" cy="30" rx="8" ry="18" fill="#fbcfe8" />
      <ellipse cx="62" cy="30" rx="8" ry="18" fill="#fbcfe8" />
      <ellipse cx="38" cy="30" rx="4" ry="12" fill="#f472b6" />
      <ellipse cx="62" cy="30" rx="4" ry="12" fill="#f472b6" />
      <circle cx="50" cy="56" r="28" fill="#ffffff" stroke="#fbcfe8" stroke-width="3" />
      <circle cx="42" cy="52" r="3.5" fill="#4a403d" />
      <circle cx="58" cy="52" r="3.5" fill="#4a403d" />
      <ellipse cx="37" cy="58" rx="4" ry="2.5" fill="#fda4af" opacity="0.8" />
      <ellipse cx="63" cy="58" rx="4" ry="2.5" fill="#fda4af" opacity="0.8" />
      <path d="M48 57 Q50 59 52 57" stroke="#4a403d" stroke-width="2" fill="none" stroke-linecap="round" />
      <text x="50" y="78" text-anchor="middle" font-size="16">💖</text>
    </svg>`,
  },
  {
    id: 'critter-bear-boba',
    name: 'Boba Bear',
    category: 'critters',
    emoji: '🧸',
    svgOrUrl: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="45" fill="#fef3c7" />
      <circle cx="30" cy="32" r="12" fill="#d97706" />
      <circle cx="70" cy="32" r="12" fill="#d97706" />
      <circle cx="30" cy="32" r="6" fill="#fde68a" />
      <circle cx="70" cy="32" r="6" fill="#fde68a" />
      <circle cx="50" cy="54" r="30" fill="#f59e0b" />
      <ellipse cx="50" cy="59" rx="14" ry="11" fill="#fef3c7" />
      <circle cx="42" cy="48" r="3.5" fill="#451a03" />
      <circle cx="58" cy="48" r="3.5" fill="#451a03" />
      <ellipse cx="50" cy="55" rx="4" ry="3" fill="#78350f" />
      <ellipse cx="36" cy="56" rx="4.5" ry="3" fill="#fca5a5" opacity="0.8" />
      <ellipse cx="64" cy="56" rx="4.5" ry="3" fill="#fca5a5" opacity="0.8" />
      <text x="50" y="86" text-anchor="middle" font-size="20">🧋</text>
    </svg>`,
  },
  {
    id: 'critter-cat-loaf',
    name: 'Purr Loaf',
    category: 'critters',
    emoji: '🐱',
    svgOrUrl: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="45" fill="#ede9fe" />
      <polygon points="32,24 24,44 42,38" fill="#c4b5fd" />
      <polygon points="68,24 58,38 76,44" fill="#c4b5fd" />
      <polygon points="33,27 27,41 40,37" fill="#fbcfe8" />
      <polygon points="67,27 60,37 73,41" fill="#fbcfe8" />
      <circle cx="50" cy="52" r="28" fill="#ffffff" stroke="#ddd6fe" stroke-width="2" />
      <path d="M40 50 Q43 47 46 50" stroke="#5b21b6" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <path d="M54 50 Q57 47 60 50" stroke="#5b21b6" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <polygon points="50,53 48,56 52,56" fill="#f472b6" />
      <ellipse cx="38" cy="56" rx="4" ry="2" fill="#f472b6" opacity="0.7" />
      <ellipse cx="62" cy="56" rx="4" ry="2" fill="#f472b6" opacity="0.7" />
      <text x="50" y="80" text-anchor="middle" font-size="18">✨</text>
    </svg>`,
  },
  {
    id: 'critter-frog-matcha',
    name: 'Matcha Froggy',
    category: 'critters',
    emoji: '🐸',
    svgOrUrl: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="45" fill="#dcfce7" />
      <circle cx="34" cy="35" r="14" fill="#86efac" />
      <circle cx="66" cy="35" r="14" fill="#86efac" />
      <circle cx="34" cy="35" r="5" fill="#14532d" />
      <circle cx="66" cy="35" r="5" fill="#14532d" />
      <ellipse cx="50" cy="55" rx="32" ry="24" fill="#86efac" />
      <ellipse cx="50" cy="62" rx="20" ry="14" fill="#bbf7d0" />
      <ellipse cx="32" cy="56" rx="5" ry="3.5" fill="#fca5a5" />
      <ellipse cx="68" cy="56" rx="5" ry="3.5" fill="#fca5a5" />
      <path d="M44 54 Q50 60 56 54" stroke="#166534" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <text x="50" y="86" text-anchor="middle" font-size="18">🍵</text>
    </svg>`,
  },
  {
    id: 'critter-duck-float',
    name: 'Ducky Float',
    category: 'critters',
    emoji: '🦆',
    svgOrUrl: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="45" fill="#e0f2fe" />
      <circle cx="50" cy="40" r="22" fill="#fef08a" />
      <circle cx="43" cy="37" r="3" fill="#713f12" />
      <circle cx="57" cy="37" r="3" fill="#713f12" />
      <ellipse cx="50" cy="44" rx="7" ry="4" fill="#fb923c" />
      <ellipse cx="37" cy="43" rx="4" ry="2.5" fill="#fca5a5" />
      <ellipse cx="63" cy="43" rx="4" ry="2.5" fill="#fca5a5" />
      <ellipse cx="50" cy="68" rx="28" ry="14" fill="#fed7aa" />
      <text x="50" y="82" text-anchor="middle" font-size="16">🫧</text>
    </svg>`,
  },

  // Cafe & Sweets
  {
    id: 'cafe-strawberry-cake',
    name: 'Berry Shortcake',
    category: 'cafe',
    emoji: '🍰',
    svgOrUrl: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="45" fill="#ffe4e6" />
      <polygon points="20,70 80,70 50,30" fill="#fef08a" />
      <polygon points="20,70 80,70 50,45" fill="#ffffff" />
      <ellipse cx="50" cy="34" rx="14" ry="8" fill="#ffffff" />
      <path d="M50 20 C42 12 36 28 50 36 C64 28 58 12 50 20 Z" fill="#f43f5e" />
      <circle cx="47" cy="25" r="1" fill="#fef08a" />
      <circle cx="53" cy="27" r="1" fill="#fef08a" />
      <text x="50" y="88" text-anchor="middle" font-size="14">🍓 Sweet!</text>
    </svg>`,
  },
  {
    id: 'cafe-matcha-latte',
    name: 'Heart Latte',
    category: 'cafe',
    emoji: '🍵',
    svgOrUrl: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="45" fill="#d1fae5" />
      <ellipse cx="50" cy="48" rx="30" ry="18" fill="#86efac" stroke="#10b981" stroke-width="2" />
      <path d="M20 48 C20 72 80 72 80 48" fill="#ecfdf5" stroke="#10b981" stroke-width="2" />
      <ellipse cx="50" cy="48" rx="22" ry="12" fill="#059669" />
      <path d="M50 43 C46 39 40 44 50 50 C60 44 54 39 50 43 Z" fill="#ffffff" />
      <text x="50" y="86" text-anchor="middle" font-size="14">🌿 Relax</text>
    </svg>`,
  },
  {
    id: 'cafe-macarons',
    name: 'Pastel Macarons',
    category: 'cafe',
    emoji: '🧁',
    svgOrUrl: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="45" fill="#fdf4ff" />
      <ellipse cx="50" cy="35" rx="22" ry="9" fill="#fbcfe8" stroke="#f472b6" stroke-width="1.5" />
      <ellipse cx="50" cy="50" rx="24" ry="9" fill="#fed7aa" stroke="#fb923c" stroke-width="1.5" />
      <ellipse cx="50" cy="65" rx="26" ry="10" fill="#a7f3d0" stroke="#34d399" stroke-width="1.5" />
      <text x="50" y="88" text-anchor="middle" font-size="14">✨ Treat</text>
    </svg>`,
  },
  {
    id: 'cafe-boba-cup',
    name: 'Taro Boba',
    category: 'cafe',
    emoji: '🧋',
    svgOrUrl: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="45" fill="#ede9fe" />
      <path d="M34 28 L66 28 L60 76 L40 76 Z" fill="#c4b5fd" stroke="#7c3aed" stroke-width="2" />
      <line x1="50" y1="12" x2="50" y2="40" stroke="#f43f5e" stroke-width="4" stroke-linecap="round" />
      <circle cx="46" cy="68" r="3.5" fill="#3b0764" />
      <circle cx="54" cy="70" r="3.5" fill="#3b0764" />
      <circle cx="48" cy="62" r="3.5" fill="#3b0764" />
      <text x="50" y="88" text-anchor="middle" font-size="14">🧋 Yum!</text>
    </svg>`,
  },

  // Dreamy & Whimsical
  {
    id: 'dreamy-cloud-rainbow',
    name: 'Pastel Cloud',
    category: 'dreamy',
    emoji: '☁️',
    svgOrUrl: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="45" fill="#eff6ff" />
      <path d="M30 60 Q20 60 22 50 Q22 40 32 40 Q36 30 48 30 Q60 30 64 40 Q74 40 76 50 Q78 60 68 60 Z" fill="#ffffff" stroke="#93c5fd" stroke-width="2.5" />
      <circle cx="42" cy="48" r="2.5" fill="#1e3a8a" />
      <circle cx="56" cy="48" r="2.5" fill="#1e3a8a" />
      <ellipse cx="37" cy="52" rx="3" ry="2" fill="#fda4af" />
      <ellipse cx="61" cy="52" rx="3" ry="2" fill="#fda4af" />
      <path d="M46 51 Q49 54 52 51" stroke="#1e3a8a" stroke-width="1.5" fill="none" stroke-linecap="round" />
      <text x="50" y="82" text-anchor="middle" font-size="16">✨ 🌈 ✨</text>
    </svg>`,
  },
  {
    id: 'dreamy-crescent-moon',
    name: 'Dreamy Moon',
    category: 'dreamy',
    emoji: '🌙',
    svgOrUrl: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="45" fill="#e0e7ff" />
      <path d="M55 22 C35 22 28 42 36 62 C44 80 68 78 74 66 C56 68 46 52 55 22 Z" fill="#fde047" stroke="#ca8a04" stroke-width="2" />
      <text x="68" y="38" font-size="16">✨</text>
      <text x="32" y="36" font-size="12">⭐</text>
      <text x="50" y="86" text-anchor="middle" font-size="13">🌙 Cozy Night</text>
    </svg>`,
  },
  {
    id: 'dreamy-sparkle-stars',
    name: 'Sparkle Aura',
    category: 'dreamy',
    emoji: '✨',
    svgOrUrl: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="45" fill="#fae8ff" />
      <polygon points="50,18 55,38 75,43 55,48 50,68 45,48 25,43 45,38" fill="#e879f9" stroke="#c026d3" stroke-width="1.5" />
      <text x="25" y="30" font-size="14">✨</text>
      <text x="70" y="65" font-size="14">✨</text>
      <text x="30" y="75" font-size="12">💖</text>
      <text x="50" y="88" text-anchor="middle" font-size="14">Glow Time</text>
    </svg>`,
  },

  // Botanical & Nature
  {
    id: 'nature-sakura-bloom',
    name: 'Cherry Blossom',
    category: 'botanical',
    emoji: '🌸',
    svgOrUrl: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="45" fill="#fff1f2" />
      <circle cx="50" cy="32" r="14" fill="#fbcfe8" />
      <circle cx="67" cy="45" r="14" fill="#fbcfe8" />
      <circle cx="60" cy="65" r="14" fill="#fbcfe8" />
      <circle cx="40" cy="65" r="14" fill="#fbcfe8" />
      <circle cx="33" cy="45" r="14" fill="#fbcfe8" />
      <circle cx="50" cy="50" r="10" fill="#f43f5e" />
      <circle cx="50" cy="50" r="5" fill="#fef08a" />
      <text x="50" y="88" text-anchor="middle" font-size="14">🌸 In Bloom</text>
    </svg>`,
  },
  {
    id: 'nature-cute-mushroom',
    name: 'Cozy Mushroom',
    category: 'botanical',
    emoji: '🍄',
    svgOrUrl: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="45" fill="#fef2f2" />
      <path d="M22 52 C22 28 78 28 78 52 Z" fill="#f87171" stroke="#dc2626" stroke-width="2" />
      <circle cx="38" cy="40" r="4.5" fill="#ffffff" />
      <circle cx="60" cy="38" r="4.5" fill="#ffffff" />
      <circle cx="49" cy="46" r="3.5" fill="#ffffff" />
      <rect x="42" y="52" width="16" height="20" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" />
      <circle cx="46" cy="60" r="1.5" fill="#713f12" />
      <circle cx="54" cy="60" r="1.5" fill="#713f12" />
      <text x="50" y="86" text-anchor="middle" font-size="14">🍄 Sprout</text>
    </svg>`,
  },

  // Mood Stamps
  {
    id: 'stamp-good-vibes',
    name: 'Good Vibes Stamp',
    category: 'mood',
    emoji: '💖',
    svgOrUrl: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <rect x="10" y="15" width="80" height="70" rx="16" fill="#fef9c3" stroke="#facc15" stroke-width="3" stroke-dasharray="6 3" />
      <text x="50" y="42" text-anchor="middle" font-size="22">✨🌸✨</text>
      <text x="50" y="62" text-anchor="middle" font-family="'Quicksand', sans-serif" font-weight="700" font-size="13" fill="#854d0e">GOOD VIBES</text>
      <text x="50" y="76" text-anchor="middle" font-size="10" fill="#a16207">ONLY 100%</text>
    </svg>`,
  },
  {
    id: 'stamp-sending-love',
    name: 'Sending Love',
    category: 'mood',
    emoji: '💌',
    svgOrUrl: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <rect x="10" y="15" width="80" height="70" rx="16" fill="#ffe4e6" stroke="#fb7185" stroke-width="3" />
      <text x="50" y="42" text-anchor="middle" font-size="24">💌</text>
      <text x="50" y="62" text-anchor="middle" font-family="'Quicksand', sans-serif" font-weight="700" font-size="12" fill="#be123c">SENDING LOVE</text>
      <text x="50" y="76" text-anchor="middle" font-size="11" fill="#e11d48">xoxo 💖</text>
    </svg>`,
  },
  {
    id: 'stamp-yay-ribbon',
    name: 'Yay Ribbon',
    category: 'mood',
    emoji: '🎀',
    svgOrUrl: `<svg viewBox="0 0 100 100" class="w-full h-full">
      <circle cx="50" cy="50" r="44" fill="#ccfbf1" stroke="#2dd4bf" stroke-width="2.5" />
      <text x="50" y="44" text-anchor="middle" font-size="24">🎀</text>
      <text x="50" y="64" text-anchor="middle" font-family="'Quicksand', sans-serif" font-weight="700" font-size="15" fill="#0f766e">YAY!</text>
      <text x="50" y="78" text-anchor="middle" font-size="11" fill="#0d9488">so proud ✨</text>
    </svg>`,
  },
];
