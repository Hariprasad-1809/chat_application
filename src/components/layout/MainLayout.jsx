import { useChat } from '../../context/ChatContext';
import Sidebar from './Sidebar';
import ChatWindow from '../chat/ChatWindow';

export default function MainLayout() {
  const { activeChatId } = useChat();

  return (
    <>
      {/* Sidebar - Hidden on mobile if a chat is active */}
      <div className={`w-full md:w-[30%] lg:w-[35%] max-w-[500px] border-r border-border-light dark:border-border-dark flex-shrink-0 flex flex-col transition-all duration-300 ${activeChatId ? 'hidden md:flex' : 'flex'}`}>
        <Sidebar />
      </div>

      {/* Main Chat Area - Hidden on mobile if no chat is active */}
      <div className={`flex-1 flex flex-col bg-bg-light dark:bg-bg-dark relative ${!activeChatId ? 'hidden md:flex' : 'flex'}`}>
        {activeChatId ? (
          <ChatWindow />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-text-secondary-light dark:text-text-secondary-dark border-b-[6px] border-primary">
            <div className="mb-8 max-w-sm">
              <h1 className="text-3xl font-light mb-4">Chat App Web</h1>
              <p className="text-sm">
                Send and receive messages in real-time. Select a chat to start messaging.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs absolute bottom-10">
              <span className="opacity-80">Built with React & Tailwind CSS</span>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
