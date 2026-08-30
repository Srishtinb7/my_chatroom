import React from 'react';
import { X, Users, Sparkles, Heart } from 'lucide-react';
import { UserProfile } from '../types';

interface ActiveUsersDrawerProps {
  activeUsers: UserProfile[];
  currentUserId: string;
  onClose: () => void;
}

export const ActiveUsersDrawer: React.FC<ActiveUsersDrawerProps> = ({
  activeUsers,
  currentUserId,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/30 backdrop-blur-xs animate-fadeIn">
      <div 
        id="active-users-drawer"
        className="w-full max-w-sm h-full bg-white/95 dark:bg-[#1f1930] border-l border-pink-200 dark:border-purple-800 shadow-2xl flex flex-col"
      >
        {/* Header */}
        <div className="p-4 border-b border-pink-100 dark:border-purple-900/60 flex items-center justify-between bg-pink-50/60 dark:bg-purple-950/40">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm text-gray-800 dark:text-pink-100">
                Online Members ({activeUsers.length})
              </h3>
              <p className="text-[11px] text-emerald-600 dark:text-emerald-300">
                Connected & chatting live
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-purple-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Users List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {activeUsers.map((user) => {
            const isMe = user.id === currentUserId;
            return (
              <div
                key={user.id}
                className={`
                  p-3 rounded-2xl border flex items-center gap-3 transition-all
                  ${isMe 
                    ? 'bg-pink-100/70 dark:bg-purple-900/60 border-pink-300 dark:border-purple-700 shadow-xs' 
                    : 'bg-white/80 dark:bg-purple-950/40 border-pink-100 dark:border-purple-900/50 hover:bg-pink-50/60'}
                `}
              >
                {/* Avatar with live pulse dot */}
                <div className="relative flex-shrink-0">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xl shadow-xs overflow-hidden ${user.avatarBg || 'bg-pink-100'}`}>
                    {user.avatarImage ? (
                      <img src={user.avatarImage} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <span>{user.avatarIcon || '🌸'}</span>
                    )}
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 ring-2 ring-white dark:ring-purple-900" />
                </div>

                {/* User Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-gray-800 dark:text-pink-100 truncate font-display">
                      {user.name}
                    </span>
                    {isMe && (
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-pink-200 dark:bg-pink-900 text-pink-800 dark:text-pink-100">
                        You
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-pink-600 dark:text-purple-300 truncate flex items-center gap-1 mt-0.5">
                    <span>{user.statusEmoji || '✨'}</span>
                    <span className="truncate">{user.statusText || 'hanging out in the lounge'}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
