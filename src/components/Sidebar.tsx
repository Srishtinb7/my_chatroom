import React, { useState } from 'react';
import { 
  Plus, 
  Sparkles, 
  Heart, 
  Coffee, 
  Palette, 
  Moon, 
  Settings, 
  X,
  Compass,
  Smile,
  Brush
} from 'lucide-react';
import { Room, UserProfile } from '../types';

interface SidebarProps {
  rooms: Room[];
  currentRoomId: string;
  onSelectRoom: (roomId: string) => void;
  onOpenCreateRoomModal: () => void;
  onOpenAvatarModal: () => void;
  onOpenDoodleModal?: () => void;
  user: UserProfile;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  rooms,
  currentRoomId,
  onSelectRoom,
  onOpenCreateRoomModal,
  onOpenAvatarModal,
  onOpenDoodleModal,
  user,
  isOpenMobile,
  onCloseMobile,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All', icon: Compass },
    { id: 'community', label: 'Lounge', icon: Heart },
    { id: 'cozy', label: 'Cafe', icon: Coffee },
    { id: 'creative', label: 'Studio', icon: Palette },
    { id: 'aesthetic', label: 'Sanctuary', icon: Moon },
  ];

  const filteredRooms = selectedCategory === 'all'
    ? rooms
    : rooms.filter((r) => r.category === selectedCategory);

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 md:hidden"
        />
      )}

      <div
        id="app-sidebar-container"
        className={`
          fixed md:static inset-y-0 left-0 z-50 flex
          transition-transform duration-300 ease-in-out
          ${isOpenMobile ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* 1. Left Iconic Artistic Rail */}
        <div className="w-16 md:w-20 bg-[#FDF0D5] dark:bg-[#1a1426] flex flex-col items-center py-6 gap-4 border-r border-[#EAD7C1] dark:border-purple-900/60 flex-shrink-0 z-10 shadow-xs">
          {/* Main App Brand Icon */}
          <div 
            onClick={onOpenAvatarModal}
            title="Pastel Haven Studio"
            className="w-11 h-11 bg-[#FF9B9B] dark:bg-[#993b58] rounded-2xl shadow-md flex items-center justify-center text-white font-bold text-lg cursor-pointer hover:rotate-12 hover:scale-105 transition-transform"
          >
            🌸
          </div>

          {/* Quick Category / Visual Mood Portals */}
          <button
            onClick={() => setSelectedCategory('all')}
            title="All Spaces"
            className={`
              w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center font-semibold transition-all hover:scale-110 shadow-2xs
              ${selectedCategory === 'all' 
                ? 'bg-[#B1E1FF] text-[#2D5A75] ring-2 ring-[#70b8e6]' 
                : 'bg-[#B1E1FF]/60 text-[#2D5A75]/80 hover:bg-[#B1E1FF]'}
            `}
          >
            ✨
          </button>

          <button
            onClick={() => setSelectedCategory('creative')}
            title="Art & Creative Studio"
            className={`
              w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center font-semibold transition-all hover:scale-110 shadow-2xs
              ${selectedCategory === 'creative' 
                ? 'bg-[#D0F4DE] text-[#2D754C] ring-2 ring-[#7cdbb0]' 
                : 'bg-[#D0F4DE]/60 text-[#2D754C]/80 hover:bg-[#D0F4DE]'}
            `}
          >
            🌿
          </button>

          <button
            onClick={() => setSelectedCategory('community')}
            title="Community & Lounge"
            className={`
              w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center font-semibold transition-all hover:scale-110 shadow-2xs
              ${selectedCategory === 'community' 
                ? 'bg-[#EAD1FF] text-[#552D75] ring-2 ring-[#cba4f4]' 
                : 'bg-[#EAD1FF]/60 text-[#552D75]/80 hover:bg-[#EAD1FF]'}
            `}
          >
            🌸
          </button>

          <button
            onClick={() => setSelectedCategory('cozy')}
            title="Cozy Cafe Corner"
            className={`
              w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center font-semibold transition-all hover:scale-110 shadow-2xs
              ${selectedCategory === 'cozy' 
                ? 'bg-[#FFE2D1] text-[#7A3F18] ring-2 ring-[#e6a885]' 
                : 'bg-[#FFE2D1]/60 text-[#7A3F18]/80 hover:bg-[#FFE2D1]'}
            `}
          >
            ☕
          </button>

          {/* Bottom Avatar / Profile Stamp */}
          <div className="mt-auto flex flex-col items-center gap-3">
            {onOpenDoodleModal && (
              <button
                onClick={onOpenDoodleModal}
                title="Open Doodle Canvas"
                className="w-10 h-10 bg-amber-100 dark:bg-amber-900/60 rounded-xl flex items-center justify-center text-xs text-amber-700 dark:text-amber-200 font-bold border border-amber-300 hover:scale-105 transition"
              >
                🎨
              </button>
            )}

            <button
              onClick={onOpenAvatarModal}
              title="Customize Persona"
              className="w-10 h-10 bg-[#FFD6EC] dark:bg-purple-900/70 rounded-xl flex items-center justify-center text-xs text-pink-600 dark:text-pink-200 font-bold border-2 border-pink-200 dark:border-purple-700 shadow-xs hover:scale-105 transition"
            >
              {user.avatarImage ? (
                <img src={user.avatarImage} alt="" className="w-full h-full object-cover rounded-lg" />
              ) : (
                <span>{user.avatarIcon}</span>
              )}
            </button>
          </div>
        </div>

        {/* 2. Channel & Room Navigator Drawer */}
        <aside
          id="app-sidebar"
          className="w-64 md:w-72 flex flex-col bg-[#FFFBF5] dark:bg-[#1f192f] border-r border-[#F5EFE6] dark:border-purple-900/40"
        >
          {/* Header */}
          <div className="p-4 flex items-center justify-between border-b border-[#F5EFE6] dark:border-purple-900/40">
            <div>
              <h2 className="font-serif font-black text-lg text-[#4A4A4A] dark:text-pink-100 tracking-tight">
                Rooms & Spaces
              </h2>
              <p className="text-[11px] text-gray-400 dark:text-purple-300 font-medium">
                The Cloud Garden
              </p>
            </div>

            <button
              onClick={onCloseMobile}
              className="md:hidden p-1.5 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-purple-300"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Category Filter Pills */}
          <div className="px-3 pt-3 pb-1 flex items-center gap-1 overflow-x-auto no-scrollbar">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`
                    flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all
                    ${isSelected 
                      ? 'bg-white dark:bg-[#2d2342] text-[#4A4A4A] dark:text-pink-100 shadow-sm border border-[#EAD7C1] dark:border-purple-700' 
                      : 'text-gray-500 dark:text-purple-300 hover:bg-[#FDF0D5]/70 dark:hover:bg-purple-950/40'}
                  `}
                >
                  <Icon className="w-3 h-3 text-pink-500" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Room Header & Create Button */}
          <div className="px-4 py-2.5 flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-[0.15em] text-gray-400 dark:text-purple-400">
              Channels ({filteredRooms.length})
            </span>
            <button
              id="btn-create-room"
              onClick={onOpenCreateRoomModal}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-[#FFD6EC] dark:bg-purple-900/60 text-[#862E5C] dark:text-pink-200 hover:bg-[#FFC0E0] transition shadow-2xs"
            >
              <Plus className="w-3 h-3" />
              <span>New</span>
            </button>
          </div>

          {/* Rooms List */}
          <div className="flex-1 px-3 overflow-y-auto space-y-1.5 py-1">
            {filteredRooms.map((room) => {
              const isActive = room.id === currentRoomId;
              return (
                <button
                  key={room.id}
                  id={`btn-room-${room.slug}`}
                  onClick={() => {
                    onSelectRoom(room.id);
                    onCloseMobile();
                  }}
                  className={`
                    w-full text-left p-2.5 rounded-2xl flex items-center gap-3 transition-all group
                    ${isActive 
                      ? 'bg-white dark:bg-[#281f3b] shadow-sm border border-[#EAD7C1] dark:border-purple-700 text-[#4A4A4A] dark:text-pink-50' 
                      : 'hover:bg-white/60 dark:hover:bg-[#251d38]/50 text-gray-600 dark:text-purple-200'}
                  `}
                >
                  <div 
                    className={`
                      w-9 h-9 rounded-xl flex items-center justify-center text-lg shadow-2xs flex-shrink-0 transition-transform group-hover:scale-105
                      ${isActive ? 'ring-2 ring-pink-400 dark:ring-pink-300' : ''}
                    `}
                    style={{ backgroundColor: room.themeColor + '50' }}
                  >
                    {room.emoji}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs truncate">
                        {room.name}
                      </span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-green-400 shadow-2xs animate-pulse" />
                      )}
                    </div>
                    <p className="text-[10px] text-gray-400 dark:text-purple-400 truncate">
                      {room.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* User Card at Bottom */}
          <div className="p-3 border-t border-[#F5EFE6] dark:border-purple-900/40 bg-white/60 dark:bg-[#1a1428]/60">
            <div 
              onClick={onOpenAvatarModal}
              className="flex items-center gap-2.5 p-2 rounded-2xl bg-white dark:bg-[#231b34] border border-[#F5EFE6] dark:border-purple-800 shadow-2xs hover:border-pink-300 dark:hover:border-purple-600 transition cursor-pointer group"
            >
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-base shadow-2xs overflow-hidden ${user.avatarBg} group-hover:scale-105 transition-transform`}>
                {user.avatarImage ? (
                  <img src={user.avatarImage} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  <span>{user.avatarIcon}</span>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-[#4A4A4A] dark:text-pink-100 truncate">
                    {user.name}
                  </span>
                  <Settings className="w-3 h-3 text-gray-400 group-hover:text-pink-500 transition" />
                </div>
                <div className="flex items-center gap-1 text-[10px] text-pink-600 dark:text-purple-300 truncate">
                  <span>{user.statusEmoji || '🌸'}</span>
                  <span className="truncate">{user.statusText || 'Dreaming & Chatting'}</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
};

