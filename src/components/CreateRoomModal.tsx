import React, { useState } from 'react';
import { X, Sparkles, Plus, Hash } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Room } from '../types';

interface CreateRoomModalProps {
  onCreateRoom: (roomData: Omit<Room, 'id' | 'createdAt'>) => void;
  onClose: () => void;
}

const ROOM_EMOJIS = ['🌸', '☕', '🎨', '🌙', '🍓', '🍰', '🧸', '🍵', '🎧', '✨', '🫧', '🌷', '🌿', '🧁', '🍦', '🥞'];

const THEME_COLORS = [
  { name: 'Pink Sakura', color: '#fbcfe8' },
  { name: 'Matcha Green', color: '#bbf7d0' },
  { name: 'Peach Sunset', color: '#fed7aa' },
  { name: 'Moonlight Blue', color: '#c7d2fe' },
  { name: 'Buttercup Yellow', color: '#fef08a' },
  { name: 'Lavender Mist', color: '#e9d5ff' },
  { name: 'Strawberry Rose', color: '#fecdd3' },
  { name: 'Sky Breeze', color: '#bae6fd' },
];

export const CreateRoomModal: React.FC<CreateRoomModalProps> = ({
  onCreateRoom,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [emoji, setEmoji] = useState('🌸');
  const [themeColor, setThemeColor] = useState('#fbcfe8');
  const [category, setCategory] = useState<'community' | 'aesthetic' | 'cozy' | 'creative'>('community');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const slug = name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-');

    onCreateRoom({
      name: `${emoji} ${name.trim()}`,
      slug: slug || 'cozy-room',
      description: description.trim() || 'A cute pastel space to chat and share vibes ✨',
      emoji,
      themeColor,
      category,
    });

    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#fbcfe8', '#fed7aa', '#c7d2fe', '#bbf7d0'],
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fadeIn">
      <div 
        id="create-room-modal"
        className="w-full max-w-md bg-white/95 dark:bg-[#201a30] rounded-3xl border border-pink-200 dark:border-purple-800 shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="p-4 border-b border-pink-100 dark:border-purple-900/60 flex items-center justify-between bg-pink-50/50 dark:bg-purple-950/40">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-2xl bg-pink-200 dark:bg-purple-900 flex items-center justify-center text-lg shadow-xs">
              🌸
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-gray-800 dark:text-pink-100">
                Create a Cozy Room
              </h3>
              <p className="text-xs text-pink-500 dark:text-purple-300">
                Open a new aesthetic corner for your friends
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Room Name */}
          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-pink-200 mb-1">
              Room Name
            </label>
            <div className="flex gap-2">
              {/* Selected Emoji Icon */}
              <div 
                className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl shadow-xs border border-pink-200 dark:border-purple-700 flex-shrink-0"
                style={{ backgroundColor: themeColor + '60' }}
              >
                {emoji}
              </div>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Vanilla Bean Corner"
                maxLength={30}
                required
                className="flex-1 px-3 py-2 rounded-2xl bg-pink-50/80 dark:bg-purple-950/60 border border-pink-200 dark:border-purple-800 text-sm text-gray-800 dark:text-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-pink-200 mb-1">
              Room Topic / Description
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What vibes belong in this room?"
              maxLength={80}
              className="w-full px-3 py-2 rounded-2xl bg-pink-50/80 dark:bg-purple-950/60 border border-pink-200 dark:border-purple-800 text-xs text-gray-800 dark:text-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
          </div>

          {/* Emoji Picker */}
          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-pink-200 mb-1.5">
              Choose Room Icon
            </label>
            <div className="grid grid-cols-8 gap-1.5">
              {ROOM_EMOJIS.map((em) => (
                <button
                  type="button"
                  key={em}
                  onClick={() => setEmoji(em)}
                  className={`
                    w-9 h-9 rounded-xl flex items-center justify-center text-lg transition-transform hover:scale-115
                    ${emoji === em ? 'bg-pink-200 dark:bg-purple-800 ring-2 ring-pink-400' : 'bg-pink-50 dark:bg-purple-950/40'}
                  `}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          {/* Theme Color */}
          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-pink-200 mb-1.5">
              Room Pastel Theme
            </label>
            <div className="grid grid-cols-4 gap-2">
              {THEME_COLORS.map((tc) => {
                const isSelected = themeColor === tc.color;
                return (
                  <button
                    type="button"
                    key={tc.color}
                    onClick={() => setThemeColor(tc.color)}
                    className={`
                      p-2 rounded-xl border flex items-center gap-1.5 text-xs font-semibold transition
                      ${isSelected ? 'ring-2 ring-pink-500 scale-102 border-pink-400' : 'border-gray-200 dark:border-purple-800 opacity-80 hover:opacity-100'}
                    `}
                    style={{ backgroundColor: tc.color + '40' }}
                  >
                    <div className="w-3.5 h-3.5 rounded-full border border-white" style={{ backgroundColor: tc.color }} />
                    <span className="truncate text-[11px] text-gray-800 dark:text-pink-100">{tc.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-pink-200 mb-1.5">
              Category
            </label>
            <div className="flex gap-2">
              {[
                { id: 'community', label: 'Community' },
                { id: 'cozy', label: 'Cozy' },
                { id: 'creative', label: 'Creative' },
                { id: 'aesthetic', label: 'Aesthetic' },
              ].map((c) => (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => setCategory(c.id as any)}
                  className={`
                    flex-1 py-1.5 rounded-xl text-xs font-bold transition
                    ${category === c.id 
                      ? 'bg-pink-300 dark:bg-purple-800 text-pink-950 dark:text-pink-100 shadow-xs' 
                      : 'bg-pink-50 dark:bg-purple-950/40 text-gray-600 dark:text-purple-300 hover:bg-pink-100'}
                  `}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-2xl text-xs font-bold text-gray-600 dark:text-purple-300 hover:bg-pink-100 dark:hover:bg-purple-900/50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2 rounded-2xl text-xs font-bold bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400 text-white shadow-md hover:scale-102 transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Create Room 🌸</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
