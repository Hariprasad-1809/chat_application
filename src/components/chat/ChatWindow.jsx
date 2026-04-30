import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';

export default function ChatWindow() {
  return (
    <div className="flex flex-col h-full w-full relative">
      <ChatHeader />
      <MessageList />
      <MessageInput />
    </div>
  );
}
