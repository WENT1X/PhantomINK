// Mock data for Phantom Ink Messenger
export const mockUsers = [
  {
    id: 1,
    name: "Alex Chen",
    username: "@alexchen",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
    status: "online",
    lastSeen: new Date(),
    isBot: false
  },
  {
    id: 2,
    name: "Sarah Johnson",
    username: "@sarahj",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
    status: "away",
    lastSeen: new Date(Date.now() - 30 * 60 * 1000),
    isBot: false
  },
  {
    id: 3,
    name: "Phantom AI",
    username: "@phantom_ai",
    avatar: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=40&h=40&fit=crop&crop=face",
    status: "online",
    lastSeen: new Date(),
    isBot: true
  },
  {
    id: 4,
    name: "Anonymous User",
    username: "@anon_user",
    avatar: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=40&h=40&fit=crop&crop=face",
    status: "offline",
    lastSeen: new Date(Date.now() - 2 * 60 * 60 * 1000),
    isBot: false
  }
];

export const mockMessages = [
  {
    id: 1,
    chatId: 1,
    senderId: 1,
    text: "Hey! How's the new Phantom Ink messenger working for you?",
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    isEncrypted: true,
    selfDestruct: false
  },
  {
    id: 2,
    chatId: 1,
    senderId: "me",
    text: "It's amazing! Love the dark theme and the privacy features.",
    timestamp: new Date(Date.now() - 8 * 60 * 1000),
    isEncrypted: true,
    selfDestruct: false
  },
  {
    id: 3,
    chatId: 1,
    senderId: 1,
    text: "The AI integration is so smooth too. Have you tried the Phantom AI bot?",
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    isEncrypted: true,
    selfDestruct: false
  },
  {
    id: 4,
    chatId: 3,
    senderId: 3,
    text: "Hello! I'm Phantom AI, your intelligent assistant. How can I help you today?",
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    isEncrypted: false,
    selfDestruct: false,
    isBot: true
  },
  {
    id: 5,
    chatId: 3,
    senderId: "me",
    text: "Can you help me generate a creative message?",
    timestamp: new Date(Date.now() - 25 * 60 * 1000),
    isEncrypted: false,
    selfDestruct: false
  },
  {
    id: 6,
    chatId: 3,
    senderId: 3,
    text: "Of course! Here's a creative message for you: 'Like shadows dancing in moonlight, your thoughts flow through digital whispers, leaving traces only in memory.' ✨",
    timestamp: new Date(Date.now() - 20 * 60 * 1000),
    isEncrypted: false,
    selfDestruct: false,
    isBot: true
  }
];

export const mockChats = [
  {
    id: 1,
    participant: mockUsers[0],
    lastMessage: mockMessages[2],
    unreadCount: 1,
    isGroup: false,
    isEncrypted: true
  },
  {
    id: 2,
    participant: mockUsers[1],
    lastMessage: {
      id: 10,
      text: "See you tomorrow!",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      senderId: 2
    },
    unreadCount: 0,
    isGroup: false,
    isEncrypted: true
  },
  {
    id: 3,
    participant: mockUsers[2],
    lastMessage: mockMessages[5],
    unreadCount: 0,
    isGroup: false,
    isEncrypted: false
  },
  {
    id: 4,
    participant: mockUsers[3],
    lastMessage: {
      id: 11,
      text: "This message will self-destruct in 24 hours",
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
      senderId: 4,
      selfDestruct: true
    },
    unreadCount: 2,
    isGroup: false,
    isEncrypted: true
  }
];

export const mockFeatures = [
  {
    id: 1,
    title: "End-to-End Encryption",
    description: "Military-grade encryption ensures your messages stay private",
    icon: "shield-check"
  },
  {
    id: 2,
    title: "Self-Destructing Messages",
    description: "Messages disappear automatically after a set time",
    icon: "timer"
  },
  {
    id: 3,
    title: "AI Assistant",
    description: "Phantom AI helps you craft perfect messages and responses",
    icon: "bot"
  },
  {
    id: 4,
    title: "Anonymous Mode",
    description: "Chat completely anonymously when privacy is paramount",
    icon: "user-x"
  },
  {
    id: 5,
    title: "Dark Mode Design",
    description: "Sleek dark interface that's easy on your eyes",
    icon: "moon"
  },
  {
    id: 6,
    title: "Cross-Platform",
    description: "Seamless experience across all your devices",
    icon: "smartphone"
  }
];

export const saveToLocalStorage = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const getFromLocalStorage = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};