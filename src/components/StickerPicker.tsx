import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Search, 
  Plus, 
  Palette, 
  Upload, 
  Heart,
  Sticker as StickerIcon
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Sticker } from '../types';
import { STICKER_CATEGORIES, PRESET_STICKERS } from '../data/stickers';

interface StickerPickerProps {
  customStickers: Sticker[];
  onSelectSticker: (sticker: Sticker) => void;
  onOpenDoodle: () => void;
  onUploadCustomSticker: (file: File) => void;
  onClose: () => void;
}

export const StickerPicker: React.FC<StickerPickerProps> = ({
  customStickers,
  onSelectSticker,
  onOpenDoodle,
  onUploadCustomSticker,
  onClose,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [search, setSearch] = useState<string>('');

  const allAvailableStickers = [...PRESET_STICKERS, ...customStickers];

  const filteredStickers = allAvailableStickers.filter((st) => {
    const matchesCategory = activeCategory === 'all' 
      ? true 
      : activeCategory === 'custom'
      ? st.isCustom
      : st.category === activeCategory;

    const matchesSearch = search.trim() === ''
      ? true
      : st.name.toLowerCase().includes(search.toLowerCase()) ||
        st.category.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleSend = (sticker: Sticker) => {
    onSelectSticker(sticker);
    confetti({
      particleCount: 20,
      spread: 50,
      origin: { y: 0.8 },
      colors: ['#f472b6', '#fbcfe8', '#fed7aa', '#c7d2fe', '#bbf7d0'],
    });
    onClose();
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUploadCustomSticker(e.target.files[0]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fadeIn">
      <div 
        id="sticker-picker-modal"
        className="w-full max-w-lg bg-white/95 dark:bg-[#201a30] rounded-3xl border border-pink-200 dark:border-purple-800 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
      >
        {/* Header */}
        <div className="p-4 border-b border-pink-100 dark:border-purple-900/60 flex items-center justify-between bg-pink-50/50 dark:bg-purple-950/40">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-2xl bg-gradient-to-tr from-pink-300 to-purple-300 flex items-center justify-center text-lg shadow-xs">
              🧸
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-gray-800 dark:text-pink-100">
                Aesthetic Sticker Studio
              </h3>
              <p className="text-xs text-pink-500 dark:text-purple-300">
                Express cozy emotions & pastel aesthetics
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-purple-200 hover:bg-pink-100 dark:hover:bg-purple-900/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Actions Bar */}
        <div className="p-3 border-b border-pink-100 dark:border-purple-900/40 flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-pink-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search stickers (e.g. bunny, boba, matcha)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-full bg-pink-50/70 dark:bg-purple-950/60 border border-pink-200 dark:border-purple-800 text-xs text-gray-800 dark:text-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
          </div>

          {/* Draw Doodle Sticker Button */}
          <button
            onClick={() => {
              onClose();
              onOpenDoodle();
            }}
            title="Draw your own custom sticker"
            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 hover:bg-amber-200 transition shadow-xs whitespace-nowrap"
          >
            <Palette className="w-3.5 h-3.5" />
            <span>Doodle</span>
          </button>

          {/* Upload Custom Sticker Button */}
          <label className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-pink-100 dark:bg-purple-900/60 text-pink-800 dark:text-pink-200 hover:bg-pink-200 transition shadow-xs cursor-pointer whitespace-nowrap">
            <Upload className="w-3.5 h-3.5" />
            <span>Upload</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileInput}
            />
          </label>
        </div>

        {/* Categories Bar */}
        <div className="px-3 py-2 border-b border-pink-100 dark:border-purple-900/40 flex items-center gap-1.5 overflow-x-auto no-scrollbar bg-pink-50/30 dark:bg-purple-950/20">
          {STICKER_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`
                  flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all
                  ${isSelected
                    ? 'bg-pink-200 dark:bg-purple-800 text-pink-900 dark:text-pink-100 shadow-xs ring-1 ring-pink-300'
                    : 'bg-white/80 dark:bg-purple-950/40 text-gray-600 dark:text-purple-300 hover:bg-pink-50'}
                `}
              >
                <span>{cat.emoji}</span>
                <span>{cat.name}</span>
              </button>
            );
          })}
          {customStickers.length > 0 && (
            <button
              onClick={() => setActiveCategory('custom')}
              className={`
                flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all
                ${activeCategory === 'custom'
                  ? 'bg-pink-200 dark:bg-purple-800 text-pink-900 dark:text-pink-100 shadow-xs'
                  : 'bg-white/80 dark:bg-purple-950/40 text-gray-600 dark:text-purple-300'}
              `}
            >
              <span>🎨</span>
              <span>My Custom ({customStickers.length})</span>
            </button>
          )}
        </div>

        {/* Sticker Grid */}
        <div className="p-4 overflow-y-auto flex-1 grid grid-cols-3 sm:grid-cols-4 gap-3 max-h-96">
          {filteredStickers.map((st) => (
            <button
              key={st.id}
              onClick={() => handleSend(st)}
              className="p-3 rounded-2xl bg-pink-50/60 dark:bg-purple-950/40 border border-pink-100 dark:border-purple-900/60 hover:border-pink-300 dark:hover:border-purple-600 hover:bg-pink-100/70 dark:hover:bg-purple-900/50 transition-all hover:scale-105 group flex flex-col items-center justify-center text-center shadow-xs"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
                {st.svgOrUrl.startsWith('<svg') ? (
                  <div 
                    className="w-full h-full drop-shadow-xs group-hover:scale-110 transition-transform"
                    dangerouslySetInnerHTML={{ __html: st.svgOrUrl }}
                  />
                ) : (
                  <img
                    src={st.svgOrUrl}
                    alt={st.name}
                    className="w-full h-full object-contain drop-shadow-xs group-hover:scale-110 transition-transform rounded-xl"
                  />
                )}
              </div>
              <span className="text-[11px] font-semibold text-gray-700 dark:text-purple-200 mt-1.5 truncate max-w-full">
                {st.name}
              </span>
            </button>
          ))}

          {filteredStickers.length === 0 && (
            <div className="col-span-full py-12 text-center text-gray-400 dark:text-purple-400">
              <p className="text-sm font-semibold">No stickers found</p>
              <p className="text-xs mt-1">Try another search or draw your own custom doodle!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
