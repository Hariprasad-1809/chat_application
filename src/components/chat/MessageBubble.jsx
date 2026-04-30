import { useChat } from '../../context/ChatContext';
import { formatMessageTime } from '../../utils/formatTime';
import { Check, CheckCheck, ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import { useState } from 'react';

export default function MessageBubble({ message }) {
  const { currentUserId, deleteMessage } = useChat();
  const isMine = message.senderId === currentUserId;
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className={clsx(
      "flex w-full mb-1 group relative",
      isMine ? "justify-end" : "justify-start"
    )}>
      <div 
        onMouseEnter={() => setShowMenu(true)}
        onMouseLeave={() => setShowMenu(false)}
        className={clsx(
          "max-w-[65%] md:max-w-[75%] px-3 py-1.5 text-[15px] relative rounded-lg shadow-sm flex flex-col",
          isMine 
            ? "bg-chat-sent-light dark:bg-chat-sent-dark rounded-tr-none text-text-primary-light dark:text-text-primary-dark" 
            : "bg-chat-received-light dark:bg-chat-received-dark rounded-tl-none text-text-primary-light dark:text-text-primary-dark"
        )}
      >
        <div className="break-words pr-2 pb-1">
          {message.text}
        </div>
        <div className="flex items-center justify-end gap-1 mt-auto">
          <span className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark/70">
            {formatMessageTime(message.timestamp)}
          </span>
          {isMine && (
            <span className="text-text-secondary-light dark:text-text-secondary-dark/70">
              {message.status === 'read' ? (
                <CheckCheck size={14} className="text-blue-500" />
              ) : (
                <Check size={14} />
              )}
            </span>
          )}
        </div>

        {/* Message Actions Menu */}
        {showMenu && (
          <div 
            className="absolute top-1 right-2 cursor-pointer bg-white/50 dark:bg-black/20 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => {
              if(window.confirm('Delete message?')) {
                deleteMessage(message.id);
              }
            }}
          >
            <ChevronDown size={16} className="text-text-secondary-light dark:text-text-secondary-dark" />
          </div>
        )}
      </div>
    </div>
  );
}
