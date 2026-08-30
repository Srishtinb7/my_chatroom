import React, { useState, useEffect, useRef, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import { 
  UserProfile, 
  Room, 
  Message, 
  Sticker, 
  ReplyContext, 
  TypingUser 
} from './types';
import { generateRandomUserProfile } from './data/avatars';
import { playSound } from './utils/audio';

import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { MessageList } from './components/MessageList';
import { MessageInput } from './components/MessageInput';
import { AvatarCustomizerModal } from './components/AvatarCustomizerModal';
import { StickerPicker } from './components/StickerPicker';
import { DoodleModal } from './components/DoodleModal';
import { CreateRoomModal } from './components/CreateRoomModal';
import { PinnedMessagesDrawer } from './components/PinnedMessagesDrawer';
import { ActiveUsersDrawer } from './components/ActiveUsersDrawer';
import { ArtisticSidebarPanel } from './components/ArtisticSidebarPanel';

export default function App() {
  // 1. User Profile State (Stored in localStorage for persistence)
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('pastel_haven_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse user profile from localStorage:', e);
      }
    }
    const initial = generateRandomUserProfile();
    localStorage.setItem('pastel_haven_user', JSON.stringify(initial));
    return initial;
  });

  // 2. Theme & Preferences
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('pastel_haven_dark_mode');
    return saved === 'true';
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem('pastel_haven_sound');
    return saved !== 'false';
  });

  // Apply dark mode class to HTML
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('pastel_haven_dark_mode', String(darkMode));
  }, [darkMode]);

  const handleToggleDarkMode = () => {
    setDarkMode((prev) => !prev);
    if (soundEnabled) playSound('click');
  };

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      localStorage.setItem('pastel_haven_sound', String(next));
      if (next) playSound('sparkle');
      return next;
    });
  };

  // 3. Room & Messaging State
  const [rooms, setRooms] = useState<Room[]>([]);
  const [currentRoomId, setCurrentRoomId] = useState<string>('room-general');
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeUsers, setActiveUsers] = useState<UserProfile[]>([]);
  const [customStickers, setCustomStickers] = useState<Sticker[]>([]);
  const [typingUsers, setTypingUsers] = useState<TypingUser[]>([]);
  const [replyContext, setReplyContext] = useState<ReplyContext | null>(null);

  // 4. UI Modals & Drawers State
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [isStickerPickerOpen, setIsStickerPickerOpen] = useState(false);
  const [isDoodleModalOpen, setIsDoodleModalOpen] = useState(false);
  const [isCreateRoomModalOpen, setIsCreateRoomModalOpen] = useState(false);
  const [isPinnedDrawerOpen, setIsPinnedDrawerOpen] = useState(false);
  const [isUsersDrawerOpen, setIsUsersDrawerOpen] = useState(false);
  const [isSidebarOpenMobile, setIsSidebarOpenMobile] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // 5. Socket.io Client Connection
  const socketRef = useRef<Socket | null>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Initial load of rooms and custom stickers via REST
  useEffect(() => {
    fetch('/api/rooms')
      .then((res) => res.json())
      .then((data: Room[]) => {
        if (Array.isArray(data) && data.length > 0) {
          setRooms(data);
          if (!data.some((r) => r.id === currentRoomId)) {
            setCurrentRoomId(data[0].id);
          }
        }
      })
      .catch((err) => console.error('Failed to load rooms:', err));

    fetch('/api/stickers/custom')
      .then((res) => res.json())
      .then((data: any[]) => {
        if (Array.isArray(data)) {
          const mapped: Sticker[] = data.map((d) => ({
            id: d.id,
            name: d.name,
            category: d.category,
            emoji: d.emoji,
            svgOrUrl: d.svgOrUrl,
            isCustom: true,
          }));
          setCustomStickers(mapped);
        }
      })
      .catch((err) => console.error('Failed to load custom stickers:', err));
  }, []);

  // Initialize and attach Socket.io
  useEffect(() => {
    const socket = io({
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
    });
    socketRef.current = socket;

    socket.on('connect', () => {
      // Join active room on connect
      socket.emit('join_room', {
        user: currentUser,
        roomId: currentRoomId,
      });
    });

    socket.on('room_history', (data: { roomId: string; messages: Message[] }) => {
      if (data.roomId === currentRoomId) {
        setMessages(data.messages || []);
      }
    });

    socket.on('new_message', (msg: Message) => {
      if (msg.roomId === currentRoomId) {
        setMessages((prev) => {
          // Avoid duplicate additions
          if (prev.some((m) => m.id === msg.id)) return prev;
          return [...prev, msg];
        });

        // Play subtle sound if message came from another user
        if (msg.sender.id !== currentUser.id && soundEnabled) {
          playSound('receive');
        }
      }
    });

    socket.on('message_updated', (updatedMsg: Message) => {
      if (updatedMsg.roomId === currentRoomId) {
        setMessages((prev) =>
          prev.map((m) => (m.id === updatedMsg.id ? updatedMsg : m))
        );
      }
    });

    socket.on('message_deleted', (data: { roomId: string; messageId: string }) => {
      if (data.roomId === currentRoomId) {
        setMessages((prev) => prev.filter((m) => m.id !== data.messageId));
      }
    });

    socket.on('room_users_updated', (users: UserProfile[]) => {
      setActiveUsers(users || []);
    });

    socket.on('room_created', (newRoom: Room) => {
      setRooms((prev) => {
        if (prev.some((r) => r.id === newRoom.id)) return prev;
        return [...prev, newRoom];
      });
      if (soundEnabled) playSound('sparkle');
    });

    socket.on('custom_sticker_added', (stickerData: any) => {
      const formatted: Sticker = {
        id: stickerData.id,
        name: stickerData.name,
        category: stickerData.category,
        emoji: stickerData.emoji,
        svgOrUrl: stickerData.svgOrUrl,
        isCustom: true,
      };
      setCustomStickers((prev) => [formatted, ...prev]);
    });

    socket.on('user_typing_start', (typingUser: UserProfile) => {
      setTypingUsers((prev) => {
        if (prev.some((u) => u.userId === typingUser.id)) return prev;
        return [
          ...prev,
          {
            userId: typingUser.id,
            name: typingUser.name,
            avatarIcon: typingUser.avatarIcon,
            avatarBg: typingUser.avatarBg,
          },
        ];
      });
    });

    socket.on('user_typing_stop', (data: { userId: string }) => {
      setTypingUsers((prev) => prev.filter((u) => u.userId !== data.userId));
    });

    return () => {
      socket.disconnect();
    };
  }, [currentRoomId]);

  // When room changes, notify socket
  const handleSelectRoom = (newRoomId: string) => {
    if (newRoomId === currentRoomId) return;
    setCurrentRoomId(newRoomId);
    setMessages([]);
    setTypingUsers([]);
    setReplyContext(null);

    if (socketRef.current) {
      socketRef.current.emit('join_room', {
        user: currentUser,
        roomId: newRoomId,
      });
    }

    if (soundEnabled) playSound('pop');
  };

  // Profile Save
  const handleSaveProfile = (updatedProfile: UserProfile) => {
    setCurrentUser(updatedProfile);
    localStorage.setItem('pastel_haven_user', JSON.stringify(updatedProfile));

    if (socketRef.current) {
      socketRef.current.emit('update_profile', updatedProfile);
    }
  };

  // Send Text Message
  const handleSendMessage = (text: string) => {
    if (!text.trim() || !socketRef.current) return;

    socketRef.current.emit('send_message', {
      roomId: currentRoomId,
      sender: currentUser,
      text: text.trim(),
      replyTo: replyContext || undefined,
    });

    setReplyContext(null);
    if (soundEnabled) playSound('send');
  };

  // Send Sticker
  const handleSelectSticker = (sticker: Sticker) => {
    if (!socketRef.current) return;

    socketRef.current.emit('send_message', {
      roomId: currentRoomId,
      sender: currentUser,
      stickerId: sticker.id,
      stickerUrl: sticker.svgOrUrl,
      stickerName: sticker.name,
      replyTo: replyContext || undefined,
    });

    setReplyContext(null);
    if (soundEnabled) playSound('send');
  };

  // Send Doodle
  const handleSendDoodle = (dataUrl: string, asSticker = false) => {
    if (!socketRef.current) return;

    if (asSticker) {
      // Save as custom sticker first
      socketRef.current.emit('save_custom_sticker', {
        name: `Doodle by ${currentUser.name}`,
        category: 'custom',
        emoji: '🎨',
        svgOrUrl: dataUrl,
        creatorId: currentUser.id,
      });
    }

    // Send to current room chat
    socketRef.current.emit('send_message', {
      roomId: currentRoomId,
      sender: currentUser,
      doodleUrl: dataUrl,
      replyTo: replyContext || undefined,
    });

    setReplyContext(null);
    if (soundEnabled) playSound('send');
  };

  // Upload Photo / Custom Image
  const handleUploadImage = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (dataUrl && socketRef.current) {
        socketRef.current.emit('send_message', {
          roomId: currentRoomId,
          sender: currentUser,
          imageUrl: dataUrl,
          replyTo: replyContext || undefined,
        });

        setReplyContext(null);
        if (soundEnabled) playSound('send');
      }
    };
    reader.readAsDataURL(file);
  };

  // Upload Custom Sticker File
  const handleUploadCustomSticker = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (dataUrl && socketRef.current) {
        socketRef.current.emit('save_custom_sticker', {
          name: file.name.replace(/\.[^/.]+$/, '').slice(0, 20) || 'Custom Sticker',
          category: 'custom',
          emoji: '✨',
          svgOrUrl: dataUrl,
          creatorId: currentUser.id,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  // Typing event emission (debounced)
  const handleTyping = () => {
    if (!socketRef.current) return;

    socketRef.current.emit('typing_start', {
      roomId: currentRoomId,
      user: currentUser,
    });

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      if (socketRef.current) {
        socketRef.current.emit('typing_stop', {
          roomId: currentRoomId,
          userId: currentUser.id,
        });
      }
    }, 2000);
  };

  // Toggle Reaction
  const handleToggleReaction = (messageId: string, emoji: string) => {
    if (!socketRef.current) return;
    socketRef.current.emit('toggle_reaction', {
      roomId: currentRoomId,
      messageId,
      emoji,
      user: { id: currentUser.id, name: currentUser.name },
    });
    if (soundEnabled) playSound('pop');
  };

  // Toggle Pin
  const handleTogglePin = (messageId: string) => {
    if (!socketRef.current) return;
    socketRef.current.emit('toggle_pin_message', {
      roomId: currentRoomId,
      messageId,
    });
    if (soundEnabled) playSound('sparkle');
  };

  // Delete Message
  const handleDeleteMessage = (messageId: string) => {
    if (!socketRef.current) return;
    socketRef.current.emit('delete_message', {
      roomId: currentRoomId,
      messageId,
      userId: currentUser.id,
    });
    if (soundEnabled) playSound('click');
  };

  // Create Room
  const handleCreateRoom = (roomData: Omit<Room, 'id' | 'createdAt'>) => {
    if (!socketRef.current) return;
    socketRef.current.emit('create_room', {
      ...roomData,
      creatorId: currentUser.id,
    });
  };

  // Send Quick Stamp Emoji from Artistic Right Panel
  const handleSendQuickSticker = (emoji: string) => {
    if (!socketRef.current) return;
    socketRef.current.emit('send_message', {
      roomId: currentRoomId,
      sender: currentUser,
      text: emoji,
    });
    if (soundEnabled) playSound('sparkle');
  };

  const currentRoom = rooms.find((r) => r.id === currentRoomId) || rooms[0] || null;
  const pinnedMessages = messages.filter((m) => m.isPinned);

  return (
    <div className="h-screen w-full flex overflow-hidden bg-[#FFFBF5] dark:bg-[#151120] bg-artistic-canvas transition-colors">
      {/* Sidebar: Left Iconic Rail & Channels Navigator */}
      <Sidebar
        rooms={rooms}
        currentRoomId={currentRoomId}
        onSelectRoom={handleSelectRoom}
        onOpenCreateRoomModal={() => setIsCreateRoomModalOpen(true)}
        onOpenAvatarModal={() => setIsAvatarModalOpen(true)}
        onOpenDoodleModal={() => setIsDoodleModalOpen(true)}
        user={currentUser}
        isOpenMobile={isSidebarOpenMobile}
        onCloseMobile={() => setIsSidebarOpenMobile(false)}
      />

      {/* Main Chat Stream Area */}
      <main className="flex-1 flex flex-col h-full min-w-0 bg-white/70 dark:bg-[#181326]/70 backdrop-blur-xs relative shadow-[0_0_50px_rgba(0,0,0,0.03)] border-r border-[#F5EFE6] dark:border-purple-900/40">
        {/* Artistic Navbar */}
        <Navbar
          currentRoom={currentRoom}
          activeUsers={activeUsers}
          user={currentUser}
          darkMode={darkMode}
          soundEnabled={soundEnabled}
          pinnedCount={pinnedMessages.length}
          onToggleDarkMode={handleToggleDarkMode}
          onToggleSound={handleToggleSound}
          onOpenAvatarModal={() => setIsAvatarModalOpen(true)}
          onOpenPinnedDrawer={() => setIsPinnedDrawerOpen(true)}
          onOpenUsersDrawer={() => setIsUsersDrawerOpen(true)}
          onToggleSidebarMobile={() => setIsSidebarOpenMobile((prev) => !prev)}
          onOpenCreateRoomModal={() => setIsCreateRoomModalOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          showSearch={showSearch}
          onToggleSearch={() => {
            setShowSearch((prev) => !prev);
            if (showSearch) setSearchQuery('');
          }}
        />

        {/* Messages Stream */}
        <MessageList
          messages={messages}
          currentUser={currentUser}
          typingUsers={typingUsers}
          onReply={(msg) => setReplyContext({
            id: msg.id,
            senderName: msg.sender.name,
            text: msg.text,
            stickerUrl: msg.stickerUrl,
            doodleUrl: msg.doodleUrl,
          })}
          onToggleReaction={handleToggleReaction}
          onTogglePin={handleTogglePin}
          onDeleteMessage={handleDeleteMessage}
          searchQuery={searchQuery}
        />

        {/* Artistic Input Bar */}
        <MessageInput
          onSendMessage={handleSendMessage}
          onOpenStickers={() => setIsStickerPickerOpen(true)}
          onOpenDoodle={() => setIsDoodleModalOpen(true)}
          onUploadImage={handleUploadImage}
          onTyping={handleTyping}
          replyContext={replyContext}
          onCancelReply={() => setReplyContext(null)}
        />
      </main>

      {/* Right Artistic Companion Inspector / Dreamer Studio Panel */}
      <ArtisticSidebarPanel
        user={currentUser}
        onOpenAvatarModal={() => setIsAvatarModalOpen(true)}
        onSendQuickSticker={handleSendQuickSticker}
        onOpenDoodle={() => setIsDoodleModalOpen(true)}
        onOpenStickers={() => setIsStickerPickerOpen(true)}
        customStickersCount={customStickers.length}
      />

      {/* Modals & Slide-Out Drawers */}
      {isAvatarModalOpen && (
        <AvatarCustomizerModal
          user={currentUser}
          onSave={handleSaveProfile}
          onClose={() => setIsAvatarModalOpen(false)}
        />
      )}

      {isStickerPickerOpen && (
        <StickerPicker
          customStickers={customStickers}
          onSelectSticker={handleSelectSticker}
          onOpenDoodle={() => {
            setIsStickerPickerOpen(false);
            setIsDoodleModalOpen(true);
          }}
          onUploadCustomSticker={handleUploadCustomSticker}
          onClose={() => setIsStickerPickerOpen(false)}
        />
      )}

      {isDoodleModalOpen && (
        <DoodleModal
          onSendDoodle={handleSendDoodle}
          onClose={() => setIsDoodleModalOpen(false)}
          soundEnabled={soundEnabled}
        />
      )}

      {isCreateRoomModalOpen && (
        <CreateRoomModal
          onCreateRoom={handleCreateRoom}
          onClose={() => setIsCreateRoomModalOpen(false)}
        />
      )}

      {isPinnedDrawerOpen && (
        <PinnedMessagesDrawer
          pinnedMessages={pinnedMessages}
          onUnpin={handleTogglePin}
          onClose={() => setIsPinnedDrawerOpen(false)}
        />
      )}

      {isUsersDrawerOpen && (
        <ActiveUsersDrawer
          activeUsers={activeUsers}
          currentUserId={currentUser.id}
          onClose={() => setIsUsersDrawerOpen(false)}
        />
      )}
    </div>
  );
}
