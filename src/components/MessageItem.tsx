import React, { useState } from 'react';
import { 
  Reply, 
  Smile, 
  Pin, 
  Copy, 
  Trash2, 
  Check, 
  Heart,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Message, UserProfile, Reaction } from '../types';

interface MessageItemProps {
  message: Message;
  currentUser: UserProfile;
  onReply: (message: Message) => void;
  onToggleReaction: (messageId: string, emoji: string) => void;
  onTogglePin: (messageId: string) => void;
  onDeleteMessage: (messageId: string) => void;
  onStickerClick?: (stickerUrl: string) => void;
  onUserClick?: (user: UserProfile) => void;
}

const QUICK_REACTIONS = ['💖', '🌸', '✨', '🫧', '🍰', '🧸', '🍵', '☁️'];

export const MessageItem: React.FC<MessageItemProps> = ({
  message,
  currentUser,
  onReply,
  onToggleReaction,
  onTogglePin,
  onDeleteMessage,
  onStickerClick,
  onUserClick,
}) => {
  const [showReactionsMenu, setShowReactionsMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const isSender = message.sender.id === currentUser.id;

  const formatTime = (timestamp: number) => {
    const d = new Date(timestamp);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleCopy = () => {
    if (message.text) {
      navigator.clipboard.writeText(message.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  const handleReactWithEffect = (emoji: string) => {
    onToggleReaction(message.id, emoji);
    setShowReactionsMenu(false);

    // Subtle pastel confetti sparkle
    confetti({
      particleCount: 15,
      spread: 45,
      origin: { y: 0.75 },
      colors: ['#f472b6', '#c084fc', '#fde047', '#86efac', '#93c5fd'],
      scalar: 0.7,
    });
  };

  return (
    <div
      id={`msg-container-${message.id}`}
      className={`
        group relative flex flex-col mb-4 transition-all
        ${isSender ? 'items-end' : 'items-start'}
      `}
    >
      {/* Sender Info & Time */}
      <div className={`flex items-center gap-2 mb-1 px-1 ${isSender ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar */}
        <button
          onClick={() => onUserClick && onUserClick(message.sender)}
          className={`
            w-8 h-8 rounded-full flex items-center justify-center text-xs shadow-2xs overflow-hidden transition-transform hover:scale-110 border-2 border-white dark:border-purple-800
            ${message.sender.avatarBg || 'bg-[#FFD6EC] text-[#862E5C]'}
          `}
          title={`${message.sender.name} (@${message.sender.handle || 'user'})`}
        >
          {message.sender.avatarImage ? (
            <img src={message.sender.avatarImage} alt={message.sender.name} className="w-full h-full object-cover" />
          ) : (
            <span>{message.sender.avatarIcon}</span>
          )}
        </button>

        <div className={`flex items-center gap-1.5 ${isSender ? 'flex-row-reverse' : 'flex-row'}`}>
          <span className="text-[10px] uppercase font-bold text-gray-400 dark:text-purple-400 tracking-wider">
            {message.sender.name} • {formatTime(message.createdAt)}
          </span>
          {message.sender.statusEmoji && (
            <span className="text-[11px]" title={message.sender.statusText}>
              {message.sender.statusEmoji}
            </span>
          )}
          {message.isPinned && (
            <span className="flex items-center gap-0.5 text-[10px] font-bold text-rose-500 bg-rose-50 dark:bg-rose-950/60 px-2 py-0.5 rounded-full border border-rose-200 dark:border-rose-900">
              <Pin className="w-2.5 h-2.5" /> Pinned
            </span>
          )}
        </div>
      </div>

      {/* Main Message Row with Action Toolbar */}
      <div className={`relative flex items-center gap-2 max-w-[88%] sm:max-w-[75%] md:max-w-[65%] ${isSender ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Chat Bubble Container */}
        <div
          className={`
            relative p-4 md:p-5 transition-all
            ${isSender
              ? 'bg-[#EBF3FF] dark:bg-[#1e2a47] text-[#2E4B86] dark:text-[#bdd7ff] rounded-tl-[30px] rounded-bl-[30px] rounded-br-[30px] rounded-tr-[6px] shadow-xs border border-[#B1E1FF]/70 dark:border-blue-900/60'
              : 'bg-[#FFF0F6] dark:bg-[#2e1d2c] text-[#862E5C] dark:text-[#ffcae3] rounded-tr-[30px] rounded-br-[30px] rounded-bl-[30px] rounded-tl-[6px] shadow-xs border border-[#FFD6EC]/70 dark:border-pink-950/60'}
          `}
        >
          {/* Quoted Reply Preview */}
          {message.replyTo && (
            <div className={`mb-3 p-2.5 rounded-2xl text-xs border-l-4 transition-colors ${
              isSender 
                ? 'bg-blue-100/70 dark:bg-blue-950/60 border-blue-400 text-blue-900 dark:text-blue-200' 
                : 'bg-pink-100/70 dark:bg-purple-950/60 border-pink-400 text-pink-900 dark:text-pink-200'
            }`}>
              <div className="font-bold flex items-center gap-1 text-[11px]">
                <Reply className="w-3 h-3 rotate-180 text-pink-500" />
                <span>Replying to {message.replyTo.senderName}</span>
              </div>
              <p className="truncate text-[11px] opacity-85 mt-0.5">
                {message.replyTo.text || (message.replyTo.stickerUrl ? '🧸 [Sticker]' : '🎨 [Doodle Artwork]')}
              </p>
            </div>
          )}

          {/* Sticker Content */}
          {message.stickerUrl && (
            <div className="my-1 flex flex-col items-center">
              {message.stickerUrl.startsWith('<svg') ? (
                <div 
                  className="w-28 h-28 md:w-32 md:h-32 bg-white dark:bg-[#221b33] rounded-3xl border-4 border-[#F0FFF4] dark:border-purple-800/80 p-2 shadow-xs hover:scale-105 transition-transform cursor-pointer flex items-center justify-center"
                  dangerouslySetInnerHTML={{ __html: message.stickerUrl }}
                  onClick={() => onStickerClick && onStickerClick(message.stickerUrl!)}
                />
              ) : (
                <div 
                  className="w-28 h-28 md:w-32 md:h-32 bg-white dark:bg-[#221b33] rounded-3xl border-4 border-[#F0FFF4] dark:border-purple-800/80 p-2 shadow-xs hover:scale-105 transition-transform cursor-pointer flex items-center justify-center overflow-hidden"
                  onClick={() => onStickerClick && onStickerClick(message.stickerUrl!)}
                >
                  <img
                    src={message.stickerUrl}
                    alt={message.stickerName || 'Aesthetic Sticker'}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}
              {message.stickerName && (
                <span className="text-[11px] font-bold text-pink-600 dark:text-pink-300 mt-1.5 opacity-90 tracking-wide">
                  ✨ {message.stickerName}
                </span>
              )}
            </div>
          )}

          {/* Doodle Canvas Content */}
          {message.doodleUrl && (
            <div className="my-1.5 p-2.5 bg-white dark:bg-[#221b33] rounded-3xl border-4 border-[#FFF0F6] dark:border-purple-800/80 shadow-xs">
              <img
                src={message.doodleUrl}
                alt="Pastel Doodle Artwork"
                className="w-48 sm:w-60 h-auto rounded-2xl object-contain"
              />
              <div className="flex items-center justify-between mt-1 px-1 text-[10px] text-pink-500 font-bold">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Pastel Doodle
                </span>
              </div>
            </div>
          )}

          {/* Uploaded Image Content */}
          {message.imageUrl && (
            <div className="my-1.5 rounded-3xl overflow-hidden border-4 border-white dark:border-purple-800 shadow-xs">
              <img
                src={message.imageUrl}
                alt="Uploaded attachment"
                className="max-w-xs max-h-64 object-cover rounded-2xl"
              />
            </div>
          )}

          {/* Text Message Content */}
          {message.text && (
            <p className="text-sm md:text-[15px] leading-relaxed whitespace-pre-wrap break-words select-text font-normal">
              {message.text}
            </p>
          )}
        </div>

        {/* Floating Quick Action Toolbar (visible on hover / active) */}
        <div
          className={`
            opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1 p-1 rounded-2xl
            bg-white/95 dark:bg-[#221b33]/95 backdrop-blur-md border border-[#F5EFE6] dark:border-purple-800 shadow-sm
          `}
        >
          {/* Reaction Picker Button */}
          <div className="relative">
            <button
              onClick={() => setShowReactionsMenu(!showReactionsMenu)}
              title="Add reaction"
              className="p-1.5 rounded-xl text-gray-500 dark:text-purple-300 hover:bg-pink-100 dark:hover:bg-purple-900/60 hover:text-pink-600 transition"
            >
              <Smile className="w-3.5 h-3.5" />
            </button>

            {/* Quick Reaction Popup */}
            {showReactionsMenu && (
              <div className={`
                absolute bottom-full mb-2 z-30 p-1.5 rounded-2xl bg-white dark:bg-[#231d34] border border-pink-200 dark:border-purple-700 shadow-lg flex items-center gap-1
                ${isSender ? 'right-0' : 'left-0'}
              `}>
                {QUICK_REACTIONS.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => handleReactWithEffect(emoji)}
                    className="w-7 h-7 rounded-xl hover:bg-pink-100 dark:hover:bg-purple-900/60 flex items-center justify-center text-sm hover:scale-125 transition-transform"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Reply Button */}
          <button
            onClick={() => onReply(message)}
            title="Reply"
            className="p-1.5 rounded-xl text-gray-500 dark:text-purple-300 hover:bg-pink-100 dark:hover:bg-purple-900/60 hover:text-pink-600 transition"
          >
            <Reply className="w-3.5 h-3.5" />
          </button>

          {/* Pin Button */}
          <button
            onClick={() => onTogglePin(message.id)}
            title={message.isPinned ? 'Unpin message' : 'Pin message'}
            className={`p-1.5 rounded-xl transition ${
              message.isPinned 
                ? 'text-rose-500 bg-rose-100 dark:bg-rose-950/60' 
                : 'text-gray-500 dark:text-purple-300 hover:bg-pink-100 dark:hover:bg-purple-900/60 hover:text-pink-600'
            }`}
          >
            <Pin className="w-3.5 h-3.5" />
          </button>

          {/* Copy Text Button */}
          {message.text && (
            <button
              onClick={handleCopy}
              title="Copy text"
              className="p-1.5 rounded-xl text-gray-500 dark:text-purple-300 hover:bg-pink-100 dark:hover:bg-purple-900/60 hover:text-pink-600 transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          )}

          {/* Delete Button (if author) */}
          {(isSender || currentUser.id.startsWith('admin')) && (
            <button
              onClick={() => onDeleteMessage(message.id)}
              title="Delete message"
              className="p-1.5 rounded-xl text-gray-500 dark:text-purple-300 hover:bg-rose-100 dark:hover:bg-rose-950/60 hover:text-rose-600 transition"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Reactions Bar below bubble */}
      {message.reactions && Object.keys(message.reactions).length > 0 && (
        <div className={`flex flex-wrap items-center gap-1.5 mt-1.5 px-1 ${isSender ? 'justify-end' : 'justify-start'}`}>
          {(Object.entries(message.reactions) as [string, Reaction][]).map(([emoji, reaction]) => {
            const hasUserReacted = reaction.users.some((u) => u.id === currentUser.id);
            return (
              <button
                key={emoji}
                onClick={() => onToggleReaction(message.id, emoji)}
                className={`
                  flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold transition-all hover:scale-105
                  ${hasUserReacted 
                    ? 'bg-pink-200/90 dark:bg-pink-900/70 text-pink-900 dark:text-pink-100 border border-pink-400/80 dark:border-pink-600 shadow-xs' 
                    : 'bg-white/90 dark:bg-purple-950/60 text-gray-700 dark:text-purple-200 border border-pink-200/60 dark:border-purple-800/60 shadow-2xs'}
                `}
                title={reaction.users.map((u) => u.name).join(', ')}
              >
                <span>{emoji}</span>
                <span className="text-[11px]">{reaction.users.length}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
