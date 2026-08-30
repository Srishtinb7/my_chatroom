import express from 'express';
import http from 'http';
import path from 'path';
import fs from 'fs';
import { Server as SocketIOServer } from 'socket.io';
import { createServer as createViteServer } from 'vite';

interface DbUser {
  id: string;
  name: string;
  handle: string;
  avatarIcon: string;
  avatarBg: string;
  avatarImage?: string;
  statusEmoji?: string;
  statusText?: string;
}

interface DbReaction {
  emoji: string;
  users: { id: string; name: string }[];
}

interface DbReplyContext {
  id: string;
  senderName: string;
  text?: string;
  stickerUrl?: string;
  doodleUrl?: string;
}

interface DbMessage {
  id: string;
  roomId: string;
  sender: DbUser;
  text?: string;
  stickerId?: string;
  stickerUrl?: string;
  stickerName?: string;
  doodleUrl?: string;
  imageUrl?: string;
  replyTo?: DbReplyContext;
  reactions: Record<string, DbReaction>;
  isPinned?: boolean;
  createdAt: number;
}

interface DbRoom {
  id: string;
  name: string;
  slug: string;
  description: string;
  emoji: string;
  themeColor: string;
  category: 'community' | 'aesthetic' | 'cozy' | 'creative';
  createdAt: number;
  creatorId?: string;
}

interface DbCustomSticker {
  id: string;
  name: string;
  category: string;
  emoji: string;
  svgOrUrl: string;
  creatorId: string;
  createdAt: number;
}

interface DatabaseSchema {
  rooms: DbRoom[];
  messages: Record<string, DbMessage[]>; // roomId -> messages
  customStickers: DbCustomSticker[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial seed data for aesthetic chatroom
const INITIAL_ROOMS: DbRoom[] = [
  {
    id: 'room-general',
    name: '🌸 Blossom Lounge',
    slug: 'blossom-lounge',
    description: 'Everyday cozy conversations, warm hellos & aesthetic vibes ✨',
    emoji: '🌸',
    themeColor: '#fbcfe8',
    category: 'community',
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'room-cafe',
    name: '☕ Matcha & Lofi Cafe',
    slug: 'matcha-lofi-cafe',
    description: 'Study beats, boba tea recommendations, and slow afternoon chats 🍵',
    emoji: '☕',
    themeColor: '#bbf7d0',
    category: 'cozy',
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'room-art',
    name: '🎨 Pastel Doodles & Art',
    slug: 'pastel-doodles',
    description: 'Show off your cute drawings, sticker collages & aesthetic palettes 🎀',
    emoji: '🎨',
    themeColor: '#fed7aa',
    category: 'creative',
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'room-moonlight',
    name: '🌙 Moonlight Sanctuary',
    slug: 'moonlight-sanctuary',
    description: 'Late night thoughts, comforting words, starry dreams & calm ambiance ☁️',
    emoji: '🌙',
    themeColor: '#c7d2fe',
    category: 'aesthetic',
    createdAt: Date.now() - 86400000,
  },
  {
    id: 'room-baking',
    name: '🍓 Strawberry Bakery',
    slug: 'strawberry-bakery',
    description: 'Sweet treats, pastel recipes, cottagecore aesthetics & cute finds 🍰',
    emoji: '🍓',
    themeColor: '#fecdd3',
    category: 'aesthetic',
    createdAt: Date.now() - 3600000 * 12,
  },
];

const INITIAL_MESSAGES: Record<string, DbMessage[]> = {
  'room-general': [
    {
      id: 'msg-seed-1',
      roomId: 'room-general',
      sender: {
        id: 'bot-mimi',
        name: 'Mimi the Bunny',
        handle: 'mimibunny',
        avatarIcon: '🐰',
        avatarBg: 'bg-pink-100 text-pink-700',
        statusEmoji: '🌸',
        statusText: 'welcoming new friends',
      },
      text: 'Welcome to Pastel Haven! ✨ Grab your favorite warm drink, customize your avatar, and send some cute stickers or drawings! 🌸💕',
      reactions: {
        '🌸': { emoji: '🌸', users: [{ id: 'bot-mimi', name: 'Mimi' }] },
        '💖': { emoji: '💖', users: [{ id: 'bot-mimi', name: 'Mimi' }] },
      },
      isPinned: true,
      createdAt: Date.now() - 3600000 * 4,
    },
    {
      id: 'msg-seed-2',
      roomId: 'room-general',
      sender: {
        id: 'bot-mochi',
        name: 'Mochi Bear',
        handle: 'mochibear',
        avatarIcon: '🧸',
        avatarBg: 'bg-amber-100 text-amber-800',
        statusEmoji: '🍵',
        statusText: 'baking matcha cookies',
      },
      text: 'Tip: You can open the sticker drawer below or use the Doodle Pad to draw your own pastel artwork in real-time! 🎨',
      reactions: {
        '✨': { emoji: '✨', users: [{ id: 'bot-mochi', name: 'Mochi Bear' }] },
      },
      createdAt: Date.now() - 3600000 * 2,
    },
  ],
  'room-cafe': [
    {
      id: 'msg-seed-3',
      roomId: 'room-cafe',
      sender: {
        id: 'bot-matcha',
        name: 'Hana Tea',
        handle: 'hanatea',
        avatarIcon: '🍵',
        avatarBg: 'bg-emerald-100 text-emerald-800',
        statusEmoji: '🎧',
        statusText: 'listening to lofi beats',
      },
      text: 'Fresh pot of Jasmine Green Tea brewing! What are you all working or studying on today? 📚🌿',
      reactions: {
        '🍵': { emoji: '🍵', users: [{ id: 'bot-matcha', name: 'Hana Tea' }] },
      },
      createdAt: Date.now() - 3600000 * 3,
    },
  ],
  'room-art': [
    {
      id: 'msg-seed-4',
      roomId: 'room-art',
      sender: {
        id: 'bot-pixie',
        name: 'Pixie Palette',
        handle: 'pixie_art',
        avatarIcon: '🎨',
        avatarBg: 'bg-purple-100 text-purple-800',
        statusEmoji: '✨',
        statusText: 'color sketching',
      },
      text: 'Feel free to test out the doodle canvas! You can pick soft pastel hues and send your doodles right into this room! 🌸🖌️',
      reactions: {
        '🎨': { emoji: '🎨', users: [{ id: 'bot-pixie', name: 'Pixie Palette' }] },
        '💖': { emoji: '💖', users: [{ id: 'bot-pixie', name: 'Pixie Palette' }] },
      },
      createdAt: Date.now() - 3600000 * 5,
    },
  ],
};

function loadDatabase(): DatabaseSchema {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, 'utf-8');
      const parsed = JSON.parse(data);
      return {
        rooms: parsed.rooms || INITIAL_ROOMS,
        messages: parsed.messages || INITIAL_MESSAGES,
        customStickers: parsed.customStickers || [],
      };
    }
  } catch (err) {
    console.error('Error reading JSON database, falling back to initial data:', err);
  }

  const initialDb: DatabaseSchema = {
    rooms: INITIAL_ROOMS,
    messages: INITIAL_MESSAGES,
    customStickers: [],
  };
  saveDatabase(initialDb);
  return initialDb;
}

function saveDatabase(db: DatabaseSchema) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving JSON database:', err);
  }
}

// In-memory reference synced with JSON file
let db = loadDatabase();

// Connected users tracker: socketId -> { user, roomId }
const activeSockets = new Map<string, { user: DbUser; roomId: string }>();

async function startServer() {
  const app = express();
  const server = http.createServer(app);
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // REST API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: Date.now(), roomCount: db.rooms.length });
  });

  app.get('/api/rooms', (req, res) => {
    res.json(db.rooms);
  });

  app.get('/api/rooms/:roomId/messages', (req, res) => {
    const { roomId } = req.params;
    const msgs = db.messages[roomId] || [];
    res.json(msgs);
  });

  app.get('/api/stickers/custom', (req, res) => {
    res.json(db.customStickers || []);
  });

  // Socket.IO Server Setup
  const io = new SocketIOServer(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
    maxHttpBufferSize: 1e7, // 10MB for custom doodles and sticker uploads
  });

  io.on('connection', (socket) => {
    // When client sends handshake/joins room
    socket.on('join_room', (data: { user: DbUser; roomId: string }) => {
      const { user, roomId } = data;
      if (!roomId) return;

      const previous = activeSockets.get(socket.id);
      if (previous && previous.roomId !== roomId) {
        socket.leave(previous.roomId);
        // notify previous room
        const roomUsers = Array.from(activeSockets.values())
          .filter((s) => s.roomId === previous.roomId && s.user.id !== user.id)
          .map((s) => s.user);
        io.to(previous.roomId).emit('room_users_updated', roomUsers);
      }

      socket.join(roomId);
      activeSockets.set(socket.id, { user, roomId });

      // Send initial history and room data to this client
      const roomMessages = db.messages[roomId] || [];
      socket.emit('room_history', {
        roomId,
        messages: roomMessages,
      });

      // Broadcast active room members
      const currentRoomUsers = Array.from(activeSockets.values())
        .filter((s) => s.roomId === roomId)
        .map((s) => s.user);

      // Deduplicate by user.id
      const uniqueUsers = Array.from(
        new Map(currentRoomUsers.map((u) => [u.id, u])).values()
      );

      io.to(roomId).emit('room_users_updated', uniqueUsers);
    });

    // Update user profile in active map and notify
    socket.on('update_profile', (user: DbUser) => {
      const current = activeSockets.get(socket.id);
      if (current) {
        current.user = user;
        activeSockets.set(socket.id, current);

        const currentRoomUsers = Array.from(activeSockets.values())
          .filter((s) => s.roomId === current.roomId)
          .map((s) => s.user);

        const uniqueUsers = Array.from(
          new Map(currentRoomUsers.map((u) => [u.id, u])).values()
        );

        io.to(current.roomId).emit('room_users_updated', uniqueUsers);
      }
    });

    // Send Message (Text, Sticker, Doodle, Image)
    socket.on('send_message', (msgPayload: Omit<DbMessage, 'id' | 'createdAt' | 'reactions'>) => {
      const { roomId, sender, text, stickerId, stickerUrl, stickerName, doodleUrl, imageUrl, replyTo } = msgPayload;
      if (!roomId || (!text && !stickerUrl && !doodleUrl && !imageUrl)) return;

      const newMessage: DbMessage = {
        id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        roomId,
        sender,
        text: text?.trim(),
        stickerId,
        stickerUrl,
        stickerName,
        doodleUrl,
        imageUrl,
        replyTo,
        reactions: {},
        isPinned: false,
        createdAt: Date.now(),
      };

      if (!db.messages[roomId]) {
        db.messages[roomId] = [];
      }

      db.messages[roomId].push(newMessage);
      // Keep up to 500 messages per room to maintain responsive speed
      if (db.messages[roomId].length > 500) {
        db.messages[roomId] = db.messages[roomId].slice(-500);
      }

      saveDatabase(db);

      // Broadcast to everyone in room including sender
      io.to(roomId).emit('new_message', newMessage);
    });

    // Add / Toggle Reaction
    socket.on('toggle_reaction', (data: { roomId: string; messageId: string; emoji: string; user: { id: string; name: string } }) => {
      const { roomId, messageId, emoji, user } = data;
      const msgs = db.messages[roomId];
      if (!msgs) return;

      const targetMsg = msgs.find((m) => m.id === messageId);
      if (!targetMsg) return;

      if (!targetMsg.reactions) {
        targetMsg.reactions = {};
      }

      if (!targetMsg.reactions[emoji]) {
        targetMsg.reactions[emoji] = { emoji, users: [] };
      }

      const existingIndex = targetMsg.reactions[emoji].users.findIndex((u) => u.id === user.id);
      if (existingIndex > -1) {
        // Remove reaction
        targetMsg.reactions[emoji].users.splice(existingIndex, 1);
        if (targetMsg.reactions[emoji].users.length === 0) {
          delete targetMsg.reactions[emoji];
        }
      } else {
        // Add reaction
        targetMsg.reactions[emoji].users.push(user);
      }

      saveDatabase(db);
      io.to(roomId).emit('message_updated', targetMsg);
    });

    // Pin / Unpin message
    socket.on('toggle_pin_message', (data: { roomId: string; messageId: string }) => {
      const { roomId, messageId } = data;
      const msgs = db.messages[roomId];
      if (!msgs) return;

      const targetMsg = msgs.find((m) => m.id === messageId);
      if (!targetMsg) return;

      targetMsg.isPinned = !targetMsg.isPinned;
      saveDatabase(db);
      io.to(roomId).emit('message_updated', targetMsg);
    });

    // Delete message
    socket.on('delete_message', (data: { roomId: string; messageId: string; userId: string }) => {
      const { roomId, messageId, userId } = data;
      const msgs = db.messages[roomId];
      if (!msgs) return;

      const index = msgs.findIndex((m) => m.id === messageId);
      if (index > -1) {
        // allow sender or admin to delete
        if (msgs[index].sender.id === userId || userId.startsWith('bot-')) {
          msgs.splice(index, 1);
          saveDatabase(db);
          io.to(roomId).emit('message_deleted', { roomId, messageId });
        }
      }
    });

    // Typing status
    socket.on('typing_start', (data: { roomId: string; user: DbUser }) => {
      socket.to(data.roomId).emit('user_typing_start', data.user);
    });

    socket.on('typing_stop', (data: { roomId: string; userId: string }) => {
      socket.to(data.roomId).emit('user_typing_stop', { userId: data.userId });
    });

    // Create custom room
    socket.on('create_room', (newRoomData: Omit<DbRoom, 'id' | 'createdAt'>) => {
      const id = `room-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
      const createdRoom: DbRoom = {
        ...newRoomData,
        id,
        createdAt: Date.now(),
      };

      db.rooms.push(createdRoom);
      db.messages[id] = [
        {
          id: `msg-init-${Date.now()}`,
          roomId: id,
          sender: {
            id: 'bot-mimi',
            name: 'Mimi the Bunny',
            handle: 'mimibunny',
            avatarIcon: '🌸',
            avatarBg: 'bg-pink-100 text-pink-700',
            statusEmoji: '🎀',
            statusText: 'welcome to the new room',
          },
          text: `Welcome to #${createdRoom.name}! A brand new cozy corner for everyone to chat and share happiness! ✨🌸`,
          reactions: {
            '✨': { emoji: '✨', users: [{ id: 'bot-mimi', name: 'Mimi' }] },
          },
          createdAt: Date.now(),
        },
      ];

      saveDatabase(db);
      io.emit('room_created', createdRoom);
    });

    // Save custom sticker or doodle to global stickers database
    socket.on('save_custom_sticker', (stickerData: { name: string; category: string; emoji: string; svgOrUrl: string; creatorId: string }) => {
      const newSticker: DbCustomSticker = {
        id: `sticker-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        ...stickerData,
        createdAt: Date.now(),
      };

      db.customStickers.push(newSticker);
      saveDatabase(db);
      io.emit('custom_sticker_added', newSticker);
    });

    // Disconnect handler
    socket.on('disconnect', () => {
      const active = activeSockets.get(socket.id);
      if (active) {
        const { roomId, user } = active;
        activeSockets.delete(socket.id);

        const currentRoomUsers = Array.from(activeSockets.values())
          .filter((s) => s.roomId === roomId && s.user.id !== user.id)
          .map((s) => s.user);

        const uniqueUsers = Array.from(
          new Map(currentRoomUsers.map((u) => [u.id, u])).values()
        );

        io.to(roomId).emit('room_users_updated', uniqueUsers);
      }
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`🌸 Pastel Haven Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
