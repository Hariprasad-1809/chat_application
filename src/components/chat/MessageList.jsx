import { useEffect, useRef } from 'react';
import { useChat } from '../../context/ChatContext';
import MessageBubble from './MessageBubble';

export default function MessageList() {
  const { messages, activeChatId, typingStatus } = useChat();
  const bottomRef = useRef(null);

  const chatMessages = messages.filter(m => m.chatId === activeChatId);
  const isTyping = typingStatus[activeChatId];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 relative custom-scrollbar flex flex-col gap-1.5"
         style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")', backgroundRepeat: 'repeat', backgroundSize: '400px' }}
    >
      {/* Messages */}
      {chatMessages.map((message, index) => {
        const prevMessage = chatMessages[index - 1];
        const showDate = !prevMessage || new Date(message.timestamp).toDateString() !== new Date(prevMessage.timestamp).toDateString();
        
        return (
          <div key={message.id} className="w-full flex flex-col">
            {showDate && (
              <div className="flex justify-center my-4">
                <span className="bg-panel-light dark:bg-panel-dark/80 text-text-secondary-light dark:text-text-secondary-dark text-xs px-3 py-1 rounded-md shadow-sm">
                  {new Date(message.timestamp).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              </div>
            )}
            <MessageBubble message={message} />
          </div>
        );
      })}

      {/* Typing Indicator */}
      {isTyping && (
        <div className="flex justify-start w-full mb-1">
          <div className="bg-chat-received-light dark:bg-chat-received-dark text-text-secondary-light dark:text-text-secondary-dark px-4 py-2 rounded-lg rounded-tl-none shadow-sm text-sm flex items-center gap-1 w-fit">
            <span className="animate-pulse">Typing...</span>
          </div>
        </div>
      )}

      {/* Invisible element to scroll to */}
      <div ref={bottomRef} className="h-1" />
    </div>
  );
}
