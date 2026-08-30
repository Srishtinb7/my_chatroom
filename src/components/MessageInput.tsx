import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Smile, 
  Palette, 
  Image as ImageIcon, 
  Sparkles, 
  X, 
  Heart,
  Sticker as StickerIcon
} from 'lucide-react';
import { ReplyContext } from '../types';

interface MessageInputProps {
  onSendMessage: (text: string) => void;
  onOpenStickers: () => void;
  onOpenDoodle: () => void;
  onUploadImage: (file: File) => void;
  onTyping: () => void;
  replyContext: ReplyContext | null;
  onCancelReply: () => void;
  disabled?: boolean;
}

const COMMON_EMOJIS = ['🌸', '💖', '✨', '🫧', '🍓', '🍰', '🧋', '🧸', '🍵', '🌙', '☁️', '🌷'];

export const MessageInput: React.FC<MessageInputProps> = ({
  onSendMessage,
  onOpenStickers,
  onOpenDoodle,
  onUploadImage,
  onTyping,
  replyContext,
  onCancelReply,
  disabled = false,
}) => {
  const [text, setText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (!text.trim()) return;
    onSendMessage(text.trim());
    setText('');
    setShowEmojiPicker(false);
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    onTyping();
    // Auto-grow textarea
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
  };

  const handleInsertEmoji = (emoji: string) => {
    setText((prev) => prev + emoji);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUploadImage(e.target.files[0]);
      e.target.value = '';
    }
  };

  return (
    <div className="p-3 md:p-5 bg-white/85 dark:bg-[#1a1428]/90 backdrop-blur-md border-t border-[#F5EFE6] dark:border-purple-900/40 relative">
      {/* Reply Context Banner */}
      {replyContext && (
        <div className="mb-2.5 px-4 py-2 rounded-2xl bg-[#FFF0F6] dark:bg-purple-900/60 border border-[#FFD6EC] dark:border-purple-700 flex items-center justify-between text-xs animate-fadeIn shadow-2xs">
          <div className="flex items-center gap-2 truncate">
            <span className="font-bold text-[#862E5C] dark:text-pink-200">
              Replying to {replyContext.senderName}:
            </span>
            <span className="text-gray-600 dark:text-purple-300 truncate max-w-xs md:max-w-md font-medium">
              {replyContext.text || 'Attachment / Sticker'}
            </span>
          </div>
          <button
            onClick={onCancelReply}
            className="p-1 text-gray-400 hover:text-pink-600 dark:hover:text-pink-300 rounded-full"
            title="Cancel reply"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Input Box & Action Pill */}
      <div className="relative rounded-[40px] bg-[#FBFBFA] dark:bg-[#231b34] border-2 border-[#F5EFE6] dark:border-purple-900/60 p-2 md:p-2.5 transition-all focus-within:border-[#FFD6EC] dark:focus-within:border-purple-600 shadow-inner">
        <div className="flex items-center gap-2">
          {/* Quick Action Tools */}
          <div className="flex items-center gap-1 pl-2">
            {/* Sticker Drawer Trigger */}
            <button
              type="button"
              id="btn-open-stickers"
              onClick={onOpenStickers}
              title="Open stickers collection"
              className="w-9 h-9 rounded-full bg-[#FFD6EC] dark:bg-purple-900/70 text-[#862E5C] dark:text-pink-200 flex items-center justify-center hover:bg-[#FFC0E0] transition hover:scale-105 active:scale-95 shadow-2xs"
            >
              <StickerIcon className="w-4 h-4" />
            </button>

            {/* Doodle Canvas Trigger */}
            <button
              type="button"
              id="btn-open-doodle"
              onClick={onOpenDoodle}
              title="Draw pastel doodle"
              className="w-9 h-9 rounded-full bg-[#FFE2D1] dark:bg-amber-950/60 text-[#7A3F18] dark:text-amber-300 flex items-center justify-center hover:bg-[#FFD4BD] transition hover:scale-105 active:scale-95 shadow-2xs"
            >
              <Palette className="w-4 h-4" />
            </button>

            {/* Image Attachment Upload */}
            <button
              type="button"
              id="btn-upload-image"
              onClick={() => fileInputRef.current?.click()}
              title="Upload image"
              className="w-9 h-9 rounded-full text-gray-500 dark:text-purple-300 hover:bg-[#FDF0D5] dark:hover:bg-purple-900/40 flex items-center justify-center transition hover:scale-105"
            >
              <ImageIcon className="w-4 h-4" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />

            {/* Quick Emoji Picker Toggle */}
            <button
              type="button"
              id="btn-toggle-emoji"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              title="Add emoji"
              className="w-9 h-9 rounded-full text-gray-500 dark:text-purple-300 hover:bg-[#FDF0D5] dark:hover:bg-purple-900/40 flex items-center justify-center transition hover:scale-105"
            >
              <Smile className="w-4 h-4" />
            </button>
          </div>

          {/* Textarea */}
          <textarea
            ref={inputRef}
            id="chat-message-input"
            rows={1}
            value={text}
            onChange={handleTextChange}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            placeholder="Type a cozy message..."
            className="flex-1 py-2 px-2 bg-transparent text-sm md:text-[15px] text-[#4A4A4A] dark:text-pink-100 placeholder-gray-400 dark:placeholder-purple-400/60 focus:outline-none resize-none max-h-28 leading-relaxed font-medium"
          />

          {/* Charcoal Aesthetic Send Button */}
          <button
            id="btn-send-message"
            onClick={handleSend}
            disabled={!text.trim() || disabled}
            title="Send message"
            className={`
              w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center transition-all flex-shrink-0 mr-1
              ${text.trim() && !disabled
                ? 'bg-[#4A4A4A] hover:bg-black text-white shadow-md hover:scale-105 active:scale-95 cursor-pointer'
                : 'bg-gray-200 dark:bg-purple-950/40 text-gray-400 dark:text-purple-700 cursor-not-allowed'}
            `}
          >
            <Send className="w-4 h-4 ml-0.5" />
          </button>
        </div>

        {/* Floating Quick Emoji Row */}
        {showEmojiPicker && (
          <div className="absolute bottom-full left-4 mb-3 p-2.5 rounded-3xl bg-white dark:bg-[#231b34] border border-[#F5EFE6] dark:border-purple-700 shadow-xl flex flex-wrap gap-1.5 max-w-xs z-30 animate-fadeIn">
            {COMMON_EMOJIS.map((emoji) => (
              <button
                key={emoji}
                onClick={() => handleInsertEmoji(emoji)}
                className="w-8 h-8 rounded-xl hover:bg-pink-50 dark:hover:bg-purple-900/60 flex items-center justify-center text-base hover:scale-125 transition-transform"
              >
                {emoji}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
