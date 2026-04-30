import { useChat } from '../../context/ChatContext';
import { Search, MoreVertical, ArrowLeft } from 'lucide-react';
import { formatLastSeen } from '../../utils/formatTime';

export default function ChatHeader() {
  const { activeChatId, chats, users, currentUserId, setActiveChatId, clearChat } = useChat();
  
  const activeChat = chats.find(c => c.id === activeChatId);
  const otherUserId = activeChat?.participants.find(p => p !== currentUserId);
  const otherUser = users.find(u => u.id === otherUserId);

  if (!otherUser) return null;

  return (
    <div className="h-[59px] bg-hover-light dark:bg-hover-dark flex items-center justify-between px-4 py-[10px] shrink-0 border-b border-border-light dark:border-border-dark">
      <div className="flex items-center gap-3">
        {/* Mobile back button */}
        <button 
          className="md:hidden p-1 mr-1 rounded-full hover:bg-black/5 dark:hover:bg-white/5"
          onClick={() => setActiveChatId(null)}
        >
          <ArrowLeft size={20} className="text-text-secondary-light dark:text-text-secondary-dark" />
        </button>

        <img 
          src={otherUser.avatar} 
          alt={otherUser.name} 
          className="w-10 h-10 rounded-full object-cover cursor-pointer"
        />
        <div className="flex flex-col cursor-pointer">
          <span className="font-medium text-text-primary-light dark:text-text-primary-dark">
            {otherUser.name}
          </span>
          <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
            {otherUser.status === 'online' ? 'online' : `last seen ${formatLastSeen(otherUser.lastSeen)}`}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 text-text-secondary-light dark:text-text-secondary-dark">
        <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
          <Search size={20} />
        </button>
        <button 
          className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors group relative"
          onClick={() => {
            if(window.confirm('Clear all messages in this chat?')) {
              clearChat(activeChatId);
            }
          }}
          title="Clear Chat"
        >
          <MoreVertical size={20} />
        </button>
      </div>
    </div>
  );
}
