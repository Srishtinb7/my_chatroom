export interface UserProfile {
  id: string;
  name: string;
  handle: string;
  avatarIcon: string;
  avatarBg: string;
  avatarImage?: string; // custom uploaded avatar base64 or URL
  statusEmoji?: string;
  statusText?: string;
  colorTag?: string;
}

export interface Reaction {
  emoji: string;
  users: { id: string; name: string }[];
}

export interface ReplyContext {
  id: string;
  senderName: string;
  text?: string;
  stickerUrl?: string;
  doodleUrl?: string;
}

export interface Message {
  id: string;
  roomId: string;
  sender: UserProfile;
  text?: string;
  stickerId?: string;
  stickerUrl?: string;
  stickerName?: string;
  doodleUrl?: string;
  imageUrl?: string;
  replyTo?: ReplyContext;
  reactions: Record<string, Reaction>; // key: emoji
  isPinned?: boolean;
  createdAt: number;
}

export interface Room {
  id: string;
  name: string;
  slug: string;
  description: string;
  emoji: string;
  themeColor: string; // e.g. '#fbcfe8', '#fed7aa', '#c7d2fe', '#bbf7d0', '#fef08a'
  category: 'community' | 'aesthetic' | 'cozy' | 'creative';
  isPrivate?: boolean;
  createdAt: number;
  creatorId?: string;
}

export interface Sticker {
  id: string;
  name: string;
  category: string;
  emoji: string;
  svgOrUrl: string;
  isCustom?: boolean;
}

export interface TypingUser {
  userId: string;
  name: string;
  avatarIcon: string;
  avatarBg: string;
}
