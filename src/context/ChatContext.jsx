import { createContext, useContext, useState, useCallback, useRef } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { initialUsers, initialChats, initialMessages, currentUserId } from '../utils/initialData';

const ChatContext = createContext();

export function ChatProvider({ children }) {
  const [users, setUsers] = useLocalStorage('chat-users', initialUsers);
  const [chats, setChats] = useLocalStorage('chat-chats', initialChats);
  const [messages, setMessages] = useLocalStorage('chat-messages', initialMessages);
  
  const [activeChatId, setActiveChatId] = useState(null);
  const [typingStatus, setTypingStatus] = useState({}); // { chatId: true/false }

  const sendMessage = useCallback((chatId, text) => {
    const newMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      chatId,
      senderId: currentUserId,
      text,
      timestamp: new Date().toISOString(),
      status: 'sent'
    };

    setMessages(prev => [...prev, newMessage]);

    // Simulate bot reply
    simulateBotReply(chatId, text);
  }, [setMessages]);

  const simulateBotReply = (chatId, userText) => {
    const chat = chats.find(c => c.id === chatId);
    const otherUserId = chat?.participants.find(p => p !== currentUserId);
    if (!otherUserId) return;

    // Simulate typing
    setTimeout(() => {
      setTypingStatus(prev => ({ ...prev, [chatId]: true }));
      
      // Send reply after random delay (1.5s - 3s)
      setTimeout(() => {
        setTypingStatus(prev => ({ ...prev, [chatId]: false }));
        
        const botResponses = [
          "That's interesting!",
          "Can you tell me more about that?",
          "I totally agree.",
          "Wow!",
          "Haha, true.",
          "I'm not sure I understand.",
          "Let's discuss this later.",
        ];
        const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
        
        const botMessage = {
          id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          chatId,
          senderId: otherUserId,
          text: randomResponse,
          timestamp: new Date().toISOString(),
          status: 'read'
        };
        
        setMessages(prev => [...prev, botMessage]);
      }, Math.random() * 1500 + 1500);

    }, 500);
  };

  const deleteMessage = useCallback((messageId) => {
    setMessages(prev => prev.filter(m => m.id !== messageId));
  }, [setMessages]);

  const clearChat = useCallback((chatId) => {
    setMessages(prev => prev.filter(m => m.chatId !== chatId));
  }, [setMessages]);

  const markChatAsRead = useCallback((chatId) => {
    setChats(prev => prev.map(chat => 
      chat.id === chatId ? { ...chat, unreadCount: 0 } : chat
    ));
  }, [setChats]);

  return (
    <ChatContext.Provider value={{
      users,
      chats,
      messages,
      activeChatId,
      setActiveChatId,
      sendMessage,
      deleteMessage,
      clearChat,
      markChatAsRead,
      typingStatus,
      currentUserId
    }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  return useContext(ChatContext);
}
