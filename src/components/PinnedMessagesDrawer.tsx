import React from 'react';
import { X, Pin, Sparkles, MessageCircle } from 'lucide-react';
import { Message } from '../types';

interface PinnedMessagesDrawerProps {
  pinnedMessages: Message[];
  onUnpin: (messageId: string) => void;
  onClose: () => void;
}

export const PinnedMessagesDrawer: React.FC<PinnedMessagesDrawerProps> = ({
  pinnedMessages,
  onUnpin,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/30 backdrop-blur-xs animate-fadeIn">
      <div 
        id="pinned-messages-drawer"
        className="w-full max-w-sm h-full bg-white/95 dark:bg-[#1f1930] border-l border-pink-200 dark:border-purple-800 shadow-2xl flex flex-col"
      >
        {/* Header */}
        <div className="p-4 border-b border-pink-100 dark:border-purple-900/60 flex items-center justify-between bg-pink-50/60 dark:bg-purple-950/40">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center">
              <Pin className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm text-gray-800 dark:text-pink-100">
                Pinned Messages ({pinnedMessages.length})
              </h3>
              <p className="text-[11px] text-pink-600 dark:text-purple-300">
                Saved cozy highlights from this room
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

        {/* List of Pinned Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {pinnedMessages.map((msg) => (
            <div
              key={msg.id}
              className="p-3.5 rounded-2xl bg-pink-50/50 dark:bg-purple-950/40 border border-pink-200/80 dark:border-purple-800/60 shadow-xs relative group"
            >
              {/* Sender & Timestamp */}
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs overflow-hidden ${msg.sender.avatarBg}`}>
                    {msg.sender.avatarImage ? (
                      <img src={msg.sender.avatarImage} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <span>{msg.sender.avatarIcon}</span>
                    )}
                  </div>
                  <span className="font-bold text-xs text-gray-800 dark:text-pink-100 font-display">
                    {msg.sender.name}
                  </span>
                </div>
                <button
                  onClick={() => onUnpin(msg.id)}
                  title="Unpin message"
                  className="text-xs text-rose-500 hover:text-rose-700 opacity-60 group-hover:opacity-100 p-1"
                >
                  Unpin
                </button>
              </div>

              {/* Text */}
              {msg.text && (
                <p className="text-xs text-gray-700 dark:text-purple-200 whitespace-pre-wrap leading-relaxed">
                  {msg.text}
                </p>
              )}

              {/* Sticker if present */}
              {msg.stickerUrl && (
                <div className="my-1.5 w-16 h-16">
                  {msg.stickerUrl.startsWith('<svg') ? (
                    <div dangerouslySetInnerHTML={{ __html: msg.stickerUrl }} />
                  ) : (
                    <img src={msg.stickerUrl} alt="" className="w-full h-full object-contain" />
                  )}
                </div>
              )}

              {/* Doodle if present */}
              {msg.doodleUrl && (
                <div className="my-1.5 w-32 h-auto rounded-lg overflow-hidden border">
                  <img src={msg.doodleUrl} alt="" />
                </div>
              )}

              <div className="mt-2 text-[10px] text-gray-400 dark:text-purple-400 flex items-center justify-between">
                <span>{new Date(msg.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                <span className="flex items-center gap-1 text-pink-500">
                  <Sparkles className="w-3 h-3" /> Pinned Memory
                </span>
              </div>
            </div>
          ))}

          {pinnedMessages.length === 0 && (
            <div className="py-16 text-center text-gray-400 dark:text-purple-400">
              <Pin className="w-8 h-8 mx-auto text-pink-300 dark:text-purple-600 mb-2 opacity-50" />
              <p className="font-semibold text-xs">No pinned messages yet</p>
              <p className="text-[11px] mt-1">Hover over any message and click the pin icon to pin it!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
