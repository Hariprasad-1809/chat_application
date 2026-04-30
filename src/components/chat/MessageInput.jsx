import { useState, useRef, useEffect } from 'react';
import { useChat } from '../../context/ChatContext';
import { useTheme } from '../../context/ThemeContext';
import { Smile, Paperclip, Mic, Send } from 'lucide-react';
import EmojiPicker from 'emoji-picker-react';

export default function MessageInput() {
  const [text, setText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const { sendMessage, activeChatId } = useChat();
  const { theme } = useTheme();
  const inputRef = useRef(null);
  const pickerRef = useRef(null);

  // Close emoji picker when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setShowEmojiPicker(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSend = () => {
    if (text.trim() && activeChatId) {
      sendMessage(activeChatId, text.trim());
      setText('');
      setShowEmojiPicker(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const onEmojiClick = (emojiObject) => {
    setText(prev => prev + emojiObject.emoji);
    inputRef.current?.focus();
  };

  return (
    <div className="h-[62px] bg-panel-light dark:bg-panel-dark flex items-center px-4 gap-3 shrink-0 relative">
      {/* Emoji Picker Dropdown */}
      {showEmojiPicker && (
        <div className="absolute bottom-16 left-4 z-50" ref={pickerRef}>
          <EmojiPicker 
            onEmojiClick={onEmojiClick} 
            theme={theme === 'dark' ? 'dark' : 'light'}
            lazyLoadEmojis={true}
          />
        </div>
      )}

      <button 
        className="text-text-secondary-light dark:text-text-secondary-dark p-2 hover:bg-hover-light dark:hover:bg-hover-dark rounded-full transition-colors"
        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
        title="Emojis"
      >
        <Smile size={24} />
      </button>

      <button className="text-text-secondary-light dark:text-text-secondary-dark p-2 hover:bg-hover-light dark:hover:bg-hover-dark rounded-full transition-colors" title="Attach">
        <Paperclip size={24} />
      </button>

      <div className="flex-1 bg-white dark:bg-hover-dark rounded-lg flex items-center px-4 py-2 border border-border-light dark:border-border-dark focus-within:ring-1 focus-within:ring-primary transition-all">
        <input
          ref={inputRef}
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message"
          className="w-full bg-transparent outline-none text-[15px] text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light dark:placeholder:text-text-secondary-dark"
        />
      </div>

      {text.trim() ? (
        <button 
          onClick={handleSend}
          className="text-primary dark:text-primary-dark p-2 hover:bg-hover-light dark:hover:bg-hover-dark rounded-full transition-colors"
        >
          <Send size={24} />
        </button>
      ) : (
        <button className="text-text-secondary-light dark:text-text-secondary-dark p-2 hover:bg-hover-light dark:hover:bg-hover-dark rounded-full transition-colors">
          <Mic size={24} />
        </button>
      )}
    </div>
  );
}
