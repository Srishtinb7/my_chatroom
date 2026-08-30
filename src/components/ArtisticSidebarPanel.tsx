import React from 'react';
import { Sparkles, Palette, Terminal, Settings } from 'lucide-react';
import { UserProfile, Sticker } from '../types';

interface ArtisticSidebarPanelProps {
  user: UserProfile;
  onOpenAvatarModal: () => void;
  onSendQuickSticker: (emoji: string) => void;
  onOpenDoodle: () => void;
  onOpenStickers: () => void;
  customStickersCount: number;
}

const QUICK_STAMP_EMOJIS = [
  { emoji: '🦄', name: 'Magic Unicorn', bg: 'hover:bg-pink-50 dark:hover:bg-pink-950/40' },
  { emoji: '🪐', name: 'Cosmic Saturn', bg: 'hover:bg-blue-50 dark:hover:bg-blue-950/40' },
  { emoji: '🍄', name: 'Forest Sprout', bg: 'hover:bg-green-50 dark:hover:bg-green-950/40' },
  { emoji: '🍋', name: 'Citrus Sun', bg: 'hover:bg-yellow-50 dark:hover:bg-yellow-950/40' },
  { emoji: '🍬', name: 'Pastel Candy', bg: 'hover:bg-purple-50 dark:hover:bg-purple-950/40' },
  { emoji: '🥨', name: 'Bakery Treat', bg: 'hover:bg-orange-50 dark:hover:bg-orange-950/40' },
  { emoji: '🍓', name: 'Berry Pop', bg: 'hover:bg-rose-50 dark:hover:bg-rose-950/40' },
  { emoji: '🦋', name: 'Blue Morpho', bg: 'hover:bg-sky-50 dark:hover:bg-sky-950/40' },
  { emoji: '☁️', name: 'Dream Cloud', bg: 'hover:bg-indigo-50 dark:hover:bg-indigo-950/40' },
];

export const ArtisticSidebarPanel: React.FC<ArtisticSidebarPanelProps> = ({
  user,
  onOpenAvatarModal,
  onSendQuickSticker,
  onOpenDoodle,
  onOpenStickers,
  customStickersCount,
}) => {
  return (
    <aside 
      id="artistic-right-panel"
      className="hidden xl:flex w-72 lg:w-80 flex-col p-6 gap-6 border-l border-[#F5EFE6] dark:border-purple-900/40 bg-[#FFFBF5] dark:bg-[#181326] overflow-y-auto"
    >
      {/* 1. Artist Profile Card */}
      <div className="bg-white dark:bg-[#221b33] p-5 rounded-[32px] shadow-sm border border-[#F5EFE6] dark:border-purple-900/60 relative group">
        <button
          onClick={onOpenAvatarModal}
          title="Customize Profile"
          className="absolute top-4 right-4 p-1.5 rounded-full text-gray-400 hover:text-pink-500 hover:bg-pink-50 dark:hover:bg-purple-900/40 transition"
        >
          <Settings className="w-4 h-4" />
        </button>

        {/* Circular Avatar */}
        <div 
          onClick={onOpenAvatarModal}
          className="w-20 h-20 bg-gradient-to-br from-[#FFD6EC] to-[#B1E1FF] dark:from-purple-900 dark:to-pink-800 rounded-full mx-auto mb-3 border-4 border-white dark:border-purple-800 shadow-md flex items-center justify-center text-3xl cursor-pointer hover:scale-105 transition-transform overflow-hidden"
        >
          {user.avatarImage ? (
            <img src={user.avatarImage} alt={user.name} className="w-full h-full object-cover" />
          ) : (
            <span>{user.avatarIcon}</span>
          )}
        </div>

        <h3 className="text-center font-bold text-[#4A4A4A] dark:text-pink-100 text-lg">
          {user.name}
        </h3>
        <p className="text-center text-xs text-gray-400 dark:text-purple-300/70 font-medium tracking-wide mt-0.5">
          @{user.handle || 'dreamer_core'}
        </p>

        {/* Badges */}
        <div className="flex justify-center gap-2 mt-3.5">
          <span className="px-3 py-1 bg-pink-50 dark:bg-pink-950/60 text-pink-500 text-[10px] font-bold rounded-full border border-pink-100 dark:border-pink-900 uppercase tracking-wider">
            Artist
          </span>
          <span className="px-3 py-1 bg-blue-50 dark:bg-blue-950/60 text-blue-500 text-[10px] font-bold rounded-full border border-blue-100 dark:border-blue-900 uppercase tracking-wider">
            Pro
          </span>
          <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 text-[10px] font-bold rounded-full border border-emerald-100 dark:border-emerald-900 uppercase tracking-wider">
            {user.statusEmoji || '✨'}
          </span>
        </div>

        {/* Quick Doodle trigger */}
        <div className="mt-4 pt-3 border-t border-[#F5EFE6] dark:border-purple-900/40 flex items-center justify-between text-xs">
          <span className="text-gray-500 dark:text-purple-300 font-medium">Art Studio:</span>
          <button
            onClick={onOpenDoodle}
            className="flex items-center gap-1 font-bold text-pink-600 dark:text-pink-300 hover:text-pink-700 dark:hover:text-pink-200 transition"
          >
            <Palette className="w-3.5 h-3.5" />
            <span>Draw Doodle</span>
          </button>
        </div>
      </div>

      {/* 2. Recent Stickers / Mood Stamps */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h4 className="text-[10px] uppercase font-black text-gray-400 dark:text-purple-400 tracking-[0.2em]">
            Recent Stickers
          </h4>
          <button
            onClick={onOpenStickers}
            className="text-[11px] font-bold text-pink-600 dark:text-purple-300 hover:underline"
          >
            View All ({customStickersCount})
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {QUICK_STAMP_EMOJIS.map((stamp) => (
            <button
              key={stamp.emoji}
              onClick={() => onSendQuickSticker(stamp.emoji)}
              title={`Send ${stamp.name} sticker`}
              className={`
                aspect-square bg-white dark:bg-[#221b33] rounded-2xl flex items-center justify-center text-2xl shadow-xs 
                border border-[#F5EFE6] dark:border-purple-900/50 cursor-pointer transition-all hover:scale-110 active:scale-95
                ${stamp.bg}
              `}
            >
              {stamp.emoji}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Local Run Guide / Terminal Card in Artistic Charcoal */}
      <div className="mt-auto p-4 bg-[#4A4A4A] dark:bg-[#201830] rounded-2xl text-[10px] text-[#D6D6D6] font-mono leading-relaxed shadow-sm border border-transparent dark:border-purple-900/40">
        <div className="flex items-center gap-1.5 text-[#FFD6EC] mb-1.5 font-bold">
          <Terminal className="w-3 h-3" />
          <span>// LOCAL RUN GUIDE</span>
        </div>
        <p className="text-gray-300">1. npm init -y</p>
        <p className="text-gray-300">2. npm i express socket.io</p>
        <p className="text-gray-300">3. create index.js & serve static</p>
        <p className="text-gray-300">4. db: chat.json (fs.read/write)</p>
        <p className="text-[#B1E1FF] mt-1 font-semibold">5. node index.js 🌸</p>
      </div>
    </aside>
  );
};
