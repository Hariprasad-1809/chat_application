export const currentUserId = 'user1';

export const initialUsers = [
  { id: 'user1', name: 'You', avatar: 'https://i.pravatar.cc/150?u=user1', status: 'online', lastSeen: new Date().toISOString() },
  { id: 'user2', name: 'Alice Smith', avatar: 'https://i.pravatar.cc/150?u=user2', status: 'online', lastSeen: new Date().toISOString() },
  { id: 'user3', name: 'Bob Johnson', avatar: 'https://i.pravatar.cc/150?u=user3', status: 'offline', lastSeen: new Date(Date.now() - 3600000).toISOString() },
  { id: 'user4', name: 'Charlie Brown', avatar: 'https://i.pravatar.cc/150?u=user4', status: 'online', lastSeen: new Date().toISOString() },
  { id: 'user5', name: 'Diana Prince', avatar: 'https://i.pravatar.cc/150?u=user5', status: 'offline', lastSeen: new Date(Date.now() - 86400000).toISOString() },
];

export const initialChats = [
  { id: 'chat1', participants: ['user1', 'user2'], unreadCount: 0 },
  { id: 'chat2', participants: ['user1', 'user3'], unreadCount: 2 },
  { id: 'chat3', participants: ['user1', 'user4'], unreadCount: 0 },
  { id: 'chat4', participants: ['user1', 'user5'], unreadCount: 0 },
];

export const initialMessages = [
  { id: 'msg1', chatId: 'chat1', senderId: 'user2', text: 'Hey, how are you?', timestamp: new Date(Date.now() - 100000).toISOString(), status: 'read' },
  { id: 'msg2', chatId: 'chat1', senderId: 'user1', text: 'I am good! Just working on a new project.', timestamp: new Date(Date.now() - 50000).toISOString(), status: 'read' },
  { id: 'msg3', chatId: 'chat2', senderId: 'user3', text: 'Did you see the new movie?', timestamp: new Date(Date.now() - 200000).toISOString(), status: 'read' },
  { id: 'msg4', chatId: 'chat2', senderId: 'user3', text: 'It is amazing!', timestamp: new Date(Date.now() - 190000).toISOString(), status: 'read' },
  { id: 'msg5', chatId: 'chat3', senderId: 'user4', text: 'Can we meet tomorrow?', timestamp: new Date(Date.now() - 300000).toISOString(), status: 'read' },
  { id: 'msg6', chatId: 'chat4', senderId: 'user5', text: 'Thanks for the help earlier.', timestamp: new Date(Date.now() - 86400000).toISOString(), status: 'read' },
];
