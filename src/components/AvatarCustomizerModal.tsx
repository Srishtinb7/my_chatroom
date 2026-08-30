import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Upload, 
  Check, 
  RotateCcw, 
  Smile, 
  Heart,
  Palette
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserProfile } from '../types';
import { AVATAR_ICONS, PASTEL_BG_OPTIONS, STATUS_PRESETS } from '../data/avatars';

interface AvatarCustomizerModalProps {
  user: UserProfile;
  onSave: (updated: UserProfile) => void;
  onClose: () => void;
}

export const AvatarCustomizerModal: React.FC<AvatarCustomizerModalProps> = ({
  user,
  onSave,
  onClose,
}) => {
  const [name, setName] = useState(user.name);
  const [handle, setHandle] = useState(user.handle);
  const [avatarIcon, setAvatarIcon] = useState(user.avatarIcon);
  const [avatarBg, setAvatarBg] = useState(user.avatarBg);
  const [avatarImage, setAvatarImage] = useState<string | undefined>(user.avatarImage);
  const [statusEmoji, setStatusEmoji] = useState(user.statusEmoji || '🌸');
  const [statusText, setStatusText] = useState(user.statusText || 'in my cozy zone');
  const [activeTab, setActiveTab] = useState<'presets' | 'aura' | 'status' | 'custom'>('presets');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        setAvatarImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    const updated: UserProfile = {
      ...user,
      name: name.trim() || 'Cozy Friend',
      handle: handle.trim().replace(/^@/, '') || 'cozy_friend',
      avatarIcon,
      avatarBg,
      avatarImage,
      statusEmoji,
      statusText: statusText.trim(),
    };

    onSave(updated);

    // Cute celebration confetti
    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#f472b6', '#fb7185', '#c084fc', '#fde047', '#a7f3d0'],
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div 
        id="avatar-customizer-modal"
        className="w-full max-w-lg bg-white/95 dark:bg-[#201a30] rounded-3xl border border-pink-200 dark:border-purple-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-5 border-b border-pink-100 dark:border-purple-900/60 flex items-center justify-between bg-pink-50/50 dark:bg-purple-950/40">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-2xl bg-pink-200 dark:bg-purple-900 flex items-center justify-center text-lg">
              ✨
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-gray-800 dark:text-pink-100">
                Avatar & Profile Studio
              </h2>
              <p className="text-xs text-pink-600 dark:text-purple-300">
                Personalize your aesthetic look & cozy mood
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-2xl text-gray-400 hover:text-gray-600 dark:hover:text-purple-200 hover:bg-pink-100 dark:hover:bg-purple-900/50 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Preview Card */}
        <div className="p-5 bg-gradient-to-r from-pink-50 via-purple-50 to-rose-50 dark:from-[#28213e] dark:to-[#1e182e] border-b border-pink-100 dark:border-purple-900/50 flex flex-col sm:flex-row items-center gap-4">
          <div className="relative group">
            <div className={`w-20 h-20 rounded-3xl flex items-center justify-center text-4xl shadow-md overflow-hidden ring-4 ring-white dark:ring-purple-800 transition-all ${avatarBg}`}>
              {avatarImage ? (
                <img src={avatarImage} alt="Custom avatar" className="w-full h-full object-cover" />
              ) : (
                <span className="animate-float-gentle">{avatarIcon}</span>
              )}
            </div>
            {avatarImage && (
              <button
                onClick={() => setAvatarImage(undefined)}
                title="Remove custom photo and use emoji"
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-xs flex items-center justify-center shadow-xs"
              >
                ✕
              </button>
            )}
          </div>

          <div className="text-center sm:text-left flex-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="font-display font-black text-lg text-gray-900 dark:text-pink-100">
                {name || 'Your Name'}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-pink-100 dark:bg-purple-900/60 text-pink-700 dark:text-purple-300 font-semibold">
                @{handle || 'handle'}
              </span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-1.5 mt-1 text-xs text-pink-600 dark:text-purple-300 font-medium">
              <span className="text-sm">{statusEmoji}</span>
              <span>{statusText}</span>
            </div>
          </div>
        </div>

        {/* Customization Tabs */}
        <div className="flex border-b border-pink-100 dark:border-purple-900/60 px-4 pt-2 gap-1 bg-pink-50/30 dark:bg-purple-950/20">
          <button
            onClick={() => setActiveTab('presets')}
            className={`px-3.5 py-2 text-xs font-bold rounded-t-2xl transition border-b-2 ${
              activeTab === 'presets'
                ? 'border-pink-500 text-pink-700 dark:text-pink-300 bg-white dark:bg-[#201a30]'
                : 'border-transparent text-gray-500 dark:text-purple-400 hover:text-pink-600'
            }`}
          >
            🌸 Cute Icons
          </button>
          <button
            onClick={() => setActiveTab('aura')}
            className={`px-3.5 py-2 text-xs font-bold rounded-t-2xl transition border-b-2 ${
              activeTab === 'aura'
                ? 'border-pink-500 text-pink-700 dark:text-pink-300 bg-white dark:bg-[#201a30]'
                : 'border-transparent text-gray-500 dark:text-purple-400 hover:text-pink-600'
            }`}
          >
            🎨 Pastel Aura
          </button>
          <button
            onClick={() => setActiveTab('status')}
            className={`px-3.5 py-2 text-xs font-bold rounded-t-2xl transition border-b-2 ${
              activeTab === 'status'
                ? 'border-pink-500 text-pink-700 dark:text-pink-300 bg-white dark:bg-[#201a30]'
                : 'border-transparent text-gray-500 dark:text-purple-400 hover:text-pink-600'
            }`}
          >
            ✨ Status & Mood
          </button>
          <button
            onClick={() => setActiveTab('custom')}
            className={`px-3.5 py-2 text-xs font-bold rounded-t-2xl transition border-b-2 ${
              activeTab === 'custom'
                ? 'border-pink-500 text-pink-700 dark:text-pink-300 bg-white dark:bg-[#201a30]'
                : 'border-transparent text-gray-500 dark:text-purple-400 hover:text-pink-600'
            }`}
          >
            📷 Upload Photo
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {/* Name & Handle Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-pink-200 mb-1">
                Display Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={24}
                className="w-full px-3 py-2 rounded-2xl bg-pink-50/80 dark:bg-purple-950/60 border border-pink-200 dark:border-purple-800 text-sm text-gray-800 dark:text-pink-100 focus:ring-2 focus:ring-pink-300 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-pink-200 mb-1">
                Username Handle
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-xs text-gray-400">@</span>
                <input
                  type="text"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value.replace(/\s+/g, '_'))}
                  maxLength={20}
                  className="w-full pl-7 pr-3 py-2 rounded-2xl bg-pink-50/80 dark:bg-purple-950/60 border border-pink-200 dark:border-purple-800 text-sm text-gray-800 dark:text-pink-100 focus:ring-2 focus:ring-pink-300 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* TAB 1: Icon Presets */}
          {activeTab === 'presets' && (
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-pink-200 mb-2">
                Choose Aesthetic Icon
              </label>
              <div className="grid grid-cols-6 sm:grid-cols-8 gap-2">
                {AVATAR_ICONS.map((opt) => (
                  <button
                    key={opt.icon}
                    onClick={() => {
                      setAvatarIcon(opt.icon);
                      setAvatarImage(undefined);
                    }}
                    className={`
                      w-11 h-11 rounded-2xl flex items-center justify-center text-xl transition-transform hover:scale-115
                      ${avatarIcon === opt.icon && !avatarImage
                        ? 'bg-pink-200 dark:bg-purple-800 ring-2 ring-pink-400 shadow-xs'
                        : 'bg-pink-50 dark:bg-purple-950/40 hover:bg-pink-100 dark:hover:bg-purple-900/40'}
                    `}
                    title={opt.label}
                  >
                    {opt.icon}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: Pastel Aura */}
          {activeTab === 'aura' && (
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-pink-200 mb-2">
                Select Pastel Aura Gradient
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {PASTEL_BG_OPTIONS.map((bg) => {
                  const isSelected = avatarBg === bg.classes;
                  return (
                    <button
                      key={bg.id}
                      onClick={() => setAvatarBg(bg.classes)}
                      className={`
                        p-2.5 rounded-2xl flex items-center gap-2 text-left border transition-all
                        ${bg.classes}
                        ${isSelected ? 'ring-2 ring-pink-500 scale-102 shadow-xs' : 'opacity-85 hover:opacity-100'}
                      `}
                    >
                      <div 
                        className="w-4 h-4 rounded-full border border-white shadow-2xs" 
                        style={{ backgroundColor: bg.colorHex }} 
                      />
                      <span className="text-xs font-bold truncate">{bg.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: Status & Mood */}
          {activeTab === 'status' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-pink-200 mb-1">
                  Custom Status Text
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={statusEmoji}
                    onChange={(e) => setStatusEmoji(e.target.value)}
                    className="w-12 text-center py-2 rounded-2xl bg-pink-50 dark:bg-purple-950/60 border border-pink-200 dark:border-purple-800 text-base"
                    placeholder="🌸"
                  />
                  <input
                    type="text"
                    value={statusText}
                    onChange={(e) => setStatusText(e.target.value)}
                    maxLength={40}
                    placeholder="What are you up to? (e.g. drinking matcha latte)"
                    className="flex-1 px-3 py-2 rounded-2xl bg-pink-50 dark:bg-purple-950/60 border border-pink-200 dark:border-purple-800 text-xs text-gray-800 dark:text-pink-100 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-pink-200 mb-1.5">
                  Popular Mood Presets
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {STATUS_PRESETS.map((st, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setStatusEmoji(st.emoji);
                        setStatusText(st.text);
                      }}
                      className="px-2.5 py-1 rounded-full text-xs font-medium bg-pink-50 dark:bg-purple-950/40 text-gray-700 dark:text-purple-200 border border-pink-200 dark:border-purple-800 hover:bg-pink-100 dark:hover:bg-purple-900/60 transition flex items-center gap-1"
                    >
                      <span>{st.emoji}</span>
                      <span>{st.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Upload Photo */}
          {activeTab === 'custom' && (
            <div className="text-center p-6 border-2 border-dashed border-pink-200 dark:border-purple-800 rounded-3xl bg-pink-50/40 dark:bg-purple-950/20">
              <Upload className="w-8 h-8 text-pink-500 mx-auto mb-2" />
              <p className="font-bold text-sm text-gray-800 dark:text-pink-100">
                Upload Custom Avatar Image
              </p>
              <p className="text-xs text-gray-500 dark:text-purple-300 mt-1 mb-3">
                PNG, JPG or GIF (Square cropped recommended)
              </p>
              <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-pink-500 text-white shadow-sm hover:bg-pink-600 transition cursor-pointer">
                <span>Choose File</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-pink-100 dark:border-purple-900/60 flex items-center justify-end gap-2 bg-pink-50/40 dark:bg-purple-950/30">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-2xl text-xs font-bold text-gray-600 dark:text-purple-300 hover:bg-pink-100 dark:hover:bg-purple-900/50 transition"
          >
            Cancel
          </button>
          <button
            id="btn-save-avatar-profile"
            onClick={handleSave}
            className="flex items-center gap-1.5 px-5 py-2 rounded-2xl text-xs font-bold bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400 text-white shadow-md hover:scale-102 transition active:scale-98"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Save & Glow ✨</span>
          </button>
        </div>
      </div>
    </div>
  );
};
