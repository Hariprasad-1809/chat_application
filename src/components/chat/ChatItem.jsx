import { useChat } from '../../context/ChatContext';
import { formatChatPreviewTime } from '../../utils/formatTime';
import { Check, CheckCheck } from 'lucide-react';
import clsx from 'clsx';

export default function ChatItem({ chat }) {
  const { activeChatId, setActiveChatId, markChatAsRead, currentUserId } = useChat();
  const isActive = activeChatId === chat.id;

  const handleClick = () => {
    setActiveChatId(chat.id);
    if (chat.unreadCount > 0) {
      markChatAsRead(chat.id);
    }
  };

  const isLastMessageMine = chat.lastMessage?.senderId === currentUserId;

  return (
    <div 
      onClick={handleClick}
      className={clsx(
        "flex items-center px-3 py-3 cursor-pointer transition-colors group border-b border-border-light dark:border-border-dark hover:bg-hover-light dark:hover:bg-hover-dark",
        isActive && "bg-hover-light dark:bg-hover-dark"
      )}
    >
      <div className="relative">
        <img 
          src={chat.otherUser?.avatar} 
          alt={chat.otherUser?.name} 
          className="w-12 h-12 rounded-full object-cover shrink-0"
        />
        {chat.otherUser?.status === 'online' && (
          <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-panel-light dark:border-panel-dark"></div>
        )}
      </div>

      <div className="ml-3 flex-1 overflow-hidden">
        <div className="flex justify-between items-baseline mb-1">
          <h3 className="font-medium text-[17px] truncate text-text-primary-light dark:text-text-primary-dark">
            {chat.otherUser?.name}
          </h3>
          {chat.lastMessage && (
            <span className={clsx(
              "text-xs ml-2 shrink-0",
              chat.unreadCount > 0 ? "text-primary dark:text-primary-dark" : "text-text-secondary-light dark:text-text-secondary-dark"
            )}>
              {formatChatPreviewTime(chat.lastMessage.timestamp)}
            </span>
          )}
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center text-sm text-text-secondary-light dark:text-text-secondary-dark truncate">
            {isLastMessageMine && chat.lastMessage && (
              <span className="mr-1">
                {chat.lastMessage.status === 'read' ? (
                  <CheckCheck size={16} className="text-blue-500" />
                ) : (
                  <Check size={16} />
                )}
              </span>
            )}
            <span className="truncate">
              {chat.lastMessage ? chat.lastMessage.text : 'Start a conversation'}
            </span>
          </div>

          {chat.unreadCount > 0 && !isActive && (
            <div className="ml-2 bg-primary dark:bg-primary-dark text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0">
              {chat.unreadCount}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
