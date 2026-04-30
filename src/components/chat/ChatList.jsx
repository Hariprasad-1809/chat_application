import { useChat } from '../../context/ChatContext';
import ChatItem from './ChatItem';

export default function ChatList({ searchQuery }) {
  const { chats, users, messages, currentUserId } = useChat();

  const getChatData = () => {
    return chats.map(chat => {
      const otherUserId = chat.participants.find(p => p !== currentUserId);
      const otherUser = users.find(u => u.id === otherUserId);
      
      const chatMessages = messages.filter(m => m.chatId === chat.id);
      const lastMessage = chatMessages[chatMessages.length - 1];

      return {
        ...chat,
        otherUser,
        lastMessage
      };
    }).filter(chat => {
      if (!searchQuery) return true;
      return chat.otherUser?.name.toLowerCase().includes(searchQuery.toLowerCase());
    }).sort((a, b) => {
      if (!a.lastMessage) return 1;
      if (!b.lastMessage) return -1;
      return new Date(b.lastMessage.timestamp) - new Date(a.lastMessage.timestamp);
    });
  };

  const chatData = getChatData();

  return (
    <div className="flex flex-col pb-4">
      {chatData.map(chat => (
        <ChatItem 
          key={chat.id} 
          chat={chat} 
        />
      ))}
      {chatData.length === 0 && (
        <div className="text-center text-text-secondary-light dark:text-text-secondary-dark mt-10 text-sm">
          No chats found
        </div>
      )}
    </div>
  );
}
