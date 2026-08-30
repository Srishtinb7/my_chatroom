import React from 'react';
import { 
  Volume2, 
  VolumeX, 
  Sun, 
  Moon, 
  Pin, 
  Users, 
  Search, 
  Menu, 
  Sparkles,
  Plus
} from 'lucide-react';
import { Room, UserProfile } from '../types';

interface NavbarProps {
  currentRoom: Room | null;
  activeUsers: UserProfile[];
  user: UserProfile;
  darkMode: boolean;
  soundEnabled: boolean;
  pinnedCount: number;
  onToggleDarkMode: () => void;
  onToggleSound: () => void;
  onOpenAvatarModal: () => void;
  onOpenPinnedDrawer: () => void;
  onOpenUsersDrawer: () => void;
  onToggleSidebarMobile: () => void;
  onOpenCreateRoomModal?: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  showSearch: boolean;
  onToggleSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoom,
  activeUsers,
  user,
  darkMode,
  soundEnabled,
  pinnedCount,
  onToggleDarkMode,
  onToggleSound,
  onOpenAvatarModal,
  onOpenPinnedDrawer,
  onOpenUsersDrawer,
  onToggleSidebarMobile,
  onOpenCreateRoomModal,
  searchQuery,
  onSearchChange,
  showSearch,
  onToggleSearch,
}) => {
  return (
    <header 
      id="app-navbar"
      className="h-20 md:h-22 px-4 md:px-8 flex items-center justify-between border-b border-[#F5EFE6] dark:border-purple-900/40 bg-white/80 dark:bg-[#1a1428]/80 backdrop-blur-md sticky top-0 z-30 transition-colors"
    >
      {/* Left: Mobile menu toggle + Artistic Room Title & Online Pill */}
      <div className="flex items-center gap-3 md:gap-4 min-w-0">
        <button
          id="btn-toggle-sidebar"
          onClick={onToggleSidebarMobile}
          className="md:hidden p-2 rounded-2xl bg-[#FFFBF5] dark:bg-purple-900/40 text-gray-700 dark:text-purple-300 hover:bg-pink-100 transition"
          aria-label="Toggle channels menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {currentRoom && (
          <div className="flex items-center gap-3 min-w-0">
            <div 
              className="w-11 h-11 rounded-2xl flex items-center justify-center text-2xl shadow-xs border border-[#F5EFE6] dark:border-purple-800/40 flex-shrink-0"
              style={{ backgroundColor: currentRoom.themeColor + '40' }}
            >
              {currentRoom.emoji}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-serif font-black text-[#4A4A4A] dark:text-pink-100 text-xl md:text-2xl tracking-tight truncate">
                  {currentRoom.name}
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FFD6EC] dark:bg-purple-900/60 text-[#862E5C] dark:text-pink-200">
                  <Sparkles className="w-2.5 h-2.5" />
                  {currentRoom.category}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-[10px] text-gray-400 dark:text-purple-400 uppercase tracking-widest font-bold">
                    {activeUsers.length} ONLINE
                  </span>
                </div>
                <span className="text-gray-300 dark:text-purple-800 text-xs hidden md:inline">•</span>
                <p className="text-xs text-gray-400 dark:text-purple-300/70 truncate hidden md:inline max-w-xs lg:max-w-md">
                  {currentRoom.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Right Action Controls */}
      <div className="flex items-center gap-1.5 md:gap-2.5 flex-shrink-0">
        {/* Create Room Quick Button */}
        {onOpenCreateRoomModal && (
          <button
            onClick={onOpenCreateRoomModal}
            title="Create new aesthetic channel"
            className="w-9 h-9 md:w-10 md:h-10 rounded-full border-2 border-dashed border-[#FFB4B4] dark:border-pink-500/50 flex items-center justify-center text-[#FF9B9B] dark:text-pink-400 cursor-pointer hover:scale-105 hover:bg-pink-50 dark:hover:bg-pink-950/30 transition shadow-2xs"
          >
            <Plus className="w-4 h-4" />
          </button>
        )}

        {/* Search Bar Input / Button */}
        {showSearch ? (
          <div className="relative flex items-center animate-fadeIn">
            <input
              id="input-navbar-search"
              type="text"
              placeholder="Search chat..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              autoFocus
              className="w-36 md:w-52 px-3 py-1.5 pl-8 text-xs md:text-sm rounded-full bg-[#FBFBFA] dark:bg-[#251d38] border border-[#F5EFE6] dark:border-purple-800 text-gray-800 dark:text-purple-100 placeholder-gray-400 dark:placeholder-purple-400/50 focus:outline-none focus:border-[#FFD6EC] transition"
            />
            <Search className="w-3.5 h-3.5 text-pink-500 absolute left-2.5" />
            <button
              id="btn-close-search"
              onClick={onToggleSearch}
              className="ml-1 text-xs text-gray-400 hover:text-gray-600 dark:hover:text-purple-300 p-1"
            >
              ✕
            </button>
          </div>
        ) : (
          <button
            id="btn-open-search"
            onClick={onToggleSearch}
            title="Search messages"
            className="p-2 md:p-2.5 rounded-full text-gray-500 dark:text-purple-200 hover:bg-[#FDF0D5] dark:hover:bg-purple-900/40 transition"
          >
            <Search className="w-4 h-4" />
          </button>
        )}

        {/* Pinned Messages Button */}
        <button
          id="btn-pinned-messages"
          onClick={onOpenPinnedDrawer}
          title="Pinned messages"
          className="relative p-2 md:p-2.5 rounded-full text-gray-500 dark:text-purple-200 hover:bg-[#FDF0D5] dark:hover:bg-purple-900/40 transition"
        >
          <Pin className="w-4 h-4" />
          {pinnedCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#FF9B9B] text-white text-[10px] font-bold flex items-center justify-center shadow-2xs">
              {pinnedCount}
            </span>
          )}
        </button>

        {/* Active Members Button */}
        <button
          id="btn-active-users"
          onClick={onOpenUsersDrawer}
          title="Online members"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#D0F4DE]/60 dark:bg-emerald-950/40 border border-[#D0F4DE] dark:border-emerald-800/40 text-[#2D754C] dark:text-emerald-300 text-xs font-bold hover:bg-[#D0F4DE] transition"
        >
          <Users className="w-3.5 h-3.5" />
          <span>{activeUsers.length}</span>
        </button>

        {/* Sound Toggle */}
        <button
          id="btn-toggle-sound"
          onClick={onToggleSound}
          title={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          className="p-2 md:p-2.5 rounded-full text-gray-500 dark:text-purple-200 hover:bg-[#FDF0D5] dark:hover:bg-purple-900/40 transition"
        >
          {soundEnabled ? (
            <Volume2 className="w-4 h-4 text-pink-500" />
          ) : (
            <VolumeX className="w-4 h-4 text-gray-400" />
          )}
        </button>

        {/* Dark Mode Toggle */}
        <button
          id="btn-toggle-theme"
          onClick={onToggleDarkMode}
          title={darkMode ? 'Switch to Light Art Canvas' : 'Switch to Dark Moonlight'}
          className="p-2 md:p-2.5 rounded-full text-gray-500 dark:text-purple-200 hover:bg-[#FDF0D5] dark:hover:bg-purple-900/40 transition"
        >
          {darkMode ? (
            <Sun className="w-4 h-4 text-amber-300" />
          ) : (
            <Moon className="w-4 h-4 text-purple-600" />
          )}
        </button>

        {/* Profile Pill Trigger */}
        <button
          id="btn-open-user-profile"
          onClick={onOpenAvatarModal}
          className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-white dark:bg-[#231c36] border border-[#F5EFE6] dark:border-purple-800 shadow-2xs hover:scale-105 transition group ml-1"
          title="Customize profile persona"
        >
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-base shadow-2xs overflow-hidden ${user.avatarBg}`}>
            {user.avatarImage ? (
              <img src={user.avatarImage} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <span>{user.avatarIcon}</span>
            )}
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-bold text-[#4A4A4A] dark:text-pink-100 leading-tight">
              {user.name}
            </span>
            <span className="text-[10px] text-pink-500 dark:text-purple-300 font-medium">
              {user.statusEmoji || '🌸'} @{user.handle || 'artist'}
            </span>
          </div>
        </button>
      </div>
    </header>
  );
};

