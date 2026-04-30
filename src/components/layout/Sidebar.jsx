import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useChat } from '../../context/ChatContext';
import { MoreVertical, MessageSquare, Moon, Sun, Search, Filter } from 'lucide-react';
import ChatList from '../chat/ChatList';

export default function Sidebar() {
  const { theme, toggleTheme } = useTheme();
  const { users, currentUserId } = useChat();
  const currentUser = users.find(u => u.id === currentUserId);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="flex flex-col h-full bg-panel-light dark:bg-panel-dark">
      {/* Header */}
      <div className="h-[59px] bg-hover-light dark:bg-hover-dark flex items-center justify-between px-4 py-[10px]">
        <div className="flex items-center cursor-pointer">
          <img 
            src={currentUser?.avatar} 
            alt="Profile" 
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>
        <div className="flex items-center gap-3 text-text-secondary-light dark:text-text-secondary-dark">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            title="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
            <MessageSquare size={20} />
          </button>
          <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex items-center px-3 py-2 border-b border-border-light dark:border-border-dark">
        <div className="flex-1 flex items-center bg-hover-light dark:bg-hover-dark rounded-lg px-3 py-1.5 transition-all focus-within:bg-panel-light dark:focus-within:bg-panel-dark focus-within:ring-1 focus-within:ring-primary">
          <Search size={18} className="text-text-secondary-light dark:text-text-secondary-dark mr-3" />
          <input
            type="text"
            placeholder="Search or start new chat"
            className="w-full bg-transparent outline-none text-sm placeholder:text-text-secondary-light dark:placeholder:text-text-secondary-dark"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button className="p-2 ml-1 text-text-secondary-light dark:text-text-secondary-dark hover:bg-hover-light dark:hover:bg-hover-dark rounded-full">
          <Filter size={18} />
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        <ChatList searchQuery={searchQuery} />
      </div>
    </div>
  );
}
