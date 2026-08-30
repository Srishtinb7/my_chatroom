import React, { useRef, useEffect } from 'react';
import { Message, UserProfile, TypingUser } from '../types';
import { MessageItem } from './MessageItem';
import { Sparkles, MessageSquareHeart } from 'lucide-react';

interface MessageListProps {
  messages: Message[];
  currentUser: UserProfile;
  typingUsers: TypingUser[];
  onReply: (message: Message) => void;
  onToggleReaction: (messageId: string, emoji: string) => void;
  onTogglePin: (messageId: string) => void;
  onDeleteMessage: (messageId: string) => void;
  searchQuery: string;
  onStickerClick?: (stickerUrl: string) => void;
  onUserClick?: (user: UserProfile) => void;
}

export const MessageList: React.FC<MessageListProps> = ({
  messages,
  currentUser,
  typingUsers,
  onReply,
  onToggleReaction,
  onTogglePin,
  onDeleteMessage,
  searchQuery,
  onStickerClick,
  onUserClick,
}) => {
  const bottomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredMessages = searchQuery
    ? messages.filter((m) =>
        (m.text && m.text.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (m.sender.name && m.sender.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (m.stickerName && m.stickerName.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : messages;

  useEffect(() => {
    // Smooth scroll down when new messages arrive if not actively searching
    if (!searchQuery && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, typingUsers, searchQuery]);

  return (
    <div 
      ref={containerRef}
      id="chat-messages-scroll-area"
      className="flex-1 overflow-y-auto px-4 md:px-8 py-6 space-y-2 relative"
    >
      {/* Empty State */}
      {filteredMessages.length === 0 && (
        <div className="h-full flex flex-col items-center justify-center text-center p-6 my-12">
          <div className="w-16 h-16 rounded-3xl bg-pink-100 dark:bg-purple-900/40 text-pink-500 dark:text-purple-300 flex items-center justify-center text-3xl shadow-sm mb-3 animate-bounce">
            🌸
          </div>
          <h3 className="font-display font-bold text-lg text-gray-800 dark:text-pink-100">
            {searchQuery ? 'No matching messages found' : 'The room is cozy and quiet...'}
          </h3>
          <p className="text-xs text-gray-500 dark:text-purple-300 max-w-xs mt-1">
            {searchQuery
              ? 'Try searching with another keyword or emoji!'
              : 'Be the first one to say hello, send a cute sticker or share a pastel doodle! 💕'}
          </p>
        </div>
      )}

      {/* Messages Render */}
      {filteredMessages.map((msg, index) => {
        const prevMsg = filteredMessages[index - 1];
        const isNewDay = !prevMsg || new Date(prevMsg.createdAt).toDateString() !== new Date(msg.createdAt).toDateString();

        return (
          <React.Fragment key={msg.id}>
            {/* Date Ribbon Divider */}
            {isNewDay && (
              <div className="flex items-center justify-center my-6">
                <div className="px-3.5 py-1 rounded-full text-[11px] font-bold text-pink-700 dark:text-purple-300 bg-pink-100/70 dark:bg-purple-950/60 border border-pink-200 dark:border-purple-800 shadow-2xs flex items-center gap-1.5 font-display">
                  <Sparkles className="w-3 h-3 text-pink-500" />
                  <span>
                    {new Date(msg.createdAt).toLocaleDateString([], {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            )}

            <MessageItem
              message={msg}
              currentUser={currentUser}
              onReply={onReply}
              onToggleReaction={onToggleReaction}
              onTogglePin={onTogglePin}
              onDeleteMessage={onDeleteMessage}
              onStickerClick={onStickerClick}
              onUserClick={onUserClick}
            />
          </React.Fragment>
        );
      })}

      {/* Typing Indicators */}
      {typingUsers.length > 0 && (
        <div className="flex items-center gap-2 px-2 py-1 text-xs text-pink-600 dark:text-purple-300 animate-pulse">
          <div className="flex -space-x-1">
            {typingUsers.map((tu) => (
              <div
                key={tu.userId}
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] shadow-xs border border-white dark:border-purple-900 ${tu.avatarBg}`}
              >
                {tu.avatarIcon}
              </div>
            ))}
          </div>
          <span className="font-semibold">
            {typingUsers.map((u) => u.name).join(', ')} {typingUsers.length === 1 ? 'is' : 'are'} typing
          </span>
          <span className="inline-flex gap-0.5 ml-1">
            <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: '300ms' }} />
          </span>
        </div>
      )}

      <div ref={bottomRef} className="h-2" />
    </div>
  );
};
